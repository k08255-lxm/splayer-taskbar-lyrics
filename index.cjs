'use strict';

const path = require('node:path');
const { BrowserWindow } = require('electron');
const attachTaskbar = require('./taskbar.cjs');
const channel = name => 'splayer-taskbar:' + name;

module.exports = function activate(api) {
  if (process.platform !== 'win32' || process.arch !== 'x64') {
    throw new Error('SPlayerNext 任务栏歌词需要 Windows x64 版 Folia');
  }
  const native = require('./native/taskbar-lyric.node');
  let win = null;
  let taskbar = null;
  let config;
  let snapshot;

  const publish = (name, value) => {
    if (win && !win.isDestroyed()) win.webContents.send(channel(name), value);
  };
  const stop = () => {
    taskbar?.stop();
    taskbar = null;
    if (win && !win.isDestroyed()) win.destroy();
    win = null;
  };
  api.onDispose(stop);

  api.rpc.handle('start', async (settings, initial, hostUrl) => {
    config = settings;
    snapshot = initial;
    if (win && !win.isDestroyed()) {
      publish('config', config);
      publish('snapshot', snapshot);
      taskbar?.update();
      return;
    }
    // The caller is the Folium main renderer. Save its window before creating
    // ours, so a double click also restores Folia when it is hidden in the tray.
    const host = BrowserWindow.getAllWindows().find(w => w.webContents.getURL() === hostUrl);
    const view = new BrowserWindow({
      width: 3000, height: 200, minWidth: 0, minHeight: 0, type: 'toolbar',
      title: 'SPlayerNext 任务栏歌词', frame: false, transparent: true, hasShadow: false,
      resizable: false, movable: false, minimizable: false, maximizable: false,
      fullscreenable: false, skipTaskbar: true, show: false, backgroundColor: '#00000000',
      webPreferences: {
        preload: path.join(__dirname, 'preload.cjs'), sandbox: true, contextIsolation: true,
        nodeIntegration: false, spellcheck: false, disableDialogs: true, zoomFactor: 1,
        zoomMode: 'isolated',
      },
    });
    win = view;
    const wc = view.webContents;
    wc.setWindowOpenHandler(() => ({ action: 'deny' }));
    wc.on('will-navigate', event => event.preventDefault());
    wc.ipc.handle(channel('snapshot'), () => snapshot);
    wc.ipc.handle(channel('config'), () => config);
    wc.ipc.handle(channel('focus'), () => {
      if (!host || host.isDestroyed()) throw new Error('Folia 主窗口已关闭');
      if (host.isMinimized()) host.restore();
      host.show();
      host.focus();
    });
    wc.ipc.on(channel('action'), (_event, action) => {
      if (['prev', 'next', 'play', 'pause', 'like'].includes(action)) api.rpc.send('action', action);
    });
    let measuredWidth;
    wc.ipc.on(channel('width'), (_event, width) => {
      if (!Number.isFinite(width) || width <= 0) return;
      measuredWidth = width;
      taskbar?.setContentWidth(width);
    });
    view.once('closed', () => {
      if (win !== view) return;
      taskbar?.stop();
      taskbar = null;
      win = null;
    });
    try {
      // Paint the renderer hidden, then let the native layout show it at its
      // final bounds. The large initial backing surface is required on Windows.
      await view.loadFile(path.join(__dirname, 'renderer/windows/taskbar-lyric/index.html'));
      if (!view.isDestroyed()) {
        taskbar = attachTaskbar(view, native, () => config, api.log);
        if (measuredWidth !== undefined) taskbar.setContentWidth(measuredWidth);
      }
    } catch (error) {
      if (win === view) stop();
      throw error;
    }
  });
  api.rpc.handle('config', settings => {
    config = settings;
    publish('config', config);
    taskbar?.update();
  });
  api.rpc.handle('snapshot', next => {
    snapshot = next;
    publish('snapshot', next);
  });
  api.rpc.handle('position', (clock, seek) => {
    if (!snapshot) return;
    Object.assign(snapshot, clock);
    if (seek) publish('snapshot', snapshot);
    else publish('position', clock);
  });
};
