import { Kt as onBeforeUnmount, Xt as onMounted, lr as shallowRef, or as ref, r as clampLastLineEnd } from "./dist-QZzgYYth.js";
//#region windows/shared/composables/useNowPlayingSync.ts
/** 同步偏差阈值 */
var SYNC_DRIFT_THRESHOLD = 300;
/** 提供给逐字高亮的非响应式当前播放时间 */
var currentNowPlayingMs = 0;
var getNowPlayingCurrentMs = () => currentNowPlayingMs;
/**
* 播放状态同步
* 拉取 / 订阅快照、维护播放锚点、RAF 高频更新 currentMs 与 primaryIndex
*/
var useNowPlayingSync = (options) => {
	const { pickIndex, logTag } = options;
	const track = shallowRef(null);
	const lyric = shallowRef([]);
	const wordTimed = ref(false);
	const playing = ref(false);
	const liked = ref(false);
	const canLike = ref(false);
	const primaryIndex = ref(-1);
	let anchorPos = 0;
	let anchorPerf = 0;
	let anchorInitialized = false;
	let rafId = null;
	/** 当前曲目歌词偏移（ms，正值为歌词提前） */
	let lyricOffsetMs = 0;
	/** 当前播放速度倍率，插值时把墙钟时长换算到源时间 */
	let speed = 1;
	const resetAnchor = (positionMs, sendTimestamp) => {
		const ipcDelay = Math.max(0, Date.now() - sendTimestamp);
		anchorPos = positionMs + (playing.value ? ipcDelay * speed : 0);
		anchorPerf = performance.now();
		currentNowPlayingMs = anchorPos + lyricOffsetMs;
		anchorInitialized = true;
	};
	const applySpeed = (nextSpeed) => {
		if (nextSpeed === speed) return;
		if (anchorInitialized && playing.value) {
			anchorPos += (performance.now() - anchorPerf) * speed;
			anchorPerf = performance.now();
		}
		speed = nextSpeed;
	};
	const applyAnchor = (positionMs, sendTimestamp, nextSpeed) => {
		applySpeed(nextSpeed);
		if (!anchorInitialized || !playing.value) {
			resetAnchor(positionMs, sendTimestamp);
			return;
		}
		const candidate = positionMs + Math.max(0, Date.now() - sendTimestamp) * speed;
		const projected = anchorPos + (performance.now() - anchorPerf) * speed;
		if (Math.abs(candidate - projected) > SYNC_DRIFT_THRESHOLD) resetAnchor(positionMs, sendTimestamp);
	};
	/**
	* 应用歌词和播放快照，保留统一解析得到的逐字标记
	* @param snap - 主进程同步的当前播放快照
	*/
	const applySnapshot = (snap) => {
		track.value = snap.track;
		wordTimed.value = snap.source?.wordTimed ?? false;
		const mainLines = snap.lyric.filter((line) => !line.isBG);
		lyric.value = clampLastLineEnd(mainLines, snap.track?.duration);
		playing.value = snap.playing;
		liked.value = !!snap.liked;
		canLike.value = !!snap.canLike;
		speed = snap.speed;
		lyricOffsetMs = snap.lyricOffsetMs;
		primaryIndex.value = -1;
		resetAnchor(snap.position, snap.sendTimestamp);
	};
	const syncOnce = () => {
		currentNowPlayingMs = (playing.value ? anchorPos + (performance.now() - anchorPerf) * speed : anchorPos) + lyricOffsetMs;
		const idx = pickIndex(lyric.value, currentNowPlayingMs);
		if (idx !== primaryIndex.value) primaryIndex.value = idx;
	};
	const tick = () => {
		syncOnce();
		rafId = playing.value ? requestAnimationFrame(tick) : null;
	};
	const kickTick = () => {
		if (rafId !== null) return;
		rafId = requestAnimationFrame(tick);
	};
	const unsubscribers = [];
	onMounted(async () => {
		try {
			const snap = await window.api.nowPlaying.requestSnapshot();
			applySnapshot(snap);
		} catch (error) {
			console.error(`[${logTag}] requestSnapshot failed`, error);
		}
		unsubscribers.push(window.api.nowPlaying.onLyricChange((snap) => {
			applySnapshot(snap);
			kickTick();
		}), window.api.nowPlaying.onPositionSync((data) => {
			playing.value = data.playing;
			if (typeof data.liked === "boolean") liked.value = data.liked;
			if (typeof data.canLike === "boolean") canLike.value = data.canLike;
			applyAnchor(data.position, data.sendTimestamp, data.speed);
			kickTick();
		}), window.api.nowPlaying.onLyricOffsetChange(({ offsetMs }) => {
			lyricOffsetMs = offsetMs;
			syncOnce();
		}));
		kickTick();
	});
	onBeforeUnmount(() => {
		if (rafId !== null) {
			cancelAnimationFrame(rafId);
			rafId = null;
		}
		for (const off of unsubscribers) off();
	});
	return {
		track,
		lyric,
		wordTimed,
		playing,
		liked,
		canLike,
		primaryIndex
	};
};
//#endregion
export { useNowPlayingSync as n, getNowPlayingCurrentMs as t };
