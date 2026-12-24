use windows::{
    Win32::{
        Foundation::{HWND, RECT},
        UI::WindowsAndMessaging::{FindWindowExW, GetWindowRect, MoveWindow},
    },
    core::{PCWSTR, w},
};

use crate::{
    GAP,
    strategy::{
        AvailableSpace, ExtraLayoutInfo, LayoutParams, LayoutPosition, Rect, SystemType,
        TaskbarLayout, TaskbarStrategy,
    },
    utils::{find_taskbar_hwnd, read_system_uses_light_theme},
};

#[allow(clippy::struct_field_names)]
pub struct LegacyStrategy {
    h_taskbar: HWND,
    h_rebar: HWND,
    h_tasklist: HWND,
    h_inner_list: HWND,
    base_offset_x: i32,
    base_offset_y: i32,
}

impl LegacyStrategy {
    pub fn new() -> Self {
        Self {
            h_taskbar: HWND::default(),
            h_rebar: HWND::default(),
            h_tasklist: HWND::default(),
            h_inner_list: HWND::default(),
            base_offset_x: 0,
            base_offset_y: 0,
        }
    }

    unsafe fn find_child_window(
        parent: HWND,
        class_name: PCWSTR,
        fallback: Option<PCWSTR>,
    ) -> HWND {
        let hwnd =
            unsafe { FindWindowExW(Some(parent), None, class_name, None).unwrap_or_default() };
        if hwnd.0.is_null()
            && let Some(fb) = fallback
        {
            return unsafe { FindWindowExW(Some(parent), None, fb, None).unwrap_or_default() };
        }
        hwnd
    }
}

impl TaskbarStrategy for LegacyStrategy {
    fn init(&mut self) -> bool {
        if let Some(hwnd) = find_taskbar_hwnd() {
            self.h_taskbar = hwnd;
            debug!("找到 Shell_TrayWnd");
        } else {
            return false;
        }

        unsafe {
            self.h_rebar =
                Self::find_child_window(self.h_taskbar, w!("ReBarWindow32"), Some(w!("WorkerW")));

            if self.h_rebar.0.is_null() {
                error!("未能找到 ReBarWindow32");
                return false;
            }

            self.h_tasklist = Self::find_child_window(
                self.h_rebar,
                w!("MSTaskSwWClass"),
                Some(w!("MSTaskListWClass")),
            );

            if self.h_tasklist.0.is_null() {
                error!("未能找到 MSTaskSwWClass/MSTaskListWClass");
                return false;
            }

            self.h_inner_list =
                Self::find_child_window(self.h_tasklist, w!("MSTaskListWClass"), None);

            let mut rc_rebar = RECT::default();
            let _ = GetWindowRect(self.h_rebar, &raw mut rc_rebar);
            let mut rc_tasklist = RECT::default();
            let _ = GetWindowRect(self.h_tasklist, &raw mut rc_tasklist);
            self.base_offset_x = (rc_tasklist.left - rc_rebar.left).max(0);
            self.base_offset_y = (rc_tasklist.top - rc_rebar.top).max(0);
        }

        debug!("Win10 策略初始化成功");
        true
    }

    fn embed_window(&self, child_wnd: HWND) -> bool {
        super::embed_child_window(child_wnd, self.h_taskbar)
    }

    fn taskbar_hwnd(&self) -> HWND {
        self.h_taskbar
    }

