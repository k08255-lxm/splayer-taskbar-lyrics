'use strict';

// Only this sandboxed window receives these channels on its own WebContents.
const { contextBridge, ipcRenderer } = require('electron');
const channel = name => 'splayer-taskbar:' + name;
const invoke = name => ipcRenderer.invoke(channel(name));
const send = (name, value) => ipcRenderer.send(channel(name), value);

// Vue mounts after the initial native layout can arrive. Replay the latest
// value when each upstream component attaches its listener.
function stream(name, invalidate) {
  const listeners = new Set();
  let latest;
  ipcRenderer.on(channel(name), (_event, value) => {
    invalidate?.();
    latest = value;
    for (const listener of listeners) listener(value);
  });
  function subscribe(listener) {
    listeners.add(listener);
    if (latest !== undefined) listener(latest);
    return () => listeners.delete(listener);
  }
  subscribe.clear = () => { latest = undefined; };
  return subscribe;
}

const onLayout = stream('layout');
const onConfigChange = stream('config');
const onPositionSync = stream('position');
const onLyricOffsetChange = stream('offset');
const onLyricChange = stream('snapshot', () => {
  onPositionSync.clear();
  onLyricOffsetChange.clear();
});

contextBridge.exposeInMainWorld('api', {
  taskbarLyric: { onLayout, onConfigChange, setContentWidth: width => send('width', width) },
  config: { get: () => invoke('config') },
  nowPlaying: {
    requestSnapshot: () => invoke('snapshot'),
    onLyricChange, onPositionSync, onLyricOffsetChange,
  },
  player: { dispatch: action => send('action', action) },
  system: { focusMainWindow: () => invoke('focus') },
});
