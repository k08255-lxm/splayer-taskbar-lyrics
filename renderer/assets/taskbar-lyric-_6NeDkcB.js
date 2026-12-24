import { An as watch, Fn as withCtx, H as withModifiers, J as Fragment, Kt as onBeforeUnmount, S as createApp, Sr as toDisplayString, Ut as nextTick, Xt as onMounted, _t as defineComponent, at as createBaseVNode, b as TransitionGroup, c as getWordSweepProgress, cn as renderList, ct as createElementBlock, fn as resolveDynamicComponent, gr as unref, ht as createVNode, ir as reactive, it as computed, nn as openBlock, or as ref, ot as createBlock, p as pickPrimaryIndex, st as createCommentVNode, xr as normalizeStyle, yr as normalizeClass } from "./dist-QZzgYYth.js";
import { a as skip_back_default, n as computeLyricScrollOffset, o as skip_forward_default, t as computeHorizontalScrollRange } from "./lyricScroll-BkG8Q2Mf.js";
import { t as play_default } from "./play-JEJ0-1mh.js";
import { t as pause_default } from "./pause-DBXBeW8x.js";
import { n as useNowPlayingSync, t as getNowPlayingCurrentMs } from "./useNowPlayingSync-hCF44sP6.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-BOaGB7Aw.js";
import { t as formatArtists } from "./track-GKhCF3TA.js";
import { t as song_default } from "./song-gEa-eQeS.js";
//#region windows/taskbar-lyric/components/TaskbarLyricLine.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = ["data-anchor"];
var _hoisted_2$1 = { key: 1 };
//#endregion
//#region windows/taskbar-lyric/components/TaskbarLyricLine.vue
var TaskbarLyricLine_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "TaskbarLyricLine",
	props: {
		line: {},
		text: {},
		wordByWord: {
			type: Boolean,
			default: false
		},
		anchor: { default: "left" },
		timingLine: {}
	},
	setup(__props) {
		const props = __props;
		const useKaraoke = computed(() => props.wordByWord && !!props.line);
		const plainText = computed(() => props.text ?? props.line?.words.map((w) => w.word).join("") ?? "");
		const scrollTiming = computed(() => props.timingLine ?? props.line);
		const wrapperRef = ref(null);
		const contentRef = ref(null);
		const overflowPx = ref(0);
		const isOverflow = computed(() => overflowPx.value > 0);
		/** 可见容器宽度，用于定位演唱焦点 */
		let containerWidth = 0;
		/** 成为当前行的时刻，迟到激活的行从此刻重新开始滚动 */
		let scrollActivatedAtMs = 0;
		/** 溢出时强制左对齐，内容起点恒为 0，无需读取 offsetLeft */
		const measure = () => {
			const outer = wrapperRef.value;
			const inner = contentRef.value;
			if (!outer || !inner) {
				overflowPx.value = 0;
				return;
			}
			containerWidth = outer.clientWidth;
			overflowPx.value = computeHorizontalScrollRange(containerWidth, inner.scrollWidth, 0).distance;
		};
		/** 溢出时向左滚动（与桌面歌词一致），有逐字时间时跟随演唱位置 */
		const getScrollTransform = (currentMs) => {
			const timing = scrollTiming.value;
			if (overflowPx.value <= 0 || !timing) return "translateX(0)";
			return `translateX(${computeLyricScrollOffset({
				currentMs,
				activatedAtMs: scrollActivatedAtMs,
				timingLine: timing,
				containerWidth,
				range: {
					startOffset: 0,
					distance: overflowPx.value
				}
			}).toFixed(3)}px)`;
		};
		const wordRefs = [];
		const getWordProgress = (word, currentMs) => {
			const progress = getWordSweepProgress(word, props.line?.startTime ?? 0, currentMs);
			const pct = (progress * 100).toFixed(1);
			const px = progress * 4 - 2;
			return `calc(${pct}% ${px >= 0 ? `+ ${px.toFixed(2)}px` : `- ${(-px).toFixed(2)}px`})`;
		};
		const setWordRef = (el, index) => {
			const target = el instanceof Element ? el : el?.$el ?? null;
			if (target instanceof HTMLSpanElement) wordRefs[index] = target;
			else delete wordRefs[index];
		};
		let resizeObserver = null;
		let rafId = 0;
		let lastTransform = "";
		let lastWordProgress = [];
		const resetRenderCache = () => {
			lastTransform = "";
			lastWordProgress = [];
			wordRefs.length = 0;
		};
		const needsRaf = () => useKaraoke.value || overflowPx.value > 0 && !!scrollTiming.value;
		const renderFrame = () => {
			if (!needsRaf()) {
				rafId = 0;
				if (contentRef.value && lastTransform !== "") {
					lastTransform = "";
					contentRef.value.style.transform = "";
				}
				return;
			}
			const currentMs = getNowPlayingCurrentMs();
			if (contentRef.value) {
				const transform = getScrollTransform(currentMs);
				if (transform !== lastTransform) {
					lastTransform = transform;
					contentRef.value.style.transform = transform;
				}
			}
			if (useKaraoke.value && props.line) for (let i = 0; i < props.line.words.length; i++) {
				const el = wordRefs[i];
				if (!el) continue;
				const progress = getWordProgress(props.line.words[i], currentMs);
				if (lastWordProgress[i] !== progress) {
					lastWordProgress[i] = progress;
					el.style.setProperty("--p", progress);
				}
			}
			rafId = requestAnimationFrame(renderFrame);
		};
		const startRenderLoop = () => {
			if (rafId === 0 && needsRaf()) rafId = requestAnimationFrame(renderFrame);
		};
		/** 从成为当前行的时刻重新开始横向滚动 */
		const activateScroll = () => {
			scrollActivatedAtMs = Math.max(scrollTiming.value?.startTime ?? 0, getNowPlayingCurrentMs());
		};
		watch(() => props.line, () => {
			resetRenderCache();
			nextTick(measure);
		});
		watch(scrollTiming, activateScroll);
		watch([
			overflowPx,
			useKaraoke,
			scrollTiming
		], startRenderLoop);
		watch(() => props.text, () => nextTick(measure));
		onMounted(() => {
			resizeObserver = new ResizeObserver(measure);
			if (wrapperRef.value) resizeObserver.observe(wrapperRef.value);
			if (contentRef.value) resizeObserver.observe(contentRef.value);
			activateScroll();
			measure();
			startRenderLoop();
		});
		onBeforeUnmount(() => {
			if (rafId !== 0) {
				cancelAnimationFrame(rafId);
				rafId = 0;
			}
			resizeObserver?.disconnect();
			resizeObserver = null;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "wrapperRef",
				ref: wrapperRef,
				class: normalizeClass(["scroll-wrapper", { "is-overflow": unref(isOverflow) }]),
				"data-anchor": __props.anchor
			}, [createBaseVNode("div", {
				ref_key: "contentRef",
				ref: contentRef,
				class: "scroll-content"
			}, [unref(useKaraoke) ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(__props.line.words, (word, i) => {
				return openBlock(), createElementBlock("span", {
					key: i,
					ref_for: true,
					ref: (el) => setWordRef(el, i),
					class: "tb-word"
				}, toDisplayString(word.word), 1);
			}), 128)) : (openBlock(), createElementBlock("span", _hoisted_2$1, toDisplayString(unref(plainText)), 1))], 512)], 10, _hoisted_1$1);
		};
	}
}), [["__scopeId", "data-v-336785a4"]]);
//#endregion
//#region windows/taskbar-lyric/App.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = ["data-align"];
var _hoisted_2 = ["data-theme", "data-align"];
var _hoisted_3 = {
	key: 0,
	class: "cover-wrapper"
};
var _hoisted_4 = ["src"];
var _hoisted_5 = { class: "controls-wrapper" };
var _hoisted_6 = { class: "controls-inner" };
var _hoisted_7 = { class: "lyric-area" };
var _hoisted_8 = ["data-role"];
var _hoisted_9 = { class: "song-info" };
var _hoisted_10 = { class: "song-title" };
var _hoisted_11 = {
	key: 0,
	class: "song-artist"
};
var CONTROLS_COLLAPSE_MS = 450;
var LYRIC_WIDTH_GUARD = 8;
//#endregion
//#region windows/taskbar-lyric/main.ts
createApp(/* @__PURE__ */ defineComponent({
	__name: "App",
	setup(__props) {
		const config = reactive({
			position: "auto",
			autoMaxWidth: true,
			autoAdjustOccupiedSpace: false,
			maxWidth: 400,
			leftMargin: 0,
			rightMargin: 0,
			colorMode: "taskbar",
			showBackground: false,
			doubleLine: true,
			showTranslation: true,
			showCover: true,
			showLikeButton: true,
			wordByWord: true,
			fontSize: 14,
			fontWeight: 400,
			fontFamily: ""
		});
		const anchor = ref("left");
		const taskbarIsLight = ref(false);
		const isHovered = ref(false);
		const maxLayoutWidth = ref(400);
		const layoutHeight = ref(48);
		const wrapperRef = ref(null);
		let hoverLeaveTimer = null;
		/** 移出后控件区收起期间的计时器，非空时窗口保持全宽，避免收起动画被裁切截断 */
		let collapseTimer = null;
		/** 与 .controls-wrapper 的 max-width 过渡时长一致 */
		let widthReportRaf = 0;
		let lastReportedWidth = 0;
		/** 给字体亚像素取整和逐字渐变预留空间，避免临界宽度误触发滚动 */
		const measureTargetTextWidth = (element) => {
			const line = element.closest(".lyric-line");
			if (!line) return element.scrollWidth;
			const currentFontSize = Number.parseFloat(getComputedStyle(line).fontSize);
			const targetFontSize = line.dataset.role === "secondary" ? typography.value.fontSize * .82 : typography.value.fontSize;
			if (!Number.isFinite(currentFontSize) || currentFontSize <= 0) return element.scrollWidth;
			return element.scrollWidth * (targetFontSize / currentFontSize);
		};
		/** 测量当前内容的自然宽度，不受已经收窄的窗口反向限制 */
		const reportContentWidth = () => {
			widthReportRaf = 0;
			const wrapper = wrapperRef.value;
			if (!wrapper) return;
			if (isHovered.value || collapseTimer !== null) {
				const targetWidth = Math.ceil(maxLayoutWidth.value);
				if (targetWidth === lastReportedWidth) return;
				lastReportedWidth = targetWidth;
				window.api.taskbarLyric.setContentWidth(targetWidth);
				return;
			}
			const wrapperStyle = getComputedStyle(wrapper);
			const horizontalPadding = Number.parseFloat(wrapperStyle.paddingLeft) + Number.parseFloat(wrapperStyle.paddingRight);
			const coverWidth = config.showCover ? wrapper.querySelector(".cover-wrapper")?.offsetWidth ?? 0 : 0;
			const lyricArea = wrapper.querySelector(".lyric-area");
			const lyricStyle = lyricArea ? getComputedStyle(lyricArea) : null;
			const lyricMargins = lyricStyle ? Number.parseFloat(lyricStyle.marginLeft) + Number.parseFloat(lyricStyle.marginRight) : 0;
			const textElements = wrapper.querySelectorAll(".lyric-line .scroll-content");
			const naturalTextWidth = Math.max(0, ...Array.from(textElements, measureTargetTextWidth));
			const fixedWidth = horizontalPadding + coverWidth + lyricMargins;
			const availableTextWidth = Math.max(0, maxLayoutWidth.value - fixedWidth);
			const preferredTextWidth = naturalTextWidth + LYRIC_WIDTH_GUARD;
			const textWidth = Math.min(preferredTextWidth, availableTextWidth);
			const targetWidth = Math.ceil(Math.min(maxLayoutWidth.value, fixedWidth + textWidth));
			if (targetWidth === lastReportedWidth) return;
			lastReportedWidth = targetWidth;
			window.api.taskbarLyric.setContentWidth(targetWidth);
		};
		const scheduleContentWidthReport = () => {
			if (widthReportRaf) return;
			widthReportRaf = requestAnimationFrame(reportContentWidth);
		};
		const setContentHovered = (hovered) => {
			if (hoverLeaveTimer !== null) {
				window.clearTimeout(hoverLeaveTimer);
				hoverLeaveTimer = null;
			}
			if (collapseTimer !== null) {
				window.clearTimeout(collapseTimer);
				collapseTimer = null;
			}
			if (hovered) {
				isHovered.value = true;
				nextTick(scheduleContentWidthReport);
				return;
			}
			hoverLeaveTimer = window.setTimeout(() => {
				hoverLeaveTimer = null;
				isHovered.value = false;
				collapseTimer = window.setTimeout(() => {
					collapseTimer = null;
					scheduleContentWidthReport();
				}, CONTROLS_COLLAPSE_MS);
			}, 40);
		};
		const { track, lyric, wordTimed, primaryIndex, playing, liked, canLike } = useNowPlayingSync({
			pickIndex: pickPrimaryIndex,
			logTag: "taskbar-lyric"
		});
		const currentLine = computed(() => {
			const idx = primaryIndex.value;
			if (idx < 0) return null;
			return lyric.value[idx] ?? null;
		});
		const hasLyric = computed(() => lyric.value.length > 0 && primaryIndex.value >= 0);
		const titleText = computed(() => track.value?.title ?? "SPlayer Next");
		const artistsText = computed(() => formatArtists(track.value?.artists) || "未知艺术家");
		const effectiveTheme = computed(() => {
			if (config.colorMode === "light") return "light";
			if (config.colorMode === "dark") return "dark";
			if (config.colorMode === "taskbarInverse") return taskbarIsLight.value ? "dark" : "light";
			return taskbarIsLight.value ? "light" : "dark";
		});
		const items = computed(() => {
			if (hasLyric.value) {
				const idx = primaryIndex.value;
				const line = currentLine.value;
				const list = [{
					key: `line-${idx}`,
					role: "primary",
					text: line.words.map((w) => w.word).join(""),
					line
				}];
				if (config.doubleLine) {
					const trans = config.showTranslation ? line.translatedLyric : "";
					if (trans) list.push({
						key: `trans-${idx}`,
						role: "secondary",
						text: trans,
						timingLine: line
					});
					else {
						const next = lyric.value[idx + 1];
						if (next) list.push({
							key: `line-${idx + 1}`,
							role: "secondary",
							text: next.words.map((w) => w.word).join(""),
							line: next
						});
					}
				}
				return list;
			}
			const list = [{
				key: "meta-title",
				role: "primary",
				text: titleText.value
			}];
			if (config.doubleLine) list.push({
				key: "meta-artist",
				role: "secondary",
				text: artistsText.value
			});
			return list;
		});
		const typography = computed(() => {
			const lineUnits = config.doubleLine ? 1.82 : 1;
			const requestedHeight = config.fontSize * 1.4 * lineUnits;
			const verticalInset = Math.min(4, Math.max(1, (layoutHeight.value - requestedHeight) / 2));
			return {
				verticalInset,
				fontSize: Math.min(config.fontSize, (layoutHeight.value - verticalInset * 2) / (1.4 * lineUnits))
			};
		});
		const rootStyle = computed(() => ({
			"--tbl-font-size": `${typography.value.fontSize}px`,
			"--tbl-vertical-inset": `${typography.value.verticalInset}px`,
			"--tbl-control-count": config.showLikeButton ? 4 : 3,
			lineHeight: 1.4,
			fontWeight: config.fontWeight,
			fontFamily: config.fontFamily || void 0
		}));
		const handlePrev = () => window.api.player.dispatch("prev");
		const handleNext = () => window.api.player.dispatch("next");
		const handleTogglePlay = () => window.api.player.dispatch(playing.value ? "pause" : "play");
		const handleToggleLike = () => {
			if (canLike.value) window.api.player.dispatch("like");
		};
		const handleFocusMain = () => {
			window.api.system.focusMainWindow().catch(() => {});
		};
		const unsubscribers = [];
		onMounted(async () => {
			unsubscribers.push(window.api.taskbarLyric.onLayout((data) => {
				anchor.value = data.anchor;
				taskbarIsLight.value = data.isLight;
				maxLayoutWidth.value = data.maxWidth;
				layoutHeight.value = data.height;
				nextTick(scheduleContentWidthReport);
			}), window.api.taskbarLyric.onConfigChange((next) => {
				Object.assign(config, next);
				nextTick(scheduleContentWidthReport);
			}));
			try {
				const saved = await window.api.config.get("taskbarLyric");
				if (saved) Object.assign(config, saved);
				await nextTick();
				scheduleContentWidthReport();
			} catch (error) {
				console.error("[taskbar-lyric] load config failed", error);
			}
		});
		watch(items, () => nextTick(scheduleContentWidthReport));
		watch(() => [
			config.showCover,
			config.showLikeButton,
			config.doubleLine,
			config.fontSize,
			config.fontWeight,
			config.fontFamily
		], () => nextTick(scheduleContentWidthReport));
		onBeforeUnmount(() => {
			if (widthReportRaf) cancelAnimationFrame(widthReportRaf);
			if (hoverLeaveTimer !== null) {
				window.clearTimeout(hoverLeaveTimer);
				hoverLeaveTimer = null;
			}
			if (collapseTimer !== null) window.clearTimeout(collapseTimer);
			for (const off of unsubscribers) off();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "wrapperRef",
				ref: wrapperRef,
				class: "wrapper",
				style: normalizeStyle({ height: `${unref(layoutHeight)}px` }),
				"data-align": unref(anchor),
				onMouseenter: _cache[4] || (_cache[4] = ($event) => setContentHovered(true)),
				onMouseleave: _cache[5] || (_cache[5] = ($event) => setContentHovered(false))
			}, [createBaseVNode("div", {
				class: normalizeClass(["container", {
					"is-hovered": unref(isHovered),
					"shows-background": unref(config).showBackground
				}]),
				"data-theme": unref(effectiveTheme),
				"data-align": unref(anchor),
				style: normalizeStyle(unref(rootStyle)),
				onDblclick: handleFocusMain
			}, [
				unref(config).showCover ? (openBlock(), createElementBlock("div", _hoisted_3, [createBaseVNode("img", {
					class: "cover",
					src: unref(track)?.cover || unref(song_default),
					alt: "",
					draggable: "false",
					onError: _cache[0] || (_cache[0] = ($event) => $event.target.src = unref(song_default))
				}, null, 40, _hoisted_4)])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_5, [createBaseVNode("div", _hoisted_6, [
					createBaseVNode("button", {
						class: "control-btn",
						type: "button",
						onClick: withModifiers(handlePrev, ["stop"]),
						onDblclick: _cache[1] || (_cache[1] = withModifiers(() => {}, ["stop"]))
					}, [createVNode(unref(skip_back_default), { class: "control-icon" })], 32),
					createBaseVNode("button", {
						class: "control-btn",
						type: "button",
						onClick: withModifiers(handleTogglePlay, ["stop"]),
						onDblclick: _cache[2] || (_cache[2] = withModifiers(() => {}, ["stop"]))
					}, [(openBlock(), createBlock(resolveDynamicComponent(unref(playing) ? unref(pause_default) : unref(play_default)), { class: "control-icon" }))], 32),
					createBaseVNode("button", {
						class: "control-btn",
						type: "button",
						onClick: withModifiers(handleNext, ["stop"]),
						onDblclick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
					}, [createVNode(unref(skip_forward_default), { class: "control-icon" })], 32),
					unref(config).showLikeButton ? (openBlock(), createElementBlock("button", {
						key: 0,
						class: normalizeClass(["control-btn", {
							"is-liked": unref(liked),
							"is-disabled": !unref(canLike)
						}]),
						type: "button",
						disabled: !unref(canLike),
						title: unref(liked) ? "取消喜爱" : "喜爱",
						"aria-label": unref(liked) ? "取消喜爱" : "喜爱",
						"aria-pressed": unref(liked),
						onClick: withModifiers(handleToggleLike, ["stop"]),
						onDblclick: _cache[6] || (_cache[6] = withModifiers(() => {}, ["stop"]))
					}, [createBaseVNode("svg", {
						class: "control-icon",
						viewBox: "0 0 24 24",
						width: "1em",
						height: "1em"
					}, [createBaseVNode("path", {
						fill: unref(liked) ? "currentColor" : "none",
						stroke: "currentColor",
						"stroke-linecap": "round",
						"stroke-linejoin": "round",
						"stroke-width": "2",
						d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
					}, null, 8, ["fill"])])], 42, ["disabled", "title", "aria-label", "aria-pressed"])) : createCommentVNode("", true)
				])]),
				createBaseVNode("div", _hoisted_7, [createVNode(TransitionGroup, {
					tag: "div",
					name: "line",
					class: "lyric-column",
					onAfterLeave: scheduleContentWidthReport
				}, {
					default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(items), (item) => {
						return openBlock(), createElementBlock("div", {
							key: item.key,
							class: "lyric-line",
							"data-role": item.role
						}, [createVNode(TaskbarLyricLine_default, {
							line: item.line,
							text: item.text,
							"timing-line": item.timingLine,
							"word-by-word": unref(config).wordByWord && unref(wordTimed) && !!item.line,
							anchor: unref(anchor)
						}, null, 8, [
							"line",
							"text",
							"timing-line",
							"word-by-word",
							"anchor"
						])], 8, _hoisted_8);
					}), 128))]),
					_: 1
				}), createBaseVNode("div", _hoisted_9, [createBaseVNode("div", _hoisted_10, toDisplayString(unref(titleText)), 1), unref(config).doubleLine ? (openBlock(), createElementBlock("div", _hoisted_11, toDisplayString(unref(artistsText)), 1)) : createCommentVNode("", true)])])
			], 46, _hoisted_2)], 44, _hoisted_1);
		};
	}
})).mount("#app");
//#endregion
