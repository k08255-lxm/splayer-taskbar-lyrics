// Field names, defaults and ranges follow SPlayer-Next v1.2.1.
const zh = value => ({ 'zh-CN': value });
const toggle = (key, label, defaultValue) => ({ key, label: zh(label), type: 'boolean', defaultValue });
const slider = (key, label, defaultValue, min, max, step) => ({
  key, label: zh(label), type: 'number', defaultValue, min, max, step,
});
const select = (key, label, defaultValue, options) => ({
  key, label: zh(label), type: 'select', defaultValue,
  options: options.map(([value, label]) => ({ value, label: zh(label) })),
});

export const settings = [
  select('position', '任务栏位置', 'auto', [['auto', '自动'], ['left', '左侧'], ['right', '右侧']]),
  toggle('autoMaxWidth', '自动使用可用宽度', true),
  toggle('autoAdjustOccupiedSpace', '自动宽度时按内容收缩占用范围', false),
  slider('maxWidth', '固定宽度（关闭自动宽度时生效）', 400, 200, 800, 20),
  slider('leftMargin', '左边距', 0, 0, 500, 1),
  slider('rightMargin', '右边距', 0, 0, 500, 1),
  select('colorMode', '配色', 'taskbar', [
    ['taskbar', '跟随任务栏'], ['taskbarInverse', '与任务栏相反'], ['light', '浅色主题'], ['dark', '深色主题'],
  ]),
  toggle('showBackground', '显示背景', false),
  slider('fontSize', '字号', 14, 12, 20, 1),
  slider('fontWeight', '字重', 400, 100, 900, 100),
  { key: 'fontFamily', label: zh('字体'), type: 'text', defaultValue: '', placeholder: '系统默认' },
  toggle('showCover', '显示封面', true),
  toggle('showLikeButton', '悬停显示喜爱按钮', true),
  toggle('wordByWord', '逐字高亮', true),
  toggle('doubleLine', '双行显示', true),
  toggle('showTranslation', '双行时优先显示翻译', true),
];
