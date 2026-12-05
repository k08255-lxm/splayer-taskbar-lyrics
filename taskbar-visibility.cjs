'use strict';

const { app } = require('electron');
// Folia ships Koffi in its application dependencies, including Windows x64.
const koffi = require(require.resolve('koffi', { paths: [app.getAppPath()] }));
const user32 = koffi.load('user32.dll');
const getWindow = user32.func('uintptr_t GetWindow(uintptr_t hwnd, uint32_t command)');
const isWindowVisible = user32.func('int IsWindowVisible(uintptr_t hwnd)');
const getStyle = user32.func('intptr_t GetWindowLongPtrW(uintptr_t hwnd, int index)');
const getSystemMetrics = user32.func('int GetSystemMetrics(int index)');
const rectType = koffi.struct({ left: 'int', top: 'int', right: 'int', bottom: 'int' });
const getRect = user32.func('GetWindowRect', 'int', ['uintptr_t', koffi.out(koffi.pointer(rectType))]);

const GW_OWNER = 4;
const GWL_EXSTYLE = -20;
const WS_EX_TOPMOST = 0x8;
const SM_CXSCREEN = 0;
const SM_CYSCREEN = 1;

module.exports = function taskbarExposed(lyricHwnd) {
  // Next's native module sets the actual Explorer taskbar as this HWND's owner.
  // Explorer clears TOPMOST when it lowers the taskbar behind fullscreen video.
  const bar = getWindow(lyricHwnd, GW_OWNER);
  if (!bar || !isWindowVisible(bar) || !(getStyle(bar, GWL_EXSTYLE) & WS_EX_TOPMOST)) return false;

  // Auto-hide can slide the taskbar off the primary monitor with WS_VISIBLE
  // and TOPMOST both still set. The remaining activation strip belongs to Explorer.
  const r = {};
  if (!getRect(bar, r)) return false;
  const width = getSystemMetrics(SM_CXSCREEN);
  const height = getSystemMetrics(SM_CYSCREEN);
  const centerX = (r.left + r.right) / 2;
  const centerY = (r.top + r.bottom) / 2;
  return r.right - r.left > 2 && r.bottom - r.top > 2 &&
    centerX >= 0 && centerX < width && centerY >= 0 && centerY < height;
};
