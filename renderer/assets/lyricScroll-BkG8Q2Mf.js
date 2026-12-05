import { at as createBaseVNode, ct as createElementBlock, er as markRaw, nn as openBlock } from "./dist-QZzgYYth.js";
//#region ~icons/lucide/skip-forward
var _hoisted_1$1 = {
	viewBox: "0 0 24 24",
	width: "1em",
	height: "1em"
};
function render$1(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$1, [..._cache[0] || (_cache[0] = [createBaseVNode("path", {
		fill: "none",
		stroke: "currentColor",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"stroke-width": "2",
		d: "M21 4v16M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"
	}, null, -1)])]);
}
var skip_forward_default = markRaw({
	name: "lucide-skip-forward",
	render: render$1
});
//#endregion
//#region ~icons/lucide/skip-back
var _hoisted_1 = {
	viewBox: "0 0 24 24",
	width: "1em",
	height: "1em"
};
function render(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1, [..._cache[0] || (_cache[0] = [createBaseVNode("path", {
		fill: "none",
		stroke: "currentColor",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"stroke-width": "2",
		d: "M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432zM3 20V4"
	}, null, -1)])]);
}
var skip_back_default = markRaw({
	name: "lucide-skip-back",
	render
});
//#endregion
//#region windows/shared/lyricScroll.ts
/**
* 计算超长文本在不同对齐方式下的滚动范围
* @param containerWidth - 可见容器宽度
* @param contentWidth - 完整内容宽度
* @param contentLeft - 内容未平移时相对容器的左偏移
* @returns 滚动起点与距离
*/
var computeHorizontalScrollRange = (containerWidth, contentWidth, contentLeft) => {
	const distance = contentWidth - containerWidth;
	if (distance <= .5) return {
		startOffset: 0,
		distance: 0
	};
	return {
		startOffset: contentLeft === 0 ? 0 : -contentLeft,
		distance
	};
};
/**
* 从元素布局尺寸读取横向滚动范围，避免祖先 transform 缩放测量结果
* @param container - 可见容器
* @param content - 完整内容元素
* @returns 滚动起点与距离
*/
var measureHorizontalScrollRange = (container, content) => computeHorizontalScrollRange(container.clientWidth, content.scrollWidth, content.offsetLeft);
/**
* 从元素布局尺寸读取纵向滚动范围（用于竖排歌词），避免祖先 transform 缩放测量结果
* @param container - 可见容器
* @param content - 完整内容元素
* @returns 滚动起点与距离
*/
var measureVerticalScrollRange = (container, content) => computeHorizontalScrollRange(container.clientHeight, content.scrollHeight, content.offsetTop);
/** 横向滚动开始前的停留比例 */
var HORIZONTAL_SCROLL_START_RATIO = .3;
/** 长歌词滚动结束后保留的最大停留时间 */
var HORIZONTAL_SCROLL_END_MARGIN_MS = 2e3;
/** 短歌词滚动结束后保留的时长比例 */
var HORIZONTAL_SCROLL_END_MARGIN_RATIO = .2;
/** 短歌词也能展示连续滚动过程的最小时长 */
var MIN_HORIZONTAL_SCROLL_DURATION_MS = 1200;
/** 演唱位置越过容器中的这一比例后文本开始左移 */
var FOLLOW_FOCUS_RATIO = .5;
/**
* 按行时长匀速计算当前帧的横向滚动偏移，用于没有逐字时间的歌词
* @param options - 歌词时间轴与滚动范围
* @returns 当前横向偏移像素
*/
var computeHorizontalScrollOffset = (options) => {
	const { currentMs, activatedAtMs, lineStartTime, lineEndTime, startOffset, distance } = options;
	if (distance <= 0) return startOffset;
	const scrollStartTime = Math.max(lineStartTime, activatedAtMs);
	const naturalDuration = Math.max(0, lineEndTime - scrollStartTime);
	const duration = Math.max(MIN_HORIZONTAL_SCROLL_DURATION_MS, naturalDuration);
	const endMargin = Math.min(HORIZONTAL_SCROLL_END_MARGIN_MS, duration * HORIZONTAL_SCROLL_END_MARGIN_RATIO);
	const motionDuration = Math.max(1, duration - endMargin);
	const progress = Math.max(0, Math.min(1, (currentMs - scrollStartTime) / motionDuration));
	if (progress <= HORIZONTAL_SCROLL_START_RATIO) return startOffset;
	return startOffset - distance * ((progress - HORIZONTAL_SCROLL_START_RATIO) / .7);
};
/**
* 是否带真实逐字时间
* @param line - 歌词行
* @returns 是否可按逐字时间定位演唱位置
*/
var hasRealWordTiming = (line) => {
	if (line.words.length <= 1) return false;
	const first = line.words[0];
	return first.endTime > first.startTime;
};
/**
* 计算演唱位置在整行文本中的比例
* 以各词开始时刻为关键帧按字数插值，词间空隙也连续移动，避免镜头走走停停
* @param line - 带逐字时间的歌词行
* @param currentMs - 当前播放时间
* @returns 0 到 1 的演唱进度
*/
var computeSingingProgress = (line, currentMs) => {
	const { words } = line;
	const totalChars = words.reduce((sum, word) => sum + word.word.length, 0);
	if (totalChars === 0) return 0;
	let passedChars = 0;
	for (let index = 0; index < words.length; index++) {
		const word = words[index];
		const nextStart = index + 1 < words.length ? words[index + 1].startTime : word.endTime;
		if (currentMs < nextStart) {
			const span = nextStart - word.startTime;
			const within = span > 0 ? Math.max(0, Math.min(1, (currentMs - word.startTime) / span)) : 1;
			return (passedChars + within * word.word.length) / totalChars;
		}
		passedChars += word.word.length;
	}
	return 1;
};
/**
* 计算歌词行当前帧的横向滚动偏移
* 有逐字时间时让演唱位置停在容器焦点处，否则按行时长匀速滚动
* @param options - 时间轴、容器宽度与滚动范围
* @returns 当前横向偏移像素
*/
var computeLyricScrollOffset = (options) => {
	const { currentMs, activatedAtMs, timingLine, containerWidth, range } = options;
	if (range.distance <= 0) return range.startOffset;
	if (!hasRealWordTiming(timingLine)) return computeHorizontalScrollOffset({
		currentMs,
		activatedAtMs,
		lineStartTime: timingLine.startTime,
		lineEndTime: timingLine.endTime,
		startOffset: range.startOffset,
		distance: range.distance
	});
	const singingX = computeSingingProgress(timingLine, currentMs) * (containerWidth + range.distance);
	const travel = Math.max(0, Math.min(range.distance, singingX - containerWidth * FOLLOW_FOCUS_RATIO));
	return range.startOffset - travel;
};
//#endregion
export { skip_back_default as a, measureVerticalScrollRange as i, computeLyricScrollOffset as n, skip_forward_default as o, measureHorizontalScrollRange as r, computeHorizontalScrollRange as t };