    fn update_layout(&mut self, params: LayoutParams) -> Option<TaskbarLayout> {
        if self.h_rebar.0.is_null() || self.h_tasklist.0.is_null() {
            return None;
        }

        unsafe {
            let mut rc_rebar = RECT::default();
            let _ = GetWindowRect(self.h_rebar, &raw mut rc_rebar);

            let mut rc_tasklist = RECT::default();
            let _ = GetWindowRect(self.h_tasklist, &raw mut rc_tasklist);

            let rebar_w = rc_rebar.right - rc_rebar.left;
            let rebar_h = rc_rebar.bottom - rc_rebar.top;
            let is_vertical = rebar_h > rebar_w;

            // 检测 TrayS / TaskbarX 等居中工具：它们通过平移子窗口 MSTaskListWClass 来居中图标
            let mut is_centered = false;
            let mut inner_left = rc_tasklist.left;
            let mut inner_top = rc_tasklist.top;
            if !self.h_inner_list.0.is_null() {
                let mut rc_inner = RECT::default();
                if GetWindowRect(self.h_inner_list, &raw mut rc_inner).is_ok() {
                    inner_left = rc_inner.left;
                    inner_top = rc_inner.top;
                    is_centered = if is_vertical {
                        rc_inner.top - rc_tasklist.top > 4
                    } else {
                        rc_inner.left - rc_tasklist.left > 4
                    };
                }
            }

            let prefer_left = match params.position {
                LayoutPosition::Left => true,
                LayoutPosition::Right => false,
                LayoutPosition::Auto => is_centered,
            };

            let (bx, by, bw, bh) = if is_vertical {
                let offset_y = self.base_offset_y;
                if prefer_left && is_centered {
                    // 居中模式下不移动/压缩 MSTaskSwWClass，避免破坏居中工具的计算
                    let full_h = rebar_h - offset_y;
                    if rc_tasklist.top != rc_rebar.top + offset_y
                        || (rc_tasklist.bottom - rc_tasklist.top) != full_h
                    {
                        let _ = MoveWindow(self.h_tasklist, 0, offset_y, rebar_w, full_h, true);
                    }
                    let top_y = rc_rebar.top + offset_y;
                    let avail_h = (inner_top - top_y - GAP).max(0);
                    (rc_rebar.left, top_y, rebar_w, avail_h)
                } else {
                    let new_tasklist_h = rebar_h - offset_y - params.lyric_width - GAP;
                    if new_tasklist_h < 0 {
                        // 空间不够时恢复 tasklist 原高度并返回 0 高——不能强压按钮区，会挤成一条线
                        let _ = MoveWindow(
                            self.h_tasklist,
                            0,
                            offset_y,
                            rebar_w,
                            rebar_h - offset_y,
                            true,
                        );
                        (0, 0, 0, 0)
                    } else if prefer_left {
                        let _ = MoveWindow(
                            self.h_tasklist,
                            0,
                            offset_y + params.lyric_width + GAP,
                            rebar_w,
                            new_tasklist_h,
                            true,
                        );
                        (
                            rc_rebar.left,
                            rc_rebar.top + offset_y,
                            rebar_w,
                            params.lyric_width,
                        )
                    } else {
                        let _ =
                            MoveWindow(self.h_tasklist, 0, offset_y, rebar_w, new_tasklist_h, true);
                        (
                            rc_rebar.left,
                            rc_rebar.top + offset_y + new_tasklist_h + GAP,
                            rebar_w,
                            params.lyric_width,
                        )
                    }
                }
            } else {
                let offset_x = self.base_offset_x;
                if prefer_left && is_centered {
                    // 居中模式下保持 MSTaskSwWClass 原始位置和全宽，直接利用其左侧天然空白区
                    let full_w = rebar_w - offset_x;
                    if rc_tasklist.left != rc_rebar.left + offset_x
                        || (rc_tasklist.right - rc_tasklist.left) != full_w
                    {
                        let _ = MoveWindow(self.h_tasklist, offset_x, 0, full_w, rebar_h, true);
                    }
                    let left_x = rc_rebar.left + offset_x;
                    let avail_w = (inner_left - left_x - GAP).max(0);
                    (left_x, rc_rebar.top, avail_w, rebar_h)
                } else {
                    let new_tasklist_w = rebar_w - offset_x - params.lyric_width - GAP;
                    if new_tasklist_w < 0 {
                        let _ = MoveWindow(
                            self.h_tasklist,
                            offset_x,
                            0,
                            rebar_w - offset_x,
                            rebar_h,
                            true,
                        );
                        (0, 0, 0, 0)
                    } else if prefer_left {
                        let _ = MoveWindow(
                            self.h_tasklist,
                            offset_x + params.lyric_width + GAP,
                            0,
                            new_tasklist_w,
                            rebar_h,
                            true,
                        );
                        (
                            rc_rebar.left + offset_x,
                            rc_rebar.top,
                            params.lyric_width,
                            rebar_h,
                        )
                    } else {
                        let _ =
                            MoveWindow(self.h_tasklist, offset_x, 0, new_tasklist_w, rebar_h, true);
                        (
                            rc_rebar.left + offset_x + new_tasklist_w + GAP,
                            rc_rebar.top,
                            params.lyric_width,
                            rebar_h,
                        )
                    }
                }
            };

            trace!("Win10 布局计算完成");

            let lyric_space = Rect {
                x: bx,
                y: by,
                width: bw,
                height: bh,
            };

            let space = if prefer_left {
                AvailableSpace {
                    left: lyric_space,
                    right: Rect::default(),
                }
            } else {
                AvailableSpace {
                    left: Rect::default(),
                    right: lyric_space,
                }
            };

            Some(TaskbarLayout {
                space,
                extra: ExtraLayoutInfo {
                    system_type: SystemType::Win10,
                    is_centered,
                    is_light: read_system_uses_light_theme(),
                },
            })
        }
    }

    fn restore(&self) {
        if self.h_rebar.0.is_null() || self.h_tasklist.0.is_null() {
            return;
        }

        unsafe {
            let mut rc_rebar = RECT::default();
            let _ = GetWindowRect(self.h_rebar, &raw mut rc_rebar);

            let rebar_w = rc_rebar.right - rc_rebar.left;
            let rebar_h = rc_rebar.bottom - rc_rebar.top;
            let is_vertical = rebar_h > rebar_w;

            if is_vertical {
                let offset_y = self.base_offset_y;
                let original_height = rebar_h - offset_y;
                let _ = MoveWindow(self.h_tasklist, 0, offset_y, rebar_w, original_height, true);
            } else {
                let offset_x = self.base_offset_x;
                let original_width = rebar_w - offset_x;
                let _ = MoveWindow(self.h_tasklist, offset_x, 0, original_width, rebar_h, true);
            }
        }
    }
}

impl Drop for LegacyStrategy {
    fn drop(&mut self) {
        self.restore();
    }
}
