'use strict';

// Port of SPlayer-Next v1.2.1 electron/main/window/taskbarLyric.ts (AGPL-3.0).
const { screen } = require('electron');
const MIN_WIDTH = 120;

function pickSpace({ space: { left, right }, extra: { isCentered } }, position) {
  if (position === 'left' && left.width > 0) return [left, 'left'];
  if (position === 'right' && right.width > 0) return [right, 'right'];
  if (position === 'auto' && isCentered) {
    return left.width >= right.width ? [left, 'left'] : [right, 'right'];
  }
  return right.width > 0 ? [right, 'right'] : [left, 'left'];
}

module.exports = function attachTaskbar(win, native, getConfig, log) {
  let region = null;
  let contentWidth = null;
  let lastBoundsKey = '';
  let lastShapeKey = '';
  let lastLayoutKey = '';
  let stopped = false;
  let shellWatcher = null;
  let visibilityTimer = null;
  let exposed = false;
  const watchers = [];
  const hwnd = Number(win.getNativeWindowHandle().readBigUInt64LE());
  if (!Number.isSafeInteger(hwnd)) throw new Error('无效的任务栏窗口句柄');

  function hide() {
    region = null;
    lastBoundsKey = '';
    lastShapeKey = '';
    if (win.isVisible()) win.hide();
  }

  function shape() {
    if (!region || win.isDestroyed()) return;
    const { autoMaxWidth, autoAdjustOccupiedSpace } = getConfig();
    const { width, height, anchor } = region;
    const desired = autoMaxWidth && autoAdjustOccupiedSpace ? contentWidth ?? width : width;
    const clipped = Math.min(width, Math.max(MIN_WIDTH, Math.round(desired)));
    const sx = anchor === 'right' ? width - clipped : 0;
    const shapeKey = `${sx},${clipped},${height}`;
    if (shapeKey === lastShapeKey) return;
    lastShapeKey = shapeKey;
    win.setShape([{ x: sx, y: 0, width: clipped, height }]);
  }

  function layout(result) {
    if (stopped || win.isDestroyed()) return;
    exposed = native.taskbarExposed(hwnd);
    if (!exposed) {
      hide();
      return;
    }
    const config = getConfig();
    const [rect, anchor] = pickSpace(result, config.position);
    const dpi = screen.getPrimaryDisplay().scaleFactor;
    const available = Math.round(rect.width / dpi) - config.leftMargin - config.rightMargin;
    const height = Math.round(rect.height / dpi);
    if (height <= 0 || available < MIN_WIDTH) {
      hide();
      return;
    }
    const width = config.autoMaxWidth ? available : Math.min(config.maxWidth, available);
    const x = Math.round(rect.x / dpi) + config.leftMargin + (anchor === 'right' ? available - width : 0);
    const y = Math.round(rect.y / dpi);
    region = { width, height, anchor };
    const boundsKey = `${x},${y},${width},${height}`;
    if (boundsKey !== lastBoundsKey) {
      lastBoundsKey = boundsKey;
      win.setBounds({ x, y, width, height });
    }
    shape();
    const layoutPayload = { ...result.extra, anchor, maxWidth: width, height };
    const layoutKey = JSON.stringify(layoutPayload);
    if (layoutKey !== lastLayoutKey) {
      lastLayoutKey = layoutKey;
      win.webContents.send('splayer-taskbar:layout', layoutPayload);
    }
    if (!win.isVisible()) win.showInactive();
  }

  const service = new native.TaskbarService(layout);
  const update = () => {
    if (!stopped) {
      const { maxWidth, position } = getConfig();
      service.update(maxWidth, position);
    }
  };
  function syncVisibility() {
    if (stopped || win.isDestroyed()) return;
    const next = native.taskbarExposed(hwnd);
    if (next === exposed) return;
    exposed = next;
    if (exposed) update();
    else hide();
  }
  const watch = (type, ...args) => {
    try {
      return new native[type](...args);
    } catch (error) {
      log.warn(type + ' 启动失败', String(error));
      return null;
    }
  };
  function startWatchers() {
    watchers.push(
      watch('RegistryWatcher', 'Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced', update),
      watch('RegistryWatcher', 'Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize', update),
      watch('UiaWatcher', update), watch('TrayWatcher', update),
    );
  }
  function stopWatchers() {
    for (const watcher of watchers.splice(0)) watcher?.stop();
  }

  try {
    service.embedWindowByPtr(hwnd);
    update();
    startWatchers();
    shellWatcher = watch('TaskbarCreatedWatcher', () => {
      if (stopped) return;
      stopWatchers();
      service.reinit();
      startWatchers();
    });
    // A fullscreen transition need not produce a taskbar layout notification.
    visibilityTimer = setInterval(syncVisibility, 100);
  } catch (error) {
    stopped = true;
    stopWatchers();
    service.stop();
    throw error;
  }
  return {
    update,
    setContentWidth(width) {
      contentWidth = width;
      shape();
    },
    stop() {
      stopped = true;
      clearInterval(visibilityTimer);
      stopWatchers();
      shellWatcher?.stop();
      service.stop();
    },
  };
};
