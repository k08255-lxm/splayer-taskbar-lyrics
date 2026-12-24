import { settings } from './settings.mjs';

const EMPTY = Object.freeze([]);
const ms = seconds => Math.round(seconds * 1000);
const songKey = song => song && JSON.stringify([song.source, song.id, song.title, song.artist]);
const linesOrEmpty = lines => lines?.length ? lines : EMPTY;

function convertLyrics(lines) {
  let wordTimed = false;
  const lyric = lines.map(line => {
    const words = [];
    for (const word of line.words) {
      if (word.syllables?.length) {
        for (const syllable of word.syllables) {
          const space = syllable.endsWithSpace && !/\s$/u.test(syllable.text) ? ' ' : '';
          words.push({ word: syllable.text + space, startTime: ms(syllable.startTime), endTime: ms(syllable.endTime) });
        }
        if (/\s$/u.test(word.text) && !/\s$/u.test(words.at(-1).word)) words.at(-1).word += ' ';
      } else {
        words.push({ word: word.text, startTime: ms(word.startTime), endTime: ms(word.endTime) });
      }
    }
    const startTime = ms(line.startTime);
    const endTime = ms(line.endTime);
    if (!words.length) words.push({ word: line.fullText, startTime, endTime });
    const first = words.find(w => w.endTime > w.startTime);
    if (first && words.some(w => w.endTime > w.startTime && w.startTime !== first.startTime)) wordTimed = true;
    const translation = line.translation || line.alternateTexts?.find(t => t.role === 'translation')?.text;
    return { words, startTime, endTime, translatedLyric: translation || '' };
  });
  return { lyric, source: { wordTimed } };
}

// Blob URLs for local album art belong to the Folia renderer that created
// them. Pass just the current image to the separate taskbar window.
async function readBlobCover(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error('读取封面失败 ' + response.status);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export default async function activate(folium) {
  if (folium.env.context !== 'main') return;
  const section = folium.registries.settingsSections.register({
    id: 'taskbar', label: { 'zh-CN': '任务栏歌词', en: 'Taskbar lyrics' },
    description: {
      'zh-CN': '悬停歌词可切歌或暂停，双击可回到 Folia。双行模式优先显示译文，没有译文时显示下一句。',
      en: 'Hover for playback controls or double-click to open Folia. The second line shows the translation or the next lyric.',
    },
    settings,
  });
  let stage = null;
  let disposed = false;
  folium.onDispose(() => { disposed = true; });
  folium.registries.stageLayers.register({
    id: 'lyric-clock', slot: 'app.overlay',
    mount(_container, context) {
      stage = context;
      return () => { if (stage === context) stage = null; };
    },
  });

  let key;
  let lastLines;
  let oldSongLines;
  let duration;
  let lastState;
  let lastPosition;
  let lastLiked;
  let lastCanLike;
  let offset = 0;
  let sourceCover;
  let cover = '';
  let coverChanged = false;
  let trackDetails = null;
  let converted = convertLyrics(EMPTY);

  function updateCover(url) {
    if (sourceCover === url) return;
    sourceCover = url;
    cover = url?.startsWith('blob:') ? '' : url || '';
    coverChanged = true;
    if (url?.startsWith('blob:')) {
      readBlobCover(url).then(data => {
        if (!disposed && sourceCover === url) { cover = data; coverChanged = true; }
      }).catch(error => { if (!disposed && sourceCover === url) folium.log.warn(String(error)); });
    }
  }

  function sample({ seek, loaded, initial = false } = {}) {
    // During a cold start Folium loads clients before mounting the player.
    // The next clock tick reads from the host as soon as its actions exist.
    let state;
    try {
      state = folium.playback.getState();
    } catch (error) {
      if (error.message === 'playback-unavailable-in-main-context') return null;
      throw error;
    }
    const song = state.song;
    const nextKey = songKey(song);
    const switched = nextKey !== key;
    const playing = state.state === 'playing';
    const hostLines = linesOrEmpty(folium.lyrics.getLines());
    if (switched) {
      oldSongLines = lastLines;
      lastLines = undefined;
      key = nextKey;
      offset = 0;
      trackDetails = song?.ref ? folium.omni.describeSong(song) : null;
      updateCover(trackDetails?.coverUrl);
    }
    if (loaded && songKey(loaded.song) === key) oldSongLines = undefined;
    // A songChanged event can precede replacement of the old song's lyrics.
    const lines = !song || hostLines === oldSongLines ? EMPTY : hostLines;
    const lyricsChanged = lines !== lastLines;
    if (lyricsChanged) {
      converted = convertLyrics(lines);
      lastLines = lines;
    }

    const position = typeof seek === 'number' ? seek : state.position;
    if (song && stage?.song?.title === song.title && stage.song.artist === song.artist) {
      updateCover(stage.getCoverUrl() || trackDetails?.coverUrl);
      // The host freezes its visual clock while hidden. Retain the last known
      // offset there and keep following the playback clock in the taskbar.
      if (seek === undefined && (!playing || !stage.isPaused())) {
        offset = stage.lyricTime.get() - state.position;
      }
    }
    const liked = Boolean(state.liked);
    const canLike = Boolean(state.canLike);
    const clock = { position: ms(position + offset), playing, state: state.state, liked, canLike, speed: 1, sendTimestamp: Date.now() };
    const full = initial || switched || lyricsChanged || coverChanged || duration !== state.duration;
    const clockChanged = lastState !== state.state || lastPosition !== clock.position || lastLiked !== liked || lastCanLike !== canLike;
    duration = state.duration;
    lastState = state.state;
    lastPosition = clock.position;
    lastLiked = liked;
    lastCanLike = canLike;
    coverChanged = false;
    if (full) {
      const track = song && {
        title: song.title, artists: [{ name: song.artist || '' }], cover, duration: ms(duration) || trackDetails?.durationMs,
      };
      return ['snapshot', { ...clock, track, ...converted, lyricOffsetMs: 0 }];
    }
    if (playing || clockChanged || seek !== undefined) return ['position', clock, seek !== undefined];
    return null;
  }

  const report = error => { if (!disposed) folium.log.error('任务栏歌词同步失败', String(error)); };
  function sync(options) {
    const args = sample(options);
    if (args) folium.rpc.call(...args).catch(report);
  }
  folium.rpc.on('action', action => {
    const method = { prev: 'previous', next: 'next', play: 'play', pause: 'pause', like: 'toggleLike' }[action];
    if (method && typeof folium.playback[method] === 'function') {
      folium.playback[method]();
      if (action === 'like') setTimeout(() => sync(), 80);
    }
  });
  const initial = sample({ initial: true })?.[1] ?? {
    track: null, ...converted, position: 0, playing: false, state: 'stopped', liked: false, canLike: false,
    speed: 1, lyricOffsetMs: 0, sendTimestamp: Date.now(),
  };
  const start = folium.rpc.call('start', section.settings.get(), initial, location.href);
  section.settings.onChange(() => folium.rpc.call('config', section.settings.get()).catch(report));
  folium.events.on('playback.songChanged', () => sync());
  folium.events.on('lyrics.loaded', loaded => sync({ loaded }));
  folium.events.on('playback.seeked', event => sync({ seek: event.position }));
  folium.events.on('playback.stateChanged', () => sync());
  await start;
  if (disposed) return;
  sync();
  folium.every(200, () => sync());
}
