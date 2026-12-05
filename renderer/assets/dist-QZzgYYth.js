//#region node_modules/.pnpm/@vue+shared@3.5.44/node_modules/@vue/shared/dist/shared.esm-bundler.js
/**
* @vue/shared v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function makeMap(str) {
	const map = /* @__PURE__ */ Object.create(null);
	for (const key of str.split(",")) map[key] = 1;
	return (val) => val in map;
}
var EMPTY_OBJ = {};
var EMPTY_ARR = [];
var NOOP = () => {};
var NO = () => false;
var isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && (key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
var isModelListener = (key) => key.startsWith("onUpdate:");
var extend = Object.assign;
var remove = (arr, el) => {
	const i = arr.indexOf(el);
	if (i > -1) arr.splice(i, 1);
};
var hasOwnProperty$1 = Object.prototype.hasOwnProperty;
var hasOwn = (val, key) => hasOwnProperty$1.call(val, key);
var isArray = Array.isArray;
var isMap = (val) => toTypeString(val) === "[object Map]";
var isSet = (val) => toTypeString(val) === "[object Set]";
var isDate = (val) => toTypeString(val) === "[object Date]";
var isRegExp = (val) => toTypeString(val) === "[object RegExp]";
var isFunction = (val) => typeof val === "function";
var isString = (val) => typeof val === "string";
var isSymbol = (val) => typeof val === "symbol";
var isObject = (val) => val !== null && typeof val === "object";
var isPromise = (val) => {
	return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
};
var objectToString = Object.prototype.toString;
var toTypeString = (value) => objectToString.call(value);
var toRawType = (value) => {
	return toTypeString(value).slice(8, -1);
};
var isPlainObject = (val) => toTypeString(val) === "[object Object]";
var isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
var isReservedProp = /* @__PURE__ */ makeMap(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");
var cacheStringFunction = (fn) => {
	const cache = /* @__PURE__ */ Object.create(null);
	return ((str) => {
		return cache[str] || (cache[str] = fn(str));
	});
};
var camelizeRE = /-\w/g;
var camelize = cacheStringFunction((str) => {
	return str.replace(camelizeRE, (c) => c.slice(1).toUpperCase());
});
var hyphenateRE = /\B([A-Z])/g;
var hyphenate = cacheStringFunction((str) => str.replace(hyphenateRE, "-$1").toLowerCase());
var capitalize = cacheStringFunction((str) => {
	return str.charAt(0).toUpperCase() + str.slice(1);
});
var toHandlerKey = cacheStringFunction((str) => {
	return str ? `on${capitalize(str)}` : ``;
});
var hasChanged = (value, oldValue) => !Object.is(value, oldValue);
var invokeArrayFns = (fns, ...arg) => {
	for (let i = 0; i < fns.length; i++) fns[i](...arg);
};
var def = (obj, key, value, writable = false) => {
	Object.defineProperty(obj, key, {
		configurable: true,
		enumerable: false,
		writable,
		value
	});
};
var looseToNumber = (val) => {
	const n = parseFloat(val);
	return isNaN(n) ? val : n;
};
var toNumber = (val) => {
	const n = isString(val) ? Number(val) : NaN;
	return isNaN(n) ? val : n;
};
var _globalThis;
var getGlobalThis = () => {
	return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
};
var isGloballyAllowed = /* @__PURE__ */ makeMap("Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol");
function normalizeStyle(value) {
	if (isArray(value)) {
		const res = {};
		for (let i = 0; i < value.length; i++) {
			const item = value[i];
			const normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
			if (normalized) for (const key in normalized) res[key] = normalized[key];
		}
		return res;
	} else if (isString(value) || isObject(value)) return value;
}
var listDelimiterRE = /;(?![^(]*\))/g;
var propertyDelimiterRE = /:([^]+)/;
var styleCommentRE = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function parseStringStyle(cssText) {
	const ret = {};
	cssText.replace(styleCommentRE, (match) => match.startsWith("/*") ? "" : match).split(listDelimiterRE).forEach((item) => {
		if (item) {
			const tmp = item.split(propertyDelimiterRE);
			tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
		}
	});
	return ret;
}
function normalizeClass(value) {
	let res = "";
	if (isString(value)) res = value;
	else if (isArray(value)) for (let i = 0; i < value.length; i++) {
		const normalized = normalizeClass(value[i]);
		if (normalized) res += normalized + " ";
	}
	else if (isObject(value)) {
		for (const name in value) if (value[name]) res += name + " ";
	}
	return res.trim();
}
function normalizeProps(props) {
	if (!props) return null;
	let { class: klass, style } = props;
	if (klass && !isString(klass)) props.class = normalizeClass(klass);
	if (style) props.style = normalizeStyle(style);
	return props;
}
var isSpecialBooleanAttr = /* @__PURE__ */ makeMap(`itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`);
function includeBooleanAttr(value) {
	return !!value || value === "";
}
function looseCompareArrays(a, b, seen) {
	if (a.length !== b.length) return false;
	let equal = true;
	for (let i = 0; equal && i < a.length; i++) equal = looseEqual(a[i], b[i], seen);
	return equal;
}
function looseCompareCollections(a, b, seen) {
	if (a.size !== b.size) return false;
	const candidates = Array.from(b);
	const matched = new Uint8Array(candidates.length);
	for (const item of a) {
		let index = -1;
		for (let i = 0; i < candidates.length; i++) if (!matched[i] && looseEqual(item, candidates[i], seen)) {
			index = i;
			break;
		}
		if (index < 0) return false;
		matched[index] = 1;
	}
	return true;
}
function looseCompareObjects(a, b, seen) {
	let aValidType = isMap(a);
	let bValidType = isMap(b);
	if (aValidType || bValidType) return aValidType && bValidType ? looseCompareCollections(a, b, seen) : false;
	aValidType = isSet(a);
	bValidType = isSet(b);
	if (aValidType || bValidType) return aValidType && bValidType ? looseCompareCollections(a, b, seen) : false;
	if (Object.keys(a).length !== Object.keys(b).length) return false;
	for (const key in a) {
		const aHasKey = a.hasOwnProperty(key);
		const bHasKey = b.hasOwnProperty(key);
		if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a[key], b[key], seen)) return false;
	}
	return String(a) === String(b);
}
function looseCompareNested(a, b, seen, compare) {
	if (!seen) seen = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	const [seenA, seenB] = seen;
	if (seenA.has(a) || seenB.has(b)) return seenA.get(a) === b && seenB.get(b) === a;
	seenA.set(a, b);
	seenB.set(b, a);
	const equal = compare(a, b, seen);
	seenA.delete(a);
	seenB.delete(b);
	return equal;
}
function looseEqual(a, b, seen) {
	if (a === b) return true;
	let aValidType = isDate(a);
	let bValidType = isDate(b);
	if (aValidType || bValidType) return aValidType && bValidType ? a.getTime() === b.getTime() : false;
	aValidType = isSymbol(a);
	bValidType = isSymbol(b);
	if (aValidType || bValidType) return a === b;
	aValidType = isArray(a);
	bValidType = isArray(b);
	if (aValidType || bValidType) return aValidType && bValidType ? looseCompareNested(a, b, seen, looseCompareArrays) : false;
	aValidType = isObject(a);
	bValidType = isObject(b);
	if (aValidType || bValidType) {
		if (!aValidType || !bValidType) return false;
		return looseCompareNested(a, b, seen, looseCompareObjects);
	}
	return String(a) === String(b);
}
function looseIndexOf(arr, val) {
	return arr.findIndex((item) => looseEqual(item, val));
}
var isRef$1 = (val) => {
	return !!(val && val["__v_isRef"] === true);
};
var toDisplayString = (val) => {
	return isString(val) ? val : val == null ? "" : isArray(val) || isObject(val) && (val.toString === objectToString || !isFunction(val.toString)) ? isRef$1(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val);
};
var replacer = (_key, val) => {
	if (isRef$1(val)) return replacer(_key, val.value);
	else if (isMap(val)) return { [`Map(${val.size})`]: [...val.entries()].reduce((entries, [key, val2], i) => {
		entries[stringifySymbol(key, i) + " =>"] = val2;
		return entries;
	}, {}) };
	else if (isSet(val)) return { [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v)) };
	else if (isSymbol(val)) return stringifySymbol(val);
	else if (isObject(val) && !isArray(val) && !isPlainObject(val)) return String(val);
	return val;
};
var stringifySymbol = (v, i = "") => {
	var _a;
	return isSymbol(v) ? `Symbol(${(_a = v.description) != null ? _a : i})` : v;
};
function normalizeCssVarValue(value) {
	if (value == null) return "initial";
	if (typeof value === "string") return value === "" ? " " : value;
	if (typeof value !== "number" || !Number.isFinite(value)) {}
	return String(value);
}
//#endregion
//#region node_modules/.pnpm/@vue+reactivity@3.5.44/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
/**
* @vue/reactivity v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
var activeEffectScope;
var EffectScope = class {
	constructor(detached = false) {
		this.detached = detached;
		/**
		* @internal
		*/
		this._active = true;
		/**
		* @internal track `on` calls, allow `on` call multiple times
		*/
		this._on = 0;
		/**
		* @internal
		*/
		this.effects = [];
		/**
		* @internal
		*/
		this.cleanups = [];
		this._isPaused = false;
		this._warnOnRun = true;
		this.__v_skip = true;
		if (!detached && activeEffectScope) {
			if (activeEffectScope.active) {
				this.parent = activeEffectScope;
				this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(this) - 1;
			} else {
				this._active = false;
				this._warnOnRun = false;
			}
		}
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = true;
			let i, l;
			if (this.scopes) {
				const scopes = this.scopes.slice();
				for (i = 0, l = scopes.length; i < l; i++) scopes[i].pause();
			}
			for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].pause();
		}
	}
	/**
	* Resumes the effect scope, including all child scopes and effects.
	*/
	resume() {
		if (this._active) {
			if (this._isPaused) {
				this._isPaused = false;
				let i, l;
				if (this.scopes) {
					const scopes = this.scopes.slice();
					for (i = 0, l = scopes.length; i < l; i++) scopes[i].resume();
				}
				const effects = this.effects.slice();
				for (i = 0, l = effects.length; i < l; i++) effects[i].resume();
			}
		}
	}
	run(fn) {
		if (this._active) {
			const currentEffectScope = activeEffectScope;
			try {
				activeEffectScope = this;
				return fn();
			} finally {
				activeEffectScope = currentEffectScope;
			}
		}
	}
	/**
	* This should only be called on non-detached scopes
	* @internal
	*/
	on() {
		if (++this._on === 1) {
			this.prevScope = activeEffectScope;
			activeEffectScope = this;
		}
	}
	/**
	* This should only be called on non-detached scopes
	* @internal
	*/
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (activeEffectScope === this) activeEffectScope = this.prevScope;
			else {
				let current = activeEffectScope;
				while (current) {
					if (current.prevScope === this) {
						current.prevScope = this.prevScope;
						break;
					}
					current = current.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(fromParent) {
		if (this._active) {
			this._active = false;
			let i, l;
			for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].stop();
			this.effects.length = 0;
			for (i = 0, l = this.cleanups.length; i < l; i++) this.cleanups[i]();
			this.cleanups.length = 0;
			if (this.scopes) {
				const scopes = this.scopes.slice();
				for (i = 0, l = scopes.length; i < l; i++) scopes[i].stop(true);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !fromParent) {
				const last = this.parent.scopes.pop();
				if (last && last !== this) {
					this.parent.scopes[this.index] = last;
					last.index = this.index;
				}
			}
			this.parent = void 0;
		}
	}
};
function effectScope(detached) {
	return new EffectScope(detached);
}
function getCurrentScope() {
	return activeEffectScope;
}
function onScopeDispose(fn, failSilently = false) {
	if (activeEffectScope) activeEffectScope.cleanups.push(fn);
}
var activeSub;
var pausedQueueEffects = /* @__PURE__ */ new WeakSet();
var ReactiveEffect = class {
	constructor(fn) {
		this.fn = fn;
		/**
		* @internal
		*/
		this.deps = void 0;
		/**
		* @internal
		*/
		this.depsTail = void 0;
		/**
		* @internal
		*/
		this.flags = 5;
		/**
		* @internal
		*/
		this.next = void 0;
		/**
		* @internal
		*/
		this.cleanup = void 0;
		this.scheduler = void 0;
		if (activeEffectScope) {
			if (activeEffectScope.active) activeEffectScope.effects.push(this);
			else this.flags &= -2;
		}
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		if (this.flags & 64) {
			this.flags &= -65;
			if (pausedQueueEffects.has(this)) {
				pausedQueueEffects.delete(this);
				this.trigger();
			}
		}
	}
	/**
	* @internal
	*/
	notify() {
		if (this.flags & 2 && !(this.flags & 32)) return;
		if (!(this.flags & 8)) batch(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2;
		cleanupEffect(this);
		prepareDeps(this);
		const prevEffect = activeSub;
		const prevShouldTrack = shouldTrack;
		activeSub = this;
		shouldTrack = true;
		try {
			return this.fn();
		} finally {
			cleanupDeps(this);
			activeSub = prevEffect;
			shouldTrack = prevShouldTrack;
			this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let link = this.deps; link; link = link.nextDep) removeSub(link);
			this.deps = this.depsTail = void 0;
			cleanupEffect(this);
			this.onStop && this.onStop();
			this.flags &= -2;
		}
	}
	trigger() {
		if (this.flags & 64) pausedQueueEffects.add(this);
		else if (this.scheduler) this.scheduler();
		else this.runIfDirty();
	}
	/**
	* @internal
	*/
	runIfDirty() {
		if (isDirty(this)) this.run();
	}
	get dirty() {
		return isDirty(this);
	}
};
var batchDepth = 0;
var batchedSub;
var batchedComputed;
function batch(sub, isComputed = false) {
	sub.flags |= 8;
	if (isComputed) {
		sub.next = batchedComputed;
		batchedComputed = sub;
		return;
	}
	sub.next = batchedSub;
	batchedSub = sub;
}
function startBatch() {
	batchDepth++;
}
function endBatch() {
	if (--batchDepth > 0) return;
	if (batchedComputed) {
		let e = batchedComputed;
		batchedComputed = void 0;
		while (e) {
			const next = e.next;
			e.next = void 0;
			e.flags &= -9;
			e = next;
		}
	}
	let error;
	while (batchedSub) {
		let e = batchedSub;
		batchedSub = void 0;
		while (e) {
			const next = e.next;
			e.next = void 0;
			e.flags &= -9;
			if (e.flags & 1) try {
				e.trigger();
			} catch (err) {
				if (!error) error = err;
			}
			e = next;
		}
	}
	if (error) throw error;
}
function prepareDeps(sub) {
	for (let link = sub.deps; link; link = link.nextDep) {
		link.version = -1;
		link.prevActiveLink = link.dep.activeLink;
		link.dep.activeLink = link;
	}
}
function cleanupDeps(sub) {
	let head;
	let tail = sub.depsTail;
	let link = tail;
	while (link) {
		const prev = link.prevDep;
		if (link.version === -1) {
			if (link === tail) tail = prev;
			removeSub(link);
			removeDep(link);
		} else head = link;
		link.dep.activeLink = link.prevActiveLink;
		link.prevActiveLink = void 0;
		link = prev;
	}
	sub.deps = head;
	sub.depsTail = tail;
}
function isDirty(sub) {
	for (let link = sub.deps; link; link = link.nextDep) if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) return true;
	if (sub._dirty) return true;
	return false;
}
function refreshComputed(computed) {
	if (computed.flags & 4 && !(computed.flags & 16)) return;
	computed.flags &= -17;
	if (computed.globalVersion === globalVersion) return;
	computed.globalVersion = globalVersion;
	if (!computed.isSSR && computed.flags & 128 && (!computed.deps && !computed._dirty || !isDirty(computed))) return;
	computed.flags |= 2;
	const dep = computed.dep;
	const prevSub = activeSub;
	const prevShouldTrack = shouldTrack;
	activeSub = computed;
	shouldTrack = true;
	try {
		prepareDeps(computed);
		const value = computed.fn(computed._value);
		if (dep.version === 0 || hasChanged(value, computed._value)) {
			computed.flags |= 128;
			computed._value = value;
			dep.version++;
		}
	} catch (err) {
		dep.version++;
		throw err;
	} finally {
		activeSub = prevSub;
		shouldTrack = prevShouldTrack;
		cleanupDeps(computed);
		computed.flags &= -3;
	}
}
function removeSub(link, soft = false) {
	const { dep, prevSub, nextSub } = link;
	if (prevSub) {
		prevSub.nextSub = nextSub;
		link.prevSub = void 0;
	}
	if (nextSub) {
		nextSub.prevSub = prevSub;
		link.nextSub = void 0;
	}
	if (dep.subs === link) {
		dep.subs = prevSub;
		if (!prevSub && dep.computed) {
			dep.computed.flags &= -5;
			for (let l = dep.computed.deps; l; l = l.nextDep) removeSub(l, true);
		}
	}
	if (!soft && !--dep.sc && dep.map) dep.map.delete(dep.key);
}
function removeDep(link) {
	const { prevDep, nextDep } = link;
	if (prevDep) {
		prevDep.nextDep = nextDep;
		link.prevDep = void 0;
	}
	if (nextDep) {
		nextDep.prevDep = prevDep;
		link.nextDep = void 0;
	}
}
function effect(fn, options) {
	if (fn.effect instanceof ReactiveEffect) fn = fn.effect.fn;
	const e = new ReactiveEffect(fn);
	if (options) extend(e, options);
	try {
		e.run();
	} catch (err) {
		e.stop();
		throw err;
	}
	const runner = e.run.bind(e);
	runner.effect = e;
	return runner;
}
function stop(runner) {
	runner.effect.stop();
}
var shouldTrack = true;
var trackStack = [];
function pauseTracking() {
	trackStack.push(shouldTrack);
	shouldTrack = false;
}
function resetTracking() {
	const last = trackStack.pop();
	shouldTrack = last === void 0 ? true : last;
}
function cleanupEffect(e) {
	const { cleanup } = e;
	e.cleanup = void 0;
	if (cleanup) {
		const prevSub = activeSub;
		activeSub = void 0;
		try {
			cleanup();
		} finally {
			activeSub = prevSub;
		}
	}
}
var globalVersion = 0;
var Link = class {
	constructor(sub, dep) {
		this.sub = sub;
		this.dep = dep;
		this.version = dep.version;
		this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
};
var Dep = class {
	constructor(computed) {
		this.computed = computed;
		this.version = 0;
		/**
		* Link between this dep and the current active effect
		*/
		this.activeLink = void 0;
		/**
		* Doubly linked list representing the subscribing effects (tail)
		*/
		this.subs = void 0;
		/**
		* For object property deps cleanup
		*/
		this.map = void 0;
		this.key = void 0;
		/**
		* Subscriber counter
		*/
		this.sc = 0;
		/**
		* @internal
		*/
		this.__v_skip = true;
	}
	track(debugInfo) {
		if (!activeSub || !shouldTrack || activeSub === this.computed) return;
		let link = this.activeLink;
		if (link === void 0 || link.sub !== activeSub) {
			link = this.activeLink = new Link(activeSub, this);
			if (!activeSub.deps) activeSub.deps = activeSub.depsTail = link;
			else {
				link.prevDep = activeSub.depsTail;
				activeSub.depsTail.nextDep = link;
				activeSub.depsTail = link;
			}
			addSub(link);
		} else if (link.version === -1) {
			link.version = this.version;
			if (link.nextDep) {
				const next = link.nextDep;
				next.prevDep = link.prevDep;
				if (link.prevDep) link.prevDep.nextDep = next;
				link.prevDep = activeSub.depsTail;
				link.nextDep = void 0;
				activeSub.depsTail.nextDep = link;
				activeSub.depsTail = link;
				if (activeSub.deps === link) activeSub.deps = next;
			}
		}
		return link;
	}
	trigger(debugInfo) {
		this.version++;
		globalVersion++;
		this.notify(debugInfo);
	}
	notify(debugInfo) {
		startBatch();
		try {
			for (let link = this.subs; link; link = link.prevSub) if (link.sub.notify()) link.sub.dep.notify();
		} finally {
			endBatch();
		}
	}
};
function addSub(link) {
	link.dep.sc++;
	if (link.sub.flags & 4) {
		const computed = link.dep.computed;
		if (computed && !link.dep.subs) {
			computed.flags |= 20;
			for (let l = computed.deps; l; l = l.nextDep) addSub(l);
		}
		const currentTail = link.dep.subs;
		if (currentTail !== link) {
			link.prevSub = currentTail;
			if (currentTail) currentTail.nextSub = link;
		}
		link.dep.subs = link;
	}
}
var targetMap = /* @__PURE__ */ new WeakMap();
var ITERATE_KEY = /* @__PURE__ */ Symbol("");
var MAP_KEY_ITERATE_KEY = /* @__PURE__ */ Symbol("");
var ARRAY_ITERATE_KEY = /* @__PURE__ */ Symbol("");
function track(target, type, key) {
	if (shouldTrack && activeSub) {
		let depsMap = targetMap.get(target);
		if (!depsMap) targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
		let dep = depsMap.get(key);
		if (!dep) {
			depsMap.set(key, dep = new Dep());
			dep.map = depsMap;
			dep.key = key;
		}
		dep.track();
	}
}
function trigger(target, type, key, newValue, oldValue, oldTarget) {
	const depsMap = targetMap.get(target);
	if (!depsMap) {
		globalVersion++;
		return;
	}
	const run = (dep) => {
		if (dep) dep.trigger();
	};
	startBatch();
	if (type === "clear") depsMap.forEach(run);
	else {
		const targetIsArray = isArray(target);
		const isArrayIndex = targetIsArray && isIntegerKey(key);
		if (targetIsArray && key === "length") {
			const newLength = Number(newValue);
			depsMap.forEach((dep, key2) => {
				if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) run(dep);
			});
		} else {
			if (key !== void 0 || depsMap.has(void 0)) run(depsMap.get(key));
			if (isArrayIndex) run(depsMap.get(ARRAY_ITERATE_KEY));
			switch (type) {
				case "add":
					if (!targetIsArray) {
						run(depsMap.get(ITERATE_KEY));
						if (isMap(target)) run(depsMap.get(MAP_KEY_ITERATE_KEY));
					} else if (isArrayIndex) run(depsMap.get("length"));
					break;
				case "delete":
					if (!targetIsArray) {
						run(depsMap.get(ITERATE_KEY));
						if (isMap(target)) run(depsMap.get(MAP_KEY_ITERATE_KEY));
					}
					break;
				case "set": if (isMap(target)) run(depsMap.get(ITERATE_KEY));
			}
		}
	}
	endBatch();
}
function getDepFromReactive(object, key) {
	const depMap = targetMap.get(object);
	return depMap && depMap.get(key);
}
function reactiveReadArray(array) {
	const raw = /* @__PURE__ */ toRaw(array);
	if (raw === array) return raw;
	track(raw, "iterate", ARRAY_ITERATE_KEY);
	if (/* @__PURE__ */ isShallow(array)) return raw;
	if (!/* @__PURE__ */ isReadonly(array)) return raw.map(toReactive);
	return /* @__PURE__ */ isReactive(array) ? raw.map((item) => toReadonly(toReactive(item))) : raw.map(toReadonly);
}
function shallowReadArray(arr) {
	track(arr = /* @__PURE__ */ toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
	return arr;
}
function toWrapped(target, item) {
	if (/* @__PURE__ */ isReadonly(target)) return /* @__PURE__ */ isReactive(target) ? toReadonly(toReactive(item)) : toReadonly(item);
	return toReactive(item);
}
var arrayInstrumentations = {
	__proto__: null,
	[Symbol.iterator]() {
		return iterator(this, Symbol.iterator, (item) => toWrapped(this, item));
	},
	concat(...args) {
		return reactiveReadArray(this).concat(...args.map((x) => isArray(x) ? reactiveReadArray(x) : x));
	},
	entries() {
		return iterator(this, "entries", (value) => {
			value[1] = toWrapped(this, value[1]);
			return value;
		});
	},
	every(fn, thisArg) {
		return apply(this, "every", fn, thisArg, void 0, arguments);
	},
	filter(fn, thisArg) {
		return apply(this, "filter", fn, thisArg, (v) => v.map((item) => toWrapped(this, item)), arguments);
	},
	find(fn, thisArg) {
		return apply(this, "find", fn, thisArg, (item) => toWrapped(this, item), arguments);
	},
	findIndex(fn, thisArg) {
		return apply(this, "findIndex", fn, thisArg, void 0, arguments);
	},
	findLast(fn, thisArg) {
		return apply(this, "findLast", fn, thisArg, (item) => toWrapped(this, item), arguments);
	},
	findLastIndex(fn, thisArg) {
		return apply(this, "findLastIndex", fn, thisArg, void 0, arguments);
	},
	forEach(fn, thisArg) {
		return apply(this, "forEach", fn, thisArg, void 0, arguments);
	},
	includes(...args) {
		return searchProxy(this, "includes", args);
	},
	indexOf(...args) {
		return searchProxy(this, "indexOf", args);
	},
	join(separator) {
		return reactiveReadArray(this).join(separator);
	},
	lastIndexOf(...args) {
		return searchProxy(this, "lastIndexOf", args);
	},
	map(fn, thisArg) {
		return apply(this, "map", fn, thisArg, void 0, arguments);
	},
	pop() {
		return noTracking(this, "pop");
	},
	push(...args) {
		return noTracking(this, "push", args);
	},
	reduce(fn, ...args) {
		return reduce(this, "reduce", fn, args);
	},
	reduceRight(fn, ...args) {
		return reduce(this, "reduceRight", fn, args);
	},
	shift() {
		return noTracking(this, "shift");
	},
	some(fn, thisArg) {
		return apply(this, "some", fn, thisArg, void 0, arguments);
	},
	splice(...args) {
		return noTracking(this, "splice", args);
	},
	toReversed() {
		return reactiveReadArray(this).toReversed();
	},
	toSorted(comparer) {
		return reactiveReadArray(this).toSorted(comparer);
	},
	toSpliced(...args) {
		return reactiveReadArray(this).toSpliced(...args);
	},
	unshift(...args) {
		return noTracking(this, "unshift", args);
	},
	values() {
		return iterator(this, "values", (item) => toWrapped(this, item));
	}
};
function iterator(self, method, wrapValue) {
	const arr = shallowReadArray(self);
	const methodFn = arr[method];
	const iter = methodFn.call(arr);
	if (arr !== self && !/* @__PURE__ */ isShallow(self)) {
		if (iter[Symbol.toStringTag] === "Array Iterator") {
			const wrapped = Object.create(Object.getPrototypeOf(iter));
			wrapped.next = () => wrapResult(iter.next(), wrapValue);
			if (methodFn !== arrayProto[method]) Object.defineProperties(wrapped, {
				return: { get() {
					const fn = iter.return;
					return typeof fn === "function" ? fn.bind(iter) : fn;
				} },
				throw: { get() {
					const fn = iter.throw;
					return typeof fn === "function" ? fn.bind(iter) : fn;
				} }
			});
			return wrapped;
		}
		iter._next = iter.next;
		iter.next = () => wrapResult(iter._next(), wrapValue);
	}
	return iter;
}
function wrapResult(result, wrapValue) {
	if (!result.done) result.value = wrapValue(result.value);
	return result;
}
var arrayProto = Array.prototype;
function apply(self, method, fn, thisArg, wrappedRetFn, args) {
	const arr = shallowReadArray(self);
	const needsWrap = arr !== self && !/* @__PURE__ */ isShallow(self);
	const methodFn = arr[method];
	if (methodFn !== arrayProto[method]) {
		const result2 = methodFn.apply(self, args);
		return needsWrap ? toReactive(result2) : result2;
	}
	let wrappedFn = fn;
	if (arr !== self) {
		if (needsWrap) wrappedFn = function(item, index) {
			return fn.call(this, toWrapped(self, item), index, self);
		};
		else if (fn.length > 2) wrappedFn = function(item, index) {
			return fn.call(this, item, index, self);
		};
	}
	const result = methodFn.call(arr, wrappedFn, thisArg);
	return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
}
function reduce(self, method, fn, args) {
	const arr = shallowReadArray(self);
	const needsWrap = arr !== self && !/* @__PURE__ */ isShallow(self);
	let wrappedFn = fn;
	let wrapInitialAccumulator = false;
	if (arr !== self) {
		if (needsWrap) {
			wrapInitialAccumulator = args.length === 0;
			wrappedFn = function(acc, item, index) {
				if (wrapInitialAccumulator) {
					wrapInitialAccumulator = false;
					acc = toWrapped(self, acc);
				}
				return fn.call(this, acc, toWrapped(self, item), index, self);
			};
		} else if (fn.length > 3) wrappedFn = function(acc, item, index) {
			return fn.call(this, acc, item, index, self);
		};
	}
	const result = arr[method](wrappedFn, ...args);
	return wrapInitialAccumulator ? toWrapped(self, result) : result;
}
function searchProxy(self, method, args) {
	const arr = /* @__PURE__ */ toRaw(self);
	track(arr, "iterate", ARRAY_ITERATE_KEY);
	const res = arr[method](...args);
	if ((res === -1 || res === false) && /* @__PURE__ */ isProxy(args[0])) {
		args[0] = /* @__PURE__ */ toRaw(args[0]);
		return arr[method](...args);
	}
	return res;
}
function noTracking(self, method, args = []) {
	pauseTracking();
	startBatch();
	const res = (/* @__PURE__ */ toRaw(self))[method].apply(self, args);
	endBatch();
	resetTracking();
	return res;
}
var isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
var builtInSymbols = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol));
function hasOwnProperty(key) {
	if (!isSymbol(key)) key = String(key);
	const obj = /* @__PURE__ */ toRaw(this);
	track(obj, "has", key);
	return obj.hasOwnProperty(key);
}
var BaseReactiveHandler = class {
	constructor(_isReadonly = false, _isShallow = false) {
		this._isReadonly = _isReadonly;
		this._isShallow = _isShallow;
	}
	get(target, key, receiver) {
		if (key === "__v_skip") return target["__v_skip"];
		const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
		if (key === "__v_isReactive") return !isReadonly2;
		else if (key === "__v_isReadonly") return isReadonly2;
		else if (key === "__v_isShallow") return isShallow2;
		else if (key === "__v_raw") {
			if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) return target;
			return;
		}
		const targetIsArray = isArray(target);
		if (!isReadonly2) {
			let fn;
			if (targetIsArray && (fn = arrayInstrumentations[key])) return fn;
			if (key === "hasOwnProperty") return hasOwnProperty;
		}
		const res = Reflect.get(target, key, /* @__PURE__ */ isRef(target) ? target : receiver);
		if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) return res;
		if (!isReadonly2) track(target, "get", key);
		if (isShallow2) return res;
		if (/* @__PURE__ */ isRef(res)) {
			const value = targetIsArray && isIntegerKey(key) ? res : res.value;
			return isReadonly2 && isObject(value) ? /* @__PURE__ */ readonly(value) : value;
		}
		if (isObject(res)) return isReadonly2 ? /* @__PURE__ */ readonly(res) : /* @__PURE__ */ reactive(res);
		return res;
	}
};
var MutableReactiveHandler = class extends BaseReactiveHandler {
	constructor(isShallow2 = false) {
		super(false, isShallow2);
	}
	set(target, key, value, receiver) {
		let oldValue = target[key];
		const isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
		if (!this._isShallow) {
			const isOldValueReadonly = /* @__PURE__ */ isReadonly(oldValue);
			if (!/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
				oldValue = /* @__PURE__ */ toRaw(oldValue);
				value = /* @__PURE__ */ toRaw(value);
			}
			if (!isArrayWithIntegerKey && /* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
				if (isOldValueReadonly) return true;
				else {
					oldValue.value = value;
					return true;
				}
			}
		}
		const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
		const result = Reflect.set(target, key, value, /* @__PURE__ */ isRef(target) ? target : receiver);
		if (target === /* @__PURE__ */ toRaw(receiver) && result) {
			if (!hadKey) trigger(target, "add", key, value);
			else if (hasChanged(value, oldValue)) trigger(target, "set", key, value, oldValue);
		}
		return result;
	}
	deleteProperty(target, key) {
		const hadKey = hasOwn(target, key);
		const oldValue = target[key];
		const result = Reflect.deleteProperty(target, key);
		if (result && hadKey) trigger(target, "delete", key, void 0, oldValue);
		return result;
	}
	has(target, key) {
		const result = Reflect.has(target, key);
		if (!isSymbol(key) || !builtInSymbols.has(key)) track(target, "has", key);
		return result;
	}
	ownKeys(target) {
		track(target, "iterate", isArray(target) ? "length" : ITERATE_KEY);
		return Reflect.ownKeys(target);
	}
};
var ReadonlyReactiveHandler = class extends BaseReactiveHandler {
	constructor(isShallow2 = false) {
		super(true, isShallow2);
	}
	set(target, key) {
		return true;
	}
	deleteProperty(target, key) {
		return true;
	}
};
var mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
var readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
var shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(true);
var shallowReadonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler(true);
var toShallow = (value) => value;
var getProto = (v) => Reflect.getPrototypeOf(v);
function createIterableMethod(method, isReadonly2, isShallow2) {
	return function(...args) {
		const target = this["__v_raw"];
		const rawTarget = /* @__PURE__ */ toRaw(target);
		const targetIsMap = isMap(rawTarget);
		const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
		const isKeyOnly = method === "keys" && targetIsMap;
		const innerIterator = target[method](...args);
		const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
		!isReadonly2 && track(rawTarget, "iterate", isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY);
		return extend(Object.create(innerIterator), { next() {
			const { value, done } = innerIterator.next();
			return done ? {
				value,
				done
			} : {
				value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
				done
			};
		} });
	};
}
function createReadonlyMethod(type) {
	return function(...args) {
		return type === "delete" ? false : type === "clear" ? void 0 : this;
	};
}
function createInstrumentations(readonly, shallow) {
	const instrumentations = {
		get(key) {
			const target = this["__v_raw"];
			const rawTarget = /* @__PURE__ */ toRaw(target);
			const rawKey = /* @__PURE__ */ toRaw(key);
			if (!readonly) {
				if (hasChanged(key, rawKey)) track(rawTarget, "get", key);
				track(rawTarget, "get", rawKey);
			}
			const { has } = getProto(rawTarget);
			const wrap = shallow ? toShallow : readonly ? toReadonly : toReactive;
			if (has.call(rawTarget, key)) return wrap(target.get(key));
			else if (has.call(rawTarget, rawKey)) return wrap(target.get(rawKey));
			else if (target !== rawTarget) target.get(key);
		},
		get size() {
			const target = this["__v_raw"];
			!readonly && track(/* @__PURE__ */ toRaw(target), "iterate", ITERATE_KEY);
			return target.size;
		},
		has(key) {
			const target = this["__v_raw"];
			const rawTarget = /* @__PURE__ */ toRaw(target);
			const rawKey = /* @__PURE__ */ toRaw(key);
			if (!readonly) {
				if (hasChanged(key, rawKey)) track(rawTarget, "has", key);
				track(rawTarget, "has", rawKey);
			}
			return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
		},
		forEach(callback, thisArg) {
			const observed = this;
			const target = observed["__v_raw"];
			const rawTarget = /* @__PURE__ */ toRaw(target);
			const wrap = shallow ? toShallow : readonly ? toReadonly : toReactive;
			!readonly && track(rawTarget, "iterate", ITERATE_KEY);
			return target.forEach((value, key) => {
				return callback.call(thisArg, wrap(value), wrap(key), observed);
			});
		}
	};
	extend(instrumentations, readonly ? {
		add: createReadonlyMethod("add"),
		set: createReadonlyMethod("set"),
		delete: createReadonlyMethod("delete"),
		clear: createReadonlyMethod("clear")
	} : {
		add(value) {
			const target = /* @__PURE__ */ toRaw(this);
			const proto = getProto(target);
			const rawValue = /* @__PURE__ */ toRaw(value);
			const valueToAdd = !shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value) ? rawValue : value;
			if (!(proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue))) {
				target.add(valueToAdd);
				trigger(target, "add", valueToAdd, valueToAdd);
			}
			return this;
		},
		set(key, value) {
			if (!shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) value = /* @__PURE__ */ toRaw(value);
			const target = /* @__PURE__ */ toRaw(this);
			const { has, get } = getProto(target);
			let hadKey = has.call(target, key);
			if (!hadKey) {
				key = /* @__PURE__ */ toRaw(key);
				hadKey = has.call(target, key);
			}
			const oldValue = get.call(target, key);
			target.set(key, value);
			if (!hadKey) trigger(target, "add", key, value);
			else if (hasChanged(value, oldValue)) trigger(target, "set", key, value, oldValue);
			return this;
		},
		delete(key) {
			const target = /* @__PURE__ */ toRaw(this);
			const { has, get } = getProto(target);
			let hadKey = has.call(target, key);
			if (!hadKey) {
				key = /* @__PURE__ */ toRaw(key);
				hadKey = has.call(target, key);
			}
			const oldValue = get ? get.call(target, key) : void 0;
			const result = target.delete(key);
			if (hadKey) trigger(target, "delete", key, void 0, oldValue);
			return result;
		},
		clear() {
			const target = /* @__PURE__ */ toRaw(this);
			const hadItems = target.size !== 0;
			const oldTarget = void 0;
			const result = target.clear();
			if (hadItems) trigger(target, "clear", void 0, void 0, oldTarget);
			return result;
		}
	});
	[
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((method) => {
		instrumentations[method] = createIterableMethod(method, readonly, shallow);
	});
	return instrumentations;
}
function createInstrumentationGetter(isReadonly2, shallow) {
	const instrumentations = createInstrumentations(isReadonly2, shallow);
	return (target, key, receiver) => {
		if (key === "__v_isReactive") return !isReadonly2;
		else if (key === "__v_isReadonly") return isReadonly2;
		else if (key === "__v_isShallow") return shallow;
		else if (key === "__v_raw") return target;
		return Reflect.get(hasOwn(instrumentations, key) && key in target ? instrumentations : target, key, receiver);
	};
}
var mutableCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(false, false) };
var shallowCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(false, true) };
var readonlyCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(true, false) };
var shallowReadonlyCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(true, true) };
var reactiveMap = /* @__PURE__ */ new WeakMap();
var shallowReactiveMap = /* @__PURE__ */ new WeakMap();
var readonlyMap = /* @__PURE__ */ new WeakMap();
var shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
function targetTypeMap(rawType) {
	switch (rawType) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function reactive(target) {
	if (/* @__PURE__ */ isReadonly(target)) return target;
	return createReactiveObject(target, false, mutableHandlers, mutableCollectionHandlers, reactiveMap);
}
// @__NO_SIDE_EFFECTS__
function shallowReactive(target) {
	return createReactiveObject(target, false, shallowReactiveHandlers, shallowCollectionHandlers, shallowReactiveMap);
}
// @__NO_SIDE_EFFECTS__
function readonly(target) {
	return createReactiveObject(target, true, readonlyHandlers, readonlyCollectionHandlers, readonlyMap);
}
// @__NO_SIDE_EFFECTS__
function shallowReadonly(target) {
	return createReactiveObject(target, true, shallowReadonlyHandlers, shallowReadonlyCollectionHandlers, shallowReadonlyMap);
}
function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
	if (!isObject(target)) return target;
	if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) return target;
	if (target["__v_skip"] || !Object.isExtensible(target)) return target;
	const existingProxy = proxyMap.get(target);
	if (existingProxy) return existingProxy;
	const targetType = targetTypeMap(toRawType(target));
	if (targetType === 0) return target;
	const proxy = new Proxy(target, targetType === 2 ? collectionHandlers : baseHandlers);
	proxyMap.set(target, proxy);
	return proxy;
}
// @__NO_SIDE_EFFECTS__
function isReactive(value) {
	if (/* @__PURE__ */ isReadonly(value)) return /* @__PURE__ */ isReactive(value["__v_raw"]);
	return !!(value && value["__v_isReactive"]);
}
// @__NO_SIDE_EFFECTS__
function isReadonly(value) {
	return !!(value && value["__v_isReadonly"]);
}
// @__NO_SIDE_EFFECTS__
function isShallow(value) {
	return !!(value && value["__v_isShallow"]);
}
// @__NO_SIDE_EFFECTS__
function isProxy(value) {
	return value ? !!value["__v_raw"] : false;
}
// @__NO_SIDE_EFFECTS__
function toRaw(observed) {
	const raw = observed && observed["__v_raw"];
	return raw ? /* @__PURE__ */ toRaw(raw) : observed;
}
function markRaw(value) {
	if (!hasOwn(value, "__v_skip") && Object.isExtensible(value)) def(value, "__v_skip", true);
	return value;
}
var toReactive = (value) => isObject(value) ? /* @__PURE__ */ reactive(value) : value;
var toReadonly = (value) => isObject(value) ? /* @__PURE__ */ readonly(value) : value;
// @__NO_SIDE_EFFECTS__
function isRef(r) {
	return r ? r["__v_isRef"] === true : false;
}
// @__NO_SIDE_EFFECTS__
function ref(value) {
	return createRef(value, false);
}
// @__NO_SIDE_EFFECTS__
function shallowRef(value) {
	return createRef(value, true);
}
function createRef(rawValue, shallow) {
	if (/* @__PURE__ */ isRef(rawValue)) return rawValue;
	return new RefImpl(rawValue, shallow);
}
var RefImpl = class {
	constructor(value, isShallow2) {
		this.dep = new Dep();
		this["__v_isRef"] = true;
		this["__v_isShallow"] = false;
		this._rawValue = isShallow2 ? value : /* @__PURE__ */ toRaw(value);
		this._value = isShallow2 ? value : toReactive(value);
		this["__v_isShallow"] = isShallow2;
	}
	get value() {
		this.dep.track();
		return this._value;
	}
	set value(newValue) {
		const oldValue = this._rawValue;
		const useDirectValue = this["__v_isShallow"] || /* @__PURE__ */ isShallow(newValue) || /* @__PURE__ */ isReadonly(newValue);
		newValue = useDirectValue ? newValue : /* @__PURE__ */ toRaw(newValue);
		if (hasChanged(newValue, oldValue)) {
			this._rawValue = newValue;
			this._value = useDirectValue ? newValue : toReactive(newValue);
			this.dep.trigger();
		}
	}
};
function triggerRef(ref2) {
	if (ref2.dep) ref2.dep.trigger();
}
function unref(ref2) {
	return /* @__PURE__ */ isRef(ref2) ? ref2.value : ref2;
}
function toValue(source) {
	return isFunction(source) ? source() : unref(source);
}
var shallowUnwrapHandlers = {
	get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
	set: (target, key, value, receiver) => {
		const oldValue = target[key];
		if (/* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
			oldValue.value = value;
			return true;
		} else return Reflect.set(target, key, value, receiver);
	}
};
function proxyRefs(objectWithRefs) {
	return /* @__PURE__ */ isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
}
var CustomRefImpl = class {
	constructor(factory) {
		this["__v_isRef"] = true;
		this._value = void 0;
		const dep = this.dep = new Dep();
		const { get, set } = factory(dep.track.bind(dep), dep.trigger.bind(dep));
		this._get = get;
		this._set = set;
	}
	get value() {
		return this._value = this._get();
	}
	set value(newVal) {
		this._set(newVal);
	}
};
function customRef(factory) {
	return new CustomRefImpl(factory);
}
// @__NO_SIDE_EFFECTS__
function toRefs(object) {
	const ret = isArray(object) ? new Array(object.length) : {};
	for (const key in object) ret[key] = propertyToRef(object, key);
	return ret;
}
var ObjectRefImpl = class {
	constructor(_object, key, _defaultValue) {
		this._object = _object;
		this._defaultValue = _defaultValue;
		this["__v_isRef"] = true;
		this._value = void 0;
		this._key = isSymbol(key) ? key : String(key);
		this._raw = /* @__PURE__ */ toRaw(_object);
		let shallow = true;
		let obj = _object;
		if (!isArray(_object) || isSymbol(this._key) || !isIntegerKey(this._key)) do
			shallow = !/* @__PURE__ */ isProxy(obj) || /* @__PURE__ */ isShallow(obj);
		while (shallow && (obj = obj["__v_raw"]));
		this._shallow = shallow;
	}
	get value() {
		let val = this._object[this._key];
		if (this._shallow) val = unref(val);
		return this._value = val === void 0 ? this._defaultValue : val;
	}
	set value(newVal) {
		if (this._shallow && /* @__PURE__ */ isRef(this._raw[this._key])) {
			const nestedRef = this._object[this._key];
			if (/* @__PURE__ */ isRef(nestedRef)) {
				nestedRef.value = newVal;
				return;
			}
		}
		this._object[this._key] = newVal;
	}
	get dep() {
		return getDepFromReactive(this._raw, this._key);
	}
};
var GetterRefImpl = class {
	constructor(_getter) {
		this._getter = _getter;
		this["__v_isRef"] = true;
		this["__v_isReadonly"] = true;
		this._value = void 0;
	}
	get value() {
		return this._value = this._getter();
	}
};
// @__NO_SIDE_EFFECTS__
function toRef(source, key, defaultValue) {
	if (/* @__PURE__ */ isRef(source)) return source;
	else if (isFunction(source)) return new GetterRefImpl(source);
	else if (isObject(source) && arguments.length > 1) return propertyToRef(source, key, defaultValue);
	else return /* @__PURE__ */ ref(source);
}
function propertyToRef(source, key, defaultValue) {
	return new ObjectRefImpl(source, key, defaultValue);
}
var ComputedRefImpl = class {
	constructor(fn, setter, isSSR) {
		this.fn = fn;
		this.setter = setter;
		/**
		* @internal
		*/
		this._value = void 0;
		/**
		* @internal
		*/
		this.dep = new Dep(this);
		/**
		* @internal
		*/
		this.__v_isRef = true;
		/**
		* @internal
		*/
		this.deps = void 0;
		/**
		* @internal
		*/
		this.depsTail = void 0;
		/**
		* @internal
		*/
		this.flags = 16;
		/**
		* @internal
		*/
		this.globalVersion = globalVersion - 1;
		/**
		* @internal
		*/
		this.next = void 0;
		this.effect = this;
		this["__v_isReadonly"] = !setter;
		this.isSSR = isSSR;
	}
	/**
	* @internal
	*/
	notify() {
		this.flags |= 16;
		if (!(this.flags & 8) && activeSub !== this) {
			batch(this, true);
			return true;
		}
	}
	get value() {
		const link = this.dep.track();
		refreshComputed(this);
		if (link) link.version = this.dep.version;
		return this._value;
	}
	set value(newValue) {
		if (this.setter) this.setter(newValue);
	}
};
// @__NO_SIDE_EFFECTS__
function computed$1(getterOrOptions, debugOptions, isSSR = false) {
	let getter;
	let setter;
	if (isFunction(getterOrOptions)) getter = getterOrOptions;
	else {
		getter = getterOrOptions.get;
		setter = getterOrOptions.set;
	}
	return new ComputedRefImpl(getter, setter, isSSR);
}
var TrackOpTypes = {
	"GET": "get",
	"HAS": "has",
	"ITERATE": "iterate"
};
var TriggerOpTypes = {
	"SET": "set",
	"ADD": "add",
	"DELETE": "delete",
	"CLEAR": "clear"
};
var INITIAL_WATCHER_VALUE = {};
var cleanupMap = /* @__PURE__ */ new WeakMap();
var activeWatcher = void 0;
function getCurrentWatcher() {
	return activeWatcher;
}
function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
	if (owner) {
		let cleanups = cleanupMap.get(owner);
		if (!cleanups) cleanupMap.set(owner, cleanups = []);
		cleanups.push(cleanupFn);
	}
}
function watch$1(source, cb, options = EMPTY_OBJ) {
	const { immediate, deep, once, scheduler, augmentJob, call } = options;
	const reactiveGetter = (source2) => {
		if (deep) return source2;
		if (/* @__PURE__ */ isShallow(source2) || deep === false || deep === 0) return traverse(source2, 1);
		return traverse(source2);
	};
	let effect;
	let getter;
	let cleanup;
	let boundCleanup;
	let forceTrigger = false;
	let isMultiSource = false;
	if (/* @__PURE__ */ isRef(source)) {
		getter = () => source.value;
		forceTrigger = /* @__PURE__ */ isShallow(source);
	} else if (/* @__PURE__ */ isReactive(source)) {
		getter = () => reactiveGetter(source);
		forceTrigger = true;
	} else if (isArray(source)) {
		isMultiSource = true;
		forceTrigger = source.some((s) => /* @__PURE__ */ isReactive(s) || /* @__PURE__ */ isShallow(s));
		getter = () => source.map((s) => {
			if (/* @__PURE__ */ isRef(s)) return s.value;
			else if (/* @__PURE__ */ isReactive(s)) return reactiveGetter(s);
			else if (isFunction(s)) return call ? call(s, 2) : s();
		});
	} else if (isFunction(source)) {
		if (cb) getter = call ? () => call(source, 2) : source;
		else getter = () => {
			if (cleanup) {
				pauseTracking();
				try {
					cleanup();
				} finally {
					resetTracking();
				}
			}
			const currentEffect = activeWatcher;
			activeWatcher = effect;
			try {
				return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
			} finally {
				activeWatcher = currentEffect;
			}
		};
	} else getter = NOOP;
	if (cb && deep) {
		const baseGetter = getter;
		const depth = deep === true ? Infinity : deep;
		getter = () => traverse(baseGetter(), depth);
	}
	const scope = getCurrentScope();
	const watchHandle = () => {
		effect.stop();
		if (scope && scope.active) remove(scope.effects, effect);
	};
	if (once && cb) {
		const _cb = cb;
		cb = (...args) => {
			try {
				return _cb(...args);
			} finally {
				watchHandle();
			}
		};
	}
	let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
	const job = (immediateFirstRun) => {
		if (!(effect.flags & 1) || !effect.dirty && !immediateFirstRun) return;
		if (cb) {
			const newValue = effect.run();
			if (immediateFirstRun || deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
				const currentWatcher = activeWatcher;
				pauseTracking();
				try {
					if (cleanup) cleanup();
					activeWatcher = effect;
					const args = [
						newValue,
						oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
						boundCleanup
					];
					oldValue = newValue;
					call ? call(cb, 3, args) : cb(...args);
				} finally {
					activeWatcher = currentWatcher;
					resetTracking();
				}
			}
		} else effect.run();
	};
	if (augmentJob) augmentJob(job);
	effect = new ReactiveEffect(getter);
	effect.scheduler = scheduler ? () => scheduler(job, false) : job;
	boundCleanup = (fn) => onWatcherCleanup(fn, false, effect);
	cleanup = effect.onStop = () => {
		const cleanups = cleanupMap.get(effect);
		if (cleanups) {
			if (call) call(cleanups, 4);
			else for (const cleanup2 of cleanups) cleanup2();
			cleanupMap.delete(effect);
		}
	};
	if (cb) {
		if (immediate) job(true);
		else oldValue = effect.run();
	} else if (scheduler) scheduler(job.bind(null, true), true);
	else effect.run();
	watchHandle.pause = effect.pause.bind(effect);
	watchHandle.resume = effect.resume.bind(effect);
	watchHandle.stop = watchHandle;
	return watchHandle;
}
function traverse(value, depth = Infinity, seen) {
	if (depth <= 0 || !isObject(value) || value["__v_skip"]) return value;
	seen = seen || /* @__PURE__ */ new Map();
	if ((seen.get(value) || 0) >= depth) return value;
	seen.set(value, depth);
	depth--;
	if (/* @__PURE__ */ isRef(value)) traverse(value.value, depth, seen);
	else if (isArray(value)) for (let i = 0; i < value.length; i++) traverse(value[i], depth, seen);
	else if (isSet(value) || isMap(value)) value.forEach((v) => {
		traverse(v, depth, seen);
	});
	else if (isPlainObject(value)) {
		for (const key in value) traverse(value[key], depth, seen);
		for (const key of Object.getOwnPropertySymbols(value)) if (Object.prototype.propertyIsEnumerable.call(value, key)) traverse(value[key], depth, seen);
	}
	return value;
}
//#endregion
//#region node_modules/.pnpm/@vue+runtime-core@3.5.44/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
/**
* @vue/runtime-core v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
var stack = [];
function pushWarningContext(vnode) {
	stack.push(vnode);
}
function popWarningContext() {
	stack.pop();
}
function assertNumber(val, type) {}
var ErrorCodes = {
	"SETUP_FUNCTION": 0,
	"0": "SETUP_FUNCTION",
	"RENDER_FUNCTION": 1,
	"1": "RENDER_FUNCTION",
	"NATIVE_EVENT_HANDLER": 5,
	"5": "NATIVE_EVENT_HANDLER",
	"COMPONENT_EVENT_HANDLER": 6,
	"6": "COMPONENT_EVENT_HANDLER",
	"VNODE_HOOK": 7,
	"7": "VNODE_HOOK",
	"DIRECTIVE_HOOK": 8,
	"8": "DIRECTIVE_HOOK",
	"TRANSITION_HOOK": 9,
	"9": "TRANSITION_HOOK",
	"APP_ERROR_HANDLER": 10,
	"10": "APP_ERROR_HANDLER",
	"APP_WARN_HANDLER": 11,
	"11": "APP_WARN_HANDLER",
	"FUNCTION_REF": 12,
	"12": "FUNCTION_REF",
	"ASYNC_COMPONENT_LOADER": 13,
	"13": "ASYNC_COMPONENT_LOADER",
	"SCHEDULER": 14,
	"14": "SCHEDULER",
	"COMPONENT_UPDATE": 15,
	"15": "COMPONENT_UPDATE",
	"APP_UNMOUNT_CLEANUP": 16,
	"16": "APP_UNMOUNT_CLEANUP"
};
var ErrorTypeStrings$1 = {
	["sp"]: "serverPrefetch hook",
	["bc"]: "beforeCreate hook",
	["c"]: "created hook",
	["bm"]: "beforeMount hook",
	["m"]: "mounted hook",
	["bu"]: "beforeUpdate hook",
	["u"]: "updated",
	["bum"]: "beforeUnmount hook",
	["um"]: "unmounted hook",
	["a"]: "activated hook",
	["da"]: "deactivated hook",
	["ec"]: "errorCaptured hook",
	["rtc"]: "renderTracked hook",
	["rtg"]: "renderTriggered hook",
	[0]: "setup function",
	[1]: "render function",
	[2]: "watcher getter",
	[3]: "watcher callback",
	[4]: "watcher cleanup function",
	[5]: "native event handler",
	[6]: "component event handler",
	[7]: "vnode hook",
	[8]: "directive hook",
	[9]: "transition hook",
	[10]: "app errorHandler",
	[11]: "app warnHandler",
	[12]: "ref function",
	[13]: "async component loader",
	[14]: "scheduler flush",
	[15]: "component update",
	[16]: "app unmount cleanup function"
};
function callWithErrorHandling(fn, instance, type, args) {
	try {
		return args ? fn(...args) : fn();
	} catch (err) {
		handleError(err, instance, type);
	}
}
function callWithAsyncErrorHandling(fn, instance, type, args) {
	if (isFunction(fn)) {
		const res = callWithErrorHandling(fn, instance, type, args);
		if (res && isPromise(res)) res.catch((err) => {
			handleError(err, instance, type);
		});
		return res;
	}
	if (isArray(fn)) {
		const values = [];
		for (let i = 0; i < fn.length; i++) values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
		return values;
	}
}
function handleError(err, instance, type, throwInDev = true) {
	const contextVNode = instance ? instance.vnode : null;
	const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
	if (instance) {
		let cur = instance.parent;
		const exposedInstance = instance.proxy;
		const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
		while (cur) {
			const errorCapturedHooks = cur.ec;
			if (errorCapturedHooks) {
				for (let i = 0; i < errorCapturedHooks.length; i++) if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) return;
			}
			cur = cur.parent;
		}
		if (errorHandler) {
			pauseTracking();
			callWithErrorHandling(errorHandler, null, 10, [
				err,
				exposedInstance,
				errorInfo
			]);
			resetTracking();
			return;
		}
	}
	logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
}
function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
	if (throwInProd) throw err;
	else console.error(err);
}
var queue = [];
var flushIndex = -1;
var pendingPostFlushCbs = [];
var activePostFlushCbs = null;
var postFlushIndex = 0;
var resolvedPromise = /* @__PURE__ */ Promise.resolve();
var currentFlushPromise = null;
function nextTick(fn) {
	const p = currentFlushPromise || resolvedPromise;
	return fn ? p.then(this ? fn.bind(this) : fn) : p;
}
function findInsertionIndex(id) {
	let start = flushIndex + 1;
	let end = queue.length;
	while (start < end) {
		const middle = start + end >>> 1;
		const middleJob = queue[middle];
		const middleJobId = getId(middleJob);
		if (middleJobId < id || middleJobId === id && middleJob.flags & 2) start = middle + 1;
		else end = middle;
	}
	return start;
}
function queueJob(job) {
	if (!(job.flags & 1)) {
		const jobId = getId(job);
		const lastJob = queue[queue.length - 1];
		if (!lastJob || !(job.flags & 2) && jobId >= getId(lastJob)) queue.push(job);
		else queue.splice(findInsertionIndex(jobId), 0, job);
		job.flags |= 1;
		queueFlush();
	}
}
function queueFlush() {
	if (!currentFlushPromise) currentFlushPromise = resolvedPromise.then(flushJobs);
}
function queuePostFlushCb(cb) {
	if (!isArray(cb)) {
		if (activePostFlushCbs && cb.id === -1) activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
		else if (!(cb.flags & 1)) {
			pendingPostFlushCbs.push(cb);
			cb.flags |= 1;
		}
	} else for (let i = 0; i < cb.length; i++) pendingPostFlushCbs.push(cb[i]);
	queueFlush();
}
function flushPreFlushCbs(instance, minUid, seen, i = flushIndex + 1) {
	for (; i < queue.length; i++) {
		const cb = queue[i];
		if (cb && cb.flags & 2) {
			if (instance && cb.id !== instance.uid || minUid !== void 0 && !(cb.id >= minUid)) continue;
			queue.splice(i, 1);
			i = instance ? i - 1 : flushIndex;
			if (cb.flags & 4) cb.flags &= -2;
			cb();
			if (!(cb.flags & 4)) cb.flags &= -2;
		}
	}
}
function flushPostFlushCbs(seen, skip, minUid = 0) {
	if (pendingPostFlushCbs.length) {
		let cbs = pendingPostFlushCbs;
		let kept = 0;
		if (skip) {
			cbs = [];
			for (let i = 0; i < pendingPostFlushCbs.length; i++) {
				const cb = pendingPostFlushCbs[i];
				if (cb.i !== void 0 ? !cb.i || cb.i.uid < minUid : skip.has(cb)) pendingPostFlushCbs[kept++] = cb;
				else cbs.push(cb);
			}
		}
		const deduped = [...new Set(cbs)].sort((a, b) => getId(a) - getId(b));
		pendingPostFlushCbs.length = kept;
		if (activePostFlushCbs) {
			for (let i = 0; i < deduped.length; i++) activePostFlushCbs.push(deduped[i]);
			return;
		}
		activePostFlushCbs = deduped;
		for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
			const cb = activePostFlushCbs[postFlushIndex];
			if (cb.flags & 4) cb.flags &= -2;
			if (!(cb.flags & 8)) cb();
			cb.flags &= -2;
		}
		activePostFlushCbs = null;
		postFlushIndex = 0;
	}
}
var isFlushing = false;
function flushOnAppMount(fn, minUid) {
	if (isFlushing) {
		fn();
		return;
	}
	const queued = minUid === void 0 ? void 0 : new Set(pendingPostFlushCbs);
	fn();
	isFlushing = true;
	try {
		flushPreFlushCbs(void 0, minUid);
		flushPostFlushCbs(void 0, queued, minUid);
	} finally {
		isFlushing = false;
	}
}
var getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
function flushJobs(seen) {
	try {
		for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
			const job = queue[flushIndex];
			if (job && !(job.flags & 8)) {
				if (job.flags & 4) job.flags &= -2;
				callWithErrorHandling(job, job.i, job.i ? 15 : 14);
				if (!(job.flags & 4)) job.flags &= -2;
			}
		}
	} finally {
		for (; flushIndex < queue.length; flushIndex++) {
			const job = queue[flushIndex];
			if (job) job.flags &= -2;
		}
		flushIndex = -1;
		queue.length = 0;
		flushPostFlushCbs(seen);
		currentFlushPromise = null;
		if (queue.length || pendingPostFlushCbs.length) flushJobs(seen);
	}
}
var devtools$1;
var buffer = [];
function setDevtoolsHook$1(hook, target) {
	var _a, _b;
	devtools$1 = hook;
	if (devtools$1) {
		devtools$1.enabled = true;
		buffer.forEach(({ event, args }) => devtools$1.emit(event, ...args));
		buffer = [];
	} else if (typeof window !== "undefined" && window.HTMLElement && !((_b = (_a = window.navigator) == null ? void 0 : _a.userAgent) == null ? void 0 : _b.includes("jsdom"))) {
		(target.__VUE_DEVTOOLS_HOOK_REPLAY__ = target.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((newHook) => {
			setDevtoolsHook$1(newHook, target);
		});
		setTimeout(() => {
			if (!devtools$1) {
				target.__VUE_DEVTOOLS_HOOK_REPLAY__ = null;
				buffer = [];
			}
		}, 3e3);
	} else buffer = [];
}
var currentRenderingInstance = null;
var currentScopeId = null;
function setCurrentRenderingInstance(instance) {
	const prev = currentRenderingInstance;
	currentRenderingInstance = instance;
	currentScopeId = instance && instance.type.__scopeId || null;
	return prev;
}
function pushScopeId(id) {
	currentScopeId = id;
}
function popScopeId() {
	currentScopeId = null;
}
var withScopeId = (_id) => withCtx;
function withCtx(fn, ctx = currentRenderingInstance, isNonScopedSlot) {
	if (!ctx) return fn;
	if (fn._n) return fn;
	const renderFnWithContext = (...args) => {
		if (renderFnWithContext._d) setBlockTracking(-1);
		const prevInstance = setCurrentRenderingInstance(ctx);
		const prevStackSize = blockStack.length;
		let res;
		try {
			res = fn(...args);
		} finally {
			for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
			setCurrentRenderingInstance(prevInstance);
			if (renderFnWithContext._d) setBlockTracking(1);
		}
		return res;
	};
	renderFnWithContext._n = true;
	renderFnWithContext._c = true;
	renderFnWithContext._d = true;
	return renderFnWithContext;
}
function withDirectives(vnode, directives) {
	if (currentRenderingInstance === null) return vnode;
	const instance = getComponentPublicInstance(currentRenderingInstance);
	const bindings = vnode.dirs || (vnode.dirs = []);
	for (let i = 0; i < directives.length; i++) {
		let [dir, value, arg, modifiers = EMPTY_OBJ] = directives[i];
		if (dir) {
			if (isFunction(dir)) dir = {
				mounted: dir,
				updated: dir
			};
			if (dir.deep) traverse(value);
			bindings.push({
				dir,
				instance,
				value,
				oldValue: void 0,
				arg,
				modifiers
			});
		}
	}
	return vnode;
}
function invokeDirectiveHook(vnode, prevVNode, instance, name) {
	const bindings = vnode.dirs;
	const oldBindings = prevVNode && prevVNode.dirs;
	for (let i = 0; i < bindings.length; i++) {
		const binding = bindings[i];
		if (oldBindings) binding.oldValue = oldBindings[i].value;
		let hook = binding.dir[name];
		if (hook) {
			pauseTracking();
			callWithAsyncErrorHandling(hook, instance, 8, [
				vnode.el,
				binding,
				vnode,
				prevVNode
			]);
			resetTracking();
		}
	}
}
function provide(key, value) {
	if (currentInstance) {
		let provides = currentInstance.provides;
		const parentProvides = currentInstance.parent && currentInstance.parent.provides;
		if (parentProvides === provides) provides = currentInstance.provides = Object.create(parentProvides);
		provides[key] = value;
	}
}
function inject(key, defaultValue, treatDefaultAsFactory = false) {
	const instance = getCurrentInstance();
	if (instance || currentApp) {
		let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
		if (provides && key in provides) return provides[key];
		else if (arguments.length > 1) return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
	}
}
function hasInjectionContext() {
	return !!(getCurrentInstance() || currentApp);
}
var ssrContextKey = /* @__PURE__ */ Symbol.for("v-scx");
var useSSRContext = () => {
	{
		const ctx = inject(ssrContextKey);
		if (!ctx) {}
		return ctx;
	}
};
function watchEffect(effect, options) {
	return doWatch(effect, null, options);
}
function watchPostEffect(effect, options) {
	return doWatch(effect, null, { flush: "post" });
}
function watchSyncEffect(effect, options) {
	return doWatch(effect, null, { flush: "sync" });
}
function watch(source, cb, options) {
	return doWatch(source, cb, options);
}
function doWatch(source, cb, options = EMPTY_OBJ) {
	const { immediate, deep, flush, once } = options;
	const baseWatchOptions = extend({}, options);
	const runsImmediately = cb && immediate || !cb && flush !== "post";
	let ssrCleanup;
	if (isInSSRComponentSetup) {
		if (flush === "sync") {
			const ctx = useSSRContext();
			ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
		} else if (!runsImmediately) {
			const watchStopHandle = () => {};
			watchStopHandle.stop = NOOP;
			watchStopHandle.resume = NOOP;
			watchStopHandle.pause = NOOP;
			return watchStopHandle;
		}
	}
	const instance = currentInstance;
	baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
	let isPre = false;
	if (flush === "post") baseWatchOptions.scheduler = (job) => {
		job.i = instance;
		queuePostRenderEffect(job, instance && instance.suspense);
	};
	else if (flush !== "sync") {
		isPre = true;
		baseWatchOptions.scheduler = (job, isFirstRun) => {
			if (isFirstRun) job();
			else queueJob(job);
		};
	}
	baseWatchOptions.augmentJob = (job) => {
		if (cb) job.flags |= 4;
		if (isPre) {
			job.flags |= 2;
			if (instance) {
				job.id = instance.uid;
				job.i = instance;
			}
		}
	};
	const watchHandle = watch$1(source, cb, baseWatchOptions);
	if (isInSSRComponentSetup) {
		if (ssrCleanup) ssrCleanup.push(watchHandle);
		else if (runsImmediately) watchHandle();
	}
	return watchHandle;
}
function instanceWatch(source, value, options) {
	const publicThis = this.proxy;
	const getter = isString(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
	let cb;
	if (isFunction(value)) cb = value;
	else {
		cb = value.handler;
		options = value;
	}
	const reset = setCurrentInstance(this);
	const res = doWatch(getter, cb.bind(publicThis), options);
	reset();
	return res;
}
function createPathGetter(ctx, path) {
	const segments = path.split(".");
	return () => {
		let cur = ctx;
		for (let i = 0; i < segments.length && cur; i++) cur = cur[segments[i]];
		return cur;
	};
}
var pendingMounts = /* @__PURE__ */ new WeakMap();
var TeleportEndKey = /* @__PURE__ */ Symbol("_vte");
var isTeleport = (type) => type.__isTeleport;
var isTeleportDisabled = (props) => props && (props.disabled || props.disabled === "");
var isTeleportDeferred = (props) => props && (props.defer || props.defer === "");
var isTargetSVG = (target) => typeof SVGElement !== "undefined" && target instanceof SVGElement;
var isTargetMathML = (target) => typeof MathMLElement === "function" && target instanceof MathMLElement;
var resolveTarget = (props, select) => {
	const targetSelector = props && props.to;
	if (isString(targetSelector)) {
		if (!select) return null;
		else return select(targetSelector);
	} else return targetSelector;
};
var TeleportImpl = {
	name: "Teleport",
	__isTeleport: true,
	process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals) {
		const { mc: mountChildren, pc: patchChildren, pbc: patchBlockChildren, o: { insert, querySelector, createText, createComment, parentNode } } = internals;
		const disabled = isTeleportDisabled(n2.props);
		let { dynamicChildren } = n2;
		const mount = (vnode, container2, anchor2) => {
			if (vnode.shapeFlag & 16) mountChildren(vnode.children, container2, anchor2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		};
		const mountToTarget = (vnode = n2) => {
			const disabled2 = isTeleportDisabled(vnode.props);
			const target = vnode.target = resolveTarget(vnode.props, querySelector);
			const targetAnchor = prepareAnchor(target, vnode, createText, insert);
			if (target) {
				if (namespace !== "svg" && isTargetSVG(target)) namespace = "svg";
				else if (namespace !== "mathml" && isTargetMathML(target)) namespace = "mathml";
				if (parentComponent && parentComponent.isCE) (parentComponent.ce._teleportTargets || (parentComponent.ce._teleportTargets = /* @__PURE__ */ new Set())).add(target);
				if (!disabled2) {
					mount(vnode, target, targetAnchor);
					updateCssVars(vnode, false);
				}
			}
		};
		const queuePendingMount = (vnode) => {
			const mountJob = () => {
				if (pendingMounts.get(vnode) !== mountJob) return;
				pendingMounts.delete(vnode);
				if (isTeleportDisabled(vnode.props)) {
					const mountContainer = parentNode(vnode.el) || container;
					mount(vnode, mountContainer, vnode.anchor);
					updateCssVars(vnode, true);
				}
				mountToTarget(vnode);
			};
			pendingMounts.set(vnode, mountJob);
			queuePostRenderEffect(mountJob, parentSuspense);
		};
		if (n1 == null) {
			const placeholder = n2.el = createText("");
			const mainAnchor = n2.anchor = createText("");
			insert(placeholder, container, anchor);
			insert(mainAnchor, container, anchor);
			if (isTeleportDeferred(n2.props) || parentSuspense && parentSuspense.pendingBranch) {
				queuePendingMount(n2);
				return;
			}
			if (disabled) {
				mount(n2, container, mainAnchor);
				updateCssVars(n2, true);
			}
			mountToTarget();
		} else {
			n2.el = n1.el;
			const mainAnchor = n2.anchor = n1.anchor;
			const pendingMount = pendingMounts.get(n1);
			if (pendingMount) {
				pendingMount.flags |= 8;
				pendingMounts.delete(n1);
				queuePendingMount(n2);
				return;
			}
			n2.targetStart = n1.targetStart;
			const target = n2.target = n1.target;
			const targetAnchor = n2.targetAnchor = n1.targetAnchor;
			const wasDisabled = isTeleportDisabled(n1.props);
			const currentContainer = wasDisabled ? container : target;
			const currentAnchor = wasDisabled ? mainAnchor : targetAnchor;
			if (namespace === "svg" || isTargetSVG(target)) namespace = "svg";
			else if (namespace === "mathml" || isTargetMathML(target)) namespace = "mathml";
			if (dynamicChildren) {
				patchBlockChildren(n1.dynamicChildren, dynamicChildren, currentContainer, parentComponent, parentSuspense, namespace, slotScopeIds);
				traverseStaticChildren(n1, n2, true);
			} else if (!optimized) patchChildren(n1, n2, currentContainer, currentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, false);
			if (disabled) {
				if (!wasDisabled) moveTeleport(n2, container, mainAnchor, internals, 1);
				else if (n2.props && n1.props && n2.props.to !== n1.props.to) n2.props.to = n1.props.to;
			} else if ((n2.props && n2.props.to) !== (n1.props && n1.props.to)) {
				const nextTarget = resolveTarget(n2.props, querySelector);
				if (nextTarget) {
					n2.target = nextTarget;
					moveTeleport(n2, nextTarget, null, internals, 0);
				}
			} else if (wasDisabled) moveTeleport(n2, target, targetAnchor, internals, 1);
			updateCssVars(n2, disabled);
		}
	},
	remove(vnode, parentComponent, parentSuspense, { um: unmount, o: { remove: hostRemove } }, doRemove) {
		const { shapeFlag, children, anchor, targetStart, targetAnchor, target, props } = vnode;
		const disabled = isTeleportDisabled(props);
		const shouldRemove = doRemove || !disabled;
		const pendingMount = pendingMounts.get(vnode);
		if (pendingMount) {
			pendingMount.flags |= 8;
			pendingMounts.delete(vnode);
		}
		if (target) {
			hostRemove(targetStart);
			hostRemove(targetAnchor);
		}
		doRemove && hostRemove(anchor);
		if (!pendingMount && (disabled || target) && shapeFlag & 16) for (let i = 0; i < children.length; i++) {
			const child = children[i];
			unmount(child, parentComponent, parentSuspense, shouldRemove, !!child.dynamicChildren);
		}
	},
	move: moveTeleport,
	hydrate: hydrateTeleport
};
function moveTeleport(vnode, container, parentAnchor, { o: { insert }, m: move }, moveType = 2) {
	if (moveType === 0) {
		if (vnode.targetStart) insert(vnode.targetStart, container, parentAnchor);
		insert(vnode.targetAnchor, container, parentAnchor);
		parentAnchor = vnode.targetAnchor;
	}
	const { el, anchor, shapeFlag, children, props } = vnode;
	const isReorder = moveType === 2;
	if (isReorder) insert(el, container, parentAnchor);
	if (!pendingMounts.has(vnode) && (!isReorder || isTeleportDisabled(props))) {
		if (shapeFlag & 16) for (let i = 0; i < children.length; i++) move(children[i], container, parentAnchor, 2);
	}
	if (isReorder) insert(anchor, container, parentAnchor);
}
function hydrateTeleport(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized, { o: { nextSibling, parentNode, querySelector, insert, createText } }, hydrateChildren) {
	function hydrateAnchor(target2, targetNode) {
		let targetAnchor = targetNode;
		while (targetAnchor) {
			if (targetAnchor && targetAnchor.nodeType === 8) {
				if (targetAnchor.data === "teleport start anchor") vnode.targetStart = targetAnchor;
				else if (targetAnchor.data === "teleport anchor") {
					vnode.targetAnchor = targetAnchor;
					target2._lpa = vnode.targetAnchor && nextSibling(vnode.targetAnchor);
					break;
				}
			}
			targetAnchor = nextSibling(targetAnchor);
		}
	}
	function hydrateDisabledTeleport(node2, vnode2) {
		vnode2.anchor = hydrateChildren(nextSibling(node2), vnode2, parentNode(node2), parentComponent, parentSuspense, slotScopeIds, optimized);
	}
	const target = vnode.target = resolveTarget(vnode.props, querySelector);
	const disabled = isTeleportDisabled(vnode.props);
	if (target) {
		const targetNode = target._lpa || target.firstChild;
		if (vnode.shapeFlag & 16) {
			if (disabled) {
				hydrateDisabledTeleport(node, vnode);
				hydrateAnchor(target, targetNode);
				if (!vnode.targetAnchor) prepareAnchor(target, vnode, createText, insert, parentNode(node) === target ? node : null);
			} else {
				vnode.anchor = nextSibling(node);
				hydrateAnchor(target, targetNode);
				if (!vnode.targetAnchor) prepareAnchor(target, vnode, createText, insert);
				hydrateChildren(targetNode && nextSibling(targetNode), vnode, target, parentComponent, parentSuspense, slotScopeIds, optimized);
			}
		}
		updateCssVars(vnode, disabled);
	} else if (disabled) {
		if (vnode.shapeFlag & 16) {
			hydrateDisabledTeleport(node, vnode);
			vnode.targetStart = node;
			vnode.targetAnchor = nextSibling(node);
		}
	}
	return vnode.anchor && nextSibling(vnode.anchor);
}
var Teleport = TeleportImpl;
function updateCssVars(vnode, isDisabled) {
	const ctx = vnode.ctx;
	if (ctx && ctx.ut) {
		let node, anchor;
		if (isDisabled) {
			node = vnode.el;
			anchor = vnode.anchor;
		} else {
			node = vnode.targetStart;
			anchor = vnode.targetAnchor;
		}
		while (node && node !== anchor) {
			if (node.nodeType === 1) node.setAttribute("data-v-owner", ctx.uid);
			node = node.nextSibling;
		}
		ctx.ut();
	}
}
function prepareAnchor(target, vnode, createText, insert, anchor = null) {
	const targetStart = vnode.targetStart = createText("");
	const targetAnchor = vnode.targetAnchor = createText("");
	targetStart[TeleportEndKey] = targetAnchor;
	if (target) {
		insert(targetStart, target, anchor);
		insert(targetAnchor, target, anchor);
	}
	return targetAnchor;
}
var leaveCbKey = /* @__PURE__ */ Symbol("_leaveCb");
var enterCbKey$1 = /* @__PURE__ */ Symbol("_enterCb");
function useTransitionState() {
	const state = {
		isMounted: false,
		isLeaving: false,
		isUnmounting: false,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	onMounted(() => {
		state.isMounted = true;
	});
	onBeforeUnmount(() => {
		state.isUnmounting = true;
	});
	return state;
}
var TransitionHookValidator = [Function, Array];
var BaseTransitionPropsValidators = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: TransitionHookValidator,
	onEnter: TransitionHookValidator,
	onAfterEnter: TransitionHookValidator,
	onEnterCancelled: TransitionHookValidator,
	onBeforeLeave: TransitionHookValidator,
	onLeave: TransitionHookValidator,
	onAfterLeave: TransitionHookValidator,
	onLeaveCancelled: TransitionHookValidator,
	onBeforeAppear: TransitionHookValidator,
	onAppear: TransitionHookValidator,
	onAfterAppear: TransitionHookValidator,
	onAppearCancelled: TransitionHookValidator
};
var BaseTransitionImpl = {
	name: `BaseTransition`,
	props: BaseTransitionPropsValidators,
	setup(props, { slots }) {
		const instance = getCurrentInstance();
		const state = useTransitionState();
		return () => {
			const children = slots.default && getTransitionRawChildren(slots.default(), true);
			const child = children && children.length ? findNonCommentChild(children) : instance.subTree ? createCommentVNode() : void 0;
			if (!child) return;
			const rawProps = /* @__PURE__ */ toRaw(props);
			const { mode } = rawProps;
			if (state.isLeaving) return emptyPlaceholder(child);
			const innerChild = getInnerChild$1(child);
			if (!innerChild) return emptyPlaceholder(child);
			let enterHooks = resolveTransitionHooks(innerChild, rawProps, state, instance, (hooks) => enterHooks = hooks);
			if (innerChild.type !== Comment) setTransitionHooks(innerChild, enterHooks);
			let oldInnerChild = instance.subTree && getInnerChild$1(instance.subTree);
			if (oldInnerChild && oldInnerChild.type !== Comment && !isSameVNodeType(oldInnerChild, innerChild) && getTransitionRoot(instance.subTree)) {
				let leavingHooks = resolveTransitionHooks(oldInnerChild, rawProps, state, instance);
				setTransitionHooks(oldInnerChild, leavingHooks);
				if (mode === "out-in" && innerChild.type !== Comment) {
					state.isLeaving = true;
					leavingHooks.afterLeave = () => {
						state.isLeaving = false;
						if (!(instance.job.flags & 8)) instance.update();
						delete leavingHooks.afterLeave;
						oldInnerChild = void 0;
					};
					return emptyPlaceholder(child);
				} else if (mode === "in-out" && innerChild.type !== Comment) leavingHooks.delayLeave = (el, earlyRemove, delayedLeave) => {
					const leavingVNodesCache = getLeavingNodesForType(state, oldInnerChild);
					leavingVNodesCache[String(oldInnerChild.key)] = oldInnerChild;
					el[leaveCbKey] = () => {
						earlyRemove();
						el[leaveCbKey] = void 0;
						delete enterHooks.delayedLeave;
						oldInnerChild = void 0;
					};
					enterHooks.delayedLeave = () => {
						delayedLeave();
						delete enterHooks.delayedLeave;
						oldInnerChild = void 0;
					};
				};
				else oldInnerChild = void 0;
			} else if (oldInnerChild) oldInnerChild = void 0;
			return child;
		};
	}
};
function findNonCommentChild(children) {
	let child = children[0];
	if (children.length > 1) {
		for (const c of children) if (c.type !== Comment) {
			child = c;
			break;
		}
	}
	return child;
}
var BaseTransition = BaseTransitionImpl;
function getLeavingNodesForType(state, vnode) {
	const { leavingVNodes } = state;
	let leavingVNodesCache = leavingVNodes.get(vnode.type);
	if (!leavingVNodesCache) {
		leavingVNodesCache = /* @__PURE__ */ Object.create(null);
		leavingVNodes.set(vnode.type, leavingVNodesCache);
	}
	return leavingVNodesCache;
}
function resolveTransitionHooks(vnode, props, state, instance, postClone) {
	const { appear, mode, persisted = false, onBeforeEnter, onEnter, onAfterEnter, onEnterCancelled, onBeforeLeave, onLeave, onAfterLeave, onLeaveCancelled, onBeforeAppear, onAppear, onAfterAppear, onAppearCancelled } = props;
	const key = String(vnode.key);
	const leavingVNodesCache = getLeavingNodesForType(state, vnode);
	const callHook = (hook, args) => {
		hook && callWithAsyncErrorHandling(hook, instance, 9, args);
	};
	const callAsyncHook = (hook, args) => {
		const done = args[1];
		callHook(hook, args);
		if (isArray(hook)) {
			if (hook.every((hook2) => hook2.length <= 1)) done();
		} else if (hook.length <= 1) done();
	};
	const hooks = {
		mode,
		persisted,
		beforeEnter(el) {
			let hook = onBeforeEnter;
			if (!state.isMounted) {
				if (appear) hook = onBeforeAppear || onBeforeEnter;
				else return;
			}
			if (el[leaveCbKey]) el[leaveCbKey](true);
			const leavingVNode = leavingVNodesCache[key];
			if (leavingVNode && isSameVNodeType(vnode, leavingVNode)) {
				let leavingCb = leavingVNode.el[leaveCbKey];
				if (!leavingCb) {
					const leavingRoot = getTransitionRoot(leavingVNode);
					leavingCb = leavingRoot && leavingRoot.el[leaveCbKey];
				}
				if (leavingCb) leavingCb();
			}
			callHook(hook, [el]);
		},
		enter(el) {
			if (leavingVNodesCache[key] === vnode) return;
			let hook = onEnter;
			let afterHook = onAfterEnter;
			let cancelHook = onEnterCancelled;
			if (!state.isMounted) {
				if (appear) {
					hook = onAppear || onEnter;
					afterHook = onAfterAppear || onAfterEnter;
					cancelHook = onAppearCancelled || onEnterCancelled;
				} else return;
			}
			let called = false;
			el[enterCbKey$1] = (cancelled) => {
				if (called) return;
				called = true;
				if (cancelled) callHook(cancelHook, [el]);
				else callHook(afterHook, [el]);
				if (hooks.delayedLeave) hooks.delayedLeave();
				el[enterCbKey$1] = void 0;
			};
			const done = el[enterCbKey$1].bind(null, false);
			if (hook) callAsyncHook(hook, [el, done]);
			else done();
		},
		leave(el, remove) {
			const key2 = String(vnode.key);
			if (el[enterCbKey$1]) el[enterCbKey$1](true);
			if (state.isUnmounting) return remove();
			callHook(onBeforeLeave, [el]);
			let called = false;
			el[leaveCbKey] = (cancelled) => {
				if (called) return;
				called = true;
				remove();
				if (cancelled) callHook(onLeaveCancelled, [el]);
				else callHook(onAfterLeave, [el]);
				el[leaveCbKey] = void 0;
				if (leavingVNodesCache[key2] === vnode) delete leavingVNodesCache[key2];
			};
			const done = el[leaveCbKey].bind(null, false);
			leavingVNodesCache[key2] = vnode;
			if (onLeave) callAsyncHook(onLeave, [el, done]);
			else done();
		},
		clone(vnode2) {
			const hooks2 = resolveTransitionHooks(vnode2, props, state, instance, postClone);
			if (postClone) postClone(hooks2);
			return hooks2;
		}
	};
	return hooks;
}
function emptyPlaceholder(vnode) {
	if (isKeepAlive(vnode)) {
		vnode = cloneVNode(vnode);
		vnode.children = null;
		return vnode;
	}
}
function getInnerChild$1(vnode) {
	if (!isKeepAlive(vnode)) {
		if (isTeleport(vnode.type) && vnode.children) return findNonCommentChild(vnode.children);
		return vnode;
	}
	if (vnode.component) return vnode.component.subTree;
	const { shapeFlag, children } = vnode;
	if (children) {
		if (shapeFlag & 16) return children[0];
		if (shapeFlag & 32 && isFunction(children.default)) return children.default();
	}
}
function setTransitionHooks(vnode, hooks) {
	if (vnode.shapeFlag & 6 && vnode.component) {
		vnode.transition = hooks;
		const subTree = vnode.component.subTree;
		setTransitionHooks(isTeleport(subTree.type) ? getInnerChild$1(subTree) || subTree : subTree, hooks);
	} else if (vnode.shapeFlag & 128) {
		vnode.ssContent.transition = hooks.clone(vnode.ssContent);
		vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
	} else {
		vnode.transition = hooks;
		if (vnode.type === Fragment && isArray(vnode.children)) {
			const child = filterSingleRoot(vnode.children, false);
			if (child) setTransitionHooks(child, hooks);
		}
	}
}
function getTransitionRawChildren(children, keepComment = false, parentKey) {
	let ret = [];
	let keyedFragmentCount = 0;
	for (let i = 0; i < children.length; i++) {
		let child = children[i];
		const key = parentKey == null ? child.key : String(parentKey) + String(child.key != null ? child.key : i);
		if (child.type === Fragment) {
			if (child.patchFlag & 128) keyedFragmentCount++;
			ret = ret.concat(getTransitionRawChildren(child.children, keepComment, key));
		} else if (keepComment || child.type !== Comment) ret.push(key != null ? cloneVNode(child, { key }) : child);
	}
	if (keyedFragmentCount > 1) for (let i = 0; i < ret.length; i++) ret[i].patchFlag = -2;
	return ret;
}
function getTransitionRoot(vnode) {
	if (vnode.component) return getTransitionRoot(vnode.component.subTree);
	if (vnode.type === Fragment) {
		const child = isArray(vnode.children) && filterSingleRoot(vnode.children, false);
		return child ? getTransitionRoot(child) : void 0;
	}
	if (vnode.type !== Comment) return vnode;
}
// @__NO_SIDE_EFFECTS__
function defineComponent(options, extraOptions) {
	return isFunction(options) ? /* @__PURE__ */ (() => extend({ name: options.name }, extraOptions, { setup: options }))() : options;
}
function useId() {
	const i = getCurrentInstance();
	if (i) return (i.appContext.config.idPrefix || "v") + "-" + i.ids[0] + i.ids[1]++;
	return "";
}
function markAsyncBoundary(instance) {
	instance.ids = [
		instance.ids[0] + instance.ids[2]++ + "-",
		0,
		0
	];
}
function useTemplateRef(key) {
	const i = getCurrentInstance();
	const r = /* @__PURE__ */ shallowRef(null);
	if (i) {
		const refs = i.refs === EMPTY_OBJ ? i.refs = {} : i.refs;
		Object.defineProperty(refs, key, {
			enumerable: true,
			get: () => r.value,
			set: (val) => r.value = val
		});
	}
	return r;
}
function isTemplateRefKey(refs, key) {
	let desc;
	return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
}
var pendingSetRefMap = /* @__PURE__ */ new WeakMap();
function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
	if (isArray(rawRef)) {
		rawRef.forEach((r, i) => setRef(r, oldRawRef && (isArray(oldRawRef) ? oldRawRef[i] : oldRawRef), parentSuspense, vnode, isUnmount));
		return;
	}
	if (isAsyncWrapper(vnode) && !isUnmount) {
		if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
		return;
	}
	const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
	const value = isUnmount ? null : refValue;
	const { i: owner, r: ref } = rawRef;
	const oldRef = oldRawRef && oldRawRef.r;
	const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
	const setupState = owner.setupState;
	const rawSetupState = /* @__PURE__ */ toRaw(setupState);
	const canSetSetupRef = setupState === EMPTY_OBJ ? NO : (key) => {
		if (isTemplateRefKey(refs, key)) return false;
		return hasOwn(rawSetupState, key);
	};
	const canSetRef = (ref2, key) => {
		if (key && isTemplateRefKey(refs, key)) return false;
		return true;
	};
	if (oldRef != null && oldRef !== ref) {
		invalidatePendingSetRef(oldRawRef);
		if (isString(oldRef)) {
			refs[oldRef] = null;
			if (canSetSetupRef(oldRef)) setupState[oldRef] = null;
		} else if (/* @__PURE__ */ isRef(oldRef)) {
			const oldRawRefAtom = oldRawRef;
			if (canSetRef(oldRef, oldRawRefAtom.k)) oldRef.value = null;
			if (oldRawRefAtom.k) refs[oldRawRefAtom.k] = null;
		}
	}
	if (isFunction(ref)) callWithErrorHandling(ref, owner, 12, [value, refs]);
	else {
		const _isString = isString(ref);
		const _isRef = /* @__PURE__ */ isRef(ref);
		if (_isString || _isRef) {
			const doSet = () => {
				if (rawRef.f) {
					const existing = _isString ? canSetSetupRef(ref) ? setupState[ref] : refs[ref] : canSetRef(ref) || !rawRef.k ? ref.value : refs[rawRef.k];
					if (isUnmount) isArray(existing) && remove(existing, refValue);
					else if (!isArray(existing)) {
						if (_isString) {
							refs[ref] = [refValue];
							if (canSetSetupRef(ref)) setupState[ref] = refs[ref];
						} else {
							const newVal = [refValue];
							if (canSetRef(ref, rawRef.k)) ref.value = newVal;
							if (rawRef.k) refs[rawRef.k] = newVal;
						}
					} else if (!existing.includes(refValue)) existing.push(refValue);
				} else if (_isString) {
					refs[ref] = value;
					if (canSetSetupRef(ref)) setupState[ref] = value;
				} else if (_isRef) {
					if (canSetRef(ref, rawRef.k)) ref.value = value;
					if (rawRef.k) refs[rawRef.k] = value;
				}
			};
			if (value) {
				const job = () => {
					doSet();
					pendingSetRefMap.delete(rawRef);
				};
				job.id = -1;
				pendingSetRefMap.set(rawRef, job);
				queuePostRenderEffect(job, parentSuspense);
			} else {
				invalidatePendingSetRef(rawRef);
				doSet();
			}
		}
	}
}
function invalidatePendingSetRef(rawRef) {
	const pendingSetRef = pendingSetRefMap.get(rawRef);
	if (pendingSetRef) {
		pendingSetRef.flags |= 8;
		pendingSetRefMap.delete(rawRef);
	}
}
var hasLoggedMismatchError = false;
var logMismatchError = () => {
	if (hasLoggedMismatchError) return;
	console.error("Hydration completed but contains mismatches.");
	hasLoggedMismatchError = true;
};
var isSVGContainer = (container) => container.namespaceURI.includes("svg") && container.tagName !== "foreignObject";
var isMathMLContainer = (container) => container.namespaceURI.includes("MathML");
var getContainerType = (container) => {
	if (container.nodeType !== 1) return void 0;
	if (isSVGContainer(container)) return "svg";
	if (isMathMLContainer(container)) return "mathml";
};
var isComment = (node) => node.nodeType === 8;
function createHydrationFunctions(rendererInternals) {
	const { mt: mountComponent, p: patch, o: { patchProp, createText, nextSibling, parentNode, remove, insert, createComment } } = rendererInternals;
	const hydrate = (vnode, container) => {
		if (!container.hasChildNodes()) {
			patch(null, vnode, container);
			flushPostFlushCbs();
			container._vnode = vnode;
			return;
		}
		hydrateNode(container.firstChild, vnode, null, null, null);
		flushPostFlushCbs();
		container._vnode = vnode;
	};
	const hydrateNode = (node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized = false) => {
		optimized = optimized || !!vnode.dynamicChildren;
		const isFragmentStart = isComment(node) && node.data === "[";
		const onMismatch = () => handleMismatch(node, vnode, parentComponent, parentSuspense, slotScopeIds, isFragmentStart);
		const { type, ref, shapeFlag, patchFlag } = vnode;
		let domType = node.nodeType;
		vnode.el = node;
		if (patchFlag === -2) {
			optimized = false;
			vnode.dynamicChildren = null;
		}
		let nextNode = null;
		switch (type) {
			case Text:
				if (domType !== 3) {
					if (vnode.children === "") {
						insert(vnode.el = createText(""), parentNode(node), node);
						nextNode = node;
					} else nextNode = onMismatch();
				} else {
					if (node.data !== vnode.children) {
						logMismatchError();
						node.data = vnode.children;
					}
					nextNode = nextSibling(node);
				}
				break;
			case Comment:
				if (isTemplateNode(node)) {
					nextNode = nextSibling(node);
					replaceNode(vnode.el = node.content.firstChild, node, parentComponent);
				} else if (domType !== 8 || isFragmentStart) nextNode = onMismatch();
				else nextNode = nextSibling(node);
				break;
			case Static:
				if (isFragmentStart) {
					node = nextSibling(node);
					domType = node.nodeType;
				}
				if (domType === 1 || domType === 3) {
					nextNode = node;
					const needToAdoptContent = !vnode.children.length;
					for (let i = 0; i < vnode.staticCount; i++) {
						if (needToAdoptContent) vnode.children += nextNode.nodeType === 1 ? nextNode.outerHTML : nextNode.data;
						if (i === vnode.staticCount - 1) vnode.anchor = nextNode;
						nextNode = nextSibling(nextNode);
					}
					return isFragmentStart ? nextSibling(nextNode) : nextNode;
				} else onMismatch();
				break;
			case Fragment:
				if (!isFragmentStart) nextNode = onMismatch();
				else nextNode = hydrateFragment(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized);
				break;
			default: if (shapeFlag & 1) {
				if ((domType !== 1 || vnode.type.toLowerCase() !== node.tagName.toLowerCase()) && !isTemplateNode(node)) nextNode = onMismatch();
				else nextNode = hydrateElement(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized);
			} else if (shapeFlag & 6) {
				vnode.slotScopeIds = slotScopeIds;
				const container = parentNode(node);
				if (isFragmentStart) nextNode = locateClosingAnchor(node);
				else if (isComment(node) && node.data === "teleport start") nextNode = locateClosingAnchor(node, node.data, "teleport end");
				else nextNode = nextSibling(node);
				mountComponent(vnode, container, null, parentComponent, parentSuspense, getContainerType(container), optimized);
				if ((isAsyncWrapper(vnode) || vnode.component.asyncDep) && !vnode.component.subTree) {
					let subTree;
					if (isFragmentStart) {
						subTree = createVNode(Static);
						subTree.anchor = nextNode ? nextNode.previousSibling : container.lastChild;
					} else subTree = node.nodeType === 3 ? createTextVNode("") : createVNode(node.nodeType === 8 ? Comment : "div");
					subTree.el = node;
					vnode.component.subTree = subTree;
				}
			} else if (shapeFlag & 64) {
				if (domType !== 8) nextNode = onMismatch();
				else nextNode = vnode.type.hydrate(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized, rendererInternals, hydrateChildren);
			} else if (shapeFlag & 128) nextNode = vnode.type.hydrate(node, vnode, parentComponent, parentSuspense, getContainerType(parentNode(node)), slotScopeIds, optimized, rendererInternals, hydrateNode);
		}
		if (ref != null) setRef(ref, null, parentSuspense, vnode);
		return nextNode;
	};
	const hydrateElement = (el, vnode, parentComponent, parentSuspense, slotScopeIds, optimized) => {
		optimized = optimized || !!vnode.dynamicChildren;
		const { type, dynamicProps, props, patchFlag, shapeFlag, dirs, transition } = vnode;
		const forcePatch = type === "input" || type === "option";
		const hasDynamicProps = !!dynamicProps;
		if (forcePatch || hasDynamicProps || patchFlag !== -1) {
			if (dirs) invokeDirectiveHook(vnode, null, parentComponent, "created");
			let needCallTransitionHooks = false;
			if (isTemplateNode(el)) {
				needCallTransitionHooks = needTransition(null, transition) && parentComponent && parentComponent.vnode.props && parentComponent.vnode.props.appear;
				const content = el.content.firstChild;
				if (needCallTransitionHooks) {
					const cls = content.getAttribute("class");
					if (cls) content.$cls = cls;
					transition.beforeEnter(content);
				}
				replaceNode(content, el, parentComponent);
				vnode.el = el = content;
			}
			if (shapeFlag & 16 && !(props && (props.innerHTML || props.textContent))) {
				let next = hydrateChildren(el.firstChild, vnode, el, parentComponent, parentSuspense, slotScopeIds, optimized);
				if (next && !isMismatchAllowed(el, 1)) logMismatchError();
				while (next) {
					const cur = next;
					next = next.nextSibling;
					remove(cur);
				}
			} else if (shapeFlag & 8) {
				let clientText = vnode.children;
				if (clientText[0] === "\n" && (el.tagName === "PRE" || el.tagName === "TEXTAREA")) clientText = clientText.slice(1);
				const { textContent } = el;
				if (textContent !== clientText && textContent !== clientText.replace(/\r\n|\r/g, "\n")) {
					if (!isMismatchAllowed(el, 0)) logMismatchError();
					el.textContent = vnode.children;
				}
			}
			if (props) {
				if (forcePatch || hasDynamicProps || !optimized || patchFlag & 48) {
					const isCustomElement = el.tagName.includes("-");
					const namespace = el.namespaceURI.includes("svg") ? "svg" : el.namespaceURI.includes("MathML") ? "mathml" : void 0;
					for (const key in props) if (forcePatch && (key.endsWith("value") || key === "indeterminate") || isOn(key) && !isReservedProp(key) || key[0] === "." || isCustomElement && !isReservedProp(key) || dynamicProps && dynamicProps.includes(key)) {
						if (isUnchangedResourceProp(el, key, props[key])) continue;
						patchProp(el, key, null, props[key], namespace, parentComponent);
					}
				} else if (props.onClick) patchProp(el, "onClick", null, props.onClick, void 0, parentComponent);
				else if (patchFlag & 4 && /* @__PURE__ */ isReactive(props.style)) for (const key in props.style) props.style[key];
			}
			let vnodeHooks;
			if (vnodeHooks = props && props.onVnodeBeforeMount) invokeVNodeHook(vnodeHooks, parentComponent, vnode);
			if (dirs) invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
			if ((vnodeHooks = props && props.onVnodeMounted) || dirs || needCallTransitionHooks) queueEffectWithSuspense(() => {
				vnodeHooks && invokeVNodeHook(vnodeHooks, parentComponent, vnode);
				needCallTransitionHooks && transition.enter(el);
				dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
			}, parentSuspense);
		}
		return el.nextSibling;
	};
	const hydrateChildren = (node, parentVNode, container, parentComponent, parentSuspense, slotScopeIds, optimized) => {
		optimized = optimized || !!parentVNode.dynamicChildren;
		const children = parentVNode.children;
		const l = children.length;
		let hasCheckedMismatch = false;
		for (let i = 0; i < l; i++) {
			const vnode = optimized ? children[i] : children[i] = normalizeVNode(children[i]);
			const isText = vnode.type === Text;
			if (node) {
				if (isText && !optimized) {
					if (i + 1 < l && normalizeVNode(children[i + 1]).type === Text) {
						insert(createText(node.data.slice(vnode.children.length)), container, nextSibling(node));
						node.data = vnode.children;
					}
				}
				node = hydrateNode(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized);
			} else if (isText && !vnode.children) insert(vnode.el = createText(""), container);
			else {
				if (!hasCheckedMismatch) {
					hasCheckedMismatch = true;
					if (!isMismatchAllowed(container, 1)) logMismatchError();
				}
				patch(null, vnode, container, null, parentComponent, parentSuspense, getContainerType(container), slotScopeIds);
			}
		}
		return node;
	};
	const hydrateFragment = (node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized) => {
		const { slotScopeIds: fragmentSlotScopeIds } = vnode;
		if (fragmentSlotScopeIds) slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
		const container = parentNode(node);
		const next = hydrateChildren(nextSibling(node), vnode, container, parentComponent, parentSuspense, slotScopeIds, optimized);
		if (next && isComment(next) && next.data === "]") return nextSibling(vnode.anchor = next);
		else {
			logMismatchError();
			insert(vnode.anchor = createComment(`]`), container, next);
			return next;
		}
	};
	const handleMismatch = (node, vnode, parentComponent, parentSuspense, slotScopeIds, isFragment) => {
		if (!isNodeMismatchAllowed(node, vnode)) logMismatchError();
		vnode.el = null;
		if (isFragment) {
			const end = locateClosingAnchor(node);
			while (true) {
				const next2 = nextSibling(node);
				if (next2 && next2 !== end) remove(next2);
				else break;
			}
		}
		const next = nextSibling(node);
		const container = parentNode(node);
		remove(node);
		patch(null, vnode, container, next, parentComponent, parentSuspense, getContainerType(container), slotScopeIds);
		if (parentComponent) {
			parentComponent.vnode.el = vnode.el;
			updateHOCHostEl(parentComponent, vnode.el);
		}
		return next;
	};
	const locateClosingAnchor = (node, open = "[", close = "]") => {
		let match = 0;
		while (node) {
			node = nextSibling(node);
			if (node && isComment(node)) {
				if (node.data === open) match++;
				if (node.data === close) {
					if (match === 0) return nextSibling(node);
					else match--;
				}
			}
		}
		return node;
	};
	const replaceNode = (newNode, oldNode, parentComponent) => {
		const parentNode2 = oldNode.parentNode;
		if (parentNode2) parentNode2.replaceChild(newNode, oldNode);
		let parent = parentComponent;
		while (parent) {
			if (parent.vnode.el === oldNode) parent.vnode.el = parent.subTree.el = newNode;
			parent = parent.parent;
		}
	};
	const isTemplateNode = (node) => {
		return node.nodeType === 1 && node.tagName === "TEMPLATE";
	};
	return [hydrate, hydrateNode];
}
var resourceProps = /* @__PURE__ */ new Set([
	"src",
	"srcset",
	"href",
	"poster"
]);
function isUnchangedResourceProp(el, key, clientValue) {
	if (!resourceProps.has(key)) return false;
	return el.getAttribute(key) === (clientValue == null ? null : `${clientValue}`);
}
var allowMismatchAttr = "data-allow-mismatch";
var MismatchTypeString = {
	[0]: "text",
	[1]: "children",
	[2]: "class",
	[3]: "style",
	[4]: "attribute"
};
function isMismatchAllowed(el, allowedType) {
	if (allowedType === 0 || allowedType === 1) while (el && !el.hasAttribute(allowMismatchAttr)) el = el.parentElement;
	return isMismatchAllowedByAttr(el && el.getAttribute(allowMismatchAttr), allowedType);
}
function isMismatchAllowedByAttr(allowedAttr, allowedType) {
	if (allowedAttr == null) return false;
	else if (allowedAttr === "") return true;
	else {
		const list = allowedAttr.split(",");
		if (allowedType === 0 && list.includes("children")) return true;
		return list.includes(MismatchTypeString[allowedType]);
	}
}
function isNodeMismatchAllowed(node, vnode) {
	return isMismatchAllowed(node.parentElement, 1) || isMismatchAllowedByNode(node) || isMismatchAllowedByVNode(vnode);
}
function isMismatchAllowedByNode(node) {
	return node.nodeType === 1 && isMismatchAllowedByAttr(node.getAttribute(allowMismatchAttr), 1);
}
function isMismatchAllowedByVNode({ props }) {
	const allowedAttr = props && props[allowMismatchAttr];
	return typeof allowedAttr === "string" && isMismatchAllowedByAttr(allowedAttr, 1);
}
var requestIdleCallback = getGlobalThis().requestIdleCallback || ((cb) => setTimeout(cb, 1));
var cancelIdleCallback = getGlobalThis().cancelIdleCallback || ((id) => clearTimeout(id));
var hydrateOnIdle = (timeout = 1e4) => (hydrate) => {
	const id = requestIdleCallback(hydrate, { timeout });
	return () => cancelIdleCallback(id);
};
function elementIsVisibleInViewport(el) {
	const { top, left, bottom, right } = el.getBoundingClientRect();
	const { innerHeight, innerWidth } = window;
	return (top > 0 && top < innerHeight || bottom > 0 && bottom < innerHeight) && (left > 0 && left < innerWidth || right > 0 && right < innerWidth);
}
var hydrateOnVisible = (opts) => (hydrate, forEach) => {
	const ob = new IntersectionObserver((entries) => {
		for (const e of entries) {
			if (!e.isIntersecting) continue;
			ob.disconnect();
			hydrate();
			break;
		}
	}, opts);
	const observe = (el) => {
		if (elementIsVisibleInViewport(el)) {
			hydrate();
			ob.disconnect();
			return false;
		}
		if (getComputedStyle(el).display === "contents") {
			for (let i = 0; i < el.children.length; i++) if (observe(el.children[i]) === false) return false;
		}
		ob.observe(el);
	};
	forEach((el) => {
		if (!(el instanceof Element)) return;
		return observe(el);
	});
	return () => ob.disconnect();
};
var hydrateOnMediaQuery = (query) => (hydrate) => {
	if (query) {
		const mql = matchMedia(query);
		if (mql.matches) hydrate();
		else {
			mql.addEventListener("change", hydrate, { once: true });
			return () => mql.removeEventListener("change", hydrate);
		}
	}
};
var hydrateOnInteraction = (interactions = []) => (hydrate, forEach) => {
	if (isString(interactions)) interactions = [interactions];
	let hasHydrated = false;
	const doHydrate = (e) => {
		if (!hasHydrated) {
			hasHydrated = true;
			teardown();
			hydrate();
			e.target.dispatchEvent(new e.constructor(e.type, e));
		}
	};
	const teardown = () => {
		forEach((el) => {
			for (const i of interactions) el.removeEventListener(i, doHydrate);
		});
	};
	forEach((el) => {
		for (const i of interactions) el.addEventListener(i, doHydrate, { once: true });
	});
	return teardown;
};
function forEachElement(node, cb) {
	if (isComment(node) && node.data === "[") {
		let depth = 1;
		let next = node.nextSibling;
		while (next) {
			if (next.nodeType === 1) {
				if (cb(next) === false) break;
			} else if (isComment(next)) {
				if (next.data === "]") {
					if (--depth === 0) break;
				} else if (next.data === "[") depth++;
			}
			next = next.nextSibling;
		}
	} else cb(node);
}
var isAsyncWrapper = (i) => !!i.type.__asyncLoader;
// @__NO_SIDE_EFFECTS__
function defineAsyncComponent(source) {
	if (isFunction(source)) source = { loader: source };
	const { loader, loadingComponent, errorComponent, delay = 200, hydrate: hydrateStrategy, timeout, suspensible = true, onError: userOnError } = source;
	let pendingRequest = null;
	let resolvedComp;
	let retries = 0;
	const retry = () => {
		retries++;
		pendingRequest = null;
		return load();
	};
	const load = () => {
		let thisRequest;
		return pendingRequest || (thisRequest = pendingRequest = loader().catch((err) => {
			err = err instanceof Error ? err : new Error(String(err));
			if (userOnError) return new Promise((resolve, reject) => {
				const userRetry = () => resolve(retry());
				const userFail = () => reject(err);
				userOnError(err, userRetry, userFail, retries + 1);
			});
			else throw err;
		}).then((comp) => {
			if (thisRequest !== pendingRequest && pendingRequest) return pendingRequest;
			if (comp && (comp.__esModule || comp[Symbol.toStringTag] === "Module")) comp = comp.default;
			resolvedComp = comp;
			return comp;
		}));
	};
	return /* @__PURE__ */ defineComponent({
		name: "AsyncComponentWrapper",
		__asyncLoader: load,
		__asyncHydrate(el, instance, hydrate) {
			const wasConnected = el.isConnected;
			let patched = false;
			(instance.bu || (instance.bu = [])).push(() => patched = true);
			const performHydrate = () => {
				if (patched) return;
				if (!el.parentNode || wasConnected && !el.isConnected) return;
				hydrate();
			};
			const doHydrate = hydrateStrategy ? () => {
				const teardown = hydrateStrategy(performHydrate, (cb) => forEachElement(el, cb));
				if (teardown) (instance.bum || (instance.bum = [])).push(teardown);
			} : performHydrate;
			if (resolvedComp) doHydrate();
			else load().then(() => !instance.isUnmounted && doHydrate());
		},
		get __asyncResolved() {
			return resolvedComp;
		},
		setup() {
			const instance = currentInstance;
			markAsyncBoundary(instance);
			if (resolvedComp) return () => createInnerComp(resolvedComp, instance);
			const onError = (err) => {
				pendingRequest = null;
				handleError(err, instance, 13, !errorComponent);
			};
			if (suspensible && instance.suspense || isInSSRComponentSetup) return load().then((comp) => {
				return () => createInnerComp(comp, instance);
			}).catch((err) => {
				onError(err);
				return () => errorComponent ? createVNode(errorComponent, { error: err }) : null;
			});
			const loaded = /* @__PURE__ */ ref(false);
			const error = /* @__PURE__ */ ref();
			const delayed = /* @__PURE__ */ ref(!!delay);
			let timeoutTimer;
			let delayTimer;
			onUnmounted(() => {
				if (timeoutTimer != null) clearTimeout(timeoutTimer);
				if (delayTimer != null) clearTimeout(delayTimer);
			});
			if (delay) delayTimer = setTimeout(() => {
				if (instance.isUnmounted) return;
				delayed.value = false;
			}, delay);
			if (timeout != null) timeoutTimer = setTimeout(() => {
				if (instance.isUnmounted) return;
				if (!loaded.value && !error.value) {
					const err = /* @__PURE__ */ new Error(`Async component timed out after ${timeout}ms.`);
					onError(err);
					error.value = err;
				}
			}, timeout);
			load().then(() => {
				if (instance.isUnmounted) return;
				loaded.value = true;
				if (instance.parent && isKeepAlive(instance.parent.vnode)) instance.parent.update();
			}).catch((err) => {
				if (instance.isUnmounted) {
					pendingRequest = null;
					return;
				}
				onError(err);
				error.value = err;
			});
			return () => {
				if (loaded.value && resolvedComp) return createInnerComp(resolvedComp, instance);
				else if (error.value && errorComponent) return createVNode(errorComponent, { error: error.value });
				else if (loadingComponent && !delayed.value) return createInnerComp(loadingComponent, instance);
			};
		}
	});
}
function createInnerComp(comp, parent) {
	const { ref: ref2, props, children, ce } = parent.vnode;
	const vnode = createVNode(comp, props, children);
	vnode.ref = ref2;
	vnode.ce = ce;
	delete parent.vnode.ce;
	return vnode;
}
var isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
var KeepAlive = {
	name: `KeepAlive`,
	__isKeepAlive: true,
	props: {
		include: [
			String,
			RegExp,
			Array
		],
		exclude: [
			String,
			RegExp,
			Array
		],
		max: [String, Number]
	},
	setup(props, { slots }) {
		const instance = getCurrentInstance();
		const sharedContext = instance.ctx;
		if (!sharedContext.renderer) return () => {
			const children = slots.default && slots.default();
			return children && children.length === 1 ? children[0] : children;
		};
		const cache = /* @__PURE__ */ new Map();
		const keys = /* @__PURE__ */ new Set();
		let current = null;
		const parentSuspense = instance.suspense;
		const { renderer: { p: patch, m: move, um: _unmount, o: { createElement } } } = sharedContext;
		const storageContainer = createElement("div");
		sharedContext.activate = (vnode, container, anchor, namespace, optimized) => {
			const instance2 = vnode.component;
			move(vnode, container, anchor, 0, parentSuspense);
			patch(instance2.vnode, vnode, container, anchor, instance2, parentSuspense, namespace, vnode.slotScopeIds, optimized);
			queuePostRenderEffect(() => {
				instance2.isDeactivated = false;
				if (instance2.a) invokeArrayFns(instance2.a);
				const vnodeHook = vnode.props && vnode.props.onVnodeMounted;
				if (vnodeHook) invokeVNodeHook(vnodeHook, instance2.parent, vnode);
			}, parentSuspense);
		};
		sharedContext.deactivate = (vnode) => {
			const instance2 = vnode.component;
			invalidateMount(instance2.m);
			invalidateMount(instance2.a);
			move(vnode, storageContainer, null, 1, parentSuspense);
			queuePostRenderEffect(() => {
				if (instance2.da) invokeArrayFns(instance2.da);
				const vnodeHook = vnode.props && vnode.props.onVnodeUnmounted;
				if (vnodeHook) invokeVNodeHook(vnodeHook, instance2.parent, vnode);
				instance2.isDeactivated = true;
			}, parentSuspense);
		};
		function unmount(vnode) {
			resetShapeFlag(vnode);
			_unmount(vnode, instance, parentSuspense, true);
		}
		function pruneCache(filter) {
			cache.forEach((vnode, key) => {
				const name = getComponentName(isAsyncWrapper(vnode) ? vnode.type.__asyncResolved || {} : vnode.type);
				if (name && !filter(name)) pruneCacheEntry(key);
			});
		}
		function pruneCacheEntry(key) {
			const cached = cache.get(key);
			if (cached && (!current || !isSameVNodeType(cached, current))) unmount(cached);
			else if (current) {
				resetShapeFlag(current);
				if (cached) resetShapeFlag(cached);
			}
			cache.delete(key);
			keys.delete(key);
		}
		watch(() => [props.include, props.exclude], ([include, exclude]) => {
			include && pruneCache((name) => matches(include, name));
			exclude && pruneCache((name) => !matches(exclude, name));
		}, {
			flush: "post",
			deep: true
		});
		let pendingCacheKey = null;
		const cacheSubtree = () => {
			if (pendingCacheKey != null) {
				if (isSuspense(instance.subTree.type)) queuePostRenderEffect(() => {
					const vnode = getInnerChild(instance.subTree);
					if (vnode.component) cache.set(pendingCacheKey, vnode);
				}, instance.subTree.suspense);
				else cache.set(pendingCacheKey, getInnerChild(instance.subTree));
			}
		};
		onMounted(cacheSubtree);
		onUpdated(cacheSubtree);
		onBeforeUnmount(() => {
			cache.forEach((cached) => {
				const { subTree, suspense } = instance;
				const vnode = getInnerChild(subTree);
				if (cached.type === vnode.type && cached.key === vnode.key) {
					resetShapeFlag(vnode);
					const da = vnode.component.da;
					da && queuePostRenderEffect(da, suspense);
					return;
				}
				unmount(cached);
			});
		});
		return () => {
			pendingCacheKey = null;
			if (!slots.default) return current = null;
			const children = slots.default();
			const rawVNode = children[0];
			if (children.length > 1) {
				current = null;
				return children;
			} else if (!isVNode(rawVNode) || !(rawVNode.shapeFlag & 4) && !(rawVNode.shapeFlag & 128)) {
				current = null;
				return rawVNode;
			}
			let vnode = getInnerChild(rawVNode);
			if (vnode.type === Comment) {
				current = null;
				return vnode;
			}
			const comp = vnode.type;
			const name = getComponentName(isAsyncWrapper(vnode) ? vnode.type.__asyncResolved || {} : comp);
			const { include, exclude, max } = props;
			if (include && (!name || !matches(include, name)) || exclude && name && matches(exclude, name)) {
				vnode.shapeFlag &= -257;
				current = vnode;
				return rawVNode;
			}
			const key = vnode.key == null ? comp : vnode.key;
			const cachedVNode = cache.get(key);
			if (vnode.el) {
				vnode = cloneVNode(vnode);
				if (rawVNode.shapeFlag & 128) rawVNode.ssContent = vnode;
			}
			pendingCacheKey = key;
			if (cachedVNode) {
				vnode.el = cachedVNode.el;
				vnode.component = cachedVNode.component;
				if (vnode.transition) setTransitionHooks(vnode, vnode.transition);
				vnode.shapeFlag |= 512;
				keys.delete(key);
				keys.add(key);
			} else {
				keys.add(key);
				if (max && keys.size > parseInt(max, 10)) pruneCacheEntry(keys.values().next().value);
			}
			vnode.shapeFlag |= 256;
			current = vnode;
			return isSuspense(rawVNode.type) ? rawVNode : vnode;
		};
	}
};
function matches(pattern, name) {
	if (isArray(pattern)) return pattern.some((p) => matches(p, name));
	else if (isString(pattern)) return pattern.split(",").includes(name);
	else if (isRegExp(pattern)) {
		pattern.lastIndex = 0;
		return pattern.test(name);
	}
	return false;
}
function onActivated(hook, target) {
	registerKeepAliveHook(hook, "a", target);
}
function onDeactivated(hook, target) {
	registerKeepAliveHook(hook, "da", target);
}
function registerKeepAliveHook(hook, type, target = currentInstance) {
	const wrappedHook = hook.__wdc || (hook.__wdc = () => {
		let current = target;
		while (current) {
			if (current.isDeactivated) return;
			current = current.parent;
		}
		return hook();
	});
	injectHook(type, wrappedHook, target);
	if (target) {
		let current = target.parent;
		while (current && current.parent) {
			if (isKeepAlive(current.parent.vnode)) injectToKeepAliveRoot(wrappedHook, type, target, current);
			current = current.parent;
		}
	}
}
function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
	const injected = injectHook(type, hook, keepAliveRoot, true);
	onUnmounted(() => {
		remove(keepAliveRoot[type], injected);
	}, target);
}
function resetShapeFlag(vnode) {
	vnode.shapeFlag &= -257;
	vnode.shapeFlag &= -513;
}
function getInnerChild(vnode) {
	return vnode.shapeFlag & 128 ? vnode.ssContent : vnode;
}
function injectHook(type, hook, target = currentInstance, prepend = false) {
	if (target) {
		const hooks = target[type] || (target[type] = []);
		const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
			pauseTracking();
			const reset = setCurrentInstance(target);
			const res = callWithAsyncErrorHandling(hook, target, type, args);
			reset();
			resetTracking();
			return res;
		});
		if (prepend) hooks.unshift(wrappedHook);
		else hooks.push(wrappedHook);
		return wrappedHook;
	}
}
var createHook = (lifecycle) => (hook, target = currentInstance) => {
	if (!isInSSRComponentSetup || lifecycle === "sp") injectHook(lifecycle, (...args) => hook(...args), target);
};
var onBeforeMount = createHook("bm");
var onMounted = createHook("m");
var onBeforeUpdate = createHook("bu");
var onUpdated = createHook("u");
var onBeforeUnmount = createHook("bum");
var onUnmounted = createHook("um");
var onServerPrefetch = createHook("sp");
var onRenderTriggered = createHook("rtg");
var onRenderTracked = createHook("rtc");
function onErrorCaptured(hook, target = currentInstance) {
	injectHook("ec", hook, target);
}
var COMPONENTS = "components";
var DIRECTIVES = "directives";
function resolveComponent(name, maybeSelfReference) {
	return resolveAsset(COMPONENTS, name, true, maybeSelfReference) || name;
}
var NULL_DYNAMIC_COMPONENT = /* @__PURE__ */ Symbol.for("v-ndc");
function resolveDynamicComponent(component) {
	if (isString(component)) return resolveAsset(COMPONENTS, component, false) || component;
	else return component || NULL_DYNAMIC_COMPONENT;
}
function resolveDirective(name) {
	return resolveAsset(DIRECTIVES, name);
}
function resolveAsset(type, name, warnMissing = true, maybeSelfReference = false) {
	const instance = currentRenderingInstance || currentInstance;
	if (instance) {
		const Component = instance.type;
		if (type === COMPONENTS) {
			const selfName = getComponentName(Component, false);
			if (selfName && (selfName === name || selfName === camelize(name) || selfName === capitalize(camelize(name)))) return Component;
		}
		const res = resolve(instance[type] || Component[type], name) || resolve(instance.appContext[type], name);
		if (!res && maybeSelfReference) return Component;
		return res;
	}
}
function resolve(registry, name) {
	return registry && (registry[name] || registry[camelize(name)] || registry[capitalize(camelize(name))]);
}
function renderList(source, renderItem, cache, index) {
	let ret;
	const cached = cache && cache[index];
	const sourceIsArray = isArray(source);
	if (sourceIsArray || isString(source)) {
		const sourceIsReactiveArray = sourceIsArray && /* @__PURE__ */ isReactive(source);
		let needsWrap = false;
		let isReadonlySource = false;
		if (sourceIsReactiveArray) {
			needsWrap = !/* @__PURE__ */ isShallow(source);
			isReadonlySource = /* @__PURE__ */ isReadonly(source);
			source = shallowReadArray(source);
		}
		ret = new Array(source.length);
		for (let i = 0, l = source.length; i < l; i++) ret[i] = renderItem(needsWrap ? isReadonlySource ? toReadonly(toReactive(source[i])) : toReactive(source[i]) : source[i], i, void 0, cached && cached[i]);
	} else if (typeof source === "number") {
		if (!Number.isInteger(source) || source < 0) ret = [];
		else {
			ret = new Array(source);
			for (let i = 0; i < source; i++) ret[i] = renderItem(i + 1, i, void 0, cached && cached[i]);
		}
	} else if (isObject(source)) {
		if (source[Symbol.iterator]) ret = Array.from(source, (item, i) => renderItem(item, i, void 0, cached && cached[i]));
		else {
			const keys = Object.keys(source);
			ret = new Array(keys.length);
			for (let i = 0, l = keys.length; i < l; i++) {
				const key = keys[i];
				ret[i] = renderItem(source[key], key, i, cached && cached[i]);
			}
		}
	} else ret = [];
	if (cache) cache[index] = ret;
	return ret;
}
function createSlots(slots, dynamicSlots) {
	for (let i = 0; i < dynamicSlots.length; i++) {
		const slot = dynamicSlots[i];
		if (isArray(slot)) for (let j = 0; j < slot.length; j++) slots[slot[j].name] = slot[j].fn;
		else if (slot) slots[slot.name] = slot.key ? (...args) => {
			const res = slot.fn(...args);
			if (res) res.key = slot.key;
			return res;
		} : slot.fn;
	}
	return slots;
}
function renderSlot(slots, name, props, fallback, noSlotted, branchKey) {
	if (props == null) props = {};
	if (currentRenderingInstance.ce || currentRenderingInstance.parent && isAsyncWrapper(currentRenderingInstance.parent) && currentRenderingInstance.parent.ce) {
		const slotProps = branchKey != null && props.key == null ? extend({}, props, { key: branchKey }) : props;
		const hasProps = Object.keys(slotProps).length > 0;
		if (name !== "default") slotProps.name = name;
		return openBlock(), createBlock(Fragment, null, [createVNode("slot", slotProps, fallback && fallback())], hasProps ? -2 : 64);
	}
	let slot = slots[name];
	if (slot && slot._c) slot._d = false;
	const prevStackSize = blockStack.length;
	openBlock();
	let rendered;
	try {
		const validSlotContent = slot && ensureValidVNode(slot(props));
		const slotKey = props.key || branchKey || validSlotContent && validSlotContent.key;
		rendered = createBlock(Fragment, { key: (slotKey && !isSymbol(slotKey) ? slotKey : `_${name}`) + (!validSlotContent && fallback ? "_fb" : "") }, validSlotContent || (fallback ? fallback() : []), validSlotContent && slots._ === 1 ? 64 : -2);
	} catch (err) {
		for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
		throw err;
	} finally {
		if (slot && slot._c) slot._d = true;
	}
	if (!noSlotted && rendered.scopeId) rendered.slotScopeIds = [rendered.scopeId + "-s"];
	return rendered;
}
function ensureValidVNode(vnodes) {
	return vnodes.some((child) => {
		if (!isVNode(child)) return true;
		if (child.type === Comment) return false;
		if (child.type === Fragment && !ensureValidVNode(child.children)) return false;
		return true;
	}) ? vnodes : null;
}
function toHandlers(obj, preserveCaseIfNecessary) {
	const ret = {};
	for (const key in obj) ret[preserveCaseIfNecessary && /[A-Z]/.test(key) ? `on:${key}` : toHandlerKey(key)] = obj[key];
	return ret;
}
var getPublicInstance = (i) => {
	if (!i) return null;
	if (isStatefulComponent(i)) return getComponentPublicInstance(i);
	return getPublicInstance(i.parent);
};
var publicPropertiesMap = /* @__PURE__ */ extend(/* @__PURE__ */ Object.create(null), {
	$: (i) => i,
	$el: (i) => i.vnode.el,
	$data: (i) => i.data,
	$props: (i) => i.props,
	$attrs: (i) => i.attrs,
	$slots: (i) => i.slots,
	$refs: (i) => i.refs,
	$parent: (i) => getPublicInstance(i.parent),
	$root: (i) => getPublicInstance(i.root),
	$host: (i) => i.ce,
	$emit: (i) => i.emit,
	$options: (i) => resolveMergedOptions(i),
	$forceUpdate: (i) => i.f || (i.f = () => {
		queueJob(i.update);
	}),
	$nextTick: (i) => i.n || (i.n = nextTick.bind(i.proxy)),
	$watch: (i) => instanceWatch.bind(i)
});
var hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
var PublicInstanceProxyHandlers = {
	get({ _: instance }, key) {
		if (key === "__v_skip") return true;
		const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
		if (key[0] !== "$") {
			const n = accessCache[key];
			if (n !== void 0) switch (n) {
				case 1: return setupState[key];
				case 2: return data[key];
				case 4: return ctx[key];
				case 3: return props[key];
			}
			else if (hasSetupBinding(setupState, key)) {
				accessCache[key] = 1;
				return setupState[key];
			} else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
				accessCache[key] = 2;
				return data[key];
			} else if (hasOwn(props, key)) {
				accessCache[key] = 3;
				return props[key];
			} else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
				accessCache[key] = 4;
				return ctx[key];
			} else if (shouldCacheAccess) accessCache[key] = 0;
		}
		const publicGetter = publicPropertiesMap[key];
		let cssModule, globalProperties;
		if (publicGetter) {
			if (key === "$attrs") track(instance.attrs, "get", "");
			return publicGetter(instance);
		} else if ((cssModule = type.__cssModules) && (cssModule = cssModule[key])) return cssModule;
		else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
			accessCache[key] = 4;
			return ctx[key];
		} else if (globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)) return globalProperties[key];
	},
	set({ _: instance }, key, value) {
		const { data, setupState, ctx } = instance;
		if (hasSetupBinding(setupState, key)) {
			setupState[key] = value;
			return true;
		} else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
			data[key] = value;
			return true;
		} else if (hasOwn(instance.props, key)) return false;
		if (key[0] === "$" && key.slice(1) in instance) return false;
		else ctx[key] = value;
		return true;
	},
	has({ _: { data, setupState, accessCache, ctx, appContext, props, type } }, key) {
		let cssModules;
		return !!(accessCache[key] || data !== EMPTY_OBJ && key[0] !== "$" && hasOwn(data, key) || hasSetupBinding(setupState, key) || hasOwn(props, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
	},
	defineProperty(target, key, descriptor) {
		if (descriptor.get != null) target._.accessCache[key] = 0;
		else if (hasOwn(descriptor, "value")) this.set(target, key, descriptor.value, null);
		return Reflect.defineProperty(target, key, descriptor);
	}
};
var RuntimeCompiledPublicInstanceProxyHandlers = /* @__PURE__ */ extend({}, PublicInstanceProxyHandlers, {
	get(target, key) {
		if (key === Symbol.unscopables) return;
		return PublicInstanceProxyHandlers.get(target, key, target);
	},
	has(_, key) {
		return key[0] !== "_" && !isGloballyAllowed(key);
	}
});
function defineProps() {
	return null;
}
function defineEmits() {
	return null;
}
function defineExpose(exposed) {}
function defineOptions(options) {}
function defineSlots() {
	return null;
}
function defineModel() {}
function withDefaults(props, defaults) {
	return null;
}
function useSlots() {
	return getContext("useSlots").slots;
}
function useAttrs() {
	return getContext("useAttrs").attrs;
}
function getContext(calledFunctionName) {
	const i = getCurrentInstance();
	return i.setupContext || (i.setupContext = createSetupContext(i));
}
function normalizePropsOrEmits(props) {
	return isArray(props) ? props.reduce((normalized, p) => (normalized[p] = null, normalized), {}) : props;
}
function mergeDefaults(raw, defaults) {
	const props = normalizePropsOrEmits(raw);
	for (const key in defaults) {
		if (key.startsWith("__skip")) continue;
		let opt = props[key];
		if (opt) {
			if (isArray(opt) || isFunction(opt)) opt = props[key] = {
				type: opt,
				default: defaults[key]
			};
			else opt.default = defaults[key];
		} else if (opt === null) opt = props[key] = { default: defaults[key] };
		if (opt && defaults[`__skip_${key}`]) opt.skipFactory = true;
	}
	return props;
}
function mergeModels(a, b) {
	if (!a || !b) return a || b;
	if (isArray(a) && isArray(b)) return a.concat(b);
	return extend({}, normalizePropsOrEmits(a), normalizePropsOrEmits(b));
}
function createPropsRestProxy(props, excludedKeys) {
	const ret = {};
	for (const key in props) if (!excludedKeys.includes(key)) Object.defineProperty(ret, key, {
		enumerable: true,
		get: () => props[key]
	});
	return ret;
}
function withAsyncContext(getAwaitable) {
	const ctx = getCurrentInstance();
	const inSSRSetup = isInSSRComponentSetup;
	let awaitable = getAwaitable();
	unsetCurrentInstance();
	if (inSSRSetup) setInSSRSetupState(false);
	const restore = () => {
		setCurrentInstance(ctx);
		if (inSSRSetup) setInSSRSetupState(true);
	};
	const cleanup = () => {
		if (getCurrentInstance() !== ctx) ctx.scope.off();
		unsetCurrentInstance();
		if (inSSRSetup) setInSSRSetupState(false);
	};
	if (isPromise(awaitable)) awaitable = awaitable.catch((e) => {
		restore();
		Promise.resolve().then(() => Promise.resolve().then(cleanup));
		throw e;
	});
	return [awaitable, () => {
		restore();
		Promise.resolve().then(cleanup);
	}];
}
var shouldCacheAccess = true;
function applyOptions(instance) {
	const options = resolveMergedOptions(instance);
	const publicThis = instance.proxy;
	const ctx = instance.ctx;
	shouldCacheAccess = false;
	if (options.beforeCreate) callHook$1(options.beforeCreate, instance, "bc");
	const { data: dataOptions, computed: computedOptions, methods, watch: watchOptions, provide: provideOptions, inject: injectOptions, created, beforeMount, mounted, beforeUpdate, updated, activated, deactivated, beforeDestroy, beforeUnmount, destroyed, unmounted, render, renderTracked, renderTriggered, errorCaptured, serverPrefetch, expose, inheritAttrs, components, directives, filters } = options;
	const checkDuplicateProperties = null;
	if (injectOptions) resolveInjections(injectOptions, ctx, checkDuplicateProperties);
	if (methods) for (const key in methods) {
		const methodHandler = methods[key];
		if (isFunction(methodHandler)) ctx[key] = methodHandler.bind(publicThis);
	}
	if (dataOptions) {
		const data = dataOptions.call(publicThis, publicThis);
		if (!isObject(data)) {} else instance.data = /* @__PURE__ */ reactive(data);
	}
	shouldCacheAccess = true;
	if (computedOptions) for (const key in computedOptions) {
		const opt = computedOptions[key];
		const c = computed({
			get: isFunction(opt) ? opt.bind(publicThis, publicThis) : isFunction(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP,
			set: !isFunction(opt) && isFunction(opt.set) ? opt.set.bind(publicThis) : NOOP
		});
		Object.defineProperty(ctx, key, {
			enumerable: true,
			configurable: true,
			get: () => c.value,
			set: (v) => c.value = v
		});
	}
	if (watchOptions) for (const key in watchOptions) createWatcher(watchOptions[key], ctx, publicThis, key);
	if (provideOptions) {
		const provides = isFunction(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
		Reflect.ownKeys(provides).forEach((key) => {
			provide(key, provides[key]);
		});
	}
	if (created) callHook$1(created, instance, "c");
	function registerLifecycleHook(register, hook) {
		if (isArray(hook)) hook.forEach((_hook) => register(_hook.bind(publicThis)));
		else if (hook) register(hook.bind(publicThis));
	}
	registerLifecycleHook(onBeforeMount, beforeMount);
	registerLifecycleHook(onMounted, mounted);
	registerLifecycleHook(onBeforeUpdate, beforeUpdate);
	registerLifecycleHook(onUpdated, updated);
	registerLifecycleHook(onActivated, activated);
	registerLifecycleHook(onDeactivated, deactivated);
	registerLifecycleHook(onErrorCaptured, errorCaptured);
	registerLifecycleHook(onRenderTracked, renderTracked);
	registerLifecycleHook(onRenderTriggered, renderTriggered);
	registerLifecycleHook(onBeforeUnmount, beforeUnmount);
	registerLifecycleHook(onUnmounted, unmounted);
	registerLifecycleHook(onServerPrefetch, serverPrefetch);
	if (isArray(expose)) {
		if (expose.length) {
			const exposed = instance.exposed || (instance.exposed = {});
			expose.forEach((key) => {
				Object.defineProperty(exposed, key, {
					get: () => publicThis[key],
					set: (val) => publicThis[key] = val,
					enumerable: true
				});
			});
		} else if (!instance.exposed) instance.exposed = {};
	}
	if (render && instance.render === NOOP) instance.render = render;
	if (inheritAttrs != null) instance.inheritAttrs = inheritAttrs;
	if (components) instance.components = components;
	if (directives) instance.directives = directives;
	if (serverPrefetch) markAsyncBoundary(instance);
}
function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
	if (isArray(injectOptions)) injectOptions = normalizeInject(injectOptions);
	for (const key in injectOptions) {
		const opt = injectOptions[key];
		let injected;
		if (isObject(opt)) {
			if ("default" in opt) injected = inject(opt.from || key, opt.default, true);
			else injected = inject(opt.from || key);
		} else injected = inject(opt);
		if (/* @__PURE__ */ isRef(injected)) Object.defineProperty(ctx, key, {
			enumerable: true,
			configurable: true,
			get: () => injected.value,
			set: (v) => injected.value = v
		});
		else ctx[key] = injected;
	}
}
function callHook$1(hook, instance, type) {
	callWithAsyncErrorHandling(isArray(hook) ? hook.map((h) => h.bind(instance.proxy)) : hook.bind(instance.proxy), instance, type);
}
function createWatcher(raw, ctx, publicThis, key) {
	let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
	if (isString(raw)) {
		const handler = ctx[raw];
		if (isFunction(handler)) watch(getter, handler);
	} else if (isFunction(raw)) watch(getter, raw.bind(publicThis));
	else if (isObject(raw)) {
		if (isArray(raw)) raw.forEach((r) => createWatcher(r, ctx, publicThis, key));
		else {
			const handler = isFunction(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
			if (isFunction(handler)) watch(getter, handler, raw);
		}
	}
}
function resolveMergedOptions(instance) {
	const base = instance.type;
	const { mixins, extends: extendsOptions } = base;
	const { mixins: globalMixins, optionsCache: cache, config: { optionMergeStrategies } } = instance.appContext;
	const cached = cache.get(base);
	let resolved;
	if (cached) resolved = cached;
	else if (!globalMixins.length && !mixins && !extendsOptions) resolved = base;
	else {
		resolved = {};
		if (globalMixins.length) globalMixins.forEach((m) => mergeOptions(resolved, m, optionMergeStrategies, true));
		mergeOptions(resolved, base, optionMergeStrategies);
	}
	if (isObject(base)) cache.set(base, resolved);
	return resolved;
}
function mergeOptions(to, from, strats, asMixin = false) {
	const { mixins, extends: extendsOptions } = from;
	if (extendsOptions) mergeOptions(to, extendsOptions, strats, true);
	if (mixins) mixins.forEach((m) => mergeOptions(to, m, strats, true));
	for (const key in from) if (asMixin && key === "expose") {} else {
		const strat = internalOptionMergeStrats[key] || strats && strats[key];
		to[key] = strat ? strat(to[key], from[key]) : from[key];
	}
	return to;
}
var internalOptionMergeStrats = {
	data: mergeDataFn,
	props: mergeEmitsOrPropsOptions,
	emits: mergeEmitsOrPropsOptions,
	methods: mergeObjectOptions,
	computed: mergeObjectOptions,
	beforeCreate: mergeAsArray,
	created: mergeAsArray,
	beforeMount: mergeAsArray,
	mounted: mergeAsArray,
	beforeUpdate: mergeAsArray,
	updated: mergeAsArray,
	beforeDestroy: mergeAsArray,
	beforeUnmount: mergeAsArray,
	destroyed: mergeAsArray,
	unmounted: mergeAsArray,
	activated: mergeAsArray,
	deactivated: mergeAsArray,
	errorCaptured: mergeAsArray,
	serverPrefetch: mergeAsArray,
	components: mergeObjectOptions,
	directives: mergeObjectOptions,
	watch: mergeWatchOptions,
	provide: mergeDataFn,
	inject: mergeInject
};
function mergeDataFn(to, from) {
	if (!from) return to;
	if (!to) return from;
	return function mergedDataFn() {
		return extend(isFunction(to) ? to.call(this, this) : to, isFunction(from) ? from.call(this, this) : from);
	};
}
function mergeInject(to, from) {
	return mergeObjectOptions(normalizeInject(to), normalizeInject(from));
}
function normalizeInject(raw) {
	if (isArray(raw)) {
		const res = {};
		for (let i = 0; i < raw.length; i++) res[raw[i]] = raw[i];
		return res;
	}
	return raw;
}
function mergeAsArray(to, from) {
	return to ? [...new Set([].concat(to, from))] : from;
}
function mergeObjectOptions(to, from) {
	return to ? extend(/* @__PURE__ */ Object.create(null), to, from) : from;
}
function mergeEmitsOrPropsOptions(to, from) {
	if (to) {
		if (isArray(to) && isArray(from)) return [.../* @__PURE__ */ new Set([...to, ...from])];
		return extend(/* @__PURE__ */ Object.create(null), normalizePropsOrEmits(to), normalizePropsOrEmits(from != null ? from : {}));
	} else return from;
}
function mergeWatchOptions(to, from) {
	if (!to) return from;
	if (!from) return to;
	const merged = extend(/* @__PURE__ */ Object.create(null), to);
	for (const key in from) merged[key] = mergeAsArray(to[key], from[key]);
	return merged;
}
function createAppContext() {
	return {
		app: null,
		config: {
			isNativeTag: NO,
			performance: false,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var uid$1 = 0;
function createAppAPI(render, hydrate) {
	return function createApp(rootComponent, rootProps = null) {
		if (!isFunction(rootComponent)) rootComponent = extend({}, rootComponent);
		if (rootProps != null && !isObject(rootProps)) rootProps = null;
		const context = createAppContext();
		const installedPlugins = /* @__PURE__ */ new WeakSet();
		const pluginCleanupFns = [];
		let isMounted = false;
		const app = context.app = {
			_uid: uid$1++,
			_component: rootComponent,
			_props: rootProps,
			_container: null,
			_context: context,
			_instance: null,
			version,
			get config() {
				return context.config;
			},
			set config(v) {},
			use(plugin, ...options) {
				if (installedPlugins.has(plugin)) {} else if (plugin && isFunction(plugin.install)) {
					installedPlugins.add(plugin);
					plugin.install(app, ...options);
				} else if (isFunction(plugin)) {
					installedPlugins.add(plugin);
					plugin(app, ...options);
				}
				return app;
			},
			mixin(mixin) {
				if (!context.mixins.includes(mixin)) context.mixins.push(mixin);
				return app;
			},
			component(name, component) {
				if (!component) return context.components[name];
				context.components[name] = component;
				return app;
			},
			directive(name, directive) {
				if (!directive) return context.directives[name];
				context.directives[name] = directive;
				return app;
			},
			mount(rootContainer, isHydrate, namespace) {
				if (!isMounted) {
					const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
					vnode.appContext = context;
					if (namespace === true) namespace = "svg";
					else if (namespace === false) namespace = void 0;
					if (isHydrate && hydrate) hydrate(vnode, rootContainer);
					else render(vnode, rootContainer, namespace);
					isMounted = true;
					app._container = rootContainer;
					rootContainer.__vue_app__ = app;
					return getComponentPublicInstance(vnode.component);
				}
			},
			onUnmount(cleanupFn) {
				pluginCleanupFns.push(cleanupFn);
			},
			unmount() {
				if (isMounted) {
					callWithAsyncErrorHandling(pluginCleanupFns, app._instance, 16);
					render(null, app._container);
					delete app._container.__vue_app__;
				}
			},
			provide(key, value) {
				context.provides[key] = value;
				return app;
			},
			runWithContext(fn) {
				const lastApp = currentApp;
				currentApp = app;
				try {
					return fn();
				} finally {
					currentApp = lastApp;
				}
			}
		};
		return app;
	};
}
var currentApp = null;
function useModel(props, name, options = EMPTY_OBJ) {
	const i = getCurrentInstance();
	const camelizedName = camelize(name);
	const hyphenatedName = hyphenate(name);
	const modifiers = getModelModifiers(props, camelizedName);
	const res = customRef((track, trigger) => {
		let localValue;
		let prevSetValue = EMPTY_OBJ;
		let prevEmittedValue;
		watchSyncEffect(() => {
			const propValue = props[camelizedName];
			if (hasChanged(localValue, propValue)) {
				localValue = propValue;
				trigger();
			}
		});
		return {
			get() {
				track();
				return options.get ? options.get(localValue) : localValue;
			},
			set(value) {
				const emittedValue = options.set ? options.set(value) : value;
				if (!hasChanged(emittedValue, localValue) && !(prevSetValue !== EMPTY_OBJ && hasChanged(value, prevSetValue))) return;
				const rawProps = i.vnode.props;
				const hasVModel = !!(rawProps && (name in rawProps || camelizedName in rawProps || hyphenatedName in rawProps) && (`onUpdate:${name}` in rawProps || `onUpdate:${camelizedName}` in rawProps || `onUpdate:${hyphenatedName}` in rawProps));
				if (!hasVModel) {
					localValue = value;
					trigger();
				}
				i.emit(`update:${name}`, emittedValue);
				if (hasChanged(value, prevSetValue) && (hasChanged(value, emittedValue) && !hasChanged(emittedValue, prevEmittedValue) || hasVModel && prevSetValue !== EMPTY_OBJ && !hasChanged(emittedValue, localValue))) trigger();
				prevSetValue = value;
				prevEmittedValue = emittedValue;
			}
		};
	});
	res[Symbol.iterator] = () => {
		let i2 = 0;
		return { next() {
			if (i2 < 2) return {
				value: i2++ ? modifiers || EMPTY_OBJ : res,
				done: false
			};
			else return { done: true };
		} };
	};
	return res;
}
var getModelModifiers = (props, modelName) => {
	return modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize(modelName)}Modifiers`] || props[`${hyphenate(modelName)}Modifiers`];
};
function emit(instance, event, ...rawArgs) {
	if (instance.isUnmounted) return;
	const props = instance.vnode.props || EMPTY_OBJ;
	let args = rawArgs;
	const isModelListener = event.startsWith("update:");
	const modifiers = isModelListener && getModelModifiers(props, event.slice(7));
	if (modifiers) {
		if (modifiers.trim) args = rawArgs.map((a) => isString(a) ? a.trim() : a);
		if (modifiers.number) args = args.map(looseToNumber);
	}
	let handlerName;
	let handler = props[handlerName = toHandlerKey(event)] || props[handlerName = toHandlerKey(camelize(event))];
	if (!handler && isModelListener) handler = props[handlerName = toHandlerKey(hyphenate(event))];
	if (handler) callWithAsyncErrorHandling(handler, instance, 6, args);
	const onceHandler = props[handlerName + `Once`];
	if (onceHandler) {
		if (!instance.emitted) instance.emitted = {};
		else if (instance.emitted[handlerName]) return;
		instance.emitted[handlerName] = true;
		callWithAsyncErrorHandling(onceHandler, instance, 6, args);
	}
}
var mixinEmitsCache = /* @__PURE__ */ new WeakMap();
function normalizeEmitsOptions(comp, appContext, asMixin = false) {
	const cache = asMixin ? mixinEmitsCache : appContext.emitsCache;
	const cached = cache.get(comp);
	if (cached !== void 0) return cached;
	const raw = comp.emits;
	let normalized = {};
	let hasExtends = false;
	if (!isFunction(comp)) {
		const extendEmits = (raw2) => {
			const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
			if (normalizedFromExtend) {
				hasExtends = true;
				extend(normalized, normalizedFromExtend);
			}
		};
		if (!asMixin && appContext.mixins.length) appContext.mixins.forEach(extendEmits);
		if (comp.extends) extendEmits(comp.extends);
		if (comp.mixins) comp.mixins.forEach(extendEmits);
	}
	if (!raw && !hasExtends) {
		if (isObject(comp)) cache.set(comp, null);
		return null;
	}
	if (isArray(raw)) raw.forEach((key) => normalized[key] = null);
	else extend(normalized, raw);
	if (isObject(comp)) cache.set(comp, normalized);
	return normalized;
}
function isEmitListener(options, key) {
	if (!options || !isOn(key)) return false;
	key = key.slice(2);
	key = key === "Once" ? key : key.replace(/Once$/, "");
	return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
}
function renderComponentRoot(instance) {
	const { type: Component, vnode, proxy, withProxy, propsOptions: [propsOptions], slots, attrs, emit, render, renderCache, props, data, setupState, ctx, inheritAttrs } = instance;
	const prev = setCurrentRenderingInstance(instance);
	let result;
	let fallthroughAttrs;
	try {
		if (vnode.shapeFlag & 4) {
			const proxyToUse = withProxy || proxy;
			const thisProxy = proxyToUse;
			result = normalizeVNode(render.call(thisProxy, proxyToUse, renderCache, props, setupState, data, ctx));
			fallthroughAttrs = attrs;
		} else {
			const render2 = Component;
			result = normalizeVNode(render2.length > 1 ? render2(props, {
				attrs,
				slots,
				emit
			}) : render2(props, null));
			fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
		}
	} catch (err) {
		blockStack.length = 0;
		handleError(err, instance, 1);
		result = createVNode(Comment);
	}
	let root = result;
	if (fallthroughAttrs && inheritAttrs !== false) {
		const keys = Object.keys(fallthroughAttrs);
		const { shapeFlag } = root;
		if (keys.length) {
			if (shapeFlag & 7) {
				if (propsOptions && keys.some(isModelListener)) fallthroughAttrs = filterModelListeners(fallthroughAttrs, propsOptions);
				root = cloneVNode(root, fallthroughAttrs, false, true);
			}
		}
	}
	if (vnode.dirs) {
		root = cloneVNode(root, null, false, true);
		root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
	}
	if (vnode.transition) setTransitionHooks(isTeleport(root.type) ? getInnerChild$1(root) || root : root, vnode.transition);
	result = root;
	setCurrentRenderingInstance(prev);
	return result;
}
function filterSingleRoot(children, recurse = true) {
	let singleRoot;
	for (let i = 0; i < children.length; i++) {
		const child = children[i];
		if (isVNode(child)) {
			if (child.type !== Comment || child.children === "v-if") {
				if (singleRoot) return;
				else singleRoot = child;
			}
		} else return;
	}
	return singleRoot;
}
var getFunctionalFallthrough = (attrs) => {
	let res;
	for (const key in attrs) if (key === "class" || key === "style" || isOn(key)) (res || (res = {}))[key] = attrs[key];
	return res;
};
var filterModelListeners = (attrs, props) => {
	const res = {};
	for (const key in attrs) if (!isModelListener(key) || !(key.slice(9) in props)) res[key] = attrs[key];
	return res;
};
function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
	const { props: prevProps, children: prevChildren, component } = prevVNode;
	const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
	const emits = component.emitsOptions;
	if (nextVNode.dirs || nextVNode.transition) return true;
	if (optimized && patchFlag >= 0) {
		if (patchFlag & 1024) return true;
		if (patchFlag & 16) {
			if (!prevProps) return !!nextProps;
			return hasPropsChanged(prevProps, nextProps, emits);
		} else if (patchFlag & 8) {
			const dynamicProps = nextVNode.dynamicProps;
			for (let i = 0; i < dynamicProps.length; i++) {
				const key = dynamicProps[i];
				if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) return true;
			}
		}
	} else {
		if (prevChildren || nextChildren) {
			if (!nextChildren || !nextChildren.$stable) return true;
		}
		if (prevProps === nextProps) return false;
		if (!prevProps) return !!nextProps;
		if (!nextProps) return true;
		return hasPropsChanged(prevProps, nextProps, emits);
	}
	return false;
}
function hasPropsChanged(prevProps, nextProps, emitsOptions) {
	const nextKeys = Object.keys(nextProps);
	if (nextKeys.length !== Object.keys(prevProps).length) return true;
	for (let i = 0; i < nextKeys.length; i++) {
		const key = nextKeys[i];
		if (!hasOwn(prevProps, key) || hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key)) return true;
	}
	return false;
}
function hasPropValueChanged(nextProps, prevProps, key) {
	const nextProp = nextProps[key];
	const prevProp = prevProps[key];
	if (key === "style" && isObject(nextProp) && isObject(prevProp)) return !looseEqual(nextProp, prevProp);
	return nextProp !== prevProp;
}
function updateHOCHostEl({ vnode, parent, suspense }, el) {
	while (parent) {
		const root = parent.subTree;
		if (root.suspense && root.suspense.activeBranch === vnode) {
			root.suspense.vnode.el = root.el = el;
			vnode = root;
		}
		if (root === vnode) {
			(vnode = parent.vnode).el = el;
			parent = parent.parent;
		} else break;
	}
	if (suspense && suspense.activeBranch === vnode) suspense.vnode.el = el;
}
var internalObjectProto = {};
var createInternalObject = () => Object.create(internalObjectProto);
var isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
function initProps(instance, rawProps, isStateful, isSSR = false) {
	const props = {};
	const attrs = createInternalObject();
	instance.propsDefaults = /* @__PURE__ */ Object.create(null);
	setFullProps(instance, rawProps, props, attrs);
	for (const key in instance.propsOptions[0]) if (!(key in props)) props[key] = void 0;
	if (isStateful) instance.props = isSSR ? props : /* @__PURE__ */ shallowReactive(props);
	else if (!instance.type.props) instance.props = attrs;
	else instance.props = props;
	instance.attrs = attrs;
}
function updateProps(instance, rawProps, rawPrevProps, optimized) {
	const { props, attrs, vnode: { patchFlag } } = instance;
	const rawCurrentProps = /* @__PURE__ */ toRaw(props);
	const [options] = instance.propsOptions;
	let hasAttrsChanged = false;
	if ((optimized || patchFlag > 0) && !(patchFlag & 16)) {
		if (patchFlag & 8) {
			const propsToUpdate = instance.vnode.dynamicProps;
			for (let i = 0; i < propsToUpdate.length; i++) {
				let key = propsToUpdate[i];
				if (isEmitListener(instance.emitsOptions, key)) continue;
				const value = rawProps[key];
				if (options) {
					if (hasOwn(attrs, key)) {
						if (value !== attrs[key]) {
							attrs[key] = value;
							hasAttrsChanged = true;
						}
					} else {
						const camelizedKey = camelize(key);
						props[camelizedKey] = resolvePropValue(options, rawCurrentProps, camelizedKey, value, instance, false);
					}
				} else if (value !== attrs[key]) {
					attrs[key] = value;
					hasAttrsChanged = true;
				}
			}
		}
	} else {
		if (setFullProps(instance, rawProps, props, attrs)) hasAttrsChanged = true;
		let kebabKey;
		for (const key in rawCurrentProps) if (!rawProps || !hasOwn(rawProps, key) && ((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey))) {
			if (options) {
				if (rawPrevProps && (rawPrevProps[key] !== void 0 || rawPrevProps[kebabKey] !== void 0)) props[key] = resolvePropValue(options, rawCurrentProps, key, void 0, instance, true);
			} else delete props[key];
		}
		if (attrs !== rawCurrentProps) {
			for (const key in attrs) if (!rawProps || !hasOwn(rawProps, key) && true) {
				delete attrs[key];
				hasAttrsChanged = true;
			}
		}
	}
	if (hasAttrsChanged) trigger(instance.attrs, "set", "");
}
function setFullProps(instance, rawProps, props, attrs) {
	const [options, needCastKeys] = instance.propsOptions;
	let hasAttrsChanged = false;
	let rawCastValues;
	if (rawProps) for (let key in rawProps) {
		if (isReservedProp(key)) continue;
		const value = rawProps[key];
		let camelKey;
		if (options && hasOwn(options, camelKey = camelize(key))) {
			if (!needCastKeys || !needCastKeys.includes(camelKey)) props[camelKey] = value;
			else (rawCastValues || (rawCastValues = {}))[camelKey] = value;
		} else if (!isEmitListener(instance.emitsOptions, key)) {
			if (!(key in attrs) || value !== attrs[key]) {
				attrs[key] = value;
				hasAttrsChanged = true;
			}
		}
	}
	if (needCastKeys) {
		const rawCurrentProps = /* @__PURE__ */ toRaw(props);
		const castValues = rawCastValues || EMPTY_OBJ;
		for (let i = 0; i < needCastKeys.length; i++) {
			const key = needCastKeys[i];
			props[key] = resolvePropValue(options, rawCurrentProps, key, castValues[key], instance, !hasOwn(castValues, key));
		}
	}
	return hasAttrsChanged;
}
function resolvePropValue(options, props, key, value, instance, isAbsent) {
	const opt = options[key];
	if (opt != null) {
		const hasDefault = hasOwn(opt, "default");
		if (hasDefault && value === void 0) {
			const defaultValue = opt.default;
			if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
				const { propsDefaults } = instance;
				if (key in propsDefaults) value = propsDefaults[key];
				else {
					const reset = setCurrentInstance(instance);
					value = propsDefaults[key] = defaultValue.call(null, props);
					reset();
				}
			} else value = defaultValue;
			if (instance.ce) instance.ce._setProp(key, value);
		}
		if (opt[0]) {
			if (isAbsent && !hasDefault) value = false;
			else if (opt[1] && (value === "" || value === hyphenate(key))) value = true;
		}
	}
	return value;
}
var mixinPropsCache = /* @__PURE__ */ new WeakMap();
function normalizePropsOptions(comp, appContext, asMixin = false) {
	const cache = asMixin ? mixinPropsCache : appContext.propsCache;
	const cached = cache.get(comp);
	if (cached) return cached;
	const raw = comp.props;
	const normalized = {};
	const needCastKeys = [];
	let hasExtends = false;
	if (!isFunction(comp)) {
		const extendProps = (raw2) => {
			hasExtends = true;
			const [props, keys] = normalizePropsOptions(raw2, appContext, true);
			extend(normalized, props);
			if (keys) needCastKeys.push(...keys);
		};
		if (!asMixin && appContext.mixins.length) appContext.mixins.forEach(extendProps);
		if (comp.extends) extendProps(comp.extends);
		if (comp.mixins) comp.mixins.forEach(extendProps);
	}
	if (!raw && !hasExtends) {
		if (isObject(comp)) cache.set(comp, EMPTY_ARR);
		return EMPTY_ARR;
	}
	if (isArray(raw)) for (let i = 0; i < raw.length; i++) {
		const normalizedKey = camelize(raw[i]);
		if (validatePropName(normalizedKey)) normalized[normalizedKey] = EMPTY_OBJ;
	}
	else if (raw) for (const key in raw) {
		const normalizedKey = camelize(key);
		if (validatePropName(normalizedKey)) {
			const opt = raw[key];
			const prop = normalized[normalizedKey] = isArray(opt) || isFunction(opt) ? { type: opt } : extend({}, opt);
			const propType = prop.type;
			let shouldCast = false;
			let shouldCastTrue = true;
			if (isArray(propType)) for (let index = 0; index < propType.length; ++index) {
				const type = propType[index];
				const typeName = isFunction(type) && type.name;
				if (typeName === "Boolean") {
					shouldCast = true;
					break;
				} else if (typeName === "String") shouldCastTrue = false;
			}
			else shouldCast = isFunction(propType) && propType.name === "Boolean";
			prop[0] = shouldCast;
			prop[1] = shouldCastTrue;
			if (shouldCast || hasOwn(prop, "default")) needCastKeys.push(normalizedKey);
		}
	}
	const res = [normalized, needCastKeys];
	if (isObject(comp)) cache.set(comp, res);
	return res;
}
function validatePropName(key) {
	if (key[0] !== "$" && !isReservedProp(key)) return true;
	return false;
}
var isInternalKey = (key) => key === "_" || key === "_ctx" || key === "$stable";
var normalizeSlotValue = (value) => isArray(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
var normalizeSlot = (key, rawSlot, ctx) => {
	if (rawSlot._n) return rawSlot;
	const normalized = withCtx((...args) => {
		return normalizeSlotValue(rawSlot(...args));
	}, ctx);
	normalized._c = false;
	return normalized;
};
var normalizeObjectSlots = (rawSlots, slots, instance) => {
	const ctx = rawSlots._ctx;
	for (const key in rawSlots) {
		if (isInternalKey(key)) continue;
		const value = rawSlots[key];
		if (isFunction(value)) slots[key] = normalizeSlot(key, value, ctx);
		else if (value != null) {
			const normalized = normalizeSlotValue(value);
			slots[key] = () => normalized;
		}
	}
};
var normalizeVNodeSlots = (instance, children) => {
	const normalized = normalizeSlotValue(children);
	instance.slots.default = () => normalized;
};
var assignSlots = (slots, children, optimized) => {
	for (const key in children) if (optimized || !isInternalKey(key)) slots[key] = children[key];
};
var initSlots = (instance, children, optimized) => {
	const slots = instance.slots = createInternalObject();
	if (instance.vnode.shapeFlag & 32) {
		const type = children._;
		if (type) {
			assignSlots(slots, children, optimized);
			if (optimized) def(slots, "_", type, true);
		} else normalizeObjectSlots(children, slots);
	} else if (children) normalizeVNodeSlots(instance, children);
};
var updateSlots = (instance, children, optimized) => {
	const { vnode, slots } = instance;
	let needDeletionCheck = true;
	let deletionComparisonTarget = EMPTY_OBJ;
	if (vnode.shapeFlag & 32) {
		const type = children._;
		if (type) {
			if (optimized && type === 1) needDeletionCheck = false;
			else assignSlots(slots, children, optimized);
		} else {
			needDeletionCheck = !children.$stable;
			normalizeObjectSlots(children, slots);
		}
		deletionComparisonTarget = children;
	} else if (children) {
		normalizeVNodeSlots(instance, children);
		deletionComparisonTarget = { default: 1 };
	}
	if (needDeletionCheck) {
		for (const key in slots) if (!isInternalKey(key) && deletionComparisonTarget[key] == null) delete slots[key];
	}
};
var queuePostRenderEffect = queueEffectWithSuspense;
function createRenderer(options) {
	return baseCreateRenderer(options);
}
function createHydrationRenderer(options) {
	return baseCreateRenderer(options, createHydrationFunctions);
}
function baseCreateRenderer(options, createHydrationFns) {
	const target = getGlobalThis();
	target.__VUE__ = true;
	const { insert: hostInsert, remove: hostRemove, patchProp: hostPatchProp, createElement: hostCreateElement, createText: hostCreateText, createComment: hostCreateComment, setText: hostSetText, setElementText: hostSetElementText, parentNode: hostParentNode, nextSibling: hostNextSibling, setScopeId: hostSetScopeId = NOOP, insertStaticContent: hostInsertStaticContent } = options;
	const patch = (n1, n2, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = !!n2.dynamicChildren) => {
		if (n1 === n2) return;
		if (n1 && !isSameVNodeType(n1, n2)) {
			anchor = getNextHostNode(n1);
			unmount(n1, parentComponent, parentSuspense, true);
			n1 = null;
		}
		if (n2.patchFlag === -2) {
			optimized = false;
			n2.dynamicChildren = null;
		}
		if (n2.dynamicChildren && n1 && n1.dynamicChildren && n1.dynamicChildren.hasOnce) {
			if (n2.dynamicChildren === EMPTY_ARR) n2.dynamicChildren = [];
			n2.dynamicChildren.hasOnce = true;
		}
		const { type, ref, shapeFlag } = n2;
		switch (type) {
			case Text:
				processText(n1, n2, container, anchor);
				break;
			case Comment:
				processCommentNode(n1, n2, container, anchor);
				break;
			case Static:
				if (n1 == null) mountStaticNode(n2, container, anchor, namespace);
				break;
			case Fragment:
				processFragment(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				break;
			default: if (shapeFlag & 1) processElement(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			else if (shapeFlag & 6) processComponent(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			else if (shapeFlag & 64) type.process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals);
			else if (shapeFlag & 128) type.process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals);
		}
		if (ref != null && parentComponent) setRef(ref, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
		else if (ref == null && n1 && n1.ref != null) setRef(n1.ref, null, parentSuspense, n1, true);
	};
	const processText = (n1, n2, container, anchor) => {
		if (n1 == null) hostInsert(n2.el = hostCreateText(n2.children), container, anchor);
		else {
			const el = n2.el = n1.el;
			if (n2.children !== n1.children) hostSetText(el, n2.children);
		}
	};
	const processCommentNode = (n1, n2, container, anchor) => {
		if (n1 == null) hostInsert(n2.el = hostCreateComment(n2.children || ""), container, anchor);
		else n2.el = n1.el;
	};
	const mountStaticNode = (n2, container, anchor, namespace) => {
		[n2.el, n2.anchor] = hostInsertStaticContent(n2.children, container, anchor, namespace, n2.el, n2.anchor);
	};
	const moveStaticNode = ({ el, anchor }, container, nextSibling) => {
		let next;
		while (el && el !== anchor) {
			next = hostNextSibling(el);
			hostInsert(el, container, nextSibling);
			el = next;
		}
		hostInsert(anchor, container, nextSibling);
	};
	const removeStaticNode = ({ el, anchor }) => {
		let next;
		while (el && el !== anchor) {
			next = hostNextSibling(el);
			hostRemove(el);
			el = next;
		}
		hostRemove(anchor);
	};
	const processElement = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		if (n2.type === "svg") namespace = "svg";
		else if (n2.type === "math") namespace = "mathml";
		if (n1 == null) mountElement(n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		else {
			const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
			try {
				if (customElement) customElement._beginPatch();
				patchElement(n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			} finally {
				if (customElement) customElement._endPatch();
			}
		}
	};
	const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		let el;
		let vnodeHook;
		const { props, shapeFlag, transition, dirs } = vnode;
		el = vnode.el = hostCreateElement(vnode.type, namespace, props && props.is, props);
		if (shapeFlag & 8) hostSetElementText(el, vnode.children);
		else if (shapeFlag & 16) mountChildren(vnode.children, el, null, parentComponent, parentSuspense, resolveChildrenNamespace(vnode, namespace), slotScopeIds, optimized);
		if (dirs) invokeDirectiveHook(vnode, null, parentComponent, "created");
		setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
		if (props) {
			for (const key in props) if (key !== "value" && !isReservedProp(key)) hostPatchProp(el, key, null, props[key], namespace, parentComponent);
			if ("value" in props) hostPatchProp(el, "value", null, props.value, namespace);
			if (vnodeHook = props.onVnodeBeforeMount) invokeVNodeHook(vnodeHook, parentComponent, vnode);
		}
		if (dirs) invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
		const needCallTransitionHooks = needTransition(parentSuspense, transition);
		if (needCallTransitionHooks) transition.beforeEnter(el);
		hostInsert(el, container, anchor);
		if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) queuePostRenderEffect(() => {
			try {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
				needCallTransitionHooks && transition.enter(el);
				dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
			} finally {}
		}, parentSuspense);
	};
	const setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
		if (scopeId) hostSetScopeId(el, scopeId);
		if (slotScopeIds) for (let i = 0; i < slotScopeIds.length; i++) hostSetScopeId(el, slotScopeIds[i]);
		if (parentComponent) {
			let subTree = parentComponent.subTree;
			if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
				const parentVNode = parentComponent.vnode;
				setScopeId(el, parentVNode, parentVNode.scopeId, parentVNode.slotScopeIds, parentComponent.parent);
			}
		}
	};
	const mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start = 0) => {
		for (let i = start; i < children.length; i++) {
			const child = children[i] = optimized ? cloneIfMounted(children[i]) : normalizeVNode(children[i]);
			patch(null, child, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		}
	};
	const patchElement = (n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		const el = n2.el = n1.el;
		let { patchFlag, dynamicChildren, dirs } = n2;
		patchFlag |= n1.patchFlag & 16;
		const oldProps = n1.props || EMPTY_OBJ;
		const newProps = n2.props || EMPTY_OBJ;
		let vnodeHook;
		parentComponent && toggleRecurse(parentComponent, false);
		if (vnodeHook = newProps.onVnodeBeforeUpdate) invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
		if (dirs) invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
		parentComponent && toggleRecurse(parentComponent, true);
		if (dynamicChildren && (!n1.dynamicChildren || n1.dynamicChildren.length !== dynamicChildren.length)) {
			patchFlag = 0;
			optimized = false;
			dynamicChildren = null;
		}
		if (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) hostSetElementText(el, "");
		if (dynamicChildren) patchBlockChildren(n1.dynamicChildren, dynamicChildren, el, parentComponent, parentSuspense, resolveChildrenNamespace(n2, namespace), slotScopeIds);
		else if (!optimized) patchChildren(n1, n2, el, null, parentComponent, parentSuspense, resolveChildrenNamespace(n2, namespace), slotScopeIds, false);
		if (patchFlag > 0) {
			if (patchFlag & 16) patchProps(el, oldProps, newProps, parentComponent, namespace);
			else {
				if (patchFlag & 2) {
					if (oldProps.class !== newProps.class) hostPatchProp(el, "class", null, newProps.class, namespace);
				}
				if (patchFlag & 4) hostPatchProp(el, "style", oldProps.style, newProps.style, namespace);
				if (patchFlag & 8) {
					const propsToUpdate = n2.dynamicProps;
					for (let i = 0; i < propsToUpdate.length; i++) {
						const key = propsToUpdate[i];
						const prev = oldProps[key];
						const next = newProps[key];
						if (next !== prev || key === "value") hostPatchProp(el, key, prev, next, namespace, parentComponent);
					}
				}
			}
			if (patchFlag & 1) {
				if (n1.children !== n2.children) hostSetElementText(el, n2.children);
			}
		} else if (!optimized && dynamicChildren == null) patchProps(el, oldProps, newProps, parentComponent, namespace);
		if ((vnodeHook = newProps.onVnodeUpdated) || dirs) queuePostRenderEffect(() => {
			vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
			dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
		}, parentSuspense);
	};
	const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
		for (let i = 0; i < newChildren.length; i++) {
			const oldVNode = oldChildren[i];
			const newVNode = newChildren[i];
			const oldEl = oldVNode.el || resolveAsyncComponentPlaceholder(oldVNode);
			const container = oldEl && (oldVNode.type === Fragment || !isSameVNodeType(oldVNode, newVNode) || oldVNode.shapeFlag & 198) ? hostParentNode(oldEl) : fallbackContainer;
			patch(oldVNode, newVNode, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, true);
		}
	};
	const patchProps = (el, oldProps, newProps, parentComponent, namespace) => {
		if (oldProps !== newProps) {
			if (oldProps !== EMPTY_OBJ) {
				for (const key in oldProps) if (!isReservedProp(key) && !(key in newProps)) hostPatchProp(el, key, oldProps[key], null, namespace, parentComponent);
			}
			for (const key in newProps) {
				if (isReservedProp(key)) continue;
				const next = newProps[key];
				const prev = oldProps[key];
				if (next !== prev && key !== "value") hostPatchProp(el, key, prev, next, namespace, parentComponent);
			}
			if ("value" in newProps) hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
		}
	};
	const processFragment = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		const fragmentStartAnchor = n2.el = n1 ? n1.el : hostCreateText("");
		const fragmentEndAnchor = n2.anchor = n1 ? n1.anchor : hostCreateText("");
		let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
		if (fragmentSlotScopeIds) slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
		if (n1 == null) {
			hostInsert(fragmentStartAnchor, container, anchor);
			hostInsert(fragmentEndAnchor, container, anchor);
			mountChildren(n2.children || [], container, fragmentEndAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		} else if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && n1.dynamicChildren && n1.dynamicChildren.length === dynamicChildren.length) {
			patchBlockChildren(n1.dynamicChildren, dynamicChildren, container, parentComponent, parentSuspense, namespace, slotScopeIds);
			if (n2.key != null || parentComponent && n2 === parentComponent.subTree) traverseStaticChildren(n1, n2, true);
		} else patchChildren(n1, n2, container, fragmentEndAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
	};
	const processComponent = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		n2.slotScopeIds = slotScopeIds;
		if (n1 == null) {
			if (n2.shapeFlag & 512) parentComponent.ctx.activate(n2, container, anchor, namespace, optimized);
			else mountComponent(n2, container, anchor, parentComponent, parentSuspense, namespace, optimized);
		} else updateComponent(n1, n2, optimized);
	};
	const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
		const instance = initialVNode.component = createComponentInstance(initialVNode, parentComponent, parentSuspense);
		if (isKeepAlive(initialVNode)) instance.ctx.renderer = internals;
		setupComponent(instance, false, optimized);
		if (instance.asyncDep) {
			parentSuspense && parentSuspense.registerDep(instance, setupRenderEffect, optimized, namespace);
			if (!initialVNode.el) {
				const placeholder = instance.subTree = createVNode(Comment);
				processCommentNode(null, placeholder, container, anchor);
				initialVNode.placeholder = placeholder.el;
			}
		} else setupRenderEffect(instance, initialVNode, container, anchor, parentSuspense, namespace, optimized);
	};
	const updateComponent = (n1, n2, optimized) => {
		const instance = n2.component = n1.component;
		if (shouldUpdateComponent(n1, n2, optimized)) {
			if (instance.asyncDep && !instance.asyncResolved) {
				n2.el = n1.el;
				n2.placeholder = n1.placeholder;
				updateComponentPreRender(instance, n2, optimized);
				return;
			} else {
				instance.next = n2;
				instance.update();
			}
		} else {
			n2.el = n1.el;
			n2.placeholder = n1.placeholder;
			instance.vnode = n2;
		}
	};
	const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
		const componentUpdateFn = () => {
			if (!instance.isMounted) {
				let vnodeHook;
				const { el, props } = initialVNode;
				const { bm, m, parent, root, type } = instance;
				const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
				toggleRecurse(instance, false);
				if (bm) invokeArrayFns(bm);
				if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) invokeVNodeHook(vnodeHook, parent, initialVNode);
				toggleRecurse(instance, true);
				if (el && hydrateNode) {
					const hydrateSubTree = () => {
						instance.subTree = renderComponentRoot(instance);
						hydrateNode(el, instance.subTree, instance, parentSuspense, null);
					};
					if (isAsyncWrapperVNode && type.__asyncHydrate) type.__asyncHydrate(el, instance, hydrateSubTree);
					else hydrateSubTree();
				} else {
					if (root.ce && root.ce._hasShadowRoot()) root.ce._injectChildStyle(type, instance.parent ? instance.parent.type : void 0);
					const subTree = instance.subTree = renderComponentRoot(instance);
					patch(null, subTree, container, anchor, instance, parentSuspense, namespace);
					initialVNode.el = subTree.el;
				}
				if (m) queuePostRenderEffect(m, parentSuspense);
				if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
					const scopedInitialVNode = initialVNode;
					queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode), parentSuspense);
				}
				if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) instance.a && queuePostRenderEffect(instance.a, parentSuspense);
				instance.isMounted = true;
				initialVNode = container = anchor = null;
			} else {
				let { next, bu, u, parent, vnode } = instance;
				{
					const nonHydratedAsyncRoot = locateNonHydratedAsyncRoot(instance);
					if (nonHydratedAsyncRoot) {
						if (next) {
							next.el = vnode.el;
							updateComponentPreRender(instance, next, optimized);
						}
						nonHydratedAsyncRoot.asyncDep.then(() => {
							queuePostRenderEffect(() => {
								if (!instance.isUnmounted) update();
							}, parentSuspense);
						});
						return;
					}
				}
				let originNext = next;
				let vnodeHook;
				toggleRecurse(instance, false);
				if (next) {
					next.el = vnode.el;
					updateComponentPreRender(instance, next, optimized);
				} else next = vnode;
				if (bu) invokeArrayFns(bu);
				if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) invokeVNodeHook(vnodeHook, parent, next, vnode);
				toggleRecurse(instance, true);
				const nextTree = renderComponentRoot(instance);
				const prevTree = instance.subTree;
				instance.subTree = nextTree;
				patch(prevTree, nextTree, hostParentNode(prevTree.el), getNextHostNode(prevTree), instance, parentSuspense, namespace);
				next.el = nextTree.el;
				if (originNext === null) updateHOCHostEl(instance, nextTree.el);
				if (u) queuePostRenderEffect(u, parentSuspense);
				if (vnodeHook = next.props && next.props.onVnodeUpdated) queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, next, vnode), parentSuspense);
			}
		};
		instance.scope.on();
		const effect = instance.effect = new ReactiveEffect(componentUpdateFn);
		instance.scope.off();
		const update = instance.update = effect.run.bind(effect);
		const job = instance.job = effect.runIfDirty.bind(effect);
		job.i = instance;
		job.id = instance.uid;
		effect.scheduler = () => queueJob(job);
		toggleRecurse(instance, true);
		update();
	};
	const updateComponentPreRender = (instance, nextVNode, optimized) => {
		nextVNode.component = instance;
		const prevProps = instance.vnode.props;
		instance.vnode = nextVNode;
		instance.next = null;
		updateProps(instance, nextVNode.props, prevProps, optimized);
		updateSlots(instance, nextVNode.children, optimized);
		pauseTracking();
		flushPreFlushCbs(instance);
		resetTracking();
	};
	const patchChildren = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = false) => {
		const c1 = n1 && n1.children;
		const prevShapeFlag = n1 ? n1.shapeFlag : 0;
		const c2 = n2.children;
		const { patchFlag, shapeFlag } = n2;
		if (patchFlag > 0) {
			if (patchFlag & 128) {
				patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				return;
			} else if (patchFlag & 256) {
				patchUnkeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				return;
			}
		}
		if (shapeFlag & 8) {
			if (prevShapeFlag & 16) unmountChildren(c1, parentComponent, parentSuspense);
			if (c2 !== c1) hostSetElementText(container, c2);
		} else if (prevShapeFlag & 16) {
			if (shapeFlag & 16) patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			else unmountChildren(c1, parentComponent, parentSuspense, true);
		} else {
			if (prevShapeFlag & 8) hostSetElementText(container, "");
			if (shapeFlag & 16) mountChildren(c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		}
	};
	const patchUnkeyedChildren = (c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		c1 = c1 || EMPTY_ARR;
		c2 = c2 || EMPTY_ARR;
		const oldLength = c1.length;
		const newLength = c2.length;
		const commonLength = Math.min(oldLength, newLength);
		let i = 0;
		for (; i < commonLength; i++) {
			const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
			patch(c1[i], nextChild, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		}
		if (oldLength > newLength) unmountChildren(c1, parentComponent, parentSuspense, true, false, commonLength);
		else mountChildren(c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, commonLength);
	};
	const patchKeyedChildren = (c1, c2, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		let i = 0;
		const l2 = c2.length;
		let e1 = c1.length - 1;
		let e2 = l2 - 1;
		while (i <= e1 && i <= e2) {
			const n1 = c1[i];
			const n2 = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
			if (isSameVNodeType(n1, n2)) patch(n1, n2, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			else break;
			i++;
		}
		while (i <= e1 && i <= e2) {
			const n1 = c1[e1];
			const n2 = c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]);
			if (isSameVNodeType(n1, n2)) patch(n1, n2, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			else break;
			e1--;
			e2--;
		}
		if (i > e1) {
			if (i <= e2) {
				const nextPos = e2 + 1;
				const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
				while (i <= e2) {
					patch(null, c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]), container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					i++;
				}
			}
		} else if (i > e2) while (i <= e1) {
			unmount(c1[i], parentComponent, parentSuspense, true);
			i++;
		}
		else {
			const s1 = i;
			const s2 = i;
			const keyToNewIndexMap = /* @__PURE__ */ new Map();
			for (i = s2; i <= e2; i++) {
				const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
				if (nextChild.key != null) keyToNewIndexMap.set(nextChild.key, i);
			}
			let j;
			let patched = 0;
			const toBePatched = e2 - s2 + 1;
			let moved = false;
			let maxNewIndexSoFar = 0;
			const newIndexToOldIndexMap = new Array(toBePatched);
			for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
			for (i = s1; i <= e1; i++) {
				const prevChild = c1[i];
				if (patched >= toBePatched) {
					unmount(prevChild, parentComponent, parentSuspense, true);
					continue;
				}
				let newIndex;
				if (prevChild.key != null) newIndex = keyToNewIndexMap.get(prevChild.key);
				else for (j = s2; j <= e2; j++) if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
					newIndex = j;
					break;
				}
				if (newIndex === void 0) unmount(prevChild, parentComponent, parentSuspense, true);
				else {
					newIndexToOldIndexMap[newIndex - s2] = i + 1;
					if (newIndex >= maxNewIndexSoFar) maxNewIndexSoFar = newIndex;
					else moved = true;
					patch(prevChild, c2[newIndex], container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					patched++;
				}
			}
			const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
			j = increasingNewIndexSequence.length - 1;
			for (i = toBePatched - 1; i >= 0; i--) {
				const nextIndex = s2 + i;
				const nextChild = c2[nextIndex];
				const anchorVNode = c2[nextIndex + 1];
				const anchor = nextIndex + 1 < l2 ? anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode) : parentAnchor;
				if (newIndexToOldIndexMap[i] === 0) patch(null, nextChild, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else if (moved) {
					if (j < 0 || i !== increasingNewIndexSequence[j]) move(nextChild, container, anchor, 2);
					else j--;
				}
			}
		}
	};
	const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
		const { el, type, transition, children, shapeFlag } = vnode;
		if (shapeFlag & 6) {
			move(vnode.component.subTree, container, anchor, moveType);
			return;
		}
		if (shapeFlag & 128) {
			vnode.suspense.move(container, anchor, moveType);
			return;
		}
		if (shapeFlag & 64) {
			type.move(vnode, container, anchor, internals);
			return;
		}
		if (type === Fragment) {
			hostInsert(el, container, anchor);
			for (let i = 0; i < children.length; i++) move(children[i], container, anchor, moveType);
			hostInsert(vnode.anchor, container, anchor);
			return;
		}
		if (type === Static) {
			moveStaticNode(vnode, container, anchor);
			return;
		}
		if (moveType !== 2 && shapeFlag & 1 && transition) {
			if (moveType === 0) {
				if (transition.persisted && !el[leaveCbKey]) hostInsert(el, container, anchor);
				else {
					transition.beforeEnter(el);
					hostInsert(el, container, anchor);
					queuePostRenderEffect(() => transition.enter(el), parentSuspense);
				}
			} else {
				const { leave, delayLeave, afterLeave } = transition;
				const remove2 = () => {
					if (vnode.ctx.isUnmounted) hostRemove(el);
					else hostInsert(el, container, anchor);
				};
				const performLeave = () => {
					const wasLeaving = el._isLeaving || !!el[leaveCbKey];
					if (el._isLeaving) el[leaveCbKey](true);
					if (transition.persisted && !wasLeaving) remove2();
					else leave(el, () => {
						remove2();
						afterLeave && afterLeave();
					});
				};
				if (delayLeave) delayLeave(el, remove2, performLeave);
				else performLeave();
			}
		} else hostInsert(el, container, anchor);
	};
	const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
		const { type, props, ref, children, dynamicChildren, shapeFlag, patchFlag, dirs, cacheIndex, memo } = vnode;
		if (patchFlag === -2 || dynamicChildren && dynamicChildren.hasOnce) optimized = false;
		if (ref != null) {
			pauseTracking();
			setRef(ref, null, parentSuspense, vnode, true);
			resetTracking();
		}
		if (cacheIndex != null && (!vnode.ctx || vnode.ctx === parentComponent)) parentComponent.renderCache[cacheIndex] = void 0;
		if (shapeFlag & 256) {
			parentComponent.ctx.deactivate(vnode);
			return;
		}
		const shouldInvokeDirs = shapeFlag & 1 && dirs;
		const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
		let vnodeHook;
		if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) invokeVNodeHook(vnodeHook, parentComponent, vnode);
		if (shapeFlag & 6) unmountComponent(vnode.component, parentSuspense, doRemove);
		else {
			if (shapeFlag & 128) {
				vnode.suspense.unmount(parentSuspense, doRemove);
				return;
			}
			if (shouldInvokeDirs) invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
			if (shapeFlag & 64) vnode.type.remove(vnode, parentComponent, parentSuspense, internals, doRemove);
			else if (dynamicChildren && !dynamicChildren.hasOnce && (type !== Fragment || patchFlag > 0 && patchFlag & 64)) unmountChildren(dynamicChildren, parentComponent, parentSuspense, false, true);
			else if (type === Fragment && patchFlag & 384 || !optimized && shapeFlag & 16) unmountChildren(children, parentComponent, parentSuspense);
			if (doRemove) remove(vnode);
		}
		const shouldInvalidateMemo = memo != null && cacheIndex == null;
		if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs || shouldInvalidateMemo) queuePostRenderEffect(() => {
			vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
			shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
			if (shouldInvalidateMemo) vnode.el = null;
		}, parentSuspense);
	};
	const remove = (vnode) => {
		const { type, el, anchor, transition } = vnode;
		const isFragment = type === Fragment;
		if (isFragment && !transition) {
			removeFragment(el, anchor);
			return;
		}
		if (type === Static) {
			removeStaticNode(vnode);
			if (transition && !transition.persisted && transition.afterLeave) transition.afterLeave();
			return;
		}
		const leavingNode = isFragment ? getTransitionRoot(vnode) : vnode;
		const performRemove = () => {
			if (isFragment) {
				if (hostParentNode(el)) removeFragment(el, anchor);
			} else hostRemove(el);
			if (transition && !transition.persisted && transition.afterLeave) transition.afterLeave();
		};
		if (leavingNode && leavingNode.shapeFlag & 1 && transition && !transition.persisted) {
			const { leave, delayLeave } = transition;
			const leavingEl = leavingNode.el;
			const performLeave = () => leave(leavingEl, performRemove);
			if (delayLeave) delayLeave(leavingEl, performRemove, performLeave);
			else performLeave();
		} else performRemove();
	};
	const removeFragment = (cur, end) => {
		let next;
		while (cur !== end) {
			next = hostNextSibling(cur);
			hostRemove(cur);
			cur = next;
		}
		hostRemove(end);
	};
	const unmountComponent = (instance, parentSuspense, doRemove) => {
		const { bum, scope, job, subTree, um, m, a } = instance;
		invalidateMount(m);
		invalidateMount(a);
		if (bum) invokeArrayFns(bum);
		scope.stop();
		if (job) {
			job.flags |= 8;
			unmount(subTree, instance, parentSuspense, doRemove);
		} else if (instance.vnode.el && subTree) {
			subTree.transition = instance.vnode.transition;
			unmount(subTree, instance, parentSuspense, doRemove);
		}
		if (um) queuePostRenderEffect(um, parentSuspense);
		queuePostRenderEffect(() => {
			instance.isUnmounted = true;
		}, parentSuspense);
	};
	const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start = 0) => {
		for (let i = start; i < children.length; i++) unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
	};
	const getNextHostNode = (vnode) => {
		if (vnode.shapeFlag & 6) return getNextHostNode(vnode.component.subTree);
		if (vnode.shapeFlag & 128) return vnode.suspense.next();
		const el = hostNextSibling(vnode.anchor || vnode.el);
		const teleportEnd = el && el[TeleportEndKey];
		return teleportEnd ? hostNextSibling(teleportEnd) : el;
	};
	const render = (vnode, container, namespace) => {
		flushOnAppMount(() => {
			if (vnode == null) {
				if (container._vnode) unmount(container._vnode, null, null, true);
			} else patch(container._vnode || null, vnode, container, null, null, null, namespace);
			container._vnode = vnode;
		}, vnode && container._vnode ? void 0 : vnode && vnode.component ? vnode.component.uid : getNextUid());
	};
	const internals = {
		p: patch,
		um: unmount,
		m: move,
		r: remove,
		mt: mountComponent,
		mc: mountChildren,
		pc: patchChildren,
		pbc: patchBlockChildren,
		n: getNextHostNode,
		o: options
	};
	let hydrate;
	let hydrateNode;
	if (createHydrationFns) [hydrate, hydrateNode] = createHydrationFns(internals);
	return {
		render,
		hydrate,
		createApp: createAppAPI(render, hydrate)
	};
}
function resolveChildrenNamespace({ type, props }, currentNamespace) {
	return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
}
function toggleRecurse({ effect, job }, allowed) {
	if (allowed) {
		effect.flags |= 32;
		job.flags |= 4;
	} else {
		effect.flags &= -33;
		job.flags &= -5;
	}
}
function needTransition(parentSuspense, transition) {
	return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
}
function traverseStaticChildren(n1, n2, shallow = false) {
	const ch1 = n1.children;
	const ch2 = n2.children;
	if (isArray(ch1) && isArray(ch2)) for (let i = 0; i < ch1.length; i++) {
		const c1 = ch1[i];
		let c2 = ch2[i];
		if (c2.shapeFlag & 1 && !c2.dynamicChildren) {
			if (c2.patchFlag <= 0 || c2.patchFlag === 32) {
				c2 = ch2[i] = cloneIfMounted(ch2[i]);
				c2.el = c1.el;
			}
			if (!shallow && c2.patchFlag !== -2) traverseStaticChildren(c1, c2);
		}
		if (c2.type === Text) {
			if (c2.patchFlag === -1) c2 = ch2[i] = cloneIfMounted(c2);
			c2.el = c1.el;
		}
		if (c2.type === Comment && !c2.el) c2.el = c1.el;
	}
}
function getSequence(arr) {
	const p = arr.slice();
	const result = [0];
	let i, j, u, v, c;
	const len = arr.length;
	for (i = 0; i < len; i++) {
		const arrI = arr[i];
		if (arrI !== 0) {
			j = result[result.length - 1];
			if (arr[j] < arrI) {
				p[i] = j;
				result.push(i);
				continue;
			}
			u = 0;
			v = result.length - 1;
			while (u < v) {
				c = u + v >> 1;
				if (arr[result[c]] < arrI) u = c + 1;
				else v = c;
			}
			if (arrI < arr[result[u]]) {
				if (u > 0) p[i] = result[u - 1];
				result[u] = i;
			}
		}
	}
	u = result.length;
	v = result[u - 1];
	while (u-- > 0) {
		result[u] = v;
		v = p[v];
	}
	return result;
}
function locateNonHydratedAsyncRoot(instance) {
	const subComponent = instance.subTree.component;
	if (subComponent) {
		if (subComponent.asyncDep && !subComponent.asyncResolved) return subComponent;
		else return locateNonHydratedAsyncRoot(subComponent);
	}
}
function invalidateMount(hooks) {
	if (hooks) for (let i = 0; i < hooks.length; i++) hooks[i].flags |= 8;
}
function resolveAsyncComponentPlaceholder(anchorVnode) {
	if (anchorVnode.placeholder) return anchorVnode.placeholder;
	const instance = anchorVnode.component;
	if (instance) return resolveAsyncComponentPlaceholder(instance.subTree);
	return null;
}
var isSuspense = (type) => type.__isSuspense;
var suspenseId = 0;
var Suspense = {
	name: "Suspense",
	__isSuspense: true,
	process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, rendererInternals) {
		if (n1 == null) mountSuspense(n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, rendererInternals);
		else {
			if (parentSuspense && parentSuspense.deps > 0 && !n1.suspense.isInFallback && !parentSuspense.isHydrating) {
				n2.suspense = n1.suspense;
				n2.suspense.vnode = n2;
				n2.el = n1.el;
				return;
			}
			patchSuspense(n1, n2, container, anchor, parentComponent, namespace, slotScopeIds, optimized, rendererInternals);
		}
	},
	hydrate: hydrateSuspense,
	normalize: normalizeSuspenseChildren
};
function triggerEvent(vnode, name) {
	const eventListener = vnode.props && vnode.props[name];
	if (isFunction(eventListener)) eventListener();
}
function mountSuspense(vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, rendererInternals) {
	const { p: patch, o: { createElement } } = rendererInternals;
	const hiddenContainer = createElement("div");
	const suspense = vnode.suspense = createSuspenseBoundary(vnode, parentSuspense, parentComponent, container, hiddenContainer, anchor, namespace, slotScopeIds, optimized, rendererInternals);
	patch(null, suspense.pendingBranch = vnode.ssContent, hiddenContainer, null, parentComponent, suspense, namespace, slotScopeIds);
	if (suspense.deps > 0) {
		triggerEvent(vnode, "onPending");
		triggerEvent(vnode, "onFallback");
		patch(null, vnode.ssFallback, container, anchor, parentComponent, null, namespace, slotScopeIds);
		setActiveBranch(suspense, vnode.ssFallback);
	} else suspense.resolve(false, true);
}
function patchSuspense(n1, n2, container, anchor, parentComponent, namespace, slotScopeIds, optimized, { p: patch, um: unmount, o: { createElement } }) {
	const suspense = n2.suspense = n1.suspense;
	suspense.vnode = n2;
	n2.el = n1.el;
	const newBranch = n2.ssContent;
	const newFallback = n2.ssFallback;
	const { activeBranch, pendingBranch, isInFallback, isHydrating } = suspense;
	if (pendingBranch) {
		suspense.pendingBranch = newBranch;
		if (isSameVNodeType(pendingBranch, newBranch)) {
			suspense.deps++;
			patch(pendingBranch, newBranch, isHydrating ? container : suspense.hiddenContainer, null, parentComponent, suspense, namespace, slotScopeIds, optimized);
			suspense.deps--;
			if (suspense.deps <= 0) suspense.resolve();
			else if (isInFallback) {
				if (!isHydrating && !suspense.isFallbackMountPending) {
					patch(activeBranch, newFallback, container, anchor, parentComponent, null, namespace, slotScopeIds, optimized);
					setActiveBranch(suspense, newFallback);
				}
			}
		} else {
			suspense.pendingId = suspenseId++;
			if (isHydrating) {
				suspense.isHydrating = false;
				suspense.activeBranch = pendingBranch;
			} else unmount(pendingBranch, parentComponent, suspense);
			suspense.deps = 0;
			suspense.effects.length = 0;
			suspense.hiddenContainer = createElement("div");
			if (isInFallback) {
				patch(null, newBranch, suspense.hiddenContainer, null, parentComponent, suspense, namespace, slotScopeIds, optimized);
				if (suspense.deps <= 0) suspense.resolve();
				else if (!suspense.isFallbackMountPending) {
					patch(activeBranch, newFallback, container, anchor, parentComponent, null, namespace, slotScopeIds, optimized);
					setActiveBranch(suspense, newFallback);
				}
			} else if (activeBranch && isSameVNodeType(activeBranch, newBranch)) {
				patch(activeBranch, newBranch, container, anchor, parentComponent, suspense, namespace, slotScopeIds, optimized);
				suspense.resolve(true);
			} else {
				patch(null, newBranch, suspense.hiddenContainer, null, parentComponent, suspense, namespace, slotScopeIds, optimized);
				if (suspense.deps <= 0) suspense.resolve();
			}
		}
	} else if (activeBranch && isSameVNodeType(activeBranch, newBranch)) {
		patch(activeBranch, newBranch, container, anchor, parentComponent, suspense, namespace, slotScopeIds, optimized);
		setActiveBranch(suspense, newBranch);
	} else {
		triggerEvent(n2, "onPending");
		suspense.pendingBranch = newBranch;
		if (newBranch.shapeFlag & 512) suspense.pendingId = newBranch.component.suspenseId;
		else suspense.pendingId = suspenseId++;
		patch(null, newBranch, suspense.hiddenContainer, null, parentComponent, suspense, namespace, slotScopeIds, optimized);
		if (suspense.deps <= 0) suspense.resolve();
		else {
			const { timeout, pendingId } = suspense;
			if (timeout > 0) setTimeout(() => {
				if (suspense.pendingId === pendingId) suspense.fallback(newFallback);
			}, timeout);
			else if (timeout === 0) suspense.fallback(newFallback);
		}
	}
}
function createSuspenseBoundary(vnode, parentSuspense, parentComponent, container, hiddenContainer, anchor, namespace, slotScopeIds, optimized, rendererInternals, isHydrating = false) {
	const { p: patch, m: move, um: unmount, n: next, o: { parentNode, remove } } = rendererInternals;
	let parentSuspenseId;
	const isSuspensible = isVNodeSuspensible(vnode);
	if (isSuspensible) {
		if (parentSuspense && parentSuspense.pendingBranch) {
			parentSuspenseId = parentSuspense.pendingId;
			parentSuspense.deps++;
		}
	}
	const timeout = vnode.props ? toNumber(vnode.props.timeout) : void 0;
	const initialAnchor = anchor;
	const suspense = {
		vnode,
		parent: parentSuspense,
		parentComponent,
		namespace,
		container,
		hiddenContainer,
		deps: 0,
		pendingId: suspenseId++,
		timeout: typeof timeout === "number" ? timeout : -1,
		activeBranch: null,
		isFallbackMountPending: false,
		pendingBranch: null,
		isInFallback: !isHydrating,
		isHydrating,
		isUnmounted: false,
		effects: [],
		resolve(resume = false, sync = false) {
			const { vnode: vnode2, activeBranch, pendingBranch, pendingId, effects, parentComponent: parentComponent2, container: container2, isInFallback } = suspense;
			let delayEnter = false;
			if (suspense.isHydrating) suspense.isHydrating = false;
			else if (!resume) {
				delayEnter = activeBranch && pendingBranch.transition && pendingBranch.transition.mode === "out-in";
				let hasUpdatedAnchor = false;
				if (delayEnter) activeBranch.transition.afterLeave = () => {
					if (pendingId === suspense.pendingId) {
						move(pendingBranch, container2, anchor === initialAnchor && !hasUpdatedAnchor ? next(activeBranch) : anchor, 0);
						queuePostFlushCb(effects);
						if (isInFallback && vnode2.ssFallback) vnode2.ssFallback.el = null;
					}
				};
				if (activeBranch && !suspense.isFallbackMountPending) {
					if (parentNode(activeBranch.el) === container2) {
						anchor = next(activeBranch);
						hasUpdatedAnchor = true;
					}
					unmount(activeBranch, parentComponent2, suspense, true);
					if (!delayEnter && isInFallback && vnode2.ssFallback) queuePostRenderEffect(() => vnode2.ssFallback.el = null, suspense);
				}
				if (!delayEnter) move(pendingBranch, container2, anchor, 0);
			}
			suspense.isFallbackMountPending = false;
			setActiveBranch(suspense, pendingBranch);
			suspense.pendingBranch = null;
			suspense.isInFallback = false;
			let parent = suspense.parent;
			let hasUnresolvedAncestor = false;
			while (parent) {
				if (parent.pendingBranch) {
					for (let i = 0; i < effects.length; i++) parent.effects.push(effects[i]);
					hasUnresolvedAncestor = true;
					break;
				}
				parent = parent.parent;
			}
			if (!hasUnresolvedAncestor && !delayEnter) queuePostFlushCb(effects);
			suspense.effects = [];
			if (isSuspensible) {
				if (parentSuspense && parentSuspense.pendingBranch && parentSuspenseId === parentSuspense.pendingId) {
					parentSuspenseId = void 0;
					parentSuspense.deps--;
					if (parentSuspense.deps === 0 && !sync) parentSuspense.resolve();
				}
			}
			triggerEvent(vnode2, "onResolve");
		},
		fallback(fallbackVNode) {
			if (!suspense.pendingBranch) return;
			const { vnode: vnode2, activeBranch, parentComponent: parentComponent2, container: container2, namespace: namespace2 } = suspense;
			triggerEvent(vnode2, "onFallback");
			const anchor2 = next(activeBranch);
			const mountFallback = () => {
				suspense.isFallbackMountPending = false;
				if (!suspense.isInFallback) return;
				const latestFallback = suspense.vnode.ssFallback;
				patch(null, latestFallback, container2, anchor2, parentComponent2, null, namespace2, slotScopeIds, optimized);
				setActiveBranch(suspense, latestFallback);
			};
			const delayEnter = fallbackVNode.transition && fallbackVNode.transition.mode === "out-in";
			if (delayEnter) {
				suspense.isFallbackMountPending = true;
				activeBranch.transition.afterLeave = mountFallback;
			}
			suspense.isInFallback = true;
			unmount(activeBranch, parentComponent2, null, true);
			if (!delayEnter) mountFallback();
		},
		move(container2, anchor2, type) {
			suspense.activeBranch && move(suspense.activeBranch, container2, anchor2, type);
			suspense.container = container2;
		},
		next() {
			return suspense.activeBranch && next(suspense.activeBranch);
		},
		registerDep(instance, setupRenderEffect, optimized2, namespace2) {
			const isInPendingSuspense = !!suspense.pendingBranch;
			if (isInPendingSuspense) suspense.deps++;
			const hydratedEl = instance.vnode.el;
			instance.asyncDep.catch((err) => {
				handleError(err, instance, 0);
			}).then((asyncSetupResult) => {
				if (instance.isUnmounted || suspense.isUnmounted || suspense.pendingId !== instance.suspenseId) return;
				unsetCurrentInstance();
				if (!instance.scope.active) {
					if (isInPendingSuspense && --suspense.deps === 0) suspense.resolve();
					return;
				}
				instance.asyncResolved = true;
				const { vnode: vnode2 } = instance;
				handleSetupResult(instance, asyncSetupResult, false);
				if (hydratedEl) vnode2.el = hydratedEl;
				const placeholder = !hydratedEl && instance.subTree.el;
				setupRenderEffect(instance, vnode2, parentNode(hydratedEl || instance.subTree.el), hydratedEl ? null : next(instance.subTree), suspense, namespace2, optimized2);
				if (placeholder) {
					vnode2.placeholder = null;
					remove(placeholder);
				}
				updateHOCHostEl(instance, vnode2.el);
				if (isInPendingSuspense && --suspense.deps === 0) suspense.resolve();
			});
		},
		unmount(parentSuspense2, doRemove) {
			suspense.isUnmounted = true;
			if (suspense.activeBranch) unmount(suspense.activeBranch, parentComponent, parentSuspense2, doRemove);
			if (suspense.pendingBranch) unmount(suspense.pendingBranch, parentComponent, parentSuspense2, doRemove);
		}
	};
	return suspense;
}
function hydrateSuspense(node, vnode, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, rendererInternals, hydrateNode) {
	const suspense = vnode.suspense = createSuspenseBoundary(vnode, parentSuspense, parentComponent, node.parentNode, document.createElement("div"), null, namespace, slotScopeIds, optimized, rendererInternals, true);
	const result = hydrateNode(node, suspense.pendingBranch = vnode.ssContent, parentComponent, suspense, slotScopeIds, optimized);
	if (suspense.deps === 0) suspense.resolve(false, true);
	return result;
}
function normalizeSuspenseChildren(vnode) {
	const { shapeFlag, children } = vnode;
	const isSlotChildren = shapeFlag & 32;
	vnode.ssContent = normalizeSuspenseSlot(isSlotChildren ? children.default : children);
	vnode.ssFallback = isSlotChildren ? normalizeSuspenseSlot(children.fallback) : createVNode(Comment);
}
function normalizeSuspenseSlot(s) {
	let block;
	if (isFunction(s)) {
		const trackBlock = isBlockTreeEnabled && s._c;
		if (trackBlock) {
			s._d = false;
			openBlock();
		}
		s = s();
		if (trackBlock) {
			s._d = true;
			block = currentBlock;
			closeBlock();
		}
	}
	if (isArray(s)) s = filterSingleRoot(s);
	s = normalizeVNode(s);
	if (block && !s.dynamicChildren) s.dynamicChildren = block.filter((c) => c !== s);
	return s;
}
function queueEffectWithSuspense(fn, suspense) {
	if (suspense && suspense.pendingBranch) {
		if (isArray(fn)) suspense.effects.push(...fn);
		else suspense.effects.push(fn);
	} else queuePostFlushCb(fn);
}
function setActiveBranch(suspense, branch) {
	suspense.activeBranch = branch;
	const { vnode, parentComponent } = suspense;
	let el = branch.el;
	while (!el && branch.component) {
		branch = branch.component.subTree;
		el = branch.el;
	}
	vnode.el = el;
	if (parentComponent && parentComponent.subTree === vnode) {
		parentComponent.vnode.el = el;
		updateHOCHostEl(parentComponent, el);
	}
}
function isVNodeSuspensible(vnode) {
	const suspensible = vnode.props && vnode.props.suspensible;
	return suspensible != null && suspensible !== false;
}
var Fragment = /* @__PURE__ */ Symbol.for("v-fgt");
var Text = /* @__PURE__ */ Symbol.for("v-txt");
var Comment = /* @__PURE__ */ Symbol.for("v-cmt");
var Static = /* @__PURE__ */ Symbol.for("v-stc");
var blockStack = [];
var currentBlock = null;
function openBlock(disableTracking = false) {
	blockStack.push(currentBlock = disableTracking ? null : []);
}
function closeBlock() {
	blockStack.pop();
	currentBlock = blockStack[blockStack.length - 1] || null;
}
var isBlockTreeEnabled = 1;
function setBlockTracking(value, inVOnce = false) {
	isBlockTreeEnabled += value;
	if (value < 0 && currentBlock && inVOnce) currentBlock.hasOnce = true;
}
function setupBlock(vnode) {
	vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
	closeBlock();
	if (isBlockTreeEnabled > 0 && currentBlock) currentBlock.push(vnode);
	return vnode;
}
function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
	return setupBlock(createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, true));
}
function createBlock(type, props, children, patchFlag, dynamicProps) {
	return setupBlock(createVNode(type, props, children, patchFlag, dynamicProps, true));
}
function isVNode(value) {
	return value ? value.__v_isVNode === true : false;
}
function isSameVNodeType(n1, n2) {
	return n1.type === n2.type && n1.key === n2.key;
}
function transformVNodeArgs(transformer) {}
var normalizeKey = ({ key }) => key != null ? key : null;
var normalizeRef = ({ ref, ref_key, ref_for }) => {
	if (typeof ref === "number") ref = "" + ref;
	return ref != null ? isString(ref) || /* @__PURE__ */ isRef(ref) || isFunction(ref) ? {
		i: currentRenderingInstance,
		r: ref,
		k: ref_key,
		f: !!ref_for
	} : ref : null;
};
function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
	const vnode = {
		__v_isVNode: true,
		__v_skip: true,
		type,
		props,
		key: props && normalizeKey(props),
		ref: props && normalizeRef(props),
		scopeId: currentScopeId,
		slotScopeIds: null,
		children,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag,
		patchFlag,
		dynamicProps,
		dynamicChildren: null,
		appContext: null,
		ctx: currentRenderingInstance
	};
	if (needFullChildrenNormalization) {
		normalizeChildren(vnode, children);
		if (shapeFlag & 128) type.normalize(vnode);
	} else if (children) vnode.shapeFlag |= isString(children) ? 8 : 16;
	if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock && (vnode.patchFlag > 0 || shapeFlag & 6) && vnode.patchFlag !== 32) currentBlock.push(vnode);
	return vnode;
}
var createVNode = _createVNode;
function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
	if (!type || type === NULL_DYNAMIC_COMPONENT) type = Comment;
	if (isVNode(type)) {
		const cloned = cloneVNode(type, props, true);
		if (children) normalizeChildren(cloned, children);
		if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
			if (cloned.shapeFlag & 6) currentBlock[currentBlock.indexOf(type)] = cloned;
			else currentBlock.push(cloned);
		}
		cloned.patchFlag = -2;
		return cloned;
	}
	if (isClassComponent(type)) type = type.__vccOpts;
	if (props) {
		props = guardReactiveProps(props);
		let { class: klass, style } = props;
		if (klass && !isString(klass)) props.class = normalizeClass(klass);
		if (isObject(style)) {
			if (/* @__PURE__ */ isProxy(style) && !isArray(style)) style = extend({}, style);
			props.style = normalizeStyle(style);
		}
	}
	const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
	return createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, isBlockNode, true);
}
function guardReactiveProps(props) {
	if (!props) return null;
	return /* @__PURE__ */ isProxy(props) || isInternalObject(props) ? extend({}, props) : props;
}
function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
	const { props, ref, patchFlag, children, transition } = vnode;
	const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
	const cloned = {
		__v_isVNode: true,
		__v_skip: true,
		type: vnode.type,
		props: mergedProps,
		key: mergedProps && normalizeKey(mergedProps),
		ref: extraProps && extraProps.ref ? mergeRef && ref ? isArray(ref) ? ref.concat(normalizeRef(extraProps)) : [ref, normalizeRef(extraProps)] : normalizeRef(extraProps) : ref,
		scopeId: vnode.scopeId,
		slotScopeIds: vnode.slotScopeIds,
		children,
		target: vnode.target,
		targetStart: vnode.targetStart,
		targetAnchor: vnode.targetAnchor,
		staticCount: vnode.staticCount,
		shapeFlag: vnode.shapeFlag,
		patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
		dynamicProps: vnode.dynamicProps,
		dynamicChildren: vnode.dynamicChildren,
		appContext: vnode.appContext,
		dirs: vnode.dirs,
		transition,
		component: vnode.component,
		suspense: vnode.suspense,
		ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
		ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
		placeholder: vnode.placeholder,
		el: vnode.el,
		anchor: vnode.anchor,
		ctx: vnode.ctx,
		ce: vnode.ce,
		cacheIndex: vnode.cacheIndex
	};
	if (transition && cloneTransition) setTransitionHooks(cloned, transition.clone(cloned));
	return cloned;
}
function createTextVNode(text = " ", flag = 0) {
	return createVNode(Text, null, text, flag);
}
function createStaticVNode(content, numberOfNodes) {
	const vnode = createVNode(Static, null, content);
	vnode.staticCount = numberOfNodes;
	return vnode;
}
function createCommentVNode(text = "", asBlock = false) {
	return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
}
function normalizeVNode(child) {
	if (child == null || typeof child === "boolean") return createVNode(Comment);
	else if (isArray(child)) return createVNode(Fragment, null, child.slice());
	else if (isVNode(child)) return cloneIfMounted(child);
	else return createVNode(Text, null, String(child));
}
function cloneIfMounted(child) {
	return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
}
function normalizeChildren(vnode, children) {
	let type = 0;
	const { shapeFlag } = vnode;
	if (children == null) children = null;
	else if (isArray(children)) type = 16;
	else if (typeof children === "object") {
		if (shapeFlag & 65) {
			const slot = children.default;
			if (slot) {
				slot._c && (slot._d = false);
				normalizeChildren(vnode, slot());
				slot._c && (slot._d = true);
			}
			return;
		} else {
			type = 32;
			const slotFlag = children._;
			if (!slotFlag && !isInternalObject(children)) children._ctx = currentRenderingInstance;
			else if (slotFlag === 3 && currentRenderingInstance) {
				if (currentRenderingInstance.slots._ === 1) children._ = 1;
				else {
					children._ = 2;
					vnode.patchFlag |= 1024;
				}
			}
		}
	} else if (isFunction(children)) {
		if (shapeFlag & 65) {
			normalizeChildren(vnode, { default: children });
			return;
		}
		children = {
			default: children,
			_ctx: currentRenderingInstance
		};
		type = 32;
	} else {
		children = String(children);
		if (shapeFlag & 64) {
			type = 16;
			children = [createTextVNode(children)];
		} else type = 8;
	}
	vnode.children = children;
	vnode.shapeFlag |= type;
}
function mergeProps(...args) {
	const ret = {};
	for (let i = 0; i < args.length; i++) {
		const toMerge = args[i];
		for (const key in toMerge) if (key === "class") {
			if (ret.class !== toMerge.class) ret.class = normalizeClass([ret.class, toMerge.class]);
		} else if (key === "style") ret.style = normalizeStyle([ret.style, toMerge.style]);
		else if (isOn(key)) {
			const existing = ret[key];
			const incoming = toMerge[key];
			if (incoming && existing !== incoming && !(isArray(existing) && existing.includes(incoming))) ret[key] = existing ? [].concat(existing, incoming) : incoming;
			else if (incoming == null && existing == null && !isModelListener(key)) ret[key] = incoming;
		} else if (key !== "") ret[key] = toMerge[key];
	}
	return ret;
}
function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
	callWithAsyncErrorHandling(hook, instance, 7, [vnode, prevVNode]);
}
var emptyAppContext = createAppContext();
var uid = 0;
function getNextUid() {
	return uid;
}
function createComponentInstance(vnode, parent, suspense) {
	const type = vnode.type;
	const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
	const instance = {
		uid: uid++,
		vnode,
		type,
		parent,
		appContext,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new EffectScope(true),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: parent ? parent.provides : Object.create(appContext.provides),
		ids: parent ? parent.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: normalizePropsOptions(type, appContext),
		emitsOptions: normalizeEmitsOptions(type, appContext),
		emit: null,
		emitted: null,
		propsDefaults: EMPTY_OBJ,
		inheritAttrs: type.inheritAttrs,
		ctx: EMPTY_OBJ,
		data: EMPTY_OBJ,
		props: EMPTY_OBJ,
		attrs: EMPTY_OBJ,
		slots: EMPTY_OBJ,
		refs: EMPTY_OBJ,
		setupState: EMPTY_OBJ,
		setupContext: null,
		suspense,
		suspenseId: suspense ? suspense.pendingId : 0,
		asyncDep: null,
		asyncResolved: false,
		isMounted: false,
		isUnmounted: false,
		isDeactivated: false,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	instance.ctx = { _: instance };
	instance.root = parent ? parent.root : instance;
	instance.emit = emit.bind(null, instance);
	if (vnode.ce) vnode.ce(instance);
	return instance;
}
var currentInstance = null;
var getCurrentInstance = () => currentInstance || currentRenderingInstance;
var internalSetCurrentInstance;
var setInSSRSetupState;
{
	const g = getGlobalThis();
	const registerGlobalSetter = (key, setter) => {
		let setters;
		if (!(setters = g[key])) setters = g[key] = [];
		setters.push(setter);
		return (v) => {
			if (setters.length > 1) setters.forEach((set) => set(v));
			else setters[0](v);
		};
	};
	internalSetCurrentInstance = registerGlobalSetter(`__VUE_INSTANCE_SETTERS__`, (v) => currentInstance = v);
	setInSSRSetupState = registerGlobalSetter(`__VUE_SSR_SETTERS__`, (v) => isInSSRComponentSetup = v);
}
var setCurrentInstance = (instance) => {
	const prev = currentInstance;
	internalSetCurrentInstance(instance);
	instance.scope.on();
	return () => {
		instance.scope.off();
		internalSetCurrentInstance(prev);
	};
};
var unsetCurrentInstance = () => {
	currentInstance && currentInstance.scope.off();
	internalSetCurrentInstance(null);
};
function isStatefulComponent(instance) {
	return instance.vnode.shapeFlag & 4;
}
var isInSSRComponentSetup = false;
function setupComponent(instance, isSSR = false, optimized = false) {
	isSSR && setInSSRSetupState(isSSR);
	const { props, children } = instance.vnode;
	const isStateful = isStatefulComponent(instance);
	initProps(instance, props, isStateful, isSSR);
	initSlots(instance, children, optimized || isSSR);
	const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
	isSSR && setInSSRSetupState(false);
	return setupResult;
}
function setupStatefulComponent(instance, isSSR) {
	const Component = instance.type;
	instance.accessCache = /* @__PURE__ */ Object.create(null);
	instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
	const { setup } = Component;
	if (setup) {
		pauseTracking();
		const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
		const reset = setCurrentInstance(instance);
		const setupResult = callWithErrorHandling(setup, instance, 0, [instance.props, setupContext]);
		const isAsyncSetup = isPromise(setupResult);
		resetTracking();
		reset();
		if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) markAsyncBoundary(instance);
		if (isAsyncSetup) {
			setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
			if (isSSR) return setupResult.then((resolvedResult) => {
				setInSSRSetupState(true);
				try {
					handleSetupResult(instance, resolvedResult, isSSR);
				} finally {
					setInSSRSetupState(false);
				}
			}).catch((e) => {
				handleError(e, instance, 0);
			});
			else instance.asyncDep = setupResult;
		} else handleSetupResult(instance, setupResult, isSSR);
	} else finishComponentSetup(instance, isSSR);
}
function handleSetupResult(instance, setupResult, isSSR) {
	if (isFunction(setupResult)) {
		if (instance.type.__ssrInlineRender) instance.ssrRender = setupResult;
		else instance.render = setupResult;
	} else if (isObject(setupResult)) instance.setupState = proxyRefs(setupResult);
	finishComponentSetup(instance, isSSR);
}
var compile;
var installWithProxy;
function registerRuntimeCompiler(_compile) {
	compile = _compile;
	installWithProxy = (i) => {
		if (i.render._rc) i.withProxy = new Proxy(i.ctx, RuntimeCompiledPublicInstanceProxyHandlers);
	};
}
var isRuntimeOnly = () => !compile;
function finishComponentSetup(instance, isSSR, skipOptions) {
	const Component = instance.type;
	if (!instance.render) {
		if (!isSSR && compile && !Component.render) {
			const template = Component.template || resolveMergedOptions(instance).template;
			if (template) {
				const { isCustomElement, compilerOptions } = instance.appContext.config;
				const { delimiters, compilerOptions: componentCompilerOptions } = Component;
				const finalCompilerOptions = extend(extend({
					isCustomElement,
					delimiters
				}, compilerOptions), componentCompilerOptions);
				Component.render = compile(template, finalCompilerOptions);
			}
		}
		instance.render = Component.render || NOOP;
		if (installWithProxy) installWithProxy(instance);
	}
	{
		const reset = setCurrentInstance(instance);
		pauseTracking();
		try {
			applyOptions(instance);
		} finally {
			resetTracking();
			reset();
		}
	}
}
var attrsProxyHandlers = { get(target, key) {
	track(target, "get", "");
	return target[key];
} };
function createSetupContext(instance) {
	const expose = (exposed) => {
		instance.exposed = exposed || {};
	};
	return {
		attrs: new Proxy(instance.attrs, attrsProxyHandlers),
		slots: instance.slots,
		emit: instance.emit,
		expose
	};
}
function getComponentPublicInstance(instance) {
	if (instance.exposed) return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
		get(target, key) {
			if (key in target) return target[key];
			else if (key in publicPropertiesMap) return publicPropertiesMap[key](instance);
		},
		has(target, key) {
			return key in target || key in publicPropertiesMap;
		}
	}));
	else return instance.proxy;
}
function getComponentName(Component, includeInferred = true) {
	return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
}
function isClassComponent(value) {
	return isFunction(value) && "__vccOpts" in value;
}
var computed = (getterOrOptions, debugOptions) => {
	return /* @__PURE__ */ computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
};
function h(type, propsOrChildren, children) {
	try {
		setBlockTracking(-1);
		const l = arguments.length;
		if (l === 2) {
			if (isObject(propsOrChildren) && !isArray(propsOrChildren)) {
				if (isVNode(propsOrChildren)) return createVNode(type, null, [propsOrChildren]);
				return createVNode(type, propsOrChildren);
			} else return createVNode(type, null, propsOrChildren);
		} else {
			if (l > 3) children = Array.prototype.slice.call(arguments, 2);
			else if (l === 3 && isVNode(children)) children = [children];
			return createVNode(type, propsOrChildren, children);
		}
	} finally {
		setBlockTracking(1);
	}
}
function initCustomFormatter() {}
function withMemo(memo, render, cache, index) {
	const cached = cache[index];
	if (cached && isMemoSame(cached, memo)) return cached;
	const ret = render();
	ret.memo = memo.slice();
	ret.cacheIndex = index;
	return cache[index] = ret;
}
function isMemoSame(cached, memo) {
	const prev = cached.memo;
	if (prev.length != memo.length) return false;
	for (let i = 0; i < prev.length; i++) if (hasChanged(prev[i], memo[i])) return false;
	if (isBlockTreeEnabled > 0 && currentBlock) currentBlock.push(cached);
	return true;
}
var version = "3.5.44";
var warn = NOOP;
var ErrorTypeStrings = ErrorTypeStrings$1;
var devtools = devtools$1;
var setDevtoolsHook = setDevtoolsHook$1;
var ssrUtils = {
	createComponentInstance,
	setupComponent,
	renderComponentRoot,
	setCurrentRenderingInstance,
	isVNode,
	normalizeVNode,
	getComponentPublicInstance,
	ensureValidVNode,
	pushWarningContext,
	popWarningContext
};
//#endregion
//#region node_modules/.pnpm/@vue+runtime-dom@3.5.44/node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
/**
* @vue/runtime-dom v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
var policy = void 0;
var tt = typeof window !== "undefined" && window.trustedTypes;
if (tt) try {
	policy = /* @__PURE__ */ tt.createPolicy("vue", { createHTML: (val) => val });
} catch (e) {}
var unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
var svgNS = "http://www.w3.org/2000/svg";
var mathmlNS = "http://www.w3.org/1998/Math/MathML";
var doc = typeof document !== "undefined" ? document : null;
var templateContainer = doc && /* @__PURE__ */ doc.createElement("template");
var nodeOps = {
	insert: (child, parent, anchor) => {
		parent.insertBefore(child, anchor || null);
	},
	remove: (child) => {
		const parent = child.parentNode;
		if (parent) parent.removeChild(child);
	},
	createElement: (tag, namespace, is, props) => {
		const el = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
		if (tag === "select" && props && props.multiple != null) el.setAttribute("multiple", props.multiple);
		return el;
	},
	createText: (text) => doc.createTextNode(text),
	createComment: (text) => doc.createComment(text),
	setText: (node, text) => {
		node.nodeValue = text;
	},
	setElementText: (el, text) => {
		el.textContent = text;
	},
	parentNode: (node) => node.parentNode,
	nextSibling: (node) => node.nextSibling,
	querySelector: (selector) => doc.querySelector(selector),
	setScopeId(el, id) {
		el.setAttribute(id, "");
	},
	insertStaticContent(content, parent, anchor, namespace, start, end) {
		const before = anchor ? anchor.previousSibling : parent.lastChild;
		if (start && (start === end || start.nextSibling)) while (true) {
			parent.insertBefore(start.cloneNode(true), anchor);
			if (start === end || !(start = start.nextSibling)) break;
		}
		else {
			templateContainer.innerHTML = unsafeToTrustedHTML(namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content);
			const template = templateContainer.content;
			if (namespace === "svg" || namespace === "mathml") {
				const wrapper = template.firstChild;
				while (wrapper.firstChild) template.appendChild(wrapper.firstChild);
				template.removeChild(wrapper);
			}
			parent.insertBefore(template, anchor);
		}
		return [before ? before.nextSibling : parent.firstChild, anchor ? anchor.previousSibling : parent.lastChild];
	}
};
var TRANSITION = "transition";
var ANIMATION = "animation";
var vtcKey = /* @__PURE__ */ Symbol("_vtc");
var DOMTransitionPropsValidators = {
	name: String,
	type: String,
	css: {
		type: Boolean,
		default: true
	},
	duration: [
		String,
		Number,
		Object
	],
	enterFromClass: String,
	enterActiveClass: String,
	enterToClass: String,
	appearFromClass: String,
	appearActiveClass: String,
	appearToClass: String,
	leaveFromClass: String,
	leaveActiveClass: String,
	leaveToClass: String
};
var TransitionPropsValidators = /* @__PURE__ */ extend({}, BaseTransitionPropsValidators, DOMTransitionPropsValidators);
var decorate$1 = (t) => {
	t.displayName = "Transition";
	t.props = TransitionPropsValidators;
	return t;
};
var Transition = /* @__PURE__ */ decorate$1((props, { slots }) => h(BaseTransition, resolveTransitionProps(props), slots));
var callHook = (hook, args = []) => {
	if (isArray(hook)) hook.forEach((h2) => h2(...args));
	else if (hook) hook(...args);
};
var hasExplicitCallback = (hook) => {
	return hook ? isArray(hook) ? hook.some((h2) => h2.length > 1) : hook.length > 1 : false;
};
function resolveTransitionProps(rawProps) {
	const baseProps = {};
	for (const key in rawProps) if (!(key in DOMTransitionPropsValidators)) baseProps[key] = rawProps[key];
	if (rawProps.css === false) return baseProps;
	const { name = "v", type, duration, enterFromClass = `${name}-enter-from`, enterActiveClass = `${name}-enter-active`, enterToClass = `${name}-enter-to`, appearFromClass = enterFromClass, appearActiveClass = enterActiveClass, appearToClass = enterToClass, leaveFromClass = `${name}-leave-from`, leaveActiveClass = `${name}-leave-active`, leaveToClass = `${name}-leave-to` } = rawProps;
	const durations = normalizeDuration(duration);
	const enterDuration = durations && durations[0];
	const leaveDuration = durations && durations[1];
	const { onBeforeEnter, onEnter, onEnterCancelled, onLeave, onLeaveCancelled, onBeforeAppear = onBeforeEnter, onAppear = onEnter, onAppearCancelled = onEnterCancelled } = baseProps;
	const finishEnter = (el, isAppear, done, isCancelled) => {
		el._enterCancelled = isCancelled;
		removeTransitionClass(el, isAppear ? appearToClass : enterToClass);
		removeTransitionClass(el, isAppear ? appearActiveClass : enterActiveClass);
		done && done();
	};
	const finishLeave = (el, done) => {
		el._isLeaving = false;
		removeTransitionClass(el, leaveFromClass);
		removeTransitionClass(el, leaveToClass);
		removeTransitionClass(el, leaveActiveClass);
		done && done();
	};
	const makeEnterHook = (isAppear) => {
		return (el, done) => {
			const hook = isAppear ? onAppear : onEnter;
			const resolve = () => finishEnter(el, isAppear, done);
			callHook(hook, [el, resolve]);
			nextFrame(() => {
				removeTransitionClass(el, isAppear ? appearFromClass : enterFromClass);
				addTransitionClass(el, isAppear ? appearToClass : enterToClass);
				if (!hasExplicitCallback(hook)) whenTransitionEnds(el, type, enterDuration, resolve);
			});
		};
	};
	return extend(baseProps, {
		onBeforeEnter(el) {
			callHook(onBeforeEnter, [el]);
			addTransitionClass(el, enterFromClass);
			addTransitionClass(el, enterActiveClass);
		},
		onBeforeAppear(el) {
			callHook(onBeforeAppear, [el]);
			addTransitionClass(el, appearFromClass);
			addTransitionClass(el, appearActiveClass);
		},
		onEnter: makeEnterHook(false),
		onAppear: makeEnterHook(true),
		onLeave(el, done) {
			el._isLeaving = true;
			const resolve = () => finishLeave(el, done);
			addTransitionClass(el, leaveFromClass);
			if (!el._enterCancelled) {
				forceReflow(el);
				addTransitionClass(el, leaveActiveClass);
			} else {
				addTransitionClass(el, leaveActiveClass);
				forceReflow(el);
			}
			nextFrame(() => {
				if (!el._isLeaving) return;
				removeTransitionClass(el, leaveFromClass);
				addTransitionClass(el, leaveToClass);
				if (!hasExplicitCallback(onLeave)) whenTransitionEnds(el, type, leaveDuration, resolve);
			});
			callHook(onLeave, [el, resolve]);
		},
		onEnterCancelled(el) {
			finishEnter(el, false, void 0, true);
			callHook(onEnterCancelled, [el]);
		},
		onAppearCancelled(el) {
			finishEnter(el, true, void 0, true);
			callHook(onAppearCancelled, [el]);
		},
		onLeaveCancelled(el) {
			finishLeave(el);
			callHook(onLeaveCancelled, [el]);
		}
	});
}
function normalizeDuration(duration) {
	if (duration == null) return null;
	else if (isObject(duration)) return [NumberOf(duration.enter), NumberOf(duration.leave)];
	else {
		const n = NumberOf(duration);
		return [n, n];
	}
}
function NumberOf(val) {
	return toNumber(val);
}
function addTransitionClass(el, cls) {
	cls.split(/\s+/).forEach((c) => c && el.classList.add(c));
	(el[vtcKey] || (el[vtcKey] = /* @__PURE__ */ new Set())).add(cls);
}
function removeTransitionClass(el, cls) {
	cls.split(/\s+/).forEach((c) => c && el.classList.remove(c));
	const _vtc = el[vtcKey];
	if (_vtc) {
		_vtc.delete(cls);
		if (!_vtc.size) el[vtcKey] = void 0;
	}
}
function nextFrame(cb) {
	requestAnimationFrame(() => {
		requestAnimationFrame(cb);
	});
}
var endId = 0;
function whenTransitionEnds(el, expectedType, explicitTimeout, resolve) {
	const id = el._endId = ++endId;
	const resolveIfNotStale = () => {
		if (id === el._endId) resolve();
	};
	if (explicitTimeout != null) return setTimeout(resolveIfNotStale, explicitTimeout);
	const { type, timeout, propCount } = getTransitionInfo(el, expectedType);
	if (!type) return resolve();
	const endEvent = type + "end";
	let ended = 0;
	const end = () => {
		el.removeEventListener(endEvent, onEnd);
		resolveIfNotStale();
	};
	const onEnd = (e) => {
		if (e.target === el && ++ended >= propCount) end();
	};
	setTimeout(() => {
		if (ended < propCount) end();
	}, timeout + 1);
	el.addEventListener(endEvent, onEnd);
}
function getTransitionInfo(el, expectedType) {
	const styles = window.getComputedStyle(el);
	const getStyleProperties = (key) => (styles[key] || "").split(", ");
	const transitionDelays = getStyleProperties(`${TRANSITION}Delay`);
	const transitionDurations = getStyleProperties(`${TRANSITION}Duration`);
	const transitionTimeout = getTimeout(transitionDelays, transitionDurations);
	const animationDelays = getStyleProperties(`${ANIMATION}Delay`);
	const animationDurations = getStyleProperties(`${ANIMATION}Duration`);
	const animationTimeout = getTimeout(animationDelays, animationDurations);
	let type = null;
	let timeout = 0;
	let propCount = 0;
	if (expectedType === TRANSITION) {
		if (transitionTimeout > 0) {
			type = TRANSITION;
			timeout = transitionTimeout;
			propCount = transitionDurations.length;
		}
	} else if (expectedType === ANIMATION) {
		if (animationTimeout > 0) {
			type = ANIMATION;
			timeout = animationTimeout;
			propCount = animationDurations.length;
		}
	} else {
		timeout = Math.max(transitionTimeout, animationTimeout);
		type = timeout > 0 ? transitionTimeout > animationTimeout ? TRANSITION : ANIMATION : null;
		propCount = type ? type === TRANSITION ? transitionDurations.length : animationDurations.length : 0;
	}
	const hasTransform = type === TRANSITION && /\b(?:transform|all)(?:,|$)/.test(getStyleProperties(`${TRANSITION}Property`).toString());
	return {
		type,
		timeout,
		propCount,
		hasTransform
	};
}
function getTimeout(delays, durations) {
	while (delays.length < durations.length) delays = delays.concat(delays);
	return Math.max(...durations.map((d, i) => toMs(d) + toMs(delays[i])));
}
function toMs(s) {
	if (s === "auto") return 0;
	return Number(s.slice(0, -1).replace(",", ".")) * 1e3;
}
function forceReflow(el) {
	return (el ? el.ownerDocument : document).body.offsetHeight;
}
function patchClass(el, value, isSVG) {
	const transitionClasses = el[vtcKey];
	if (transitionClasses) value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
	if (value == null) el.removeAttribute("class");
	else if (isSVG) el.setAttribute("class", value);
	else el.className = value;
}
var vShowOriginalDisplay = /* @__PURE__ */ Symbol("_vod");
var vShowHidden = /* @__PURE__ */ Symbol("_vsh");
var vShow = {
	name: "show",
	beforeMount(el, { value }, { transition }) {
		el[vShowOriginalDisplay] = el.style.display === "none" ? "" : el.style.display;
		if (transition && value) transition.beforeEnter(el);
		else setDisplay(el, value);
	},
	mounted(el, { value }, { transition }) {
		if (transition && value) transition.enter(el);
	},
	updated(el, { value, oldValue }, { transition }) {
		if (!value === !oldValue) return;
		if (transition) {
			if (value) {
				transition.beforeEnter(el);
				setDisplay(el, true);
				transition.enter(el);
			} else transition.leave(el, () => {
				setDisplay(el, false);
			});
		} else setDisplay(el, value);
	},
	beforeUnmount(el, { value }) {
		setDisplay(el, value);
	}
};
function setDisplay(el, value) {
	el.style.display = value ? el[vShowOriginalDisplay] : "none";
	el[vShowHidden] = !value;
}
function initVShowForSSR() {
	vShow.getSSRProps = ({ value }) => {
		if (!value) return { style: { display: "none" } };
	};
}
var CSS_VAR_TEXT = /* @__PURE__ */ Symbol("");
function useCssVars(getter) {
	const instance = getCurrentInstance();
	if (!instance) return;
	const updateTeleports = instance.ut = (vars = getter(instance.proxy)) => {
		Array.from(document.querySelectorAll(`[data-v-owner="${instance.uid}"]`)).forEach((node) => setVarsOnNode(node, vars));
	};
	const setVars = () => {
		const vars = getter(instance.proxy);
		if (instance.ce) setVarsOnNode(instance.ce, vars);
		else setVarsOnVNode(instance.subTree, vars);
		updateTeleports(vars);
	};
	onBeforeUpdate(() => {
		queuePostFlushCb(setVars);
	});
	onMounted(() => {
		watch(setVars, NOOP, { flush: "post" });
		const ob = new MutationObserver(setVars);
		ob.observe(instance.subTree.el.parentNode, { childList: true });
		onUnmounted(() => ob.disconnect());
	});
}
function setVarsOnVNode(vnode, vars) {
	if (vnode.shapeFlag & 128) {
		const suspense = vnode.suspense;
		vnode = suspense.activeBranch;
		if (suspense.pendingBranch && !suspense.isHydrating) suspense.effects.push(() => {
			setVarsOnVNode(suspense.activeBranch, vars);
		});
	}
	while (vnode.component) vnode = vnode.component.subTree;
	if (vnode.shapeFlag & 1 && vnode.el) setVarsOnNode(vnode.el, vars);
	else if (vnode.type === Fragment) vnode.children.forEach((c) => setVarsOnVNode(c, vars));
	else if (vnode.type === Static) {
		let { el, anchor } = vnode;
		while (el) {
			setVarsOnNode(el, vars);
			if (el === anchor) break;
			el = el.nextSibling;
		}
	}
}
function setVarsOnNode(el, vars) {
	if (el.nodeType === 1) {
		const style = el.style;
		let cssText = "";
		for (const key in vars) {
			const value = normalizeCssVarValue(vars[key]);
			style.setProperty(`--${key}`, value);
			cssText += `--${key}: ${value};`;
		}
		style[CSS_VAR_TEXT] = cssText;
	}
}
var displayRE = /(?:^|;)\s*display\s*:/;
function patchStyle(el, prev, next) {
	const style = el.style;
	const isCssString = isString(next);
	let hasControlledDisplay = false;
	if (next && !isCssString) {
		if (prev) {
			if (!isString(prev)) {
				for (const key in prev) if (next[key] == null) setStyle(style, key, "");
			} else for (const prevStyle of prev.split(";")) {
				const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
				if (next[key] == null) setStyle(style, key, "");
			}
		}
		for (const key in next) {
			if (key === "display") hasControlledDisplay = true;
			const value = next[key];
			if (value != null) {
				if (!shouldPreserveTextareaResizeStyle(el, key, !isString(prev) && prev ? prev[key] : void 0, value)) setStyle(style, key, value);
			} else setStyle(style, key, "");
		}
	} else if (isCssString) {
		if (prev !== next) {
			const cssVarText = style[CSS_VAR_TEXT];
			if (cssVarText) next += ";" + cssVarText;
			style.cssText = next;
			hasControlledDisplay = displayRE.test(next);
		}
	} else if (prev) el.removeAttribute("style");
	if (vShowOriginalDisplay in el) {
		if (!isCssString || prev !== next) el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
		if (el[vShowHidden]) style.display = "none";
	}
}
var importantRE = /\s*!important$/;
function setStyle(style, name, val) {
	if (isArray(val)) val.forEach((v) => setStyle(style, name, v));
	else {
		if (val == null) val = "";
		if (name.startsWith("--")) {
			if (importantRE.test(val)) style.setProperty(name, val.replace(importantRE, ""), "important");
			else style.setProperty(name, val);
		} else {
			const prefixed = autoPrefix(style, name);
			if (importantRE.test(val)) style.setProperty(hyphenate(prefixed), val.replace(importantRE, ""), "important");
			else style[prefixed] = val;
		}
	}
}
var prefixes = [
	"Webkit",
	"Moz",
	"ms"
];
var prefixCache = {};
function autoPrefix(style, rawName) {
	const cached = prefixCache[rawName];
	if (cached) return cached;
	let name = camelize(rawName);
	if (name !== "filter" && name in style) return prefixCache[rawName] = name;
	name = capitalize(name);
	for (let i = 0; i < prefixes.length; i++) {
		const prefixed = prefixes[i] + name;
		if (prefixed in style) return prefixCache[rawName] = prefixed;
	}
	return rawName;
}
function shouldPreserveTextareaResizeStyle(el, key, prev, next) {
	return el.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString(next) && prev === next;
}
var xlinkNS = "http://www.w3.org/1999/xlink";
function patchAttr(el, key, value, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
	if (isSVG && key.startsWith("xlink:")) {
		if (value == null) el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
		else el.setAttributeNS(xlinkNS, key, value);
	} else if (value == null || isBoolean && !includeBooleanAttr(value)) el.removeAttribute(key);
	else el.setAttribute(key, isBoolean ? "" : isSymbol(value) ? String(value) : value);
}
function patchDOMProp(el, key, value, parentComponent, attrName) {
	if (key === "innerHTML" || key === "textContent") {
		if (value != null) el[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value;
		return;
	}
	const tag = el.tagName;
	if (key === "value" && tag !== "PROGRESS" && !tag.includes("-")) {
		const oldValue = tag === "OPTION" ? el.getAttribute("value") || "" : el.value;
		const newValue = value == null ? el.type === "checkbox" ? "on" : "" : String(value);
		if (oldValue !== newValue || !("_value" in el)) el.value = newValue;
		if (value == null) el.removeAttribute(key);
		el._value = value;
		return;
	}
	let needRemove = false;
	if (value === "" || value == null) {
		const type = typeof el[key];
		if (type === "boolean") value = includeBooleanAttr(value);
		else if (value == null && type === "string") {
			value = "";
			needRemove = true;
		} else if (type === "number") {
			value = 0;
			needRemove = true;
		}
	}
	try {
		el[key] = value;
	} catch (e) {}
	needRemove && el.removeAttribute(attrName || key);
}
function addEventListener(el, event, handler, options) {
	el.addEventListener(event, handler, options);
}
function removeEventListener(el, event, handler, options) {
	el.removeEventListener(event, handler, options);
}
var veiKey = /* @__PURE__ */ Symbol("_vei");
function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
	const invokers = el[veiKey] || (el[veiKey] = {});
	const existingInvoker = invokers[rawName];
	if (nextValue && existingInvoker) existingInvoker.value = nextValue;
	else {
		const [name, options] = parseName(rawName);
		if (nextValue) addEventListener(el, name, invokers[rawName] = createInvoker(nextValue, instance), options);
		else if (existingInvoker) {
			removeEventListener(el, name, existingInvoker, options);
			invokers[rawName] = void 0;
		}
	}
}
var optionsModifierRE = /(Once|Passive|Capture)$/;
var optionsModifierEventRE = /^on:?(?:Once|Passive|Capture)$/;
function parseName(name) {
	let options;
	let m;
	while ((m = name.match(optionsModifierRE)) && !optionsModifierEventRE.test(name)) {
		if (!options) options = {};
		name = name.slice(0, name.length - m[1].length);
		options[m[1].toLowerCase()] = true;
	}
	return [name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2)), options];
}
var cachedNow = 0;
var p = /* @__PURE__ */ Promise.resolve();
var getNow = () => cachedNow || (p.then(() => cachedNow = 0), cachedNow = Date.now());
function createInvoker(initialValue, instance) {
	const invoker = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= invoker.attached) return;
		const value = invoker.value;
		if (isArray(value)) {
			const originalStop = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				originalStop.call(e);
				e._stopped = true;
			};
			const handlers = value.slice();
			const args = [e];
			for (let i = 0; i < handlers.length; i++) {
				if (e._stopped) break;
				const handler = handlers[i];
				if (handler) callWithAsyncErrorHandling(handler, instance, 5, args);
			}
		} else callWithAsyncErrorHandling(value, instance, 5, [e]);
	};
	invoker.value = initialValue;
	invoker.attached = getNow();
	return invoker;
}
var isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
var patchProp = (el, key, prevValue, nextValue, namespace, parentComponent) => {
	const isSVG = namespace === "svg";
	if (key === "class") patchClass(el, nextValue, isSVG);
	else if (key === "style") patchStyle(el, prevValue, nextValue);
	else if (isOn(key)) {
		if (!isModelListener(key)) patchEvent(el, key, prevValue, nextValue, parentComponent);
	} else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el, key, nextValue, isSVG)) {
		patchDOMProp(el, key, nextValue);
		if (!el.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) patchAttr(el, key, nextValue, isSVG, parentComponent, key !== "value");
	} else if (el._isVueCE && (shouldSetAsPropForVueCE(el, key) || el._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(nextValue)))) patchDOMProp(el, camelize(key), nextValue, parentComponent, key);
	else {
		if (key === "true-value") el._trueValue = nextValue;
		else if (key === "false-value") el._falseValue = nextValue;
		patchAttr(el, key, nextValue, isSVG);
	}
};
function shouldSetAsProp(el, key, value, isSVG) {
	if (isSVG) {
		if (key === "innerHTML" || key === "textContent") return true;
		if (key in el && isNativeOn(key) && isFunction(value)) return true;
		return false;
	}
	if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect") return false;
	if (key === "sandbox" && el.tagName === "IFRAME") return false;
	if (key === "form") return false;
	if (key === "list" && el.tagName === "INPUT") return false;
	if (key === "type" && el.tagName === "TEXTAREA") return false;
	if (key === "width" || key === "height") {
		const tag = el.tagName;
		if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") return false;
	}
	if (isNativeOn(key) && isString(value)) return false;
	return key in el;
}
function shouldSetAsPropForVueCE(el, key) {
	const props = el._def.props;
	if (!props) return false;
	const camelKey = camelize(key);
	return Array.isArray(props) ? props.some((prop) => camelize(prop) === camelKey) : Object.keys(props).some((prop) => camelize(prop) === camelKey);
}
var REMOVAL = {};
// @__NO_SIDE_EFFECTS__
function defineCustomElement(options, extraOptions, _createApp) {
	let Comp = /* @__PURE__ */ defineComponent(options, extraOptions);
	if (isPlainObject(Comp)) Comp = extend({}, Comp, extraOptions);
	class VueCustomElement extends VueElement {
		constructor(initialProps) {
			super(Comp, initialProps, _createApp);
		}
	}
	VueCustomElement.def = Comp;
	return VueCustomElement;
}
var defineSSRCustomElement = /* @__NO_SIDE_EFFECTS__ */ ((options, extraOptions) => {
	return /* @__PURE__ */ defineCustomElement(options, extraOptions, createSSRApp);
});
var BaseClass = typeof HTMLElement !== "undefined" ? HTMLElement : class {};
var VueElement = class VueElement extends BaseClass {
	constructor(_def, _props = {}, _createApp = createApp) {
		super();
		this._def = _def;
		this._props = _props;
		this._createApp = _createApp;
		this._isVueCE = true;
		/**
		* @internal
		*/
		this._instance = null;
		/**
		* @internal
		*/
		this._app = null;
		/**
		* @internal
		*/
		this._nonce = this._def.nonce;
		this._connected = false;
		this._resolved = false;
		this._patching = false;
		this._dirty = false;
		this._numberProps = null;
		this._styleChildren = /* @__PURE__ */ new WeakSet();
		this._styleAnchors = /* @__PURE__ */ new WeakMap();
		this._ob = null;
		if (this.shadowRoot && _createApp !== createApp) this._root = this.shadowRoot;
		else if (_def.shadowRoot !== false) {
			this.attachShadow(extend({}, _def.shadowRootOptions, { mode: "open" }));
			this._root = this.shadowRoot;
		} else this._root = this;
	}
	connectedCallback() {
		if (!this.isConnected) return;
		if (!this.shadowRoot && !this._resolved) this._parseSlots();
		this._connected = true;
		let parent = this;
		while (parent = parent && (parent.assignedSlot || parent.parentNode || parent.host)) if (parent instanceof VueElement) {
			this._parent = parent;
			break;
		}
		if (!this._instance) {
			if (this._resolved) this._mount(this._def);
			else if (parent && parent._pendingResolve) this._pendingResolve = parent._pendingResolve.then(() => {
				this._pendingResolve = void 0;
				if (this.isConnected) return this._resolveDef();
			});
			else this._resolveDef();
		}
	}
	_setParent(parent = this._parent) {
		if (parent) {
			this._instance.parent = parent._instance;
			this._inheritParentContext(parent);
		}
	}
	_inheritParentContext(parent = this._parent) {
		if (parent && this._app) Object.setPrototypeOf(this._app._context.provides, parent._instance.provides);
	}
	disconnectedCallback() {
		this._connected = false;
		nextTick(() => {
			if (!this._connected) {
				if (this._ob) {
					this._ob.disconnect();
					this._ob = null;
				}
				this._app && this._app.unmount();
				if (this._instance) this._instance.ce = void 0;
				this._app = this._instance = null;
				if (this._teleportTargets) {
					this._teleportTargets.clear();
					this._teleportTargets = void 0;
				}
			}
		});
	}
	_processMutations(mutations) {
		for (const m of mutations) this._setAttr(m.attributeName);
	}
	/**
	* resolve inner component definition (handle possible async component)
	*/
	_resolveDef() {
		if (this._pendingResolve) return this._pendingResolve;
		for (let i = 0; i < this.attributes.length; i++) this._setAttr(this.attributes[i].name);
		this._ob = new MutationObserver(this._processMutations.bind(this));
		this._ob.observe(this, { attributes: true });
		const resolve = (def, isAsync = false) => {
			this._resolved = true;
			this._pendingResolve = void 0;
			const { props, styles } = def;
			let numberProps;
			if (props && !isArray(props)) for (const key in props) {
				const opt = props[key];
				if (opt === Number || opt && opt.type === Number) {
					if (key in this._props) this._props[key] = toNumber(this._props[key]);
					(numberProps || (numberProps = /* @__PURE__ */ Object.create(null)))[camelize(key)] = true;
				}
			}
			this._numberProps = numberProps;
			this._resolveProps(def);
			if (this.shadowRoot) this._applyStyles(styles);
			if (this._connected) this._mount(def);
		};
		const asyncDef = this._def.__asyncLoader;
		if (asyncDef) {
			this._pendingResolve = asyncDef().then((def) => {
				def.configureApp = this._def.configureApp;
				resolve(this._def = def, true);
			});
			return this._pendingResolve;
		} else resolve(this._def);
	}
	_mount(def) {
		this._app = this._createApp(def);
		this._inheritParentContext();
		if (def.configureApp) def.configureApp(this._app);
		this._app._ceVNode = this._createVNode();
		this._app.mount(this._root);
		const exposed = this._instance && this._instance.exposed;
		if (!exposed) return;
		for (const key in exposed) if (!hasOwn(this, key)) Object.defineProperty(this, key, { get: () => unref(exposed[key]) });
	}
	_resolveProps(def) {
		const { props } = def;
		const declaredPropKeys = isArray(props) ? props : Object.keys(props || {});
		for (const key of Object.keys(this)) if (key[0] !== "_" && declaredPropKeys.includes(key)) this._setProp(key, this[key]);
		for (const key of declaredPropKeys.map(camelize)) Object.defineProperty(this, key, {
			get() {
				return this._getProp(key);
			},
			set(val) {
				this._setProp(key, val, true, !this._patching);
			}
		});
	}
	_setAttr(key) {
		if (key.startsWith("data-v-")) return;
		const has = this.hasAttribute(key);
		let value = has ? this.getAttribute(key) : REMOVAL;
		const camelKey = camelize(key);
		if (has && this._numberProps && this._numberProps[camelKey]) value = toNumber(value);
		this._setProp(camelKey, value, false, true);
	}
	/**
	* @internal
	*/
	_getProp(key) {
		return this._props[key];
	}
	/**
	* @internal
	*/
	_setProp(key, val, shouldReflect = true, shouldUpdate = false) {
		if (val !== this._props[key]) {
			this._dirty = true;
			if (val === REMOVAL) delete this._props[key];
			else {
				this._props[key] = val;
				if (key === "key" && this._app) this._app._ceVNode.key = val;
			}
			if (shouldUpdate && this._instance) this._update();
			if (shouldReflect) {
				const ob = this._ob;
				if (ob) {
					this._processMutations(ob.takeRecords());
					ob.disconnect();
				}
				if (val === true) this.setAttribute(hyphenate(key), "");
				else if (typeof val === "string" || typeof val === "number") this.setAttribute(hyphenate(key), val + "");
				else if (!val) this.removeAttribute(hyphenate(key));
				ob && ob.observe(this, { attributes: true });
			}
		}
	}
	_update() {
		const vnode = this._createVNode();
		if (this._app) vnode.appContext = this._app._context;
		render(vnode, this._root);
	}
	_createVNode() {
		const baseProps = {};
		if (!this.shadowRoot) baseProps.onVnodeMounted = baseProps.onVnodeUpdated = this._renderSlots.bind(this);
		const vnode = createVNode(this._def, extend(baseProps, this._props));
		if (!this._instance) vnode.ce = (instance) => {
			this._instance = instance;
			instance.ce = this;
			instance.isCE = true;
			const dispatch = (event, args) => {
				this.dispatchEvent(new CustomEvent(event, isPlainObject(args[0]) ? extend({ detail: args }, args[0]) : { detail: args }));
			};
			instance.emit = (event, ...args) => {
				dispatch(event, args);
				if (hyphenate(event) !== event) dispatch(hyphenate(event), args);
			};
			this._setParent();
		};
		return vnode;
	}
	_applyStyles(styles, owner, parentComp) {
		if (!styles) return;
		if (owner) {
			if (owner === this._def || this._styleChildren.has(owner)) return;
			this._styleChildren.add(owner);
		}
		const nonce = this._nonce;
		const root = this.shadowRoot;
		const insertionAnchor = parentComp ? this._getStyleAnchor(parentComp) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(root);
		let last = null;
		for (let i = styles.length - 1; i >= 0; i--) {
			const s = document.createElement("style");
			if (nonce) s.setAttribute("nonce", nonce);
			s.textContent = styles[i];
			root.insertBefore(s, last || insertionAnchor);
			last = s;
			if (i === 0) {
				if (!parentComp) this._styleAnchors.set(this._def, s);
				if (owner) this._styleAnchors.set(owner, s);
			}
		}
	}
	_getStyleAnchor(comp) {
		if (!comp) return null;
		const anchor = this._styleAnchors.get(comp);
		if (anchor && anchor.parentNode === this.shadowRoot) return anchor;
		if (anchor) this._styleAnchors.delete(comp);
		return null;
	}
	_getRootStyleInsertionAnchor(root) {
		for (let i = 0; i < root.childNodes.length; i++) {
			const node = root.childNodes[i];
			if (!(node instanceof HTMLStyleElement)) return node;
		}
		return null;
	}
	/**
	* Only called when shadowRoot is false
	*/
	_parseSlots() {
		const slots = this._slots = {};
		let n;
		while (n = this.firstChild) {
			const slotName = n.nodeType === 1 && n.getAttribute("slot") || "default";
			(slots[slotName] || (slots[slotName] = [])).push(n);
			this.removeChild(n);
		}
	}
	/**
	* Only called when shadowRoot is false
	*/
	_renderSlots() {
		const outlets = this._getSlots();
		const scopeId = this._instance.type.__scopeId;
		for (let i = 0; i < outlets.length; i++) {
			const o = outlets[i];
			const slotName = o.getAttribute("name") || "default";
			const content = this._slots[slotName];
			const parent = o.parentNode;
			if (content) for (const n of content) {
				if (scopeId && n.nodeType === 1) {
					const id = scopeId + "-s";
					const walker = document.createTreeWalker(n, 1);
					n.setAttribute(id, "");
					let child;
					while (child = walker.nextNode()) child.setAttribute(id, "");
				}
				parent.insertBefore(n, o);
			}
			else while (o.firstChild) parent.insertBefore(o.firstChild, o);
			parent.removeChild(o);
		}
	}
	/**
	* @internal
	*/
	_getSlots() {
		const roots = [this];
		if (this._teleportTargets) roots.push(...this._teleportTargets);
		const slots = /* @__PURE__ */ new Set();
		for (const root of roots) {
			const found = root.querySelectorAll("slot");
			for (let i = 0; i < found.length; i++) slots.add(found[i]);
		}
		return Array.from(slots);
	}
	/**
	* @internal
	*/
	_injectChildStyle(comp, parentComp) {
		this._applyStyles(comp.styles, comp, parentComp);
	}
	/**
	* @internal
	*/
	_beginPatch() {
		this._patching = true;
		this._dirty = false;
	}
	/**
	* @internal
	*/
	_endPatch() {
		this._patching = false;
		if (this._dirty && this._instance) this._update();
	}
	/**
	* @internal
	*/
	_hasShadowRoot() {
		return this._def.shadowRoot !== false;
	}
	/**
	* @internal
	*/
	_removeChildStyle(comp) {}
};
function useHost(caller) {
	const instance = getCurrentInstance();
	const el = instance && instance.ce;
	if (el) return el;
	return null;
}
function useShadowRoot() {
	const el = useHost();
	return el && el.shadowRoot;
}
function useCssModule(name = "$style") {
	{
		const instance = getCurrentInstance();
		if (!instance) return EMPTY_OBJ;
		const modules = instance.type.__cssModules;
		if (!modules) return EMPTY_OBJ;
		const mod = modules[name];
		if (!mod) return EMPTY_OBJ;
		return mod;
	}
}
var positionMap = /* @__PURE__ */ new WeakMap();
var newPositionMap = /* @__PURE__ */ new WeakMap();
var moveCbKey = /* @__PURE__ */ Symbol("_moveCb");
var enterCbKey = /* @__PURE__ */ Symbol("_enterCb");
var pendingGroups = /* @__PURE__ */ new WeakMap();
var decorate = (t) => {
	delete t.props.mode;
	return t;
};
var TransitionGroup = /* @__PURE__ */ decorate({
	name: "TransitionGroup",
	props: /* @__PURE__ */ extend({}, TransitionPropsValidators, {
		tag: String,
		moveClass: String
	}),
	setup(props, { slots }) {
		const instance = getCurrentInstance();
		const state = useTransitionState();
		let prevChildren;
		let children;
		let origins;
		let moves;
		const willMove = () => {
			if (moves === void 0) moves = prevChildren.length > 0 && hasCSSTransform(prevChildren[0].el, instance.vnode.el, resolveMoveClass(props));
			return moves;
		};
		onUpdated(() => {
			pendingGroups.delete(instance);
			if (!willMove()) {
				prevChildren = [];
				origins = void 0;
				return;
			}
			const moveClass = resolveMoveClass(props);
			prevChildren.forEach(callPendingCbs);
			const shift = origins && getOriginShift(origins, instance.vnode.el);
			origins = void 0;
			prevChildren.forEach((c) => recordPosition(c, shift));
			const movedChildren = prevChildren.filter(applyTranslation);
			forceReflow(instance.vnode.el);
			movedChildren.forEach((c) => {
				const el = c.el;
				const style = el.style;
				addTransitionClass(el, moveClass);
				style.transform = style.webkitTransform = style.transitionDuration = "";
				const cb = el[moveCbKey] = (e) => {
					if (e && e.target !== el) return;
					if (!e || e.propertyName.endsWith("transform")) {
						el.removeEventListener("transitionend", cb);
						el[moveCbKey] = null;
						removeTransitionClass(el, moveClass);
					}
				};
				el.addEventListener("transitionend", cb);
			});
			prevChildren = [];
		});
		return () => {
			const rawProps = /* @__PURE__ */ toRaw(props);
			const cssTransitionProps = resolveTransitionProps(rawProps);
			let tag = rawProps.tag || Fragment;
			prevChildren = [];
			moves = void 0;
			if (children) for (let i = 0; i < children.length; i++) {
				const child = children[i];
				if (child.el && child.el instanceof Element && !child.el[vShowHidden]) {
					prevChildren.push(child);
					setTransitionHooks(child, resolveTransitionHooks(child, cssTransitionProps, state, instance));
					positionMap.set(child, getPosition(child.el));
				}
			}
			children = slots.default ? getTransitionRawChildren(slots.default()) : [];
			for (let i = 0; i < children.length; i++) {
				const child = children[i];
				if (child.key != null) setTransitionHooks(child, resolveTransitionHooks(child, cssTransitionProps, state, instance));
			}
			if (prevChildren.length) {
				origins = getOrigins(instance);
				pendingGroups.set(instance, willMove);
			}
			return createVNode(tag, null, children);
		};
	}
});
function callPendingCbs(c) {
	const el = c.el;
	if (el[moveCbKey]) el[moveCbKey]();
	if (el[enterCbKey]) el[enterCbKey]();
}
function resolveMoveClass(props) {
	return props.moveClass || `${props.name || "v"}-move`;
}
function recordPosition(c, shift) {
	newPositionMap.set(c, getPosition(c.el, shift));
}
function applyTranslation(c) {
	const oldPos = positionMap.get(c);
	const newPos = newPositionMap.get(c);
	const dx = oldPos.left - newPos.left;
	const dy = oldPos.top - newPos.top;
	if (dx || dy) {
		const el = c.el;
		const s = el.style;
		const rect = el.getBoundingClientRect();
		let scaleX = 1;
		let scaleY = 1;
		if (el.offsetWidth) scaleX = rect.width / el.offsetWidth;
		if (el.offsetHeight) scaleY = rect.height / el.offsetHeight;
		if (!Number.isFinite(scaleX) || scaleX === 0) scaleX = 1;
		if (!Number.isFinite(scaleY) || scaleY === 0) scaleY = 1;
		if (Math.abs(scaleX - 1) < .01) scaleX = 1;
		if (Math.abs(scaleY - 1) < .01) scaleY = 1;
		s.transform = s.webkitTransform = `translate(${dx / scaleX}px,${dy / scaleY}px)`;
		s.transitionDuration = "0s";
		return c;
	}
}
function getPosition(el, shift) {
	const rect = el.getBoundingClientRect();
	return {
		left: rect.left - (shift ? shift.left : 0),
		top: rect.top - (shift ? shift.top : 0)
	};
}
function getOrigins(instance) {
	let origins;
	for (let group = instance.parent; group; group = group.parent) {
		const willMove = pendingGroups.get(group);
		if (willMove) {
			const item = findItem(group.vnode.el, instance.vnode.el);
			if (item) (origins || (origins = [])).push(extend(getPosition(item), {
				item,
				willMove
			}));
		}
	}
	return origins;
}
function findItem(root, node) {
	const container = root.nodeType === 1 ? root : root.parentNode;
	while (node && node.parentNode !== container) node = node.parentNode;
	if (node && node.nodeType === 1) return node;
}
function getOriginShift(origins, root) {
	const origin = origins.find((o) => o.willMove() && o.item.contains(root));
	return origin && getPosition(origin.item, origin);
}
function hasCSSTransform(el, root, moveClass) {
	const clone = el.cloneNode();
	const _vtc = el[vtcKey];
	if (_vtc) _vtc.forEach((cls) => {
		cls.split(/\s+/).forEach((c) => c && clone.classList.remove(c));
	});
	moveClass.split(/\s+/).forEach((c) => c && clone.classList.add(c));
	clone.style.display = "none";
	const container = root.nodeType === 1 ? root : root.parentNode;
	container.appendChild(clone);
	const { hasTransform } = getTransitionInfo(clone);
	container.removeChild(clone);
	return hasTransform;
}
var getModelAssigner = (vnode) => {
	const fn = vnode.props["onUpdate:modelValue"] || false;
	return isArray(fn) ? (value) => invokeArrayFns(fn, value) : fn;
};
function onCompositionStart(e) {
	e.target.composing = true;
}
function onCompositionEnd(e) {
	const target = e.target;
	if (target.composing) {
		target.composing = false;
		target.dispatchEvent(new Event("input"));
	}
}
var assignKey = /* @__PURE__ */ Symbol("_assign");
var initialValueKey = /* @__PURE__ */ Symbol("_initialValue");
function castValue(value, trim, number) {
	if (trim) value = value.trim();
	if (number) value = looseToNumber(value);
	return value;
}
var vModelText = {
	created(el, { modifiers: { lazy, trim, number } }, vnode) {
		if (el.parentNode) {
			if (el.type === "text") el[initialValueKey] = el.defaultValue.replace(/[\r\n]/g, "");
			else if (el.type === "textarea") el[initialValueKey] = el.defaultValue.replace(/\r\n?/g, "\n");
		}
		el[assignKey] = getModelAssigner(vnode);
		const castToNumber = number || vnode.props && vnode.props.type === "number";
		addEventListener(el, lazy ? "change" : "input", (e) => {
			if (e.target.composing) return;
			el[assignKey](castValue(el.value, trim, castToNumber));
		});
		if (trim || castToNumber) addEventListener(el, "change", () => {
			el.value = castValue(el.value, trim, castToNumber);
		});
		if (!lazy) {
			addEventListener(el, "compositionstart", onCompositionStart);
			addEventListener(el, "compositionend", onCompositionEnd);
			addEventListener(el, "change", onCompositionEnd);
		}
	},
	mounted(el, { value, modifiers: { trim, number } }) {
		const newValue = value == null ? "" : value;
		const initialValue = el[initialValueKey];
		delete el[initialValueKey];
		if (initialValue !== void 0 && (el.type === "text" || el.type === "textarea") && el.value !== initialValue) el[assignKey](castValue(el.value, trim, number));
		else el.value = newValue;
	},
	beforeUpdate(el, { value, oldValue, modifiers: { lazy, trim, number } }, vnode) {
		el[assignKey] = getModelAssigner(vnode);
		if (el.composing) return;
		const elValue = (number || el.type === "number") && !/^0\d/.test(el.value) ? looseToNumber(el.value) : el.value;
		const newValue = value == null ? "" : value;
		if (elValue === newValue) return;
		const rootNode = el.getRootNode();
		if ((rootNode instanceof Document || rootNode instanceof ShadowRoot) && rootNode.activeElement === el && el.type !== "range") {
			if (lazy && value === oldValue) return;
			if (trim && el.value.trim() === newValue) return;
		}
		el.value = newValue;
	}
};
var vModelCheckbox = {
	deep: true,
	created(el, _, vnode) {
		el[assignKey] = getModelAssigner(vnode);
		addEventListener(el, "change", () => {
			const modelValue = el._modelValue;
			const elementValue = getValue(el);
			const checked = el.checked;
			const assign = el[assignKey];
			if (isArray(modelValue)) {
				const index = looseIndexOf(modelValue, elementValue);
				const found = index !== -1;
				if (checked && !found) assign(modelValue.concat(elementValue));
				else if (!checked && found) {
					const filtered = [...modelValue];
					filtered.splice(index, 1);
					assign(filtered);
				}
			} else if (isSet(modelValue)) {
				const cloned = new Set(modelValue);
				if (checked) cloned.add(elementValue);
				else cloned.delete(elementValue);
				assign(cloned);
			} else assign(getCheckboxValue(el, checked));
		});
	},
	mounted: setChecked,
	beforeUpdate(el, binding, vnode) {
		el[assignKey] = getModelAssigner(vnode);
		setChecked(el, binding, vnode);
	}
};
function setChecked(el, { value, oldValue }, vnode) {
	el._modelValue = value;
	let checked;
	if (isArray(value)) checked = looseIndexOf(value, vnode.props.value) > -1;
	else if (isSet(value)) checked = value.has(vnode.props.value);
	else {
		if (value === oldValue) return;
		checked = looseEqual(value, getCheckboxValue(el, true));
	}
	if (el.checked !== checked) el.checked = checked;
}
var vModelRadio = {
	created(el, { value }, vnode) {
		el.checked = looseEqual(value, vnode.props.value);
		el[assignKey] = getModelAssigner(vnode);
		addEventListener(el, "change", () => {
			el[assignKey](getValue(el));
		});
	},
	beforeUpdate(el, { value, oldValue }, vnode) {
		el[assignKey] = getModelAssigner(vnode);
		if (value !== oldValue) el.checked = looseEqual(value, vnode.props.value);
	}
};
var vModelSelect = {
	deep: true,
	created(el, { value, modifiers: { number } }, vnode) {
		el._modelValue = value;
		addEventListener(el, "change", () => {
			const selectedVal = Array.prototype.filter.call(el.options, (o) => o.selected).map((o) => number ? looseToNumber(getValue(o)) : getValue(o));
			const multiple = el.multiple;
			const assignedValue = multiple ? isSet(el._modelValue) ? new Set(selectedVal) : selectedVal : selectedVal[0];
			const pending = el._pendingValue = [multiple, multiple ? isArray(assignedValue) ? selectedVal.slice() : selectedVal : assignedValue];
			try {
				el[assignKey](assignedValue);
			} finally {
				nextTick(() => {
					if (el._pendingValue === pending) el._pendingValue = void 0;
				});
			}
		});
		el[assignKey] = getModelAssigner(vnode);
	},
	mounted(el, { value }) {
		setSelected(el, value);
	},
	beforeUpdate(el, { value }, vnode) {
		el._modelValue = value;
		el[assignKey] = getModelAssigner(vnode);
	},
	updated(el, { value }) {
		const pending = el._pendingValue;
		el._pendingValue = void 0;
		if (!pending || pending[0] !== el.multiple || !isSameSelectValue(value, pending[1], pending[0])) setSelected(el, value);
	}
};
function isSameSelectValue(value, assignedValue, multiple) {
	if (!multiple) return looseEqual(value, assignedValue);
	if (isArray(value)) return looseEqual(value, assignedValue);
	if (isSet(value)) {
		if (value.size !== assignedValue.length) return false;
		for (const item of assignedValue) if (!value.has(item)) return false;
		return true;
	}
	return false;
}
function setSelected(el, value) {
	const isMultiple = el.multiple;
	const isArrayValue = isArray(value);
	if (isMultiple && !isArrayValue && !isSet(value)) return;
	for (let i = 0, l = el.options.length; i < l; i++) {
		const option = el.options[i];
		const optionValue = getValue(option);
		if (isMultiple) {
			if (isArrayValue) {
				const optionType = typeof optionValue;
				if (optionType === "string" || optionType === "number") option.selected = value.some((v) => String(v) === String(optionValue));
				else option.selected = looseIndexOf(value, optionValue) > -1;
			} else option.selected = value.has(optionValue);
		} else if (looseEqual(getValue(option), value)) {
			if (el.selectedIndex !== i) el.selectedIndex = i;
			return;
		}
	}
	if (!isMultiple && el.selectedIndex !== -1) el.selectedIndex = -1;
}
function getValue(el) {
	return "_value" in el ? el._value : el.value;
}
function getCheckboxValue(el, checked) {
	const key = checked ? "_trueValue" : "_falseValue";
	return key in el ? el[key] : checked;
}
var vModelDynamic = {
	created(el, binding, vnode) {
		callModelHook(el, binding, vnode, null, "created");
	},
	mounted(el, binding, vnode) {
		callModelHook(el, binding, vnode, null, "mounted");
	},
	beforeUpdate(el, binding, vnode, prevVNode) {
		callModelHook(el, binding, vnode, prevVNode, "beforeUpdate");
	},
	updated(el, binding, vnode, prevVNode) {
		callModelHook(el, binding, vnode, prevVNode, "updated");
	}
};
function resolveDynamicModel(tagName, type) {
	switch (tagName) {
		case "SELECT": return vModelSelect;
		case "TEXTAREA": return vModelText;
		default: switch (type) {
			case "checkbox": return vModelCheckbox;
			case "radio": return vModelRadio;
			default: return vModelText;
		}
	}
}
function callModelHook(el, binding, vnode, prevVNode, hook) {
	const fn = resolveDynamicModel(el.tagName, vnode.props && vnode.props.type)[hook];
	fn && fn(el, binding, vnode, prevVNode);
}
function initVModelForSSR() {
	vModelText.getSSRProps = ({ value }) => ({ value });
	vModelRadio.getSSRProps = ({ value }, vnode) => {
		if (vnode.props && looseEqual(vnode.props.value, value)) return { checked: true };
	};
	vModelCheckbox.getSSRProps = ({ value }, vnode) => {
		if (isArray(value)) {
			if (vnode.props && looseIndexOf(value, vnode.props.value) > -1) return { checked: true };
		} else if (isSet(value)) {
			if (vnode.props && value.has(vnode.props.value)) return { checked: true };
		} else if (value) return { checked: true };
	};
	vModelDynamic.getSSRProps = (binding, vnode) => {
		if (typeof vnode.type !== "string") return;
		const modelToUse = resolveDynamicModel(vnode.type.toUpperCase(), vnode.props && vnode.props.type);
		if (modelToUse.getSSRProps) return modelToUse.getSSRProps(binding, vnode);
	};
}
var systemModifiers = [
	"ctrl",
	"shift",
	"alt",
	"meta"
];
var modifierGuards = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, modifiers) => systemModifiers.some((m) => e[`${m}Key`] && !modifiers.includes(m))
};
var withModifiers = (fn, modifiers) => {
	if (!fn) return fn;
	const cache = fn._withMods || (fn._withMods = {});
	const cacheKey = modifiers.join(".");
	return cache[cacheKey] || (cache[cacheKey] = ((event, ...args) => {
		for (let i = 0; i < modifiers.length; i++) {
			const guard = modifierGuards[modifiers[i]];
			if (guard && guard(event, modifiers)) return;
		}
		return fn(event, ...args);
	}));
};
var keyNames = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
};
var withKeys = (fn, modifiers) => {
	const cache = fn._withKeys || (fn._withKeys = {});
	const cacheKey = modifiers.join(".");
	return cache[cacheKey] || (cache[cacheKey] = ((event) => {
		if (!("key" in event)) return;
		const eventKey = hyphenate(event.key);
		if (modifiers.some((k) => k === eventKey || keyNames[k] === eventKey)) return fn(event);
	}));
};
var rendererOptions = /* @__PURE__ */ extend({ patchProp }, nodeOps);
var renderer;
var enabledHydration = false;
function ensureRenderer() {
	return renderer || (renderer = createRenderer(rendererOptions));
}
function ensureHydrationRenderer() {
	renderer = enabledHydration ? renderer : createHydrationRenderer(rendererOptions);
	enabledHydration = true;
	return renderer;
}
var render = ((...args) => {
	ensureRenderer().render(...args);
});
var hydrate = ((...args) => {
	ensureHydrationRenderer().hydrate(...args);
});
var createApp = ((...args) => {
	const app = ensureRenderer().createApp(...args);
	const { mount } = app;
	app.mount = (containerOrSelector) => {
		const container = normalizeContainer(containerOrSelector);
		if (!container) return;
		const component = app._component;
		if (!isFunction(component) && !component.render && !component.template) component.template = container.innerHTML;
		if (container.nodeType === 1) container.textContent = "";
		const proxy = mount(container, false, resolveRootNamespace(container));
		if (container instanceof Element) {
			container.removeAttribute("v-cloak");
			container.setAttribute("data-v-app", "");
		}
		return proxy;
	};
	return app;
});
var createSSRApp = ((...args) => {
	const app = ensureHydrationRenderer().createApp(...args);
	const { mount } = app;
	app.mount = (containerOrSelector) => {
		const container = normalizeContainer(containerOrSelector);
		if (container) return mount(container, true, resolveRootNamespace(container));
	};
	return app;
});
function resolveRootNamespace(container) {
	if (container instanceof SVGElement) return "svg";
	if (typeof MathMLElement === "function" && container instanceof MathMLElement) return "mathml";
}
function normalizeContainer(container) {
	if (isString(container)) return document.querySelector(container);
	return container;
}
var ssrDirectiveInitialized = false;
var initDirectivesForSSR = () => {
	if (!ssrDirectiveInitialized) {
		ssrDirectiveInitialized = true;
		initVModelForSSR();
		initVShowForSSR();
	}
};
//#endregion
//#region node_modules/.pnpm/lyric-kit@0.7.0/node_modules/lyric-kit/dist/index.mjs
/**
* @fileoverview 元数据清理规则配置
*/
/**
* 默认的关键字列表，不包含冒号
*/
var defaultKeywords = [
	"版权",
	"版权运营",
	"版权所有",
	"贝斯",
	"贝斯Bass",
	"本歌曲商用授权，前往小程序",
	"编",
	"编曲",
	"编曲 Arranger",
	"编曲Arranged By",
	"编曲Arrangement",
	"编配/钢琴",
	"编曲/混音",
	"编曲/混音/制作",
	"编调",
	"编程",
	"编程播放",
	"编钟",
	"唱",
	"录",
	"混",
	"制",
	"监",
	"策划",
	"策划 Planner",
	"策划统筹",
	"策划统筹Planner and coordinator",
	"出品",
	"出品、发行",
	"出品/发行",
	"出品/发行方",
	"出品/发行公司",
	"出品方Presented by",
	"出品方Presenter",
	"出品公司",
	"出品公司Production Company",
	"出品人",
	"出品人 Publisher",
	"出品人Chief Producer",
	"出品人Presenter",
	"出品人Producer",
	"出品团队",
	"出品团队Production Team",
	"出品Present by",
	"出品方",
	"出品人/监制",
	"出品 Produced by",
	"词",
	"词 Lyricist",
	"词曲提供",
	"词曲提供Lyrics & Composition Provided by",
	"词曲提供Lyrics and Composition Provided by",
	"词曲提供Music and Lyrics Provided by",
	"词曲提供Words and Music by",
	"词曲协力",
	"词Lyrics",
	"词曲版权管理",
	"词曲",
	"词曲创作",
	"大提琴",
	"大提琴 Cello",
	"大提琴solo",
	"大提琴独奏",
	"大键琴",
	"大提",
	"大管",
	"大号",
	"大阮",
	"大笒",
	"灯光设计",
	"灯光师",
	"第二小提琴",
	"第二小提琴 Second Violin",
	"第一小提琴",
	"第一小提琴 First Violin",
	"发行",
	"发行方",
	"发行方Publisher",
	"发行公司",
	"发行人",
	"发行Distributed by",
	"发行Distribution",
	"发行Release",
	"发行Released by",
	"发行策划",
	"发布",
	"翻唱",
	"翻译",
	"封面",
	"封面插画Cover illustration",
	"封面设计",
	"封面设计 Cover Design",
	"钢琴/合成器演奏",
	"钢琴演奏",
	"钢琴",
	"钢琴 Piano",
	"钢琴/Synth",
	"钢琴/贝斯/吉他",
	"钢片琴",
	"钢鼓",
	"歌名",
	"歌手",
	"歌手 Vocal Artist",
	"歌手 Vocal",
	"工作室",
	"鼓",
	"鼓Drums",
	"鼓录音",
	"鼓录音师",
	"鼓Drum",
	"鼓技师",
	"合成器演奏",
	"合声",
	"合声编写",
	"合声演唱",
	"合作",
	"合唱 Choir",
	"合唱指挥 Choir Conductor",
	"合唱编写",
	"合成器",
	"合成贝斯",
	"和声",
	"和声 Backing Vocals",
	"和声/和声设计",
	"和声设计",
	"和声编写",
	"和声编写Backing Vocal Arrangement",
	"和声编写Backing Vocals Design",
	"和声演唱",
	"和声Backing Vocal",
	"和音",
	"和音 Bvox",
	"和音编写",
	"和声 Back Vocal",
	"和声编写/演唱",
	"和声编写/和声",
	"和声编写、和声",
	"和音 Backing Vocal",
	"混缩",
	"混音",
	"混音 Mixed by",
	"混音 Mixing Engineer",
	"混音/母带工程师",
	"混音工程师",
	"混音工程师Mixing Engineer",
	"混音师",
	"混音室",
	"混音室Mixing Studio",
	"混音、母带",
	"混音&母带",
	"混音母带",
	"混音母带棚",
	"混音录音室",
	"混音录音棚",
	"混音/母带棚",
	"混音/音编",
	"混音助理",
	"混音棚",
	"混音师 Mixing Engineer",
	"混音/母带",
	"混音/母带 Mixing/Mastering Engineer",
	"混音工作室",
	"混音工作室 Mixing Studio",
	"吉他",
	"吉他 Guitar",
	"吉他Guitars",
	"吉他录音师",
	"吉他录制录音棚",
	"吉他/贝斯",
	"吉他演奏",
	"吉他录音",
	"吉他录音室",
	"吉他技师",
	"监制",
	"监制 Deputy Executive Producer",
	"监制Chief Producer",
	"监制Executive Director",
	"监制Supervised production",
	"监唱",
	"监听工程师",
	"键盘",
	"键盘Keyboard",
	"键提琴",
	"乐队统筹",
	"乐器演奏",
	"乐团",
	"乐队总监",
	"乐杯 Glass Harp",
	"乐队 Orchestra",
	"乐队配器 Orchestrator",
	"乐器录音师 Instrumental Recording Engineer",
	"乐器录音棚 Instrumental Recording Studio",
	"乐器录音",
	"乐器录音师",
	"乐器录音室",
	"乐手",
	"乐师",
	"乐队",
	"乐谱管理员",
	"乐器技师",
	"联合策划",
	"联合出品",
	"联合出品Co-produced by",
	"联合出品Co-production",
	"联合出品Jointly Produced by",
	"联合出品Published",
	"联合推广",
	"联合出品方",
	"录/混音",
	"录音",
	"录音 Recording Engineer",
	"录音师",
	"录音师Recording Engineer",
	"录音室",
	"录音室 Recording Studio",
	"录音制作",
	"录音工程师",
	"录音工程师 Recording Engineer",
	"录音助理",
	"录音师/混音师",
	"录音棚",
	"录音棚 Recording Studio",
	"录音工作室",
	"录音工作室 Recording Studio",
	"录音室经理",
	"民乐录制",
	"鸣谢",
	"母带",
	"母带 Mastered by",
	"母带处理工程师",
	"母带工程师",
	"母带工程师Mastering Engineer",
	"母带工程室",
	"母带后期处理工程师",
	"母带后期处理工程师Mastering Engineer",
	"母带后期处理录音室",
	"母带后期处理录音室Mastering Studio",
	"母带后期制作人",
	"母带后期制作人Mastering Producer",
	"母带制作 Mastering Engineer",
	"母带 Mastering Engineer",
	"母带Mastering",
	"母带制作",
	"母带处理",
	"母带制作人",
	"母带助理",
	"母带后期",
	"母带处理制作人",
	"母带处理录音室",
	"母带录音室",
	"配唱制作人",
	"配唱制作人 Vocals Producer",
	"配唱制作人Vocal Producer",
	"配唱",
	"配唱制作 VOCAL PRODUCTION",
	"配唱制作",
	"配唱编写",
	"配器",
	"企划",
	"企划宣传",
	"企划宣传Propaganda",
	"企划营销",
	"企划制作A&R Planning",
	"企划Planning",
	"企划统筹",
	"企宣",
	"清唱处作词",
	"清唱处作曲",
	"曲",
	"曲 Composer",
	"曲绘",
	"曲版权管理方",
	"设计",
	"设计Design",
	"特别鸣谢",
	"特别鸣谢/艺人支持",
	"特别鸣谢Acknowledgement",
	"特别企划",
	"特别感谢",
	"特邀",
	"特约嘉宾",
	"特雷门琴",
	"题记",
	"题字",
	"统筹",
	"统筹Coordinator",
	"统筹Planning",
	"推广",
	"推广策划",
	"推广策划Marketing Strategy",
	"推广策划Promotion Planning",
	"推广策划Promotion Strategy",
	"推广统筹 Promotion Coordinator",
	"推广宣传",
	"推广营销 Marketing Promotion",
	"维伴音乐",
	"文案",
	"文案Copywriting",
	"弦乐",
	"弦乐 Strings",
	"弦乐编写",
	"弦乐编写Strings Arrangement",
	"弦乐监制",
	"弦乐录音师",
	"弦乐录音室",
	"弦乐录音棚",
	"弦乐录音棚 Strings Recording Studio",
	"弦乐录制",
	"弦乐四重奏",
	"弦乐录音",
	"弦乐演奏",
	"弦乐团",
	"弦乐助理",
	"项目统筹",
	"项目统筹 Project Coordinator",
	"项目策划",
	"项目企划&统筹",
	"项目总监",
	"项目统筹Project Coordination",
	"项目协力",
	"宣传",
	"宣传/推广",
	"宣推",
	"宣发",
	"宣发统筹",
	"演唱",
	"演唱 Vocal Artist",
	"演奏者",
	"艺术指导",
	"艺术指导Art Director",
	"艺人统筹",
	"艺人助理",
	"音乐项目总监Project Executive",
	"音乐制作",
	"音乐制作发行",
	"音乐制作Music Production",
	"音频编辑",
	"音频编辑 Editing Engineer",
	"音频编辑 Vocal Editing",
	"音频编辑/人声录音",
	"音频工程师",
	"音乐出品发行公司",
	"音乐混音总监",
	"音乐编辑",
	"音乐企划",
	"音乐制作助理",
	"音乐制作总监",
	"音乐总监",
	"音响总监",
	"音乐发行",
	"音乐统筹",
	"音乐制作助理 Production Assistant",
	"音响工程师",
	"音效设计",
	"音控师",
	"音序",
	"营销推广",
	"营销推广/出品/发行",
	"营销推广Marketing",
	"营销推广Marketing Promotion",
	"营销策划",
	"营销",
	"原唱",
	"原曲",
	"原编曲",
	"原声吉他 Acoustic Guitar",
	"原版权",
	"原始版权",
	"制作发行",
	"制作公司",
	"制作公司 Production",
	"制作公司/OP",
	"制作公司Produce Company",
	"制作人",
	"制作人 Producer",
	"制作人Music Producer",
	"制作人Record Producer",
	"制作统筹",
	"制作统筹Executive Producer",
	"制作团队",
	"制作助理",
	"制作",
	"制作公司&OP",
	"制谱 Music Copyist",
	"制作人/编曲",
	"制作人/作曲/编曲",
	"制作协力",
	"制作行政",
	"制作行政统筹",
	"助理",
	"助理工程师",
	"妆发",
	"妆造",
	"服装",
	"中提琴",
	"中提琴 Viola",
	"中文词",
	"中国笛",
	"中提",
	"中阮",
	"中胡",
	"专辑",
	"总策划",
	"总策划 Chief Planner",
	"总策划Chref Planner",
	"总监制 Chief Executive Producer",
	"总企划",
	"总监制",
	"作词",
	"作曲",
	"作词协力",
	"作曲/编曲",
	"作曲 Composer",
	"作词 Lyricist",
	"Acknowledgement",
	"Additional Vocal by",
	"Arranged By",
	"Arrangement",
	"Arranger",
	"Art Director",
	"Artist",
	"A&R",
	"Background Vocals by",
	"Backing Vocal",
	"Backing Vocal Arrangement",
	"Backing Vocals",
	"Backing Vocals Design",
	"Backing vocals by",
	"Bass",
	"Beatmaker",
	"Cello",
	"Chief Producer",
	"Chref Planner",
	"Co-produced by",
	"Co-Producer",
	"Co-production",
	"Composed by",
	"Composer",
	"Copywriting",
	"Cover Design",
	"Copyist",
	"Design",
	"Distributed by",
	"Distribution",
	"Drums",
	"DJ",
	"Executive Producer",
	"First Violin",
	"Foley Artist",
	"Foley",
	"Guitar",
	"Guitars",
	"Instruments by",
	"Jointly Produced by",
	"Label Courtesy",
	"Lyricist",
	"Lyrics",
	"Lyrics & Composition Provided by",
	"Lyrics and Composition Provided by",
	"Lyrics by",
	"Marketing Promotion",
	"Marketing Strategy",
	"Mastered by",
	"Mastering by",
	"Mastering Engineer",
	"Mixed by",
	"Mixing Engineer",
	"Music and Lyrics Provided by",
	"Music Production",
	"MIDI",
	"MIDI编程",
	"OP",
	"OP、SP",
	"OP/发行",
	"OP/SP",
	"Organ",
	"Performed by",
	"Planner",
	"Planner and coordinator",
	"Presented by",
	"Presenter",
	"Produce Company",
	"Produced by",
	"Producer",
	"Production Company",
	"Production Team",
	"Promotion Planning",
	"Promotion Strategy",
	"Propaganda",
	"Published by",
	"Publisher",
	"Program",
	"Programming by",
	"PGM",
	"Record Producer",
	"Recorded at",
	"Recording Engineer",
	"Recording Studio",
	"Release",
	"Released by",
	"Repertoire Owner",
	"RAP词",
	"Remix",
	"Remixer",
	"Remixed by",
	"Second Violin",
	"Songs Title",
	"SP",
	"Strings",
	"Strings Arrangement",
	"Supervised production",
	"Scratching",
	"Viola",
	"Vocal Engineer",
	"Vocal Producer",
	"Vocal production by",
	"Vocals by",
	"Vocals Produced by",
	"Vocal Direction",
	"Words and Music by",
	"Written by",
	"电脑工程",
	"商务统筹",
	"主唱",
	"伴唱",
	"伴唱 Background Vocals",
	"伴唱 Choir",
	"女声和音",
	"男声和音",
	"绞弦琴 Hurdy-Gurdy",
	"长笛 Flute",
	"声乐指导",
	"声乐编辑",
	"人声录音 Recording",
	"人声录音 Vocal Recording",
	"人声编辑Vocal Editing",
	"人声编辑 Vocal Editor",
	"人声录制录音棚",
	"打击乐 Percussion",
	"经纪公司",
	"古琴 Guqin",
	"缩混",
	"改编曲",
	"潮语指导",
	"戏曲指导",
	"品牌宣传",
	"二胡Erhu",
	"古筝Guzheng",
	"长号 Trombone",
	"小号 Trumpet",
	"小提琴 Violin",
	"古典吉他 Classical Guitar",
	"玻璃琴 Glass Harmonica",
	"电吉他/贝司",
	"电吉他",
	"电吉他 Electric Guitar",
	"电贝斯",
	"电影原声发行",
	"电贝司",
	"电贝司 Electric Bass",
	"电脑工程师",
	"电钢琴",
	"电子鼓",
	"电子打击垫",
	"电子琴",
	"主创",
	"女声",
	"男声",
	"长号",
	"长鼓",
	"声音设计师",
	"声码器",
	"人声录音",
	"人声录音师",
	"人声录音师 Vocal Recording Engineer",
	"人声录音室",
	"人声录音棚",
	"人声录音棚 Vocal Recording Studio",
	"人声 Vocal Artist",
	"人声 Vocal",
	"人声 Voice",
	"人声编辑",
	"人声录制",
	"人声后期制作",
	"人声",
	"人声/木吉他录音师",
	"人声/木吉他录音棚",
	"人声制作人",
	"人声制作",
	"人声指导",
	"打击垫",
	"古筝",
	"二胡",
	"小号",
	"小提琴",
	"小提",
	"小阮",
	"小鼓",
	"京剧演唱",
	"京胡",
	"技术支持",
	"酷狗音乐就是歌多",
	"酷狗搜索",
	"业务联系",
	"笛子",
	"笛萧",
	"木吉他",
	"木吉他 Acoustic Guitar",
	"架子鼓 Drums",
	"琵琶",
	"萨克斯",
	"唢呐",
	"指挥 Conductor",
	"行销策略",
	"木吉他录音师",
	"木吉他录音棚",
	"视觉设计",
	"视觉设计 Visual Design",
	"木吉他录制",
	"木管",
	"木琴",
	"木箱鼓",
	"木棒",
	"木鱼",
	"指挥",
	"指弹吉他",
	"尼古赫帕琴 Nyckelharpa",
	"客串",
	"童声",
	"现场乐队",
	"英文词",
	"谱曲",
	"单曲制作",
	"执行制作人",
	"协力制作人",
	"共同制作",
	"共同制作人",
	"节拍制作",
	"节拍制作人",
	"管弦乐编排",
	"管乐编写",
	"节奏编写",
	"分轨",
	"贴混",
	"杜比全景声",
	"修音师",
	"修音",
	"重混音师",
	"预制作",
	"创意制作人",
	"创意总监",
	"拟音师",
	"拟音",
	"跟踪工程师",
	"抄谱员",
	"抄谱",
	"扒谱员",
	"扒谱",
	"谱务",
	"调音师",
	"调音",
	"调校",
	"调教",
	"前台工程师",
	"厂牌",
	"唱片公司",
	"插画",
	"承办单位",
	"承办人",
	"数字编辑",
	"数字剪辑",
	"次级发行",
	"次级发行方",
	"分发行",
	"所有乐器",
	"全部乐器",
	"造型",
	"次级版权",
	"后期制作",
	"风琴",
	"哈蒙德风琴",
	"采样器",
	"采样",
	"序列器",
	"箱琴",
	"尤克里里",
	"低音吉他",
	"乌德琴",
	"班卓琴",
	"西塔琴",
	"鲁特琴",
	"曼陀林",
	"提琴",
	"低音提琴",
	"竖琴",
	"管乐",
	"铜管",
	"竹笛",
	"短笛",
	"班苏里笛",
	"哨笛",
	"单簧管",
	"竖笛",
	"低音单簧管",
	"双簧管",
	"英国管",
	"巴松",
	"短号",
	"圆号",
	"次中音号",
	"富鲁格号",
	"富鲁格",
	"定音鼓",
	"蒂姆巴尔鼓",
	"铃鼓",
	"康加鼓",
	"邦戈鼓",
	"钹",
	"镲",
	"锣",
	"沙锤",
	"三角铁",
	"响板",
	"钟琴",
	"马林巴",
	"颤音琴",
	"瑶琴",
	"玉琴",
	"扬琴",
	"阮",
	"箫",
	"洞萧",
	"笙",
	"巴乌",
	"葫芦丝",
	"手风琴",
	"六角手风琴",
	"口琴",
	"拇指琴",
	"转盘",
	"克拉维奈",
	"梅洛特隆",
	"口风琴",
	"肩背键盘",
	"簧风琴",
	"踏板钢弦吉他",
	"滑棒吉他",
	"谐振吉他",
	"十二弦吉他",
	"布祖基",
	"恰朗戈",
	"巴拉莱卡",
	"德西马",
	"齐特琴",
	"自动竖琴",
	"手摇琴",
	"拉巴卜",
	"柳琴",
	"月琴",
	"三弦",
	"高胡",
	"板胡",
	"箜篌",
	"埙",
	"排箫",
	"排笛",
	"三味线",
	"太鼓",
	"尺八",
	"伽倻琴",
	"奚琴",
	"马头琴",
	"迪吉里杜管",
	"风笛",
	"杜杜克",
	"陶笛",
	"锡笛",
	"卡洪",
	"非洲鼓",
	"金贝鼓",
	"塔布拉",
	"达布卡",
	"手碟",
	"说话鼓",
	"波德兰鼓",
	"管钟",
	"牛铃",
	"刮壶",
	"军鼓",
	"手鼓",
	"框鼓",
	"班多钮",
	"Transcriber",
	"Transcription",
	"Turntable",
	"Turntables"
];
/**
* 默认的正则表达式
*/
var defaultRegexes = [
	"(?:【.*?音乐人.*?】|\\(.*?音乐人.*?\\)|「.*?音乐人.*?」|（.*?音乐人.*?）|『.*?音乐人.*?』)",
	".*?未经.*?不得.*?",
	"未经(?:授权|许可)",
	"^纯音乐，请欣赏$",
	"^此歌曲为没有填词的(?:纯音乐|DJ舞曲)，请您欣赏$",
	"^DJ音乐[，,]?\\s*请(?:您)?欣赏$",
	"^本字幕由\\s*TME\\s*AI\\s*技术生成[。.]?$",
	"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}"
];
/**
* 默认排除的歌词制作者关键词
*/
var defaultAuthors = [
	"QQ音乐动态歌词",
	"krc转qrc工具",
	"AI智能字幕",
	"AI生成"
];
/** 支持从 [by:...] 标签中提取制作者的歌词格式集合 */
var TAG_BASED_FORMATS = /* @__PURE__ */ new Set([
	"lrc",
	"qrc",
	"krc",
	"yrc",
	"lys"
]);
/**
* 判断是否应排除该制作者
* @param author - 制作者名称或账号
* @param extraKeywords - 可选的追加排除关键词列表
* @returns 命中排除规则时返回 true
*/
var shouldExcludeAuthor = (author, extraKeywords) => {
	const lower = author.toLowerCase();
	return (extraKeywords ? [...defaultAuthors, ...extraKeywords] : defaultAuthors).some((kw) => lower.includes(kw.toLowerCase()));
};
/**
* 从歌词原始内容中提取「歌词文件制作者」列表
* @param content - 歌词原始文本
* @param format - 歌词格式
* @param extraKeywords - 可选的追加排除关键词列表
* @returns 作者账号/名称的数组
*/
var extractLyricAuthors = (content, format, extraKeywords) => {
	if (format === "ttml") {
		const logins = [...content.matchAll(/key="ttmlAuthorGithubLogin"\s+value="([^"]*)"/g)].map((match) => match[1].trim()).filter((login) => login && !shouldExcludeAuthor(login, extraKeywords));
		if (logins.length > 0) return Array.from(new Set(logins));
		const bases = [...content.matchAll(/key="ttmlAuthorGithub"\s+value="([^"]*)"/g)].map((match) => {
			const val = match[1].trim();
			const parts = val.split("/");
			return parts[parts.length - 1] || val;
		}).filter((base) => base && !shouldExcludeAuthor(base, extraKeywords));
		return Array.from(new Set(bases));
	}
	if (TAG_BASED_FORMATS.has(format)) {
		const match = content.match(/\[by:([^\]]+)\]/i)?.[1]?.trim();
		return match && !shouldExcludeAuthor(match, extraKeywords) ? [match] : [];
	}
	return [];
};
/** CJK 部首补充、康熙部首、CJK 兼容表意文字——均与标准汉字同形/近形异码 */
var COMPAT_RE = /[\u2E80-\u2EFF\u2F00-\u2FDF\uF900-\uFAFF]/g;
/**
* 将康熙部首、兼容表意文字等同形异码字符还原为标准汉字
* @param text - 原始歌词文本
* @returns 还原为标准汉字后的文本
*/
var normalizeKangxi = (text) => text.replace(COMPAT_RE, (char) => char.normalize("NFKC"));
/** 日语假名：平假名 + 片假名 + 半角假名 + 促音/长音符号 */
var KANA_RE = /[\p{Script=Hiragana}\p{Script=Katakana}\u30FC\uFF66-\uFF9F]/u;
/** 韩文：谚文音节 + 谚文字母 + 谚文兼容字母 */
var HANGUL_RE = /[\p{Script=Hangul}\u3130-\u318F]/u;
/** 中日韩统一表意文字（含扩展 A 区） */
var HAN_RE$1 = /\p{Script=Han}/u;
/** 拉丁字母；数字与标点不能作为英文判断依据 */
var LATIN_RE = /\p{Script=Latin}/u;
/**
* 假名/谚文行与汉字行数量比例的判定阈值。
* 典型日文歌中助词及假名普遍存在，假名行数与汉字行数比例通常高于 50%；
* 华语歌曲中偶发插入单句日文/韩文时该比值通常极低（< 0.2）。
* 取 0.37 作为兼顾双语混杂与纯汉字歌名的经验分水岭。
*/
var CJK_RATIO_THRESHOLD = .37;
/**
* 判断歌词行是否包含有效的翻译歌词
* @param line - 歌词行对象
* @returns 是否包含非空翻译
*/
var hasTranslation = (line) => line.translatedLyric.trim().length > 0;
/**
* 为歌词行自动推断并填充语言代码（ja / ko / zh-CN / und-Latn）
*
* - Han 脚本无法独立区分中日韩，会结合行内 ruby 注音、全文翻译和 CJK 比例进行推断；
* - 拉丁文字使用 BCP 47 的 und-Latn，避免误标为英语。
*
* @param lines - 歌词行数组（原地更新各行 language 属性）
* @returns 无返回值（原地修改）
*/
var applyLyricLanguages = (lines) => {
	const lineContents = lines.map((line) => line.words.map((word) => {
		const rubyText = word.ruby?.map((span) => span.word).join("");
		return `${word.word}${rubyText ? `(${rubyText})` : ""}`;
	}).join(""));
	let hanLineCount = 0;
	let kanaLineCount = 0;
	let hangulLineCount = 0;
	let kanaTranslatedCount = 0;
	let hangulTranslatedCount = 0;
	for (let index = 0; index < lines.length; index++) {
		const content = lineContents[index];
		const isTranslated = hasTranslation(lines[index]);
		if (HAN_RE$1.test(content)) hanLineCount++;
		if (KANA_RE.test(content)) {
			kanaLineCount++;
			if (isTranslated) kanaTranslatedCount++;
		}
		if (HANGUL_RE.test(content)) {
			hangulLineCount++;
			if (isTranslated) hangulTranslatedCount++;
		}
	}
	const hasHan = hanLineCount > 0;
	const hasKana = kanaLineCount > 0;
	const hasHangul = hangulLineCount > 0;
	const allKanaTranslated = hasKana && kanaTranslatedCount === kanaLineCount;
	const allHangulTranslated = hasHangul && hangulTranslatedCount === hangulLineCount;
	const kanaRatio = hasHan ? kanaLineCount / hanLineCount : Number.POSITIVE_INFINITY;
	const hangulRatio = hasHan ? hangulLineCount / hanLineCount : Number.POSITIVE_INFINITY;
	let mainCJK = "zh-CN";
	if (hasHan) {
		if (kanaRatio > CJK_RATIO_THRESHOLD && hangulRatio > CJK_RATIO_THRESHOLD) mainCJK = hangulLineCount > kanaLineCount ? "ko" : "ja";
		else if (kanaRatio > CJK_RATIO_THRESHOLD) mainCJK = "ja";
		else if (hangulRatio > CJK_RATIO_THRESHOLD) mainCJK = "ko";
		else mainCJK = "zh-CN";
	}
	const getPureHanLineLang = (line) => {
		const isTranslated = hasTranslation(line);
		if (allKanaTranslated) return isTranslated ? "ja" : "zh-CN";
		if (allHangulTranslated) return isTranslated ? "ko" : "zh-CN";
		return mainCJK;
	};
	for (let index = 0; index < lines.length; index++) {
		const line = lines[index];
		const content = lineContents[index];
		if (KANA_RE.test(content)) line.language = "ja";
		else if (HANGUL_RE.test(content)) line.language = "ko";
		else if (HAN_RE$1.test(content)) line.language = getPureHanLineLang(line);
		else if (LATIN_RE.test(content)) line.language = "und-Latn";
		else delete line.language;
	}
};
/**
* 查找下一个主行（非背景行）的索引
* @param lines - 歌词行数组
* @param from - 起始索引（不含）
* @returns 下一个主行索引，未找到返回 -1
*/
var findNextMain = (lines, from) => {
	for (let idx = from + 1; idx < lines.length; idx++) if (!lines[idx].isBG) return idx;
	return -1;
};
/**
* 歌词行规范化处理
* 包括空格规范化、行/词时间戳同步、连续背景行折叠、背景行时间窗口对齐与非刻意微小重叠修正
* @param lines - 待规范化的歌词行数组（原地修改）
* @returns 无返回值（原地修改）
*/
var normalizeLyricLines = (lines) => {
	for (const line of lines) for (const word of line.words) word.word = word.word.replace(/\s+/g, " ");
	for (const line of lines) {
		const words = line.words;
		if (words.length === 1 && words[0].startTime === 0 && words[0].endTime === 0 && (line.startTime !== 0 || line.endTime !== 0)) {
			words[0].startTime = line.startTime;
			words[0].endTime = line.endTime;
		} else if (words.length > 0) {
			line.startTime = words[0].startTime;
			line.endTime = words[words.length - 1].endTime;
		}
	}
	let consecutiveBg = 0;
	for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
		const line = lines[lineIdx];
		if (line.isBG) {
			if (lineIdx === 0 || ++consecutiveBg > 1) line.isBG = false;
		} else consecutiveBg = 0;
	}
	for (let lineIdx = lines.length - 1; lineIdx >= 0; lineIdx--) {
		const line = lines[lineIdx];
		if (line.isBG) continue;
		const bg = lines[lineIdx + 1];
		if (!bg?.isBG) continue;
		const allWords = [...line.words, ...bg.words].filter((word) => word.word.trim().length > 0);
		if (allWords.length === 0) continue;
		let minStart = line.startTime;
		let maxEnd = line.endTime;
		for (const word of allWords) {
			if (word.startTime < minStart) minStart = word.startTime;
			if (word.endTime > maxEnd) maxEnd = word.endTime;
		}
		minStart = Math.min(minStart, bg.startTime);
		maxEnd = Math.max(maxEnd, bg.endTime);
		line.startTime = bg.startTime = minStart;
		line.endTime = bg.endTime = maxEnd;
	}
	for (let lineIdx = 0; lineIdx < lines.length - 1; lineIdx++) {
		const line = lines[lineIdx];
		if (line.isBG) continue;
		const nextIdx = findNextMain(lines, lineIdx);
		if (nextIdx === -1) continue;
		const nextLine = lines[nextIdx];
		const overlap = line.endTime - nextLine.startTime;
		if (overlap <= 0) continue;
		const nextDur = nextLine.endTime - nextLine.startTime;
		if (overlap > 100 && overlap > nextDur * .1) continue;
		line.endTime = nextLine.startTime;
		const attachedBg = lines[lineIdx + 1];
		if (attachedBg?.isBG) attachedBg.endTime = nextLine.startTime;
	}
};
/**
* 将歌词单词序列或歌词行拼接为整行纯文本（修剪首尾空白）
* @param lineOrWords - 歌词行或单词数组
* @returns 拼接后的整行纯文本
*/
var getLineText = (lineOrWords) => {
	if (!lineOrWords) return "";
	const words = Array.isArray(lineOrWords) ? lineOrWords : lineOrWords.words;
	if (!words || words.length === 0) return "";
	return words.map((w) => w.word).join("").trim();
};
/**
* 归一化关键词字符串（转小写并移除空格）
* @param str - 原始字符串
* @returns 归一化后的字符串
*/
var normalizeKw = (str) => str.normalize("NFKC").toLowerCase().replace(/\s+/g, "");
/**
* 无冒号回退匹配时，关键词前缀后允许紧跟的分隔符（归一化后形态）
* 用于 "作词-青石"、"编曲（林一）" 这类无冒号分隔格式
*/
var NO_COLON_SEPARATORS = /* @__PURE__ */ new Set([
	":",
	",",
	".",
	"!",
	"-",
	"_",
	"(",
	"[",
	"{",
	"【",
	"『",
	"「",
	"。",
	"·"
]);
/** 模块级预归一化的默认关键词集合 */
var NORMALIZED_DEFAULT_KEYWORDS = new Set(defaultKeywords.map(normalizeKw));
/** 模块级预编译的默认严格正则列表 */
var COMPILED_DEFAULT_REGEXES = defaultRegexes.map((pattern) => {
	try {
		return new RegExp(pattern, "i");
	} catch {
		return null;
	}
}).filter((re) => re !== null);
/**
* 清除行两端的外层包装括号
* @param text - 原始行文本
* @returns 剥除括号后的文本
*/
var cleanTextForCheck = (text) => {
	let processed = text.trim();
	const brackets = [
		["(", ")"],
		["（", "）"],
		["【", "】"],
		["[", "]"],
		["{", "}"],
		["『", "』"],
		["「", "」"]
	];
	let changed = true;
	let loopCount = 0;
	while (changed && loopCount < 5) {
		changed = false;
		loopCount++;
		for (const [open, close] of brackets) if (processed.startsWith(open)) {
			if (processed.endsWith(close)) {
				processed = processed.slice(open.length, processed.length - close.length).trim();
				changed = true;
				break;
			}
			const closeIdx = processed.indexOf(close);
			if (closeIdx > -1) {
				const contentAfter = processed.slice(closeIdx + close.length).trim();
				if (contentAfter.length > 0) {
					processed = contentAfter;
					changed = true;
					break;
				}
			}
		}
	}
	return processed;
};
/**
* 判定单行文本是否为制作人或版权元数据行
* 判定机制：命中版权声明或纯音乐正则；包含冒号且冒号左侧职务 Key 匹配关键词库（支持单字职务、多字职务及复合双语）；无冒号时整行完全等于多字关键词，或以多字关键词开头并紧跟分隔符
*
* @param text - 待检查的行文本
* @param keywordSet - 归一化关键词集合
* @param regexes - 正则表达式列表
* @returns 是否判定为元数据行
*/
var isMetadataLine = (text, keywordSet, regexes) => {
	for (const regex of regexes) if (regex.test(text)) return true;
	const cleaned = cleanTextForCheck(text);
	const colonMatch = /[:：]/.exec(cleaned);
	if (colonMatch) {
		const rawKey = cleaned.slice(0, colonMatch.index).trim();
		if (!rawKey) return false;
		const key = normalizeKw(cleanTextForCheck(rawKey));
		if (!key) return false;
		if (keywordSet.has(key)) return true;
		for (const kw of keywordSet) if (key.startsWith(kw)) {
			const nextChar = key[kw.length];
			if (nextChar === "/" || nextChar === "&" || nextChar === "、" || nextChar === "+" || nextChar >= "a" && nextChar <= "z") return true;
		}
		return false;
	}
	const normalizedText = normalizeKw(cleaned);
	if (normalizedText.length >= 2 && keywordSet.has(normalizedText)) return true;
	for (const kw of keywordSet) {
		if (kw.length < 2) continue;
		if (normalizedText.startsWith(kw)) {
			const nextChar = normalizedText[kw.length];
			if (nextChar && NO_COLON_SEPARATORS.has(nextChar)) return true;
		}
	}
	return false;
};
/**
* 剥离歌词中的元数据行（词/曲/编曲/制作/版权等）
* @param lines - 原始歌词行列表
* @param options - 清理选项（默认使用内置关键词与正则，并与用户传入合并去重）
* @returns 剥离元数据后的歌词行列表
*/
var stripLyricMetadata = (lines, options = {}) => {
	if (!lines || lines.length === 0) return [];
	const useDefaultRules = options.useDefaultRules ?? true;
	let keywordSet;
	if (!useDefaultRules) keywordSet = new Set((options.keywords ?? []).map(normalizeKw));
	else if (!options.keywords || options.keywords.length === 0) keywordSet = NORMALIZED_DEFAULT_KEYWORDS;
	else keywordSet = /* @__PURE__ */ new Set([...NORMALIZED_DEFAULT_KEYWORDS, ...options.keywords.map(normalizeKw)]);
	let regexes;
	if (!useDefaultRules) regexes = (options.regexPatterns ?? []).map((pattern) => {
		try {
			return new RegExp(pattern, "i");
		} catch {
			return null;
		}
	}).filter((re) => re !== null);
	else if (!options.regexPatterns || options.regexPatterns.length === 0) regexes = COMPILED_DEFAULT_REGEXES;
	else {
		const extraRegexes = (options.regexPatterns ?? []).map((pattern) => {
			try {
				return new RegExp(pattern, "i");
			} catch {
				return null;
			}
		}).filter((re) => re !== null);
		regexes = [...COMPILED_DEFAULT_REGEXES, ...extraRegexes];
	}
	const lineTexts = lines.map(getLineText);
	const excludeIndices = /* @__PURE__ */ new Set();
	for (let idx = 0; idx < lines.length; idx++) {
		const text = lineTexts[idx];
		if (!text) continue;
		if (isMetadataLine(text, keywordSet, regexes)) excludeIndices.add(idx);
	}
	if (options.matchMetadata) {
		const { title, artists } = options.matchMetadata;
		if (title && artists && artists.length > 0) {
			const lowerTitle = title.toLowerCase();
			let scanned = 0;
			for (let idx = 0; idx < lines.length && scanned < 5; idx++) {
				if (excludeIndices.has(idx)) continue;
				const text = lineTexts[idx];
				if (!text) continue;
				scanned++;
				const lowerText = text.toLowerCase();
				if (lowerText.includes(lowerTitle)) {
					if (artists.some((artist) => lowerText.includes(artist.toLowerCase()))) excludeIndices.add(idx);
				}
			}
		}
	}
	let currentMainIdx = -1;
	for (let idx = 0; idx < lines.length; idx++) if (!lines[idx].isBG) currentMainIdx = idx;
	else if (currentMainIdx === -1 || excludeIndices.has(currentMainIdx)) excludeIndices.add(idx);
	let firstContentIdx = -1;
	for (let idx = 0; idx < lines.length; idx++) {
		if (excludeIndices.has(idx)) continue;
		if (lineTexts[idx].length > 0) {
			firstContentIdx = idx;
			break;
		}
	}
	if (firstContentIdx === -1) return [];
	let lastContentIdx = -1;
	for (let idx = lines.length - 1; idx >= firstContentIdx; idx--) {
		if (excludeIndices.has(idx)) continue;
		if (lineTexts[idx].length > 0) {
			lastContentIdx = idx;
			break;
		}
	}
	for (let idx = 0; idx < firstContentIdx; idx++) excludeIndices.add(idx);
	for (let idx = lastContentIdx + 1; idx < lines.length; idx++) excludeIndices.add(idx);
	if (excludeIndices.size === 0) return lines;
	return lines.filter((_, idx) => !excludeIndices.has(idx));
};
/** 默认无意义占位符正则：纯标点、斜杠、波浪线、省略号或连接符等无字面意义的占位行 */
var DEFAULT_PLACEHOLDER_RE = /^[\s/\\_.\-—~～·•…]+$/;
/** 默认非歌词免责声明与平台版权关键词：著作权水印、大模型 AI 翻译声明等 */
var DEFAULT_DISCLAIMER_KEYWORDS = [
	"著作权",
	"版权所有",
	"未经许可",
	"大模型提供",
	"机器翻译",
	"TME AI"
];
/**
* 检查文本是否为有实际含义的歌词/翻译内容
* 过滤纯标点符号占位符（如 //、/）与平台版权水印、大模型翻译声明等非歌词文本
* @param text - 待检查的歌词或翻译文本
* @param extraKeywords - 可选追加的自定义排除关键字列表
* @returns 是否为有意义的有效内容
*/
var isMeaningfulTranslation = (text, extraKeywords) => {
	const trimmed = text.trim();
	if (!trimmed) return false;
	if (DEFAULT_PLACEHOLDER_RE.test(trimmed)) return false;
	for (const keyword of DEFAULT_DISCLAIMER_KEYWORDS) if (trimmed.includes(keyword)) return false;
	if (extraKeywords) {
		for (const keyword of extraKeywords) if (trimmed.includes(keyword)) return false;
	}
	return true;
};
/**
* 匹配可被 kana 注音、且按字符计数的 CJK 基字符
*
* - CJK 统一表意文字基本区 `\u4e00-\u9fff`
* - CJK 统一表意文字扩展 A `\u3400-\u4dbf`
* - 日文汉字叠字 々 `\u3005`
* - 日文符号 〆 `\u3006`
*/
var CJK_BASE_REGEX = /[\u4e00-\u9fff\u3400-\u4dbf\u3005\u3006]/;
/**
* 匹配需要按逐词 token 计数的半角或全角数字
*/
var DIGIT_REGEX = /[0-9０-９]/;
/**
* 解析 QRC / KRC 中的 [kana: ...] 单行标签内容
* @param rawKanaTag - 包含 [kana:...] 的完整标签字符串或标签内部内容
* @returns 解析后的注音单元序列
*/
var parseKanaUnits = (rawKanaTag) => {
	const content = rawKanaTag.replace(/^\[kana:/, "").replace(/\]$/, "");
	const units = [];
	let charIndex = 0;
	while (charIndex < content.length) {
		const currentChar = content[charIndex];
		if (currentChar >= "1" && currentChar <= "9") {
			const kanjiCount = parseInt(currentChar, 10);
			charIndex++;
			let kanaText = "";
			const spans = [];
			while (charIndex < content.length) {
				const nextChar = content[charIndex];
				if (nextChar >= "1" && nextChar <= "9") break;
				if (nextChar === "(") {
					const closeParenIndex = content.indexOf(")", charIndex);
					if (closeParenIndex !== -1) {
						const timeSlice = content.slice(charIndex + 1, closeParenIndex);
						const commaIndex = timeSlice.indexOf(",");
						if (commaIndex !== -1) {
							const startMs = parseInt(timeSlice.slice(0, commaIndex), 10);
							const durationMs = parseInt(timeSlice.slice(commaIndex + 1), 10);
							if (!Number.isNaN(startMs) && !Number.isNaN(durationMs)) {
								const targetChar = kanaText[kanaText.length - 1] || "";
								spans.push({
									word: targetChar,
									startTime: startMs,
									endTime: startMs + durationMs
								});
							}
						}
						charIndex = closeParenIndex + 1;
						continue;
					}
				}
				kanaText += nextChar;
				charIndex++;
			}
			units.push({
				kanjiCount,
				kanaText,
				spans: spans.length > 0 ? spans : void 0
			});
		} else charIndex++;
	}
	return units;
};
/**
* 将解析出的 [kana: ...] 注音对齐并挂载到歌词行的每个 LyricWord 上
* @param lines - 已解析出的歌词行列表
* @param rawKanaTag - [kana:...] 标签字符串
* @param timingOffset - 仅作用于标签内显式音节时间戳的偏移毫秒数
*/
var applyKanaToLines = (lines, rawKanaTag, timingOffset = 0) => {
	if (!rawKanaTag?.includes("[kana:")) return;
	const units = parseKanaUnits(rawKanaTag);
	if (units.length === 0) return;
	const kanjiLocations = [];
	for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
		const currentLine = lines[lineIndex];
		for (let wordIndex = 0; wordIndex < currentLine.words.length; wordIndex++) {
			const currentWord = currentLine.words[wordIndex];
			const wordText = currentWord.word;
			let charIndex = 0;
			while (charIndex < wordText.length) {
				if (CJK_BASE_REGEX.test(wordText[charIndex])) {
					kanjiLocations.push({
						charIndexInWord: charIndex,
						charLength: 1,
						wordRef: currentWord
					});
					charIndex++;
					continue;
				}
				if (DIGIT_REGEX.test(wordText[charIndex])) {
					const firstNumberIndex = charIndex;
					while (charIndex < wordText.length && DIGIT_REGEX.test(wordText[charIndex])) charIndex++;
					kanjiLocations.push({
						charIndexInWord: firstNumberIndex,
						charLength: charIndex - firstNumberIndex,
						wordRef: currentWord
					});
					continue;
				}
				charIndex++;
			}
		}
	}
	if (kanjiLocations.length === 0) return;
	let kanjiLocationPointer = 0;
	for (let unitIndex = 0; unitIndex < units.length; unitIndex++) {
		if (kanjiLocationPointer >= kanjiLocations.length) break;
		const unit = units[unitIndex];
		const matchCount = Math.min(unit.kanjiCount, kanjiLocations.length - kanjiLocationPointer);
		const targetKanjiLocs = kanjiLocations.slice(kanjiLocationPointer, kanjiLocationPointer + matchCount);
		kanjiLocationPointer += matchCount;
		if (!unit.kanaText) continue;
		if (unit.spans && unit.spans.length > 0) {
			const primaryWord = targetKanjiLocs[0].wordRef;
			if (!primaryWord.ruby) primaryWord.ruby = [];
			primaryWord.ruby.push(...unit.spans.map((span) => ({
				...span,
				startTime: Math.max(0, span.startTime + timingOffset),
				endTime: Math.max(0, span.endTime + timingOffset)
			})));
			continue;
		}
		if (targetKanjiLocs.length === 1) {
			const singleLoc = targetKanjiLocs[0];
			const targetWord = singleLoc.wordRef;
			const totalChars = targetWord.word.length;
			let rubyStartTime = targetWord.startTime;
			let rubyEndTime = targetWord.endTime;
			if (totalChars > 1 && rubyEndTime > rubyStartTime) {
				const charDuration = (rubyEndTime - rubyStartTime) / totalChars;
				rubyStartTime = Math.round(targetWord.startTime + singleLoc.charIndexInWord * charDuration);
				rubyEndTime = Math.round(targetWord.startTime + (singleLoc.charIndexInWord + singleLoc.charLength) * charDuration);
			}
			if (!targetWord.ruby) targetWord.ruby = [];
			targetWord.ruby.push({
				word: unit.kanaText,
				startTime: rubyStartTime,
				endTime: rubyEndTime
			});
		} else {
			const firstLoc = targetKanjiLocs[0];
			const lastLoc = targetKanjiLocs[targetKanjiLocs.length - 1];
			const targetWord = firstLoc.wordRef;
			const rubyStartTime = firstLoc.wordRef.startTime;
			const rubyEndTime = lastLoc.wordRef.endTime;
			if (!targetWord.ruby) targetWord.ruby = [];
			targetWord.ruby.push({
				word: unit.kanaText,
				startTime: rubyStartTime,
				endTime: Math.max(rubyEndTime, rubyStartTime)
			});
		}
	}
};
/** 词边界判定与快速匹配容差（毫秒） */
var BOUNDARY_TOLERANCE_MS = 5;
/**
* 将逐字罗马音/拼音音节高效对齐并挂载至主歌词单词列表（原地修改）
*
* 算法特性：
* 1. 采用双指针单向滑动扫描，时间复杂度为严格的 O(M + N)；
* 2. 具备提前剪枝与快速通道；
* 3. 完美支持单汉字对应多音节场景（例如日文“界”对齐合并 "ka" + "i" 为 "kai"）；
* 4. 当罗马音仅为整行单一文本而主词已细分时自动安全跳过，避免将整句错误挂载至首词。
*
* @param mainWords - 主歌词单词数组
* @param romanWords - 逐字罗马音音节数组
* @returns 无返回值（原地修改 mainWords 中每个单词的 romanWord 属性）
*/
var alignRomanization = (mainWords, romanWords) => {
	if (mainWords.length === 0 || romanWords.length === 0) return;
	if (mainWords.length > 1 && romanWords.length === 1) return;
	let romanSearchStartIndex = 0;
	for (let mainIndex = 0; mainIndex < mainWords.length; mainIndex++) {
		const main = mainWords[mainIndex];
		const mainStartTime = main.startTime;
		const mainEndTime = main.endTime;
		const syllables = [];
		let romanIndex = romanSearchStartIndex;
		let bestFallbackIndex = -1;
		let maxOverlapDuration = 0;
		while (romanIndex < romanWords.length) {
			const sub = romanWords[romanIndex];
			if (sub.endTime <= mainStartTime - BOUNDARY_TOLERANCE_MS) {
				romanSearchStartIndex = romanIndex + 1;
				romanIndex++;
				continue;
			}
			if (syllables.length > 0 && sub.startTime >= mainEndTime - BOUNDARY_TOLERANCE_MS) break;
			if (sub.startTime >= mainEndTime) break;
			const overlapStart = Math.max(mainStartTime, sub.startTime);
			const overlapEnd = Math.min(mainEndTime, sub.endTime);
			const overlap = Math.max(0, overlapEnd - overlapStart);
			const subDuration = Math.max(1, sub.endTime - sub.startTime);
			if (overlap > maxOverlapDuration) {
				maxOverlapDuration = overlap;
				bestFallbackIndex = romanIndex;
			}
			if (overlap / subDuration >= .4 || Math.abs(sub.startTime - mainStartTime) <= BOUNDARY_TOLERANCE_MS || sub.startTime >= mainStartTime - BOUNDARY_TOLERANCE_MS && sub.endTime <= mainEndTime + BOUNDARY_TOLERANCE_MS) {
				const text = sub.word.trim();
				if (text) syllables.push(text);
				romanSearchStartIndex = romanIndex + 1;
			}
			romanIndex++;
		}
		if (syllables.length > 0) main.romanWord = syllables.join("");
		else if (bestFallbackIndex !== -1 && maxOverlapDuration > 0) {
			const text = romanWords[bestFallbackIndex].word.trim();
			if (text) {
				main.romanWord = text;
				romanSearchStartIndex = bestFallbackIndex + 1;
			}
		}
	}
};
var lineTimed = /* @__PURE__ */ new WeakSet();
/**
* 标记由行级时间戳生成的歌词行
* @param line - 待标记的歌词行
* @returns 原歌词行对象
*/
var markLineTimed = (line) => {
	lineTimed.add(line);
	return line;
};
/**
* 检查歌词行是否已标记为行级计时
* @param line - 待检查的歌词行
* @returns 是否已标记为行级计时
*/
var isLineTimed = (line) => lineTimed.has(line);
/** 匹配 Dialogue 行时间戳、Style 与 Name（Speaker）字段 */
var DIALOGUE_RE = /^Dialogue:\s*\d+,(\d+:\d{2}:\d{2}(?:\.\d{1,3})?),(\d+:\d{2}:\d{2}(?:\.\d{1,3})?),([^,]*),([^,]*),/;
/** 匹配卡拉OK 标签 {\kf<n>} / {\k<n>} / {\K<n>} */
var KARAOKE_RE = /\{\\[kK]f?(\d+)\}([^{]*)/g;
/** 匹配所有 ASS 标签 {\xxx} */
var ASS_TAG_RE = /\{[^}]*\}/g;
/**
* 解析 ASS 时间戳为毫秒数
* @param value - ASS 格式时间字符串（如 "1:23:45.67" 或 "0:01:23.456"）
* @returns 对应毫秒数
*/
var parseAssTime = (value) => {
	const parts = value.split(":");
	if (parts.length < 3) return 0;
	const hr = parseInt(parts[0], 10);
	const min = parseInt(parts[1], 10);
	const secParts = parts[2].split(".");
	const sec = parseInt(secParts[0], 10);
	const fractionStr = secParts[1] ?? "0";
	let ms = 0;
	if (fractionStr.length === 2) ms = parseInt(fractionStr, 10) * 10;
	else if (fractionStr.length === 1) ms = parseInt(fractionStr, 10) * 100;
	else ms = parseInt(fractionStr.slice(0, 3), 10);
	return ((hr * 60 + min) * 60 + sec) * 1e3 + ms;
};
/**
* 从文本中解析卡拉OK 逐字标签为单词数组
* @param text - 包含卡拉OK 标签的文本
* @param lineStart - 当前行的起始时间毫秒数
* @returns 逐字单词数组，无卡拉OK 标签返回 null
*/
var parseKaraokeWords = (text, lineStart) => {
	KARAOKE_RE.lastIndex = 0;
	const words = [];
	let cursor = lineStart;
	let match;
	while ((match = KARAOKE_RE.exec(text)) !== null) {
		const durationCs = parseInt(match[1], 10);
		const word = match[2];
		if (!word && durationCs === 0) continue;
		const startTime = cursor;
		const endTime = cursor + durationCs * 10;
		if (word) words.push({
			startTime,
			endTime,
			word
		});
		cursor = endTime;
	}
	return words.length > 0 ? words : null;
};
/**
* 剥除 ASS 格式样式特效标签
* @param text - 包含样式的原始文本
* @returns 剥除特效标签后的纯文本
*/
var stripAssTags = (text) => text.replace(ASS_TAG_RE, "");
/**
* 解析 ASS 字幕文本
* @param text - ASS 文本内容
* @param options - 解析配置选项
* @returns 歌词解析结果
*/
var parseASS = (text, options = {}) => {
	const { extractMetadata = false, cleanKangxi = false } = options;
	const content = cleanKangxi ? normalizeKangxi(text) : text;
	const metadata = {};
	const dialogues = [];
	for (const raw of content.split("\n")) {
		const trimmed = raw.trim();
		if (!trimmed) continue;
		if (extractMetadata && trimmed.includes(":")) {
			const colonIdx = trimmed.indexOf(":");
			const propKey = trimmed.slice(0, colonIdx).trim().toLowerCase();
			const propVal = trimmed.slice(colonIdx + 1).trim();
			if (propKey === "title") metadata.title = [propVal];
			else if (propKey === "original script" || propKey === "author") metadata.authors = [propVal];
		}
		const match = DIALOGUE_RE.exec(trimmed);
		if (!match) continue;
		const dialogueText = trimmed.split(",").slice(9).join(",");
		dialogues.push({
			startTime: parseAssTime(match[1]),
			endTime: parseAssTime(match[2]),
			style: match[3].trim().toLowerCase(),
			speaker: match[4].trim().toLowerCase(),
			text: dialogueText
		});
	}
	const groups = /* @__PURE__ */ new Map();
	for (const dialogue of dialogues) {
		const speaker = dialogue.speaker;
		const style = dialogue.style;
		const isTrans = style === "ts" || style === "translate" || style === "translation" || speaker.includes("trans") || style.includes("trans");
		const isRoma = style === "roma" || style === "roman" || style === "romaji" || speaker.includes("roman") || speaker.includes("roma") || style.includes("roman") || style.includes("roma");
		const trackBase = (speaker || (style.startsWith("v") ? style : "")).replace(/-(trans|roman|roma)$/, "");
		const key = `${dialogue.startTime}-${dialogue.endTime}-${trackBase}`;
		const group = groups.get(key) ?? {};
		if (isTrans) group.ts = dialogue;
		else if (isRoma) group.roma = dialogue;
		else group.orig = dialogue;
		groups.set(key, group);
	}
	const lines = [];
	for (const group of groups.values()) {
		const source = group.orig;
		if (!source) continue;
		const karaokeWords = parseKaraokeWords(source.text, source.startTime);
		const words = karaokeWords ?? [{
			startTime: source.startTime,
			endTime: source.endTime,
			word: stripAssTags(source.text)
		}];
		const translation = group.ts ? stripAssTags(group.ts.text).trim() : "";
		const translatedLyric = isMeaningfulTranslation(translation) ? translation : "";
		const romanLyric = group.roma ? stripAssTags(group.roma.text).trim() : "";
		const track = source.speaker || source.style;
		const isDuet = track.includes("v2");
		const isBG = track.includes("bg");
		const line = {
			words,
			translatedLyric,
			romanLyric,
			startTime: source.startTime,
			endTime: source.endTime,
			isBG,
			isDuet
		};
		lines.push(karaokeWords ? line : markLineTimed(line));
	}
	lines.sort((lineA, lineB) => lineA.startTime - lineB.startTime);
	if (extractMetadata) metadata.timingMode = lines.some((line) => (line.words?.length ?? 0) > 1) ? "Word" : "Line";
	return {
		lines,
		metadata
	};
};
/** 行首括号（全 / 半角），允许前导空白 */
var OPEN_PAREN_RE = /^\s*[（(]/;
/** 闭括号后允许尾随的语气标点符号与空白字符集 */
var TRAILING_PUNCT_CLASS = "[!?,.~!！?？，。~…、:：\\s]";
/** 闭括号及允许尾随的常见标点符号和空格 */
var CLOSE_PAREN_RE = new RegExp(`[）)]${TRAILING_PUNCT_CLASS}*$`, "u");
/** 仅由允许的语气标点与空白组成的正则 */
var TRAILING_PUNCT_ONLY_RE = new RegExp(`^${TRAILING_PUNCT_CLASS}*$`, "u");
/** 汉字匹配 */
var HAN_RE = /\p{Script=Han}/u;
/** 日文假名 */
var KANA_ONLY_RE = /^[\p{Script=Hiragana}\p{Script=Katakana}\u30fc\s]+$/u;
/**
* 拼接单词数组为纯文本字符串
* @param words - 歌词单词数组
* @returns 拼接后的纯文本
*/
var joinedWords = (words) => getLineText(words);
/**
* 剥除文本两端的括号、尾随语气标点与空白字符
* @param text - 待处理文本
* @returns 剥除括号与标点后的纯文本
*/
var stripParensAndPunctuation = (text) => text.replace(/^[\s（(]+/, "").replace(CLOSE_PAREN_RE, "").trim();
/**
* 检查文本是否被单一对外部括号完整包裹（中途未提前闭合，防止首尾假象）
* @param text - 待检查的完整行文本
* @returns 是否整行完全由同一对括号包裹
*/
var isFullyEnclosedByParens = (text) => {
	const trimmed = text.trim();
	if (!trimmed.startsWith("(") && !trimmed.startsWith("（")) return false;
	let depth = 0;
	let firstCloseAtEnd = -1;
	for (let charIndex = 0; charIndex < trimmed.length; charIndex++) {
		const char = trimmed[charIndex];
		if (char === "(" || char === "（") depth++;
		else if (char === ")" || char === "）") {
			depth--;
			if (depth < 0) return false;
			if (depth === 0) {
				const remaining = trimmed.slice(charIndex + 1);
				if (TRAILING_PUNCT_ONLY_RE.test(remaining)) {
					firstCloseAtEnd = charIndex;
					break;
				}
				return false;
			}
		}
	}
	return depth === 0 && firstCloseAtEnd !== -1;
};
/**
* 剥除单词数组首尾的包裹括号，清理空节点并修补起止时间
* @param words - 待处理的单词数组
* @param originalStartTime - 原始起始时间戳
* @param originalEndTime - 原始结束时间戳
* @returns 清理后的有效单词数组，若全空则返回 null
*/
var stripParensFromWords = (words, originalStartTime, originalEndTime) => {
	for (let wordIndex = 0; wordIndex < words.length; wordIndex++) if (OPEN_PAREN_RE.test(words[wordIndex].word)) {
		words[wordIndex].word = words[wordIndex].word.replace(OPEN_PAREN_RE, "");
		break;
	}
	for (let wordIndex = words.length - 1; wordIndex >= 0; wordIndex--) if (CLOSE_PAREN_RE.test(words[wordIndex].word)) {
		words[wordIndex].word = words[wordIndex].word.replace(CLOSE_PAREN_RE, "");
		break;
	}
	const cleaned = words.filter((word) => word.word !== "");
	if (cleaned.length === 0) return null;
	cleaned[0].startTime = Math.min(cleaned[0].startTime, originalStartTime);
	cleaned[cleaned.length - 1].endTime = Math.max(cleaned[cleaned.length - 1].endTime, originalEndTime);
	return cleaned;
};
/**
* 检测整行是否为背景人声并就地剥离包裹括号（清除空节点并保持时间跨度）
* @param words - 行内单词数组，命中时原地修改首尾单词并清理空节点
* @param enabled - 是否启用括号启发式检测
* @returns 是否为背景人声行
*/
var detectBackgroundLine = (words, enabled = true) => {
	if (!enabled || words.length === 0) return false;
	const fullText = joinedWords(words);
	if (!isFullyEnclosedByParens(fullText)) return false;
	if (!stripParensAndPunctuation(fullText)) return false;
	const originalStartTime = words[0].startTime;
	const originalEndTime = words[words.length - 1].endTime;
	const cleaned = stripParensFromWords(words, originalStartTime, originalEndTime);
	if (!cleaned) return false;
	words.length = 0;
	words.push(...cleaned);
	return true;
};
/**
* 把一行里「行尾的 (…) 段」拆成独立的背景人声行（主歌词（和声）这类行内和声）
* @param line - 已构建的一行（命中时 words / endTime 被原地修改）
* @param enabled - 是否启用括号启发式检测
* @returns 拆出的背景人声行；未命中返回 null
*/
var splitTrailingBackground = (line, enabled = true) => {
	if (!enabled) return null;
	const words = line.words;
	if (words.length === 0) return null;
	if (words.length === 1) {
		const trimmed = words[0].word.trimEnd();
		if (!CLOSE_PAREN_RE.test(trimmed)) return null;
		const closeIdx = trimmed.search(CLOSE_PAREN_RE);
		if (closeIdx === -1) return null;
		let depth = 0;
		let openIdx = -1;
		for (let scanIndex = closeIdx; scanIndex >= 0; scanIndex--) {
			const char = trimmed[scanIndex];
			if (char === ")" || char === "）") depth++;
			else if (char === "(" || char === "（") {
				depth--;
				if (depth === 0) {
					openIdx = scanIndex;
					break;
				}
			}
		}
		if (openIdx <= 0) return null;
		const mainPart = trimmed.slice(0, openIdx).trimEnd();
		if (!mainPart) return null;
		const bgContent = stripParensAndPunctuation(trimmed.slice(openIdx));
		if (!bgContent) return null;
		const prevChar = Array.from(mainPart).at(-1) ?? "";
		if (HAN_RE.test(prevChar) && KANA_ONLY_RE.test(bgContent)) return null;
		words[0].word = mainPart;
		return {
			words: [{
				startTime: line.startTime,
				endTime: line.endTime,
				word: bgContent
			}],
			translatedLyric: "",
			romanLyric: "",
			startTime: line.startTime,
			endTime: line.endTime,
			isBG: true,
			isDuet: line.isDuet
		};
	}
	const lastWord = words[words.length - 1];
	if (!CLOSE_PAREN_RE.test(lastWord.word)) return null;
	let depth = 0;
	let openIndex = -1;
	let openCharIndex = -1;
	for (let index = words.length - 1; index >= 0; index--) {
		const wordText = words[index].word;
		for (let charIdx = wordText.length - 1; charIdx >= 0; charIdx--) {
			const char = wordText[charIdx];
			if (char === ")" || char === "）") depth++;
			else if (char === "(" || char === "（") {
				depth--;
				if (depth === 0) {
					openIndex = index;
					openCharIndex = charIdx;
					break;
				}
			}
		}
		if (depth === 0 && openIndex !== -1) break;
	}
	if (openIndex < 0) return null;
	const boundaryWord = words[openIndex];
	const prefix = boundaryWord.word.slice(0, openCharIndex);
	const suffix = boundaryWord.word.slice(openCharIndex);
	const mainText = (joinedWords(words.slice(0, openIndex)) + prefix).trimEnd();
	const bgText = stripParensAndPunctuation(suffix + joinedWords(words.slice(openIndex + 1)));
	if (!mainText || !bgText) return null;
	if (HAN_RE.test(Array.from(mainText).at(-1) ?? "") && KANA_ONLY_RE.test(bgText)) return null;
	const bgWords = words.slice(openIndex).map((word) => ({ ...word }));
	bgWords[0].word = suffix;
	if (prefix.trim() && !suffix.slice(1).trim()) bgWords[0].startTime = boundaryWord.endTime;
	const originalBgStart = bgWords[0].startTime;
	const originalBgEnd = bgWords[bgWords.length - 1].endTime;
	const cleaned = stripParensFromWords(bgWords, originalBgStart, originalBgEnd);
	if (!cleaned) return null;
	const mainWords = words.slice(0, openIndex).filter((word) => word.word !== "");
	if (prefix.trim()) mainWords.push({
		...boundaryWord,
		word: prefix.trimEnd()
	});
	if (mainWords.length === 0) return null;
	line.words = mainWords;
	line.endTime = line.words[line.words.length - 1].endTime;
	return {
		words: cleaned,
		translatedLyric: "",
		romanLyric: "",
		startTime: cleaned[0].startTime,
		endTime: cleaned[cleaned.length - 1].endTime,
		isBG: true,
		isDuet: line.isDuet
	};
};
/** 匹配标准 LRC 元数据标签（如 [ti:xxx]、[ar:xxx]、[offset:xxx]） */
var META_TAG_RE = /^\[([a-zA-Z]+):(.*?)]$/;
/**
* 解析并应用标准元数据标签到 LyricMetadata 对象中
* @param metadata - 目标元数据对象
* @param key - 标签键名（不区分大小写，如 ti, ar, al, by, offset 等）
* @param val - 标签值
*/
var applyLrcMetaTag = (metadata, key, val) => {
	const lowerKey = key.toLowerCase();
	const trimmedVal = val.trim();
	if (!trimmedVal) return;
	if (lowerKey === "ti") metadata.title = [trimmedVal];
	else if (lowerKey === "ar") metadata.artist = [trimmedVal];
	else if (lowerKey === "al") metadata.album = [trimmedVal];
	else if (lowerKey === "by") {
		if (!shouldExcludeAuthor(trimmedVal)) metadata.authors = [trimmedVal];
	} else if (lowerKey === "offset") {
		const off = parseInt(trimmedVal, 10);
		if (!Number.isNaN(off)) metadata.offset = off;
	} else (metadata.rawProperties ??= {})[lowerKey] = [trimmedVal];
};
/**
* 将 offset 偏移量毫秒数应用到所有歌词行及词时间戳中
*
* 符号约定说明：
* 此处采用时间戳数值直接累加规则：newTime = Math.max(0, originalTime + offset)。
* - 当 offset > 0 时，歌词时间戳数值增加（即歌词整体延后展示）；
* - 当 offset < 0 时，歌词时间戳数值减小（即歌词整体提前展示）。
* 若业务或播放器场景遵循部分 LRC 编辑器「[offset:+500] 表示歌词提前」的逆向约定，在传入前应对 offset 取反（-offset）。
*
* @param lines - 歌词行数组
* @param offset - 偏移毫秒数（直接累加至时间戳的数值）
*/
var applyTimestampOffset = (lines, offset) => {
	if (!offset) return;
	for (const line of lines) {
		line.startTime = Math.max(0, line.startTime + offset);
		line.endTime = Math.max(0, line.endTime + offset);
		for (const word of line.words) {
			word.startTime = Math.max(0, word.startTime + offset);
			word.endTime = Math.max(0, word.endTime + offset);
			if (word.ruby) for (const rubyItem of word.ruby) {
				rubyItem.startTime = Math.max(0, rubyItem.startTime + offset);
				rubyItem.endTime = Math.max(0, rubyItem.endTime + offset);
			}
		}
	}
};
/**
* 时间戳解析与格式化工具
* 支持 LRC / TTML / SRT 等多种时间戳格式
*/
/** 最大时间戳（999:59.999） */
var MAX_TIME = 60039999;
/**
* 匹配方括号时间戳 [mm:ss] 及带 1~3 位小数的点号、冒号格式
*/
var BRACKET_TIME_RE = /\[(\d+):(\d+)(?:[.:](\d{1,3}))?\]/g;
/**
* 匹配尖括号时间戳 <mm:ss> 及带 1~3 位小数的点号、冒号格式
*/
var ANGLE_TIME_RE = /<(\d+):(\d+)(?:[.:](\d{1,3}))?>([^<]*)/g;
/**
* 将分、秒、毫秒字符串解析为毫秒数
* @param min - 分钟字符串
* @param sec - 秒字符串
* @param ms - 毫秒字符串（1~3 位），省略时按零处理
* @param padEndMs - 是否自动归一化毫秒位数，默认 true
* @returns 毫秒数，不超过 MAX_TIME
*/
var parseTime = (min, sec, ms = "0", padEndMs = true) => {
	const minutes = parseInt(min, 10);
	const seconds = parseInt(sec, 10);
	let millis = parseInt(ms, 10) || 0;
	if (padEndMs) {
		if (ms.length === 1) millis *= 100;
		else if (ms.length === 2) millis *= 10;
	}
	return Math.min(minutes * 6e4 + seconds * 1e3 + millis, MAX_TIME);
};
/**
* 解析 TTML 时间戳为毫秒数
* @param value - TTML 时间戳字符串（支持时分秒及 h / m / s / ms 单位）
* @returns 毫秒数
*/
var parseTTMLTime = (value) => {
	const text = value.trim();
	if (!text) return 0;
	const offset = /^(\d+(?:\.\d+)?)(ms|h|m|s)$/.exec(text);
	if (offset) {
		const unit = offset[2];
		const scale = unit === "h" ? 36e5 : unit === "m" ? 6e4 : unit === "s" ? 1e3 : 1;
		return Math.round(Number(offset[1]) * scale);
	}
	if (!text.includes(":")) {
		const num = Number(text);
		return Number.isNaN(num) ? 0 : Math.round(num * 1e3);
	}
	const parts = text.split(":");
	if (parts.length === 2) {
		const min = Number(parts[0]);
		const sec = Number(parts[1]);
		if (Number.isNaN(min) || Number.isNaN(sec)) return 0;
		return Math.round((min * 60 + sec) * 1e3);
	}
	if (parts.length === 3) {
		const hr = Number(parts[0]);
		const min = Number(parts[1]);
		const sec = Number(parts[2]);
		if (Number.isNaN(hr) || Number.isNaN(min) || Number.isNaN(sec)) return 0;
		return Math.round(((hr * 60 + min) * 60 + sec) * 1e3);
	}
	if (parts.length >= 4) {
		const hr = Number(parts[0]);
		const min = Number(parts[1]);
		const sec = Number(parts[2]);
		const frames = Number(parts[3]);
		if (Number.isNaN(hr) || Number.isNaN(min) || Number.isNaN(sec)) return 0;
		const frameMs = Number.isNaN(frames) ? 0 : Math.round(frames / 30 * 1e3);
		return Math.round(((hr * 60 + min) * 60 + sec) * 1e3) + frameMs;
	}
	return 0;
};
/**
* 将数字左侧补零至 2 位
* @param value - 原始数值
* @returns 补零后的 2 位字符串
*/
var pad2 = (value) => String(value).padStart(2, "0");
/**
* 将数字左侧补零至 3 位
* @param value - 原始数值
* @returns 补零后的 3 位字符串
*/
var pad3 = (value) => String(value).padStart(3, "0");
/**
* 将毫秒时间格式化为标准 LRC 时间戳字符串
* @param ms - 毫秒数值
* @returns 格式化后的 mm:ss.xx 字符串
*/
var formatLrcTime = (ms) => {
	const totalCs = Math.round(Math.max(0, ms) / 10);
	const cs = totalCs % 100;
	const totalSec = (totalCs - cs) / 100;
	const sec = totalSec % 60;
	return `${pad2((totalSec - sec) / 60)}:${pad2(sec)}.${pad2(cs)}`;
};
/**
* 将毫秒时间格式化为 TTML 分秒毫秒时间戳字符串
* @param ms - 毫秒数值
* @returns 格式化后的 mm:ss.mmm 字符串
*/
var formatTtmlTime = (ms) => {
	const total = Math.max(0, Math.round(ms));
	const msPart = total % 1e3;
	const totalSec = (total - msPart) / 1e3;
	const sec = totalSec % 60;
	return `${pad2((totalSec - sec) / 60)}:${pad2(sec)}.${pad3(msPart)}`;
};
/**
* 添加单词到歌词单词数组中（原生保留单词文本及首尾空格）
* @param words - 目标单词数组
* @param rawWord - 原始文本
* @param startTime - 单词起始时间（毫秒）
* @param endTime - 单词结束时间（毫秒）
* @returns 是否成功添加了有效词
*/
var pushCleanWord = (words, rawWord, startTime, endTime) => {
	if (!rawWord) return false;
	words.push({
		word: rawWord,
		startTime,
		endTime
	});
	return true;
};
/** 行头时间戳：[mm:ss] / [mm:ss.xxx] / [mm:ss:xxx] */
var TIME_HEADER_RE = /^\[(\d+):(\d+)(?:[.:](\d{1,3}))?\]/;
/** 行头毫秒数：[起始ms, 时长ms] */
var MS_HEADER_RE = /^\[(\d+),(\d+)\]/;
/** 行内逐字：<offset,dur>字 或 <offset,dur,0>字 */
var WORD_RE$2 = /<(\d+),(\d+)(?:,\d+)?>([^<]*)/g;
/** 跨环境 Base64 UTF-8 解码 */
var decodeBase64Utf8 = (str) => {
	try {
		const raw = globalThis.atob(str);
		const bytes = Uint8Array.from(raw, (char) => char.charCodeAt(0));
		return new TextDecoder().decode(bytes);
	} catch {
		return "";
	}
};
/**
* 解析酷狗音乐 KRC 歌词（解密后的纯文本）
* @param text - 解密后的 KRC 文本内容
* @param options - 解析配置选项
* @returns 歌词解析结果
*/
var parseKRC = (text, options = {}) => {
	const { detectBackground = true, extractMetadata = false, cleanKangxi = false, applyOffset = false } = options;
	const metadata = extractMetadata ? { timingMode: "Word" } : {};
	const lines = [];
	let krcTranslations = [];
	let krcRomanizations = [];
	const mainLines = [];
	let kanaTag = "";
	for (const raw of text.split("\n")) {
		const trimmed = raw.trim();
		if (!trimmed) continue;
		const metaMatch = META_TAG_RE.exec(trimmed);
		if (metaMatch) {
			const key = metaMatch[1].toLowerCase();
			const val = metaMatch[2].trim();
			if (key === "kana") kanaTag = trimmed;
			if (key === "language") {
				if (val.startsWith("ey") || val.startsWith("{")) try {
					const jsonStr = val.startsWith("{") ? val : decodeBase64Utf8(val);
					const data = JSON.parse(jsonStr);
					if (Array.isArray(data.content)) {
						for (const item of data.content) if (item.type === 1 && Array.isArray(item.lyricContent)) krcTranslations = item.lyricContent.map((row) => Array.isArray(row) ? row.join("") : String(row));
						else if (item.type === 0 && Array.isArray(item.lyricContent)) krcRomanizations = item.lyricContent.map((row) => Array.isArray(row) ? row.join("") : String(row));
					}
				} catch {}
				else if (extractMetadata) metadata.language = val;
			} else if (extractMetadata || applyOffset && key === "offset") applyLrcMetaTag(metadata, metaMatch[1], metaMatch[2]);
			continue;
		}
		let lineStart = 0;
		let lineDur = 0;
		let headerLen = 0;
		const timeHeader = TIME_HEADER_RE.exec(trimmed);
		if (timeHeader) {
			lineStart = parseTime(timeHeader[1], timeHeader[2], timeHeader[3], false);
			headerLen = timeHeader[0].length;
		} else {
			const msHeader = MS_HEADER_RE.exec(trimmed);
			if (msHeader) {
				lineStart = parseInt(msHeader[1], 10);
				lineDur = parseInt(msHeader[2], 10);
				headerLen = msHeader[0].length;
			} else continue;
		}
		const rest = trimmed.slice(headerLen);
		WORD_RE$2.lastIndex = 0;
		const words = [];
		let match;
		let lastEnd = lineStart;
		while ((match = WORD_RE$2.exec(rest)) !== null) {
			const rawWord = match[3];
			if (!rawWord) continue;
			const offset = parseInt(match[1], 10);
			const dur = parseInt(match[2], 10);
			const start = lineStart + offset;
			const end = start + dur;
			pushCleanWord(words, rawWord, start, end);
			lastEnd = Math.max(lastEnd, end);
		}
		if (words.length === 0) continue;
		const calculatedEnd = lineDur > 0 ? lineStart + lineDur : lastEnd;
		const line = {
			words,
			translatedLyric: "",
			romanLyric: "",
			startTime: lineStart,
			endTime: calculatedEnd,
			isBG: detectBackgroundLine(words, detectBackground),
			isDuet: false
		};
		mainLines.push(line);
		lines.push(line);
		if (!line.isBG) {
			const bg = splitTrailingBackground(line, detectBackground);
			if (bg) lines.push(bg);
		}
	}
	if (krcTranslations.length > 0 || krcRomanizations.length > 0) for (let idx = 0; idx < mainLines.length; idx++) {
		if (isMeaningfulTranslation(krcTranslations[idx] ?? "")) mainLines[idx].translatedLyric = krcTranslations[idx];
		if (krcRomanizations[idx]) mainLines[idx].romanLyric = krcRomanizations[idx];
	}
	if (kanaTag) applyKanaToLines(lines, kanaTag);
	if (cleanKangxi) for (const line of lines) for (const word of line.words) word.word = normalizeKangxi(word.word);
	if (applyOffset && metadata.offset) applyTimestampOffset(lines, metadata.offset);
	return {
		lines,
		metadata: extractMetadata ? metadata : {}
	};
};
var LAST_LINE_FALLBACK_MS = 8e3;
/**
* 根据播放时间查找当前歌词行索引
* @param lines - 已按 startTime 排序的歌词行数组
* @param time - 当前播放时间（毫秒）
* @param prevIndex - 上一次的索引，用于快速查找优化
* @returns 匹配的行索引，无匹配返回 -1
*/
var findLyricIndex = (lines, time, prevIndex = -1) => {
	if (lines.length === 0) return -1;
	if (prevIndex >= 0 && prevIndex < lines.length) {
		const current = lines[prevIndex];
		if (time >= current.startTime && time < current.endTime) return prevIndex;
		const next = lines[prevIndex + 1];
		if (next && time >= next.startTime && time < next.endTime) return prevIndex + 1;
	}
	const result = pickLatestStartedIndex(lines, time);
	if (result >= 0) {
		if (time < lines[result].endTime) return result;
		const next = lines[result + 1];
		if (!next || time < next.startTime) return result;
	}
	for (let searchIndex = result; searchIndex >= 0; searchIndex--) if (!lines[searchIndex].isBG) return searchIndex;
	return -1;
};
/**
* 选出最新已开始的行索引
* @param lines - 歌词行数组
* @param time - 当前播放毫秒数
* @returns 匹配的行索引，无匹配返回 -1
*/
var pickLatestStartedIndex = (lines, time) => {
	if (lines.length === 0) return -1;
	let low = 0;
	let high = lines.length - 1;
	let result = -1;
	while (low <= high) {
		const midIndex = low + high >>> 1;
		if (lines[midIndex].startTime <= time) {
			result = midIndex;
			low = midIndex + 1;
		} else high = midIndex - 1;
	}
	return result;
};
/**
* 选出适合滚动的行索引（行结束前不切走，结束后立即切下一行）
* @param lines - 歌词行数组
* @param time - 当前播放毫秒数
* @returns 匹配的行索引，无匹配返回 -1
*/
var pickAdvanceOnEndIndex = (lines, time) => {
	const activeIndex = pickLatestStartedIndex(lines, time);
	if (activeIndex === -1) return -1;
	if (time >= lines[activeIndex].endTime && activeIndex + 1 < lines.length) return activeIndex + 1;
	return activeIndex;
};
/**
* 主歌词行索引选择（保留未唱完的重叠行、行结束提前滚动）
* 适合桌面歌词等双行展示场景，主行之后的一行作为副行与其同时播放
* @param lines - 歌词行数组
* @param time - 当前播放毫秒数
* @returns 匹配的行索引，首行开始前或无匹配返回 -1
*/
var pickPrimaryIndex = (lines, time) => {
	const activeIndex = pickLatestStartedIndex(lines, time);
	if (activeIndex === -1) return -1;
	if (lines[activeIndex].isBG) {
		for (let searchIndex = activeIndex - 1; searchIndex >= 0; searchIndex--) if (!lines[searchIndex].isBG && time >= lines[searchIndex].startTime && time < lines[searchIndex].endTime) return searchIndex;
	}
	let previousIndex = activeIndex - 1;
	while (previousIndex >= 0 && lines[previousIndex].isBG) previousIndex--;
	if (previousIndex >= 0 && time < lines[previousIndex].endTime) return previousIndex;
	if (time >= lines[activeIndex].endTime && activeIndex + 1 < lines.length) return activeIndex + 1;
	return activeIndex;
};
/**
* 校验并限制最后一行歌词的结束时间
* @param lines - 歌词行列表
* @param trackDurationMs - 音轨总时长毫秒数
* @returns 限制后的歌词行列表
*/
var clampLastLineEnd = (lines, trackDurationMs) => {
	if (lines.length === 0) return lines;
	const last = lines[lines.length - 1];
	const reasonable = typeof trackDurationMs === "number" && trackDurationMs > last.startTime ? trackDurationMs : last.startTime + LAST_LINE_FALLBACK_MS;
	if (last.endTime <= reasonable) return lines;
	const clamped = {
		...last,
		endTime: reasonable,
		words: last.words.map((word, wordIndex, wordArray) => wordIndex === wordArray.length - 1 && word.endTime > reasonable ? {
			...word,
			endTime: reasonable
		} : word)
	};
	return [...lines.slice(0, -1), clamped];
};
/** 检测尖括号逐字标签 */
var HAS_ANGLE_TAGS = /<\d+:\d+/;
/**
* 提取行首连续的方括号时间戳
* @param line - 原始行文本
* @returns 时间戳数组和文本起始位置
*/
var extractHeaderTimes = (line) => {
	BRACKET_TIME_RE.lastIndex = 0;
	const times = [];
	let textStart = 0;
	let match;
	while ((match = BRACKET_TIME_RE.exec(line)) !== null) {
		if (match.index !== textStart) break;
		times.push(parseTime(match[1], match[2], match[3]));
		textStart = BRACKET_TIME_RE.lastIndex;
	}
	return {
		times,
		textStart
	};
};
/**
* 尝试解析尖括号逐字时间戳与歌词单词（LRC A2 / 增强 LRC）
* @param content - 包含尖括号时间戳的歌词内容
* @returns 单词数组，非尖括号逐字格式时返回 null
*/
var parseAngleWordTags = (content) => {
	if (!HAS_ANGLE_TAGS.test(content)) return null;
	ANGLE_TIME_RE.lastIndex = 0;
	const words = [];
	let match;
	while ((match = ANGLE_TIME_RE.exec(content)) !== null) {
		const startTime = parseTime(match[1], match[2], match[3] ?? "0");
		const wordText = match[4];
		if (!wordText) {
			const lastWord = words[words.length - 1];
			if (lastWord && startTime >= lastWord.startTime) lastWord.endTime = startTime;
			continue;
		}
		pushCleanWord(words, wordText, startTime, 0);
	}
	if (words.length === 0) return null;
	for (let wordIndex = 0; wordIndex < words.length - 1; wordIndex++) if (words[wordIndex].endTime <= words[wordIndex].startTime) words[wordIndex].endTime = words[wordIndex + 1].startTime;
	return words;
};
/**
* 尝试解析行内方括号逐字时间戳与歌词单词（标准 ESLyric 逐字）
* @param lineContent - 包含方括号逐字标签的文本内容
* @param initialStartTime - 行首起始时间戳
* @returns 单词数组，非逐字行时返回 null
*/
var parseBracketWordTags = (lineContent, initialStartTime) => {
	BRACKET_TIME_RE.lastIndex = 0;
	const words = [];
	let prevTime = initialStartTime;
	let prevTextStart = 0;
	let tagCount = 0;
	let match;
	while ((match = BRACKET_TIME_RE.exec(lineContent)) !== null) {
		const time = parseTime(match[1], match[2], match[3]);
		tagCount++;
		pushCleanWord(words, lineContent.slice(prevTextStart, match.index), prevTime, time);
		prevTime = time;
		prevTextStart = BRACKET_TIME_RE.lastIndex;
	}
	if (tagCount === 0 || words.length === 0) return null;
	if (prevTextStart < lineContent.length) pushCleanWord(words, lineContent.slice(prevTextStart), prevTime, 0);
	return words;
};
/**
* 解析单行 LRC 内容负载，处理多时间戳并识别逐字或逐行歌词
* @param line - 待解析的 LRC 单行文本
* @param detectBackground - 是否自动识别背景人声
* @returns 解析出的歌词行列表
*/
var parseLrcPayload = (line, detectBackground) => {
	const { times, textStart } = extractHeaderTimes(line);
	if (times.length === 0) return [];
	const content = line.slice(textStart);
	if (!content.trim()) {
		const lines = [];
		for (const time of times) lines.push(markLineTimed({
			words: [{
				startTime: time,
				endTime: 0,
				word: ""
			}],
			translatedLyric: "",
			romanLyric: "",
			startTime: time,
			endTime: 0,
			isBG: false,
			isDuet: false
		}));
		return lines;
	}
	const angleWords = parseAngleWordTags(content);
	if (angleWords) {
		const lines = [];
		const baseTime = times[0];
		for (const time of times) {
			const delta = time - baseTime;
			const words = delta === 0 ? angleWords : angleWords.map((word) => ({
				...word,
				startTime: Math.max(0, word.startTime + delta),
				endTime: Math.max(0, word.endTime + delta)
			}));
			lines.push({
				words,
				translatedLyric: "",
				romanLyric: "",
				startTime: words[0].startTime,
				endTime: words[words.length - 1].endTime,
				isBG: detectBackgroundLine(words, detectBackground),
				isDuet: false
			});
		}
		return lines;
	}
	const bracketWords = parseBracketWordTags(content, times[0]);
	if (bracketWords) {
		const lines = [];
		const baseTime = times[0];
		for (const time of times) {
			const delta = time - baseTime;
			const words = delta === 0 ? bracketWords : bracketWords.map((word) => ({
				...word,
				startTime: Math.max(0, word.startTime + delta),
				endTime: Math.max(0, word.endTime + delta)
			}));
			lines.push({
				words,
				translatedLyric: "",
				romanLyric: "",
				startTime: words[0].startTime,
				endTime: words[words.length - 1].endTime,
				isBG: detectBackgroundLine(words, detectBackground),
				isDuet: false
			});
		}
		return lines;
	}
	const lineWords = [{
		startTime: 0,
		endTime: 0,
		word: content.trim()
	}];
	const isBG = detectBackgroundLine(lineWords, detectBackground);
	const lines = [];
	for (const time of times) lines.push(markLineTimed({
		words: [{
			startTime: time,
			endTime: 0,
			word: lineWords[0].word
		}],
		translatedLyric: "",
		romanLyric: "",
		startTime: time,
		endTime: 0,
		isBG,
		isDuet: false
	}));
	return lines;
};
/**
* 解析 LRC 歌词文本
* @param text - LRC 文本内容
* @param options - 解析配置选项
* @returns 歌词解析结果
*/
var parseLRC = (text, options = {}) => {
	const { detectBackground = true, extractMetadata = false, cleanKangxi = false, applyOffset = false, keepEmptyLines = false } = options;
	const content = cleanKangxi ? normalizeKangxi(text) : text;
	const metadata = {};
	const lines = [];
	for (const rawLine of content.split("\n")) {
		const trimmed = rawLine.trim();
		if (!trimmed) continue;
		const metaMatch = META_TAG_RE.exec(trimmed);
		if (metaMatch) {
			const key = metaMatch[1];
			const val = metaMatch[2];
			if (extractMetadata || applyOffset && key.toLowerCase() === "offset") applyLrcMetaTag(metadata, key, val);
			if (key.toLowerCase() === "bg") {
				const bgPayload = parseLrcPayload(val, detectBackground);
				for (const item of bgPayload) {
					item.isBG = true;
					lines.push(item);
				}
			}
			continue;
		}
		if (trimmed.startsWith("{")) continue;
		const parsedLines = parseLrcPayload(trimmed, detectBackground);
		for (const item of parsedLines) {
			lines.push(item);
			if (!item.isBG) {
				const bg = splitTrailingBackground(item, detectBackground);
				if (bg) lines.push(isLineTimed(item) ? markLineTimed(bg) : bg);
			}
		}
	}
	lines.sort((lineA, lineB) => lineA.startTime - lineB.startTime);
	const merged = [];
	const translationConsumed = /* @__PURE__ */ new Set();
	for (const line of lines) {
		const currentText = getLineText(line);
		if (!currentText) {
			let hasExistingMain = false;
			for (let searchIndex = merged.length - 1; searchIndex >= 0; searchIndex--) {
				const candidate = merged[searchIndex];
				if (candidate.startTime < line.startTime) break;
				if (candidate.startTime === line.startTime && candidate.isBG === line.isBG) {
					if (getLineText(candidate) !== "") {
						hasExistingMain = true;
						break;
					}
				}
			}
			if (!hasExistingMain) merged.push(line);
			continue;
		}
		let target;
		for (let searchIndex = merged.length - 1; searchIndex >= 0; searchIndex--) {
			const candidate = merged[searchIndex];
			if (candidate.startTime < line.startTime) break;
			if (candidate.startTime === line.startTime && candidate.isBG === line.isBG) {
				if (getLineText(candidate)) {
					target = candidate;
					break;
				} else merged.splice(searchIndex, 1);
			}
		}
		if (target) {
			if (!translationConsumed.has(target)) {
				translationConsumed.add(target);
				if (isMeaningfulTranslation(currentText)) target.translatedLyric = currentText;
				continue;
			}
			if (!target.romanLyric) {
				target.romanLyric = currentText;
				continue;
			}
		}
		merged.push(line);
	}
	const lastLine = merged[merged.length - 1];
	let nextDistinctStartTime = lastLine ? Math.max(lastLine.startTime + LAST_LINE_FALLBACK_MS, lastLine.endTime) : 0;
	for (let lineIndex = merged.length - 1; lineIndex >= 0; lineIndex--) {
		const line = merged[lineIndex];
		if (line.endTime <= line.startTime) line.endTime = nextDistinctStartTime;
		const lastWord = line.words[line.words.length - 1];
		if (lastWord && lastWord.endTime <= lastWord.startTime) lastWord.endTime = line.endTime;
		if (line.words.length === 1 && line.words[0].endTime <= line.words[0].startTime) line.words[0].endTime = line.endTime;
		const prevLine = merged[lineIndex - 1];
		if (!prevLine || prevLine.startTime < line.startTime) nextDistinctStartTime = line.startTime;
	}
	const resultLines = keepEmptyLines ? merged : merged.filter((line) => getLineText(line) !== "");
	if (applyOffset && metadata.offset) applyTimestampOffset(resultLines, metadata.offset);
	if (extractMetadata) metadata.timingMode = resultLines.some((line) => (line.words?.length ?? 0) > 1) ? "Word" : "Line";
	return {
		lines: resultLines,
		metadata: extractMetadata ? metadata : {}
	};
};
/** 匹配行头属性码 [0]~[9] */
var PROP_RE = /^\[(\d)\]/;
/** 匹配逐字时间戳：文字(起始ms,时长ms) */
var WORD_RE$1 = /(.*?)\((\d+),(\d+)\)/g;
/**
* 解析属性码为背景音与对唱状态
* @param code - LyS 行头数字属性码（0~9）
* @returns 包含 isBG 与 isDuet 的状态对象（isBG 为 undefined 时表示未明确指定）
*/
var parseProperty = (code) => {
	switch (code) {
		case 2: return {
			isBG: void 0,
			isDuet: true
		};
		case 5: return {
			isBG: false,
			isDuet: true
		};
		case 6:
		case 7: return {
			isBG: true,
			isDuet: false
		};
		case 8: return {
			isBG: true,
			isDuet: true
		};
		case 3:
		case 4: return {
			isBG: false,
			isDuet: false
		};
		default: return {
			isBG: void 0,
			isDuet: false
		};
	}
};
/**
* 解析 LyS（Lyricify Syllable）歌词文本
* @param text - LyS 文本内容
* @param options - 解析配置选项
* @returns 歌词解析结果
*/
var parseLyS = (text, options = {}) => {
	const { detectBackground = true, extractMetadata = false, cleanKangxi = false, applyOffset = false } = options;
	const content = cleanKangxi ? normalizeKangxi(text) : text;
	const metadata = extractMetadata ? { timingMode: "Word" } : {};
	const lines = [];
	for (const raw of content.split("\n")) {
		const trimmed = raw.trim();
		if (!trimmed) continue;
		const metaMatch = META_TAG_RE.exec(trimmed);
		if (metaMatch) {
			if (extractMetadata || applyOffset && metaMatch[1].toLowerCase() === "offset") applyLrcMetaTag(metadata, metaMatch[1], metaMatch[2]);
			continue;
		}
		const propMatch = PROP_RE.exec(trimmed);
		if (!propMatch) continue;
		const { isBG: declaredBg, isDuet } = parseProperty(parseInt(propMatch[1], 10));
		const rest = trimmed.slice(propMatch[0].length);
		WORD_RE$1.lastIndex = 0;
		const words = [];
		let match;
		while ((match = WORD_RE$1.exec(rest)) !== null) {
			const rawWord = match[1];
			const wordStart = parseInt(match[2], 10);
			pushCleanWord(words, rawWord, wordStart, wordStart + parseInt(match[3], 10));
		}
		if (words.length === 0) continue;
		let isBG = declaredBg === true;
		if (declaredBg === void 0) isBG = detectBackgroundLine(words, detectBackground);
		else if (isBG && detectBackground) detectBackgroundLine(words, true);
		lines.push({
			words,
			translatedLyric: "",
			romanLyric: "",
			startTime: words[0].startTime,
			endTime: words[words.length - 1].endTime,
			isBG,
			isDuet
		});
	}
	if (applyOffset && metadata.offset) applyTimestampOffset(lines, metadata.offset);
	return {
		lines,
		metadata: extractMetadata ? metadata : {}
	};
};
/** 行头：[起始毫秒, 时长毫秒] */
var LINE_HEADER_RE$1 = /^\[(\d+),(\d+)\]/;
/** 逐词匹配正则：词内容(起始毫秒,时长毫秒) */
var WORD_RE = /(.*?)\((\d+),(\d+)\)/g;
/**
* 逐词解析单行 QRC 字级歌词与时间戳
* @param rest - 行头时间戳之后的行文本内容
* @returns 解析出的歌词单词列表
*/
var parseWords = (rest) => {
	const words = [];
	WORD_RE.lastIndex = 0;
	let match;
	while ((match = WORD_RE.exec(rest)) !== null) {
		const rawWord = match[1];
		const start = parseInt(match[2], 10);
		const dur = parseInt(match[3], 10);
		if (!rawWord && dur === 0) continue;
		pushCleanWord(words, rawWord, start, start + dur);
	}
	return words;
};
/** XML 字符实体反转义 */
var decodeXmlEntities = (str) => str.replace(/&#(\d+);/g, (_matched, code) => {
	const codePoint = parseInt(code, 10);
	return Number.isNaN(codePoint) ? "" : String.fromCodePoint(codePoint);
}).replace(/&#x([0-9a-fA-F]+);/g, (_matched, code) => {
	const codePoint = parseInt(code, 16);
	return Number.isNaN(codePoint) ? "" : String.fromCodePoint(codePoint);
}).replace(/&quot;/g, "\"").replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
/**
* 从 XML 包裹结构中提取 QRC 纯文本歌词内容与元数据
* @param text - 原始 QRC 文本（可能包含 XML 标签）
* @returns 提取出的纯文本歌词与元数据对象
*/
var extractFromXml = (text) => {
	if (!text.trimStart().startsWith("<")) return { content: text };
	let xmlMeta;
	const titleMatch = text.match(/(?:Title|musicName)="([^"]+)"/i);
	const singerMatch = text.match(/(?:Singer|Artist|artists)="([^"]+)"/i);
	const albumMatch = text.match(/(?:Album)="([^"]+)"/i);
	if (titleMatch || singerMatch || albumMatch) {
		xmlMeta = {};
		if (titleMatch) xmlMeta.title = [decodeXmlEntities(titleMatch[1])];
		if (singerMatch) xmlMeta.artist = [decodeXmlEntities(singerMatch[1])];
		if (albumMatch) xmlMeta.album = [decodeXmlEntities(albumMatch[1])];
	}
	const cdataMatch = text.match(/<!\[CDATA\[([\s\S]*?)\]\]>/);
	if (cdataMatch) return {
		content: cdataMatch[1],
		xmlMeta
	};
	const multiLineMatch = text.match(/LyricContent="([\s\S]*?)"\s*\/?>/);
	if (multiLineMatch) return {
		content: decodeXmlEntities(multiLineMatch[1]),
		xmlMeta
	};
	const attrMatch = text.match(/LyricContent="([^"]*)"/);
	if (attrMatch) return {
		content: decodeXmlEntities(attrMatch[1]),
		xmlMeta
	};
	return {
		content: text,
		xmlMeta
	};
};
/**
* 解析 QQ 音乐 QRC 歌词（支持纯文本与 XML 包裹格式）
* @param text - QRC 歌词内容
* @param options - 解析配置选项
* @returns 歌词解析结果
*/
var parseQRC = (text, options = {}) => {
	const { detectBackground = true, extractMetadata = false, cleanKangxi = false, applyOffset = false } = options;
	const { content, xmlMeta } = extractFromXml(text);
	const metadata = extractMetadata && xmlMeta ? {
		...xmlMeta,
		timingMode: "Word"
	} : extractMetadata ? { timingMode: "Word" } : {};
	const lines = [];
	let kanaTag = "";
	for (const raw of content.split("\n")) {
		const trimmed = raw.trim();
		if (!trimmed) continue;
		const metaMatch = META_TAG_RE.exec(trimmed);
		if (metaMatch) {
			if (metaMatch[1].toLowerCase() === "kana") kanaTag = trimmed;
			if (extractMetadata || applyOffset && metaMatch[1].toLowerCase() === "offset") applyLrcMetaTag(metadata, metaMatch[1], metaMatch[2]);
			continue;
		}
		const header = LINE_HEADER_RE$1.exec(trimmed);
		if (!header) continue;
		const lineStart = parseInt(header[1], 10);
		const lineDur = parseInt(header[2], 10);
		const words = parseWords(trimmed.slice(header[0].length));
		if (words.length === 0) continue;
		const line = {
			words,
			translatedLyric: "",
			romanLyric: "",
			startTime: lineStart,
			endTime: lineStart + lineDur,
			isBG: detectBackgroundLine(words, detectBackground),
			isDuet: false
		};
		lines.push(line);
		if (!line.isBG) {
			const bg = splitTrailingBackground(line, detectBackground);
			if (bg) lines.push(bg);
		}
	}
	if (kanaTag) applyKanaToLines(lines, kanaTag);
	if (cleanKangxi) for (const line of lines) for (const word of line.words) word.word = normalizeKangxi(word.word);
	if (applyOffset && metadata.offset) applyTimestampOffset(lines, metadata.offset);
	return {
		lines,
		metadata: extractMetadata ? metadata : {}
	};
};
/** 兼容整秒时间戳，并保留时间后面的字幕坐标扩展 */
var TIME_RE = /^(\d{1,2}):([0-5]\d):([0-5]\d)(?:[,.](\d{1,3}))?(?=\s|$)/;
/**
* 解析 SRT 时间戳为毫秒数
* @param value - SRT 格式时间字符串（如 "01:23:45,678"）
* @returns 对应毫秒数，格式无效时返回 null
*/
var parseSrtTime = (value) => {
	const match = TIME_RE.exec(value.trim());
	if (!match) return null;
	const hr = parseInt(match[1], 10);
	const min = parseInt(match[2], 10);
	const sec = parseInt(match[3], 10);
	const fraction = match[4] ?? "0";
	let ms = parseInt(fraction, 10);
	if (fraction.length === 1) ms *= 100;
	else if (fraction.length === 2) ms *= 10;
	return ((hr * 60 + min) * 60 + sec) * 1e3 + ms;
};
/**
* 解析 SRT 字幕文本
* @param text - SRT 文本内容
* @param options - 解析配置选项
* @returns 歌词解析结果
*/
var parseSRT = (text, options = {}) => {
	const { cleanKangxi = false, multiLineMode = "join" } = options;
	const content = cleanKangxi ? normalizeKangxi(text) : text;
	const lines = [];
	const blocks = content.replace(/\r\n/g, "\n").split(/\n\n+/);
	for (const block of blocks) {
		const parts = block.trim().split("\n");
		if (parts.length < 2) continue;
		let timeLineIdx = 0;
		if (/^\d+$/.test(parts[0].trim())) timeLineIdx = 1;
		if (parts.length <= timeLineIdx) continue;
		const timeLine = parts[timeLineIdx];
		const arrowIdx = timeLine.indexOf("-->");
		if (arrowIdx === -1) continue;
		const startTime = parseSrtTime(timeLine.slice(0, arrowIdx));
		const endTime = parseSrtTime(timeLine.slice(arrowIdx + 3));
		if (startTime === null || endTime === null || endTime < startTime) continue;
		const textLines = parts.slice(timeLineIdx + 1).filter((line) => line.trim()).map((line) => line.trim());
		if (textLines.length === 0) continue;
		let mainText = "";
		let translatedLyric = "";
		let romanLyric = "";
		if (multiLineMode === "bilingual") {
			mainText = textLines[0] ?? "";
			const translation = textLines[1] ?? "";
			translatedLyric = isMeaningfulTranslation(translation) ? translation : "";
			romanLyric = textLines[2] ?? "";
		} else mainText = textLines.join(" ");
		lines.push(markLineTimed({
			words: [{
				startTime,
				endTime,
				word: mainText
			}],
			translatedLyric,
			romanLyric,
			startTime,
			endTime,
			isBG: false,
			isDuet: false
		}));
	}
	return {
		lines,
		metadata: options?.extractMetadata ? { timingMode: "Line" } : {}
	};
};
/** 语言标签别名映射表 */
var LANG_TAG_ALIASES = {
	"zh-cn": "zh-hans-cn",
	"zh-sg": "zh-hans-sg",
	"zh-tw": "zh-hant-tw",
	"zh-hk": "zh-hant-hk",
	"zh-mo": "zh-hant-mo"
};
/**
* 规范化 BCP-47 语言代码标签
* @param lang - 原始语言字符串
* @returns 小写短横线分隔的规范语言标签
*/
var normalizeLang = (lang) => (lang ?? "").toLowerCase().replace(/_/g, "-");
/**
* 根据偏好语言从多语言候选列表中挑选最优匹配索引
* @param langs - 候选语言代码列表
* @param preferred - 偏好语言代码
* @returns 最优匹配的索引，langs 或 preferred 不规范时返回 0，无匹配返回 -1
*/
var pickLangIndex = (langs, preferred) => {
	if (langs.length === 0) return -1;
	const normalizedOptions = langs.map((lang) => normalizeLang(lang));
	if (normalizedOptions.every((lang) => !lang)) return 0;
	const normalizedPreferred = normalizeLang(preferred);
	if (!normalizedPreferred) return 0;
	const wants = [normalizedPreferred];
	const normalizedPreferredSubtags = normalizedPreferred.split("-");
	for (let i = normalizedPreferredSubtags.length - 1; i > 0; i--) wants.push(normalizedPreferredSubtags.slice(0, i).join("-"));
	for (const alias in LANG_TAG_ALIASES) {
		let index = wants.indexOf(alias);
		if (index === -1) continue;
		index++;
		const mapped = LANG_TAG_ALIASES[alias];
		if (wants.includes(mapped)) continue;
		wants.splice(index, 0, mapped);
		index++;
		const mappedSubtags = mapped.split("-");
		for (let i = mappedSubtags.length - 1; i > 0; i--) {
			const partial = mappedSubtags.slice(0, i).join("-");
			if (wants.includes(partial)) break;
			wants.splice(index, 0, partial);
			index++;
		}
	}
	for (const tag of wants) {
		const exactMatchIndex = normalizedOptions.indexOf(tag);
		if (exactMatchIndex !== -1) return exactMatchIndex;
		const prefixMatchIndex = normalizedOptions.findIndex((lang) => lang.startsWith(`${tag}-`));
		if (prefixMatchIndex !== -1) return prefixMatchIndex;
	}
	return -1;
};
var NS = {
	TT: "http://www.w3.org/ns/ttml",
	TTM: "http://www.w3.org/ns/ttml#metadata",
	ITUNES: "http://music.apple.com/lyric-ttml-internal",
	AMLL: "http://www.example.com/ns/amll",
	XML: "http://www.w3.org/XML/1998/namespace",
	TTS: "http://www.w3.org/ns/ttml#styling"
};
var Elements = {
	Title: "title",
	Name: "name",
	Meta: "meta",
	ITunesMetadata: "iTunesMetadata",
	Songwriters: "songwriters",
	Songwriter: "songwriter",
	Translation: "translation",
	Translations: "translations",
	Transliteration: "transliteration",
	Transliterations: "transliterations",
	Text: "text",
	Agent: "agent",
	Div: "div",
	P: "p",
	Span: "span"
};
var Attributes = {
	Key: "key",
	Value: "value",
	Lang: "lang",
	Timing: "timing",
	For: "for",
	SongPart: "songPart",
	SongPartKebab: "song-part",
	Begin: "begin",
	End: "end",
	Role: "role",
	Type: "type",
	Ruby: "ruby",
	Obscene: "obscene",
	EmptyBeat: "empty-beat",
	Id: "id"
};
var Values = {
	MusicName: "musicName",
	Artists: "artists",
	Album: "album",
	ISRC: "isrc",
	TTMLAuthorGithub: "ttmlAuthorGithub",
	TTMLAuthorGithubLogin: "ttmlAuthorGithubLogin",
	NCMMusicId: "ncmMusicId",
	QQMusicId: "qqMusicId",
	SpotifyId: "spotifyId",
	AppleMusicId: "appleMusicId",
	RoleBg: "x-bg",
	RoleTranslation: "x-translation",
	RoleRoman: "x-roman",
	Group: "group",
	Person: "person",
	Other: "other",
	RubyContainer: "container",
	RubyBase: "base",
	RubyTextContainer: "textContainer",
	RubyText: "text"
};
var MULTI_SPACE_RE = /\s+/g;
/**
* 规范化文本空白字符
* @param text - 原始文本内容
* @param trim - 是否去除首尾空白，默认为 true
* @returns 归一化后的文本
*/
var normalizeText = (text, trim = true) => {
	if (!text) return "";
	const normalized = text.replace(MULTI_SPACE_RE, " ");
	return trim ? normalized.trim() : normalized;
};
/**
* 剥除文本首尾的全半角括号与空白
* @param text - 待处理的原始文本
* @returns 剥除括号后的文本
*/
var stripParens = (text) => text.trim().replace(/^[(（]+/, "").replace(/[)）]+$/, "").trim();
/**
* 获取 XML 元素的属性值，依次尝试命名空间、回退名称与本地名称
* @param element - XML DOM 元素
* @param ns - 属性命名空间 URI
* @param localName - 属性本地名称
* @param fallbackAttrName - 可选的回退完整属性名
* @returns 属性字符串值，不存在返回 null
*/
var getAttr = (element, ns, localName, fallbackAttrName) => {
	if (fallbackAttrName) {
		const fallbackVal = element.getAttribute(fallbackAttrName);
		if (fallbackVal !== null) return fallbackVal;
	}
	const direct = element.getAttribute(localName);
	if (direct !== null) return direct;
	const val = element.getAttributeNS(ns, localName);
	if (val !== null) return val;
	const attrs = element.attributes;
	if (attrs) {
		const len = attrs.length;
		for (let attrIndex = 0; attrIndex < len; attrIndex++) {
			const attr = attrs[attrIndex];
			if ((attr.localName || attr.name.split(":").pop()) === localName) return attr.value;
		}
	}
	return null;
};
/**
* 字符串数组去重
* @param arr - 待去重的字符串数组
* @returns 去重后的字符串数组
*/
var dedupe = (arr) => {
	if (!arr || arr.length === 0) return [];
	if (arr.length === 1) return arr;
	return Array.from(new Set(arr));
};
/**
* 解析文档头部元数据与翻译/音译 Sidecar
* @param doc - XML 文档对象
* @returns 包含元数据和 Sidecar 映射的对象
*/
var parseHead = (doc) => {
	const metadata = {
		title: [],
		artist: [],
		album: [],
		isrc: [],
		authorIds: [],
		authorNames: [],
		songwriters: [],
		agents: {},
		platformIds: {},
		rawProperties: {}
	};
	const sidecar = {};
	/**
	* 按照本地标签名查找子元素（忽略 XML 命名空间前缀）
	* @param root - 根元素或文档节点
	* @param targetLocalName - 目标本地标签名
	* @param prefix - 可选的命名空间前缀
	* @returns 匹配的 DOM 元素数组
	*/
	const findElementsByLocalName = (root, targetLocalName, prefix) => {
		const byLocal = root.getElementsByTagName(targetLocalName);
		if (byLocal.length > 0) return Array.from(byLocal);
		if (prefix) {
			const byPrefixed = root.getElementsByTagName(`${prefix}:${targetLocalName}`);
			if (byPrefixed.length > 0) return Array.from(byPrefixed);
		}
		const res = [];
		const all = root.getElementsByTagName("*");
		const lower = targetLocalName.toLowerCase();
		const len = all.length;
		for (let elemIndex = 0; elemIndex < len; elemIndex++) {
			const el = all[elemIndex];
			if ((el.localName || el.tagName.split(":").pop())?.toLowerCase() === lower) res.push(el);
		}
		return res;
	};
	const head = doc.getElementsByTagName("head")[0] || findElementsByLocalName(doc, "head")[0];
	if (!head) return {
		metadata,
		sidecar
	};
	const titles = findElementsByLocalName(head, Elements.Title);
	for (const titleEl of titles) {
		const text = titleEl.textContent?.trim();
		if (text) metadata.title?.push(text);
	}
	const agents = findElementsByLocalName(head, Elements.Agent);
	for (const agent of agents) {
		const id = getAttr(agent, NS.XML, Attributes.Id, "xml:id");
		if (!id) continue;
		const type = getAttr(agent, NS.TTM, Attributes.Type, "ttm:type") || "";
		const name = findElementsByLocalName(agent, Elements.Name)[0]?.textContent?.trim() || void 0;
		const agentObj = {
			id,
			type: type || void 0,
			name
		};
		if (!metadata.agents) metadata.agents = {};
		metadata.agents[id] = agentObj;
	}
	const metas = findElementsByLocalName(head, Elements.Meta);
	for (const metaEl of metas) {
		const key = getAttr(metaEl, NS.AMLL, Attributes.Key, "amll:key") || metaEl.getAttribute("key");
		const value = (getAttr(metaEl, NS.AMLL, Attributes.Value, "amll:value") || metaEl.getAttribute("value"))?.trim();
		if (!key || !value) continue;
		switch (key) {
			case Values.MusicName:
				metadata.title?.push(value);
				break;
			case Values.Artists:
				metadata.artist?.push(value);
				break;
			case Values.Album:
				metadata.album?.push(value);
				break;
			case Values.ISRC:
				metadata.isrc?.push(value);
				break;
			case Values.TTMLAuthorGithub:
				metadata.authorIds?.push(value);
				break;
			case Values.TTMLAuthorGithubLogin:
				metadata.authorNames?.push(value);
				break;
			case Values.NCMMusicId:
			case Values.QQMusicId:
			case Values.SpotifyId:
			case Values.AppleMusicId:
				if (!metadata.platformIds) metadata.platformIds = {};
				(metadata.platformIds[key] ??= []).push(value);
				break;
			default:
				if (!metadata.rawProperties) metadata.rawProperties = {};
				(metadata.rawProperties[key] ??= []).push(value);
		}
	}
	const iTunesMetas = findElementsByLocalName(head, Elements.ITunesMetadata);
	const metadataContainers = findElementsByLocalName(head, "metadata");
	const scopeContainers = Array.from(/* @__PURE__ */ new Set([
		...iTunesMetas,
		...metadataContainers,
		head
	]));
	const processedTransContainers = /* @__PURE__ */ new Set();
	const processedTranslitContainers = /* @__PURE__ */ new Set();
	const processedSongwriterContainers = /* @__PURE__ */ new Set();
	for (const container of scopeContainers) {
		const songwritersList = findElementsByLocalName(container, Elements.Songwriters);
		for (const songwritersContainer of songwritersList) {
			if (processedSongwriterContainers.has(songwritersContainer)) continue;
			processedSongwriterContainers.add(songwritersContainer);
			const writers = findElementsByLocalName(songwritersContainer, Elements.Songwriter);
			for (const writer of writers) {
				const name = writer.textContent?.trim();
				if (name) metadata.songwriters?.push(name);
			}
		}
		/**
		* 解析翻译或音译容器节点并归纳进 Sidecar 映射
		* @param containerName - 外层容器标签名
		* @param itemName - 内部条目标签名
		* @param type - 条目类型（translations 或 romanizations）
		* @param processedSet - 已处理元素集合（用于去重）
		* @returns 无返回值
		*/
		const processEntries = (containerName, itemName, type, processedSet) => {
			const containers = findElementsByLocalName(container, containerName);
			for (const itemContainer of containers) {
				if (processedSet.has(itemContainer)) continue;
				processedSet.add(itemContainer);
				const items = findElementsByLocalName(itemContainer, itemName);
				for (const item of items) {
					const lang = getAttr(item, NS.XML, Attributes.Lang, "xml:lang");
					const textNodes = findElementsByLocalName(item, Elements.Text);
					for (const textNode of textNodes) {
						const forId = textNode.getAttribute(Attributes.For);
						if (!forId) continue;
						let mainText = "";
						let bgText = "";
						const mainWords = [];
						const bgWords = [];
						for (const node of Array.from(textNode.childNodes)) if (node.nodeType === 3) mainText += node.textContent ?? "";
						else if (node.nodeType === 1) {
							const childEl = node;
							const isBg = getAttr(childEl, NS.TTM, Attributes.Role, "ttm:role") === Values.RoleBg;
							const raw = childEl.textContent ?? "";
							const normalized = normalizeText(raw, false);
							const clean = normalized.trim();
							const beginAttr = getAttr(childEl, NS.XML, Attributes.Begin);
							const endAttr = getAttr(childEl, NS.XML, Attributes.End);
							if (isBg) {
								bgText += raw;
								const innerSpans = childEl.getElementsByTagName("span");
								if (innerSpans.length > 0) for (let spanIndex = 0; spanIndex < innerSpans.length; spanIndex++) {
									const sp = innerSpans[spanIndex];
									const spB = getAttr(sp, NS.XML, Attributes.Begin);
									const spE = getAttr(sp, NS.XML, Attributes.End);
									const spClean = stripParens(normalizeText(sp.textContent ?? "", false));
									if (spB && spE && spClean.trim()) bgWords.push({
										word: spClean,
										startTime: parseTTMLTime(spB),
										endTime: parseTTMLTime(spE)
									});
								}
								else if (beginAttr && endAttr && clean) bgWords.push({
									word: stripParens(normalized),
									startTime: parseTTMLTime(beginAttr),
									endTime: parseTTMLTime(endAttr)
								});
							} else {
								mainText += raw;
								const innerSpans = childEl.getElementsByTagName("span");
								if (innerSpans.length > 0) for (let spanIndex = 0; spanIndex < innerSpans.length; spanIndex++) {
									const sp = innerSpans[spanIndex];
									const spB = getAttr(sp, NS.XML, Attributes.Begin);
									const spE = getAttr(sp, NS.XML, Attributes.End);
									const spClean = normalizeText(sp.textContent ?? "", false);
									if (spB && spE && spClean.trim()) mainWords.push({
										word: spClean,
										startTime: parseTTMLTime(spB),
										endTime: parseTTMLTime(spE)
									});
								}
								else if (beginAttr && endAttr && clean) mainWords.push({
									word: normalized,
									startTime: parseTTMLTime(beginAttr),
									endTime: parseTTMLTime(endAttr)
								});
							}
						}
						mainText = normalizeText(mainText);
						bgText = stripParens(normalizeText(bgText));
						if (!mainText && !bgText) continue;
						if (!sidecar[forId]) sidecar[forId] = {};
						if (mainText) (sidecar[forId][type] ??= []).push({
							lang,
							text: mainText,
							words: mainWords.length > 0 ? mainWords : void 0
						});
						if (bgText) {
							const bgType = type === "translations" ? "bgTranslations" : "bgRomanizations";
							(sidecar[forId][bgType] ??= []).push({
								lang,
								text: bgText,
								words: bgWords.length > 0 ? bgWords : void 0
							});
						}
					}
				}
			}
		};
		processEntries(Elements.Translations, Elements.Translation, "translations", processedTransContainers);
		processEntries(Elements.Transliterations, Elements.Transliteration, "romanizations", processedTranslitContainers);
	}
	metadata.title = dedupe(metadata.title);
	metadata.artist = dedupe(metadata.artist);
	metadata.album = dedupe(metadata.album);
	metadata.isrc = dedupe(metadata.isrc);
	metadata.authorIds = dedupe(metadata.authorIds);
	metadata.authorNames = dedupe(metadata.authorNames);
	metadata.songwriters = dedupe(metadata.songwriters);
	return {
		metadata,
		sidecar
	};
};
/**
* 解析并创建可用的 DOMParser 实例
* @param options - TTML 解析配置选项
* @returns DOMParser 实例
*/
var resolveDomParser = (options) => {
	if (options?.domParser) {
		if (typeof options.domParser === "function") {
			const Ctor = options.domParser;
			return new Ctor();
		}
		return options.domParser;
	}
	if (typeof DOMParser !== "undefined") return new DOMParser();
	throw new Error("DOMParser is not available in current environment. Please pass a domParser in options.");
};
/**
* 解析 TTML 格式歌词文本
* @param text - 符合 TTML 规范的 XML 歌词字符串
* @param options - 解析配置选项
* @returns 歌词解析结果
*/
var parseTTML = (text, options = {}) => {
	const { extractMetadata = false, preferredLang = "", cleanKangxi = false } = options;
	const content = cleanKangxi ? normalizeKangxi(text) : text;
	const doc = resolveDomParser(options).parseFromString(content, "application/xml");
	if (doc.querySelector?.("parsererror") || doc.getElementsByTagName("parsererror")[0]) throw new Error("Invalid TTML XML");
	const { metadata, sidecar } = parseHead(doc);
	const root = doc.documentElement;
	if (root) {
		const lang = getAttr(root, NS.XML, Attributes.Lang, "xml:lang");
		if (lang) metadata.language = lang;
		const timing = getAttr(root, NS.ITUNES, Attributes.Timing, "itunes:timing") || getAttr(root, "", Attributes.Timing);
		if (timing === "Word" || timing === "Line") metadata.timingMode = timing;
	}
	const resultLines = [];
	let currentBlockIndex = 0;
	/**
	* 递归解析段落或背景音节点的内容、逐字时间戳与内嵌角色
	* @param element - 当前 DOM 元素
	* @param parentKey - 父级节点的 key 标识
	* @param isBG - 是否作为背景音解析，默认 false
	* @returns 解析后的段落状态（包含文本、单词、翻译与音译）
	*/
	const parseCommonContent = (element, parentKey, isBG = false) => {
		const state = {
			fullText: "",
			words: [],
			translations: [],
			romanizations: [],
			bgLines: []
		};
		for (const node of Array.from(element.childNodes)) if (node.nodeType === 3) {
			const rawText = node.textContent || "";
			const isFormatting = rawText.includes("\n");
			if (isFormatting && rawText.trim().length === 0) continue;
			const normalizedWText = normalizeText(rawText, false);
			state.fullText += normalizedWText;
			if (!isFormatting && normalizedWText.length > 0 && normalizedWText.trim().length === 0) {
				if (state.words.length > 0) state.words[state.words.length - 1].word += normalizedWText;
			}
		} else if (node.nodeType === 1) {
			const el = node;
			const role = getAttr(el, NS.TTM, Attributes.Role, "ttm:role");
			if (getAttr(el, NS.TTS, Attributes.Ruby, "tts:ruby") === Values.RubyContainer) {
				const isObscene = getAttr(el, NS.AMLL, Attributes.Obscene, "amll:obscene") === "true";
				const emptyBeatAttr = getAttr(el, NS.AMLL, Attributes.EmptyBeat, "amll:empty-beat");
				const emptyBeat = emptyBeatAttr ? parseInt(emptyBeatAttr, 10) : void 0;
				let baseText = "";
				const rubyTags = [];
				for (const childNode of Array.from(el.childNodes)) {
					if (childNode.nodeType !== 1) continue;
					const childEl = childNode;
					const childRubyAttr = getAttr(childEl, NS.TTS, Attributes.Ruby, "tts:ruby");
					if (childRubyAttr === Values.RubyBase) baseText = normalizeText(childEl.textContent, false);
					else if (childRubyAttr === Values.RubyTextContainer) for (const textNode of Array.from(childEl.childNodes)) {
						if (textNode.nodeType !== 1) continue;
						const tNode = textNode;
						if (getAttr(tNode, NS.TTS, Attributes.Ruby, "tts:ruby") === Values.RubyText) {
							const begin = getAttr(tNode, NS.XML, Attributes.Begin);
							const end = getAttr(tNode, NS.XML, Attributes.End);
							const rubyWord = normalizeText(tNode.textContent, false).trim();
							if (rubyWord && begin && end) rubyTags.push({
								word: rubyWord,
								startTime: parseTTMLTime(begin),
								endTime: parseTTMLTime(end)
							});
						}
					}
				}
				if (baseText) {
					state.fullText += baseText;
					let startTime = 0;
					let endTime = 0;
					if (rubyTags.length > 0) {
						startTime = Math.min(...rubyTags.map((ruby) => ruby.startTime));
						endTime = Math.max(...rubyTags.map((ruby) => ruby.endTime));
					}
					if (baseText.trim().length > 0) state.words.push({
						word: baseText,
						startTime,
						endTime,
						ruby: rubyTags.length > 0 ? rubyTags : void 0,
						obscene: isObscene ? true : void 0,
						emptyBeat
					});
				}
			} else if (role === Values.RoleBg && !isBG) {
				const bgBegin = getAttr(el, NS.XML, Attributes.Begin);
				const bgEnd = getAttr(el, NS.XML, Attributes.End);
				const bgState = parseCommonContent(el, parentKey, true);
				let bgStart = bgBegin ? parseTTMLTime(bgBegin) : 0;
				let bgEndMs = bgEnd ? parseTTMLTime(bgEnd) : 0;
				if (bgState.words.length > 0) {
					const childStart = Math.min(...bgState.words.map((word) => word.startTime));
					const childEnd = Math.max(...bgState.words.map((word) => word.endTime));
					if (bgStart === 0 || childStart > 0 && childStart < bgStart) bgStart = childStart;
					if (bgEndMs === 0 || childEnd > bgEndMs) bgEndMs = childEnd;
				}
				if (!bgStart) {
					const pBegin = getAttr(element, NS.XML, Attributes.Begin);
					if (pBegin) bgStart = parseTTMLTime(pBegin);
				}
				if (!bgEndMs) {
					const pEnd = getAttr(element, NS.XML, Attributes.End);
					if (pEnd) bgEndMs = parseTTMLTime(pEnd);
				}
				if (bgState.words.length > 0) {
					const first = bgState.words[0];
					first.word = first.word.replace(/^[(（]+/, "").trimStart();
					if (!first.word) bgState.words.shift();
					if (bgState.words.length > 0) {
						const last = bgState.words[bgState.words.length - 1];
						last.word = last.word.replace(/[)）]+$/, "").trimEnd();
						if (!last.word) bgState.words.pop();
					}
				}
				const cleanBgText = stripParens(bgState.fullText);
				const isLineTimedBg = bgState.words.length === 0;
				if (isLineTimedBg && cleanBgText) bgState.words.push({
					word: cleanBgText,
					startTime: bgStart,
					endTime: bgEndMs
				});
				let trans = "";
				let roman = "";
				let selectedBgRomanWords;
				if (parentKey && sidecar[parentKey]) {
					const sc = sidecar[parentKey];
					if (sc.bgTranslations?.length) {
						const idx = pickLangIndex(sc.bgTranslations.map((transItem) => transItem.lang), preferredLang);
						if (idx !== -1) trans = sc.bgTranslations[idx].text;
					}
					if (sc.bgRomanizations?.length) {
						roman = sc.bgRomanizations[0].text;
						selectedBgRomanWords = sc.bgRomanizations[0].words;
					}
				}
				if (!trans && bgState.translations.length > 0) {
					const idx = pickLangIndex(bgState.translations.map((transItem) => transItem.lang), preferredLang);
					if (idx !== -1 && isMeaningfulTranslation(bgState.translations[idx].text)) trans = bgState.translations[idx].text;
				}
				if (!roman && bgState.romanizations.length > 0) roman = bgState.romanizations[0].text;
				if (selectedBgRomanWords && !isLineTimedBg) alignRomanization(bgState.words, selectedBgRomanWords);
				const bgAgent = getAttr(el, NS.TTM, Elements.Agent, "ttm:agent");
				const bgLine = {
					words: bgState.words,
					translatedLyric: isMeaningfulTranslation(trans) ? trans : "",
					romanLyric: roman,
					startTime: bgStart,
					endTime: bgEndMs,
					isBG: true,
					isDuet: false,
					agentId: bgAgent || void 0
				};
				state.bgLines.push(isLineTimedBg ? markLineTimed(bgLine) : bgLine);
			} else if (role === Values.RoleTranslation) {
				const lang = getAttr(el, NS.XML, Attributes.Lang, "xml:lang");
				const transText = normalizeText(el.textContent);
				if (transText) state.translations.push({
					lang,
					text: transText
				});
			} else if (role === Values.RoleRoman) {
				const lang = getAttr(el, NS.XML, Attributes.Lang, "xml:lang");
				const romanText = normalizeText(el.textContent);
				if (romanText) state.romanizations.push({
					lang,
					text: romanText
				});
			} else {
				const wBegin = getAttr(el, NS.XML, Attributes.Begin);
				const wEnd = getAttr(el, NS.XML, Attributes.End);
				const isObscene = getAttr(el, NS.AMLL, Attributes.Obscene, "amll:obscene") === "true";
				const emptyBeatAttr = getAttr(el, NS.AMLL, Attributes.EmptyBeat, "amll:empty-beat");
				const emptyBeat = emptyBeatAttr ? parseInt(emptyBeatAttr, 10) : void 0;
				const rawWText = el.textContent || "";
				const normalizedWText = normalizeText(rawWText, false);
				state.fullText += normalizedWText;
				if (wBegin && wEnd) {
					const cleanText = rawWText.includes("\n") ? normalizedWText.trim() : normalizedWText;
					if (cleanText.trim().length > 0) state.words.push({
						word: cleanText,
						startTime: parseTTMLTime(wBegin),
						endTime: parseTTMLTime(wEnd),
						obscene: isObscene ? true : void 0,
						emptyBeat
					});
				}
			}
		}
		if (state.words.length > 0) {
			state.words[0].word = state.words[0].word.trimStart();
			const last = state.words[state.words.length - 1];
			last.word = last.word.trimEnd();
		}
		return state;
	};
	let lastPersonAgentId = null;
	let lastPersonIsDuet = false;
	/**
	* 确定当前演唱者是否属于对唱侧（右对齐）
	*
	* 设计考量：
	* - 针对双人声部交替场景（如男女对唱），通过跟踪最后切换的 person agent，在声部切换时翻转 isDuet 状态，
	*   实现主声部与对唱声部分别左右布局渲染。
	* - 若声部为 Group（合唱）则保持居中；若声明为 Other 则初始判定为对唱。
	* - 此启发式规则在多 agent 频繁交替时效果最佳。
	* @param agentId - 演唱者标识符
	* @returns 是否属于对唱声部
	*/
	const determineDuet = (agentId) => {
		const aid = agentId || "v1";
		const agent = metadata.agents?.[aid];
		const isGroup = agent?.type === Values.Group;
		const isOther = agent?.type === Values.Other;
		if (isGroup) return false;
		if (lastPersonAgentId === null) {
			const current = !!isOther;
			lastPersonAgentId = aid;
			lastPersonIsDuet = current;
			return current;
		}
		if (lastPersonAgentId === aid) return lastPersonIsDuet;
		const current = !lastPersonIsDuet;
		lastPersonAgentId = aid;
		lastPersonIsDuet = current;
		return current;
	};
	/**
	* 解析单个歌词行元素（<p>）并追加至结果列表
	* @param paragraph - 段落 DOM 元素
	* @param songPart - 所属歌曲分段名称
	* @param blockIdx - 所属段落区块序号
	* @returns 无返回值
	*/
	const processLineElement = (paragraph, songPart, blockIdx) => {
		const begin = getAttr(paragraph, NS.XML, Attributes.Begin);
		const end = getAttr(paragraph, NS.XML, Attributes.End);
		const lineAgent = getAttr(paragraph, NS.TTM, Elements.Agent, "ttm:agent");
		const key = getAttr(paragraph, NS.ITUNES, Attributes.Key, "itunes:key") || paragraph.getAttribute("id");
		const state = parseCommonContent(paragraph, key, false);
		let startTime = begin ? parseTTMLTime(begin) : 0;
		let endTime = end ? parseTTMLTime(end) : 0;
		const timedElements = [...state.words, ...state.bgLines];
		if (timedElements.length > 0) {
			const childStart = Math.min(...timedElements.map((item) => item.startTime));
			const childEnd = Math.max(...timedElements.map((item) => item.endTime));
			if (startTime === 0 || childStart > 0 && childStart < startTime) startTime = childStart;
			if (endTime === 0 || childEnd > endTime) endTime = childEnd;
		}
		let translatedLyric = "";
		let romanLyric = "";
		let selectedRomanWords;
		if (key && sidecar[key]) {
			const sc = sidecar[key];
			if (sc.translations?.length) {
				const idx = pickLangIndex(sc.translations.map((transItem) => transItem.lang), preferredLang);
				if (idx !== -1 && isMeaningfulTranslation(sc.translations[idx].text)) translatedLyric = sc.translations[idx].text;
			}
			if (sc.romanizations?.length) {
				romanLyric = sc.romanizations[0].text;
				selectedRomanWords = sc.romanizations[0].words;
			}
		}
		if (!translatedLyric && state.translations.length > 0) {
			const idx = pickLangIndex(state.translations.map((transItem) => transItem.lang), preferredLang);
			if (idx !== -1 && isMeaningfulTranslation(state.translations[idx].text)) translatedLyric = state.translations[idx].text;
		}
		if (!romanLyric && state.romanizations.length > 0) romanLyric = state.romanizations[0].text;
		if (selectedRomanWords && state.words.length > 0) alignRomanization(state.words, selectedRomanWords);
		const isDuet = determineDuet(lineAgent || void 0);
		const isLineTimedMain = state.words.length === 0;
		if (isLineTimedMain && state.fullText.trim().length > 0) state.words.push({
			word: state.fullText.trim(),
			startTime,
			endTime
		});
		const mainLine = {
			id: key || void 0,
			words: state.words,
			translatedLyric,
			romanLyric,
			startTime,
			endTime,
			isBG: false,
			isDuet,
			agentId: lineAgent || void 0,
			songPart: songPart || void 0,
			blockIndex: blockIdx
		};
		resultLines.push(isLineTimedMain ? markLineTimed(mainLine) : mainLine);
		if (state.bgLines.length > 0) {
			for (const bg of state.bgLines) bg.isDuet = isDuet;
			resultLines.push(...state.bgLines);
		}
	};
	const body = doc.getElementsByTagName("body")[0];
	if (body) for (const node of Array.from(body.childNodes)) {
		if (node.nodeType !== 1) continue;
		const el = node;
		const tagName = el.localName || el.tagName.toLowerCase().split(":").pop();
		if (tagName === Elements.Div) {
			currentBlockIndex++;
			const songPart = getAttr(el, NS.ITUNES, Attributes.SongPartKebab, "itunes:song-part") || getAttr(el, NS.ITUNES, Attributes.SongPart, "itunes:songPart") || void 0;
			const pNodes = Array.from(el.getElementsByTagName("p"));
			for (const paragraphNode of pNodes) processLineElement(paragraphNode, songPart, currentBlockIndex);
		} else if (tagName === Elements.P) {
			currentBlockIndex++;
			processLineElement(el, void 0, currentBlockIndex);
		}
	}
	if (!metadata.timingMode) metadata.timingMode = resultLines.some((line) => (line.words?.length ?? 0) > 1) ? "Word" : "Line";
	return {
		lines: resultLines,
		metadata: extractMetadata ? metadata : {}
	};
};
/** 行头：[起始毫秒, 时长毫秒] */
var LINE_HEADER_RE = /^\[(\d+),(\d+)\]/;
/** 字级时间戳标记：(起始毫秒, 时长毫秒, 0) */
var TIMING_TAG_RE = /\((\d+),(\d+),\d+\)/g;
/**
* 解析单行 YRC 的逐字时间戳与单词序列
* @param rest - 行头时间戳之后的行文本内容
* @returns 逐字单词数组
*/
var parseYrcWords = (rest) => {
	TIMING_TAG_RE.lastIndex = 0;
	const matches = [];
	let match;
	while ((match = TIMING_TAG_RE.exec(rest)) !== null) matches.push({
		start: parseInt(match[1], 10),
		dur: parseInt(match[2], 10),
		index: match.index,
		length: match[0].length
	});
	if (matches.length === 0) return [];
	const words = [];
	for (let matchIndex = 0; matchIndex < matches.length; matchIndex++) {
		const curr = matches[matchIndex];
		const textStart = curr.index + curr.length;
		const textEnd = matchIndex + 1 < matches.length ? matches[matchIndex + 1].index : rest.length;
		pushCleanWord(words, rest.slice(textStart, textEnd), curr.start, curr.start + curr.dur);
	}
	return words;
};
/**
* 解析网易云音乐 YRC 逐字歌词
* @param text - YRC 文本内容
* @param options - 解析配置选项
* @returns 歌词解析结果
*/
var parseYRC = (text, options = {}) => {
	const { detectBackground = true, extractMetadata = false, cleanKangxi = false, applyOffset = false } = options;
	const content = cleanKangxi ? normalizeKangxi(text) : text;
	const metadata = extractMetadata ? { timingMode: "Word" } : {};
	const lines = [];
	for (const raw of content.split("\n")) {
		const trimmed = raw.trim();
		if (!trimmed) continue;
		const jsonStr = trimmed.replace(/^\[\d+,\d+\]/, "");
		if (jsonStr.startsWith("{\"t\":") || jsonStr.startsWith("{\"c\":")) {
			if (extractMetadata) try {
				const contentList = JSON.parse(jsonStr).c;
				if (Array.isArray(contentList)) for (let idx = 0; idx < contentList.length; idx++) {
					const rawTx = contentList[idx]?.tx?.trim();
					if (!rawTx) continue;
					const halfColonIdx = rawTx.indexOf(":");
					const fullColonIdx = rawTx.indexOf("：");
					const splitIdx = halfColonIdx === -1 ? fullColonIdx : fullColonIdx === -1 ? halfColonIdx : Math.min(halfColonIdx, fullColonIdx);
					let role = "";
					let value = "";
					if (splitIdx > -1) {
						role = rawTx.slice(0, splitIdx).trim();
						value = rawTx.slice(splitIdx + 1).trim();
						if (!value && idx + 1 < contentList.length) {
							value = (contentList[idx + 1]?.tx || "").trim();
							idx++;
						}
					}
					if (role && value) {
						if (/^(作词|作曲|编曲|词|曲|Lyricist|Composer|Arranger)/i.test(role)) {
							if (!metadata.songwriters?.includes(value)) (metadata.songwriters ??= []).push(value);
						} else if (/^(歌手|演唱|原唱|Artist|Vocals)/i.test(role)) {
							if (!metadata.artist?.includes(value)) (metadata.artist ??= []).push(value);
						} else if (/^(制作人|监制|出品|统筹|Producer|Publisher)/i.test(role)) {
							if (!metadata.authors?.includes(value)) (metadata.authors ??= []).push(value);
						} else (metadata.rawProperties ??= {})[role] = [value];
					}
				}
			} catch {}
			continue;
		}
		const metaMatch = META_TAG_RE.exec(trimmed);
		if (metaMatch) {
			if (extractMetadata || applyOffset && metaMatch[1].toLowerCase() === "offset") applyLrcMetaTag(metadata, metaMatch[1], metaMatch[2]);
			continue;
		}
		const header = LINE_HEADER_RE.exec(trimmed);
		if (!header) continue;
		const lineStart = parseInt(header[1], 10);
		const lineDur = parseInt(header[2], 10);
		const words = parseYrcWords(trimmed.slice(header[0].length));
		if (words.length === 0) continue;
		const line = {
			words,
			translatedLyric: "",
			romanLyric: "",
			startTime: lineStart,
			endTime: lineStart + lineDur,
			isBG: detectBackgroundLine(words, detectBackground),
			isDuet: false
		};
		lines.push(line);
		if (!line.isBG) {
			const bg = splitTrailingBackground(line, detectBackground);
			if (bg) lines.push(bg);
		}
	}
	if (applyOffset && metadata.offset) applyTimestampOffset(lines, metadata.offset);
	return {
		lines,
		metadata: extractMetadata ? metadata : {}
	};
};
/** 对齐容差（毫秒） */
var ALIGN_TOLERANCE_MS = 300;
/**
* 根据内容特征检测歌词格式
* @param text - 歌词文本内容
* @returns 检测到的格式
* @default "lrc"
*/
var detectFormat = (text) => {
	const trimmed = text.trimStart();
	if (trimmed.startsWith("[Script Info]") || /^\[V4\+? Styles\]/m.test(text) || /^Dialogue:\s*\d+,\d+:\d{2}:\d{2}(?:\.\d{1,3})?,/m.test(text)) return "ass";
	if (/^(?:\d+\r?\n)?\d{1,2}:\d{2}:\d{2}(?:[,.]\d{1,3})?\s*-->/.test(trimmed)) return "srt";
	if (trimmed.startsWith("<?xml") || trimmed.startsWith("<")) {
		if (/LyricContent="|<QrcInfos|<Lyric_/.test(text)) return "qrc";
		if (trimmed.startsWith("<tt") || /<tt\s/i.test(text)) return "ttml";
	}
	if (/\[\d+,\d+\]\(\d+,\d+,\d+\)/.test(text)) return "yrc";
	if (/\[\d+,\d+\][^[\n]+\(\d+,\d+\)/.test(text)) return "qrc";
	if (/^\[\d\][^[\]]+\(\d+,\d+\)/m.test(text)) return "lys";
	if (/\[id:\$\d+\]/i.test(text) || /<\d+,\d+(?:,\d+)?>/.test(text)) return "krc";
	return "lrc";
};
/**
* 根据指定格式调用对应的解析器解析歌词内容
* @param text - 待解析的歌词文本
* @param format - 歌词格式
* @param options - 解析配置选项
* @returns 解析后的歌词结果对象
*/
var parseContent = (text, format, options = {}) => {
	switch (format) {
		case "ttml": return parseTTML(text, options);
		case "qrc": return parseQRC(text, options);
		case "krc": return parseKRC(text, options);
		case "yrc": return parseYRC(text, options);
		case "lrc": return parseLRC(text, options);
		case "lys": return parseLyS(text, options);
		case "srt": return parseSRT(text, options);
		case "ass": return parseASS(text, options);
	}
};
/**
* 获取单行歌词的所有词拼接纯文本
* @param line - 歌词行对象
* @returns 拼接后的纯文本字符串
*/
var lineText = (line) => line.words.map((word) => word.word).join("").trim();
/**
* 判断歌词行是否具备可用于逐字音译对齐的时间信息
* @param line - 歌词行对象
* @returns 是否具备逐字时间信息
*/
var hasWordTiming$1 = (line) => {
	if (isLineTimed(line)) return false;
	const { words } = line;
	return words.length > 1 || words.length === 1 && words[0].endTime > words[0].startTime;
};
/**
* 将翻译/音译歌词按时间戳对齐到主歌词行
* @param lines - 主歌词行数组（原地修改）
* @param transLines - 已解析的翻译/音译歌词行
* @param field - 写入目标字段名称
* @returns 无返回值（原地修改）
*/
var pairTranslation = (lines, transLines, field) => {
	if (lines.length === 0 || transLines.length === 0) return;
	const assignedMain = /* @__PURE__ */ new Set();
	const assignedTrans = /* @__PURE__ */ new Set();
	const assign = (main, trans) => {
		assignedMain.add(main);
		assignedTrans.add(trans);
		const text = lineText(trans);
		if (isMeaningfulTranslation(text)) main[field] = text;
		if (field === "romanLyric" && hasWordTiming$1(main) && hasWordTiming$1(trans)) alignRomanization(main.words, trans.words);
	};
	const pairGroup = (main, trans) => {
		if (main.length === 0 || trans.length === 0) return;
		main.sort((a, b) => a.startTime - b.startTime);
		trans.sort((a, b) => a.startTime - b.startTime);
		const matched = /* @__PURE__ */ new Set();
		const pending = [];
		let exactIndex = 0;
		for (const item of trans) {
			while (exactIndex < main.length && main[exactIndex].startTime < item.startTime) exactIndex++;
			if (main[exactIndex]?.startTime === item.startTime) {
				const target = main[exactIndex++];
				assign(target, item);
				matched.add(target);
			} else pending.push(item);
		}
		if (pending.length === 0) return;
		const available = main.filter((line) => !matched.has(line));
		if (available.length === 0) return;
		const next = createAvailableIndex(available.length);
		const previous = createAvailableIndex(available.length);
		const lowerBound = (time) => {
			let low = 0;
			let high = available.length;
			while (low < high) {
				const mid = low + high >>> 1;
				if (available[mid].startTime < time) low = mid + 1;
				else high = mid;
			}
			return low;
		};
		for (const item of pending) {
			const low = lowerBound(item.startTime);
			const right = next.find(low);
			const left = available.length - 1 - previous.find(available.length - low);
			const leftDiff = left >= 0 ? item.startTime - available[left].startTime : Infinity;
			const rightDiff = right < available.length ? available[right].startTime - item.startTime : Infinity;
			if (Math.min(leftDiff, rightDiff) > ALIGN_TOLERANCE_MS) continue;
			const nearest = leftDiff <= rightDiff ? left : right;
			const index = next.find(lowerBound(available[nearest].startTime));
			assign(available[index], item);
			next.remove(index);
			previous.remove(available.length - 1 - index);
		}
	};
	const pairGroups = (main, trans, mode) => {
		if (main.length === 0 || trans.length === 0) return;
		const groups = /* @__PURE__ */ new Map();
		for (const [items, field] of [[main, "main"], [trans, "trans"]]) for (const item of items) {
			const key = JSON.stringify([
				mode !== "any" && item.isBG,
				(mode === "voice" || mode === "agent" && !item.agentId) && item.isDuet,
				mode === "agent" ? item.agentId ?? "" : ""
			]);
			let group = groups.get(key);
			if (!group) {
				group = {
					main: [],
					trans: []
				};
				groups.set(key, group);
			}
			group[field].push(item);
		}
		for (const group of groups.values()) pairGroup(group.main, group.trans);
	};
	pairGroups(lines, transLines, "agent");
	for (const mode of [
		"voice",
		"background",
		"any"
	]) {
		if (assignedTrans.size === transLines.length || assignedMain.size === lines.length) return;
		pairGroups(lines.filter((line) => !assignedMain.has(line)), transLines.filter((line) => !assignedTrans.has(line) && !line.agentId), mode);
		pairGroups(lines.filter((line) => !assignedMain.has(line) && !line.agentId), transLines.filter((line) => !assignedTrans.has(line) && !!line.agentId), mode);
	}
};
/** 跳过已消费索引，通过路径压缩避免密集时间戳反复线性扫描，末项为越界哨兵 */
var createAvailableIndex = (length) => {
	const parents = Uint32Array.from({ length: length + 1 }, (_, index) => index);
	const find = (index) => {
		while (parents[index] !== index) {
			parents[index] = parents[parents[index]];
			index = parents[index];
		}
		return index;
	};
	return {
		find,
		remove: (index) => {
			parents[index] = find(index + 1);
		}
	};
};
/**
* 解析歌词主入口函数
* @param input - 歌词输入载荷（纯文本字符串或 LyricInput 载荷对象）
* @param options - 解析配置选项
* @returns 歌词解析结果
*/
var parseLyric = (input, options = {}) => {
	const payload = typeof input === "string" ? { content: input } : input;
	const { format } = options;
	const actualFormat = format ?? payload.format ?? detectFormat(payload.content);
	const deferKangxi = payload.kana && options.cleanKangxi && (actualFormat === "qrc" || actualFormat === "krc");
	const collectKanaOffset = payload.kana && options.applyOffset && [
		"lrc",
		"qrc",
		"krc",
		"yrc",
		"lys"
	].includes(actualFormat);
	const mainResult = parseContent(payload.content, actualFormat, {
		...options,
		...deferKangxi ? { cleanKangxi: false } : {},
		...collectKanaOffset ? { extractMetadata: true } : {}
	});
	const lines = mainResult.lines;
	if (payload.translation) {
		const transFormat = payload.translationFormat ?? detectFormat(payload.translation);
		pairTranslation(lines, parseContent(payload.translation, transFormat, options).lines, "translatedLyric");
	}
	if (payload.romaji) {
		const romajiFormat = payload.romajiFormat ?? detectFormat(payload.romaji);
		pairTranslation(lines, parseContent(payload.romaji, romajiFormat, options).lines, "romanLyric");
	}
	if (payload.kana && !lines.some((line) => line.words.some((word) => word.ruby?.length))) applyKanaToLines(lines, payload.kana, collectKanaOffset ? mainResult.metadata.offset : 0);
	if (deferKangxi) for (const line of lines) for (const word of line.words) word.word = normalizeKangxi(word.word);
	return {
		lines,
		metadata: options.extractMetadata ? mainResult.metadata : {}
	};
};
/**
* 将背景人声文本包裹括号，防止回读与翻译冲突
* @param text - 原始文本
* @returns 括号包裹后的文本
*/
var formatBgText = (text) => {
	const trimmed = text.trim();
	if (trimmed.startsWith("(") && trimmed.endsWith(")") || trimmed.startsWith("（") && trimmed.endsWith("）")) return text;
	return `(${text})`;
};
/**
* 将歌词行序列化为标准逐行 LRC 格式
* @param lines - 歌词行数组
* @returns LRC 格式字符串
*/
var toLRC = (lines, options = {}) => {
	const out = [];
	const formatTime = options.roundTrip ? formatTtmlTime : formatLrcTime;
	for (const line of lines) {
		let text = getLineText(line);
		if (!text) continue;
		if (line.isBG) text = formatBgText(text);
		const ts = `[${formatTime(line.startTime)}]`;
		out.push(`${ts}${text}`);
		appendAuxiliary(out, line, ts, options.roundTrip);
	}
	return out.join("\n");
};
/** 同步辅助行的声部标记，用占位翻译保留只有罗马音时的字段位置 */
var appendAuxiliary = (out, line, ts, roundTrip = false) => {
	const wrap = (text) => roundTrip && line.isBG ? formatBgText(text) : text;
	if (line.translatedLyric || roundTrip && line.romanLyric) out.push(`${ts}${wrap(line.translatedLyric || "//")}`);
	if (line.romanLyric) out.push(`${ts}${wrap(line.romanLyric)}`);
};
/**
* 将歌词行序列化为逐字增强型 LRC 格式
* @param lines - 歌词行数组
* @returns 增强型 LRC 格式字符串
*/
var toEnhancedLRC = (lines, options = {}) => {
	const out = [];
	const formatTime = options.roundTrip ? formatTtmlTime : formatLrcTime;
	for (const line of lines) {
		if (line.words.length === 0) continue;
		const lineTs = `[${formatTime(line.startTime)}]`;
		let body = line.words.map((word, index) => {
			let text = word.word;
			if (options.roundTrip && line.isBG) {
				if (index === 0) text = `(${text}`;
				if (index === line.words.length - 1) text += ")";
			}
			let part = `<${formatTime(word.startTime)}>${text}`;
			if (options.roundTrip && word.endTime > word.startTime && word.endTime !== line.words[index + 1]?.startTime) part += `<${formatTime(word.endTime)}>`;
			return part;
		}).join("");
		if (!body.trim()) continue;
		if (line.isBG && !options.roundTrip) body = formatBgText(body);
		out.push(`${lineTs}${body}`);
		appendAuxiliary(out, line, lineTs, options.roundTrip);
	}
	return out.join("\n");
};
/**
* 转义 XML 特殊字符
* @param text - 原始字符串
* @returns 转义后的 XML 安全字符串
*/
var escapeXml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
/**
* 将单个单词生成为带有时间与属性的 span 节点字符串
* @param word - 歌词单词对象
* @returns span 节点 XML 字符串
*/
var singleWordSpan = (word) => {
	const obsceneAttr = word.obscene ? " amll:obscene=\"true\"" : "";
	const emptyBeatAttr = word.emptyBeat !== void 0 ? ` amll:empty-beat="${word.emptyBeat}"` : "";
	if (word.ruby && word.ruby.length > 0) {
		const rubySpans = word.ruby.map((rubyItem) => `<span tts:ruby="text" begin="${formatTtmlTime(rubyItem.startTime)}" end="${formatTtmlTime(rubyItem.endTime)}">${escapeXml(rubyItem.word)}</span>`).join("");
		return `<span tts:ruby="container"${obsceneAttr}${emptyBeatAttr}><span tts:ruby="base">${escapeXml(word.word)}</span><span tts:ruby="textContainer">${rubySpans}</span></span>`;
	}
	return `<span begin="${formatTtmlTime(word.startTime)}" end="${formatTtmlTime(word.endTime)}"${obsceneAttr}${emptyBeatAttr}>${escapeXml(word.word)}</span>`;
};
/**
* 将歌词行中的所有单词拼接为 span 序列
* @param line - 歌词行对象
* @returns 拼接后的 span 字符串
*/
var wordSpans = (line) => line.words.map(singleWordSpan).join("");
/**
* 生成包含角色的辅助 span 节点（如翻译或音译）
* @param role - 角色标识符（如 x-translation 或 x-roman）
* @param text - 显示文本
* @returns span 节点 XML 字符串
*/
var roleSpan = (role, text) => `      <span ttm:role="${role}">${escapeXml(text)}</span>`;
/**
* 生成背景人声 span 节点
* @param bg - 背景人声歌词行对象
* @returns span 节点 XML 字符串
*/
var bgSpan = (bg) => {
	const agentAttr = bg.agentId ? ` ttm:agent="${escapeXml(bg.agentId)}"` : "";
	const beginAttr = ` begin="${formatTtmlTime(bg.startTime)}"`;
	const endAttr = ` end="${formatTtmlTime(bg.endTime)}"`;
	const childSpans = [];
	childSpans.push(`        ${wordSpans(bg)}`);
	if (bg.translatedLyric) childSpans.push(roleSpan("x-translation", bg.translatedLyric));
	if (bg.romanLyric) childSpans.push(roleSpan("x-roman", bg.romanLyric));
	return `      <span ttm:role="x-bg"${agentAttr}${beginAttr}${endAttr}>\n${childSpans.join("\n")}\n      </span>`;
};
/**
* 将主歌词行及其关联背景音序列化为段落 XML
* @param main - 主歌词行对象
* @param bgs - 背景音歌词行列表
* @returns 段落 XML 字符串
*/
var paragraph = (main, bgs) => {
	const agent = main.isDuet ? " ttm:agent=\"v2\"" : main.agentId ? ` ttm:agent="${escapeXml(main.agentId)}"` : "";
	const key = main.id ? ` itunes:key="${escapeXml(main.id)}"` : "";
	const begin = ` begin="${formatTtmlTime(main.startTime)}"`;
	const end = ` end="${formatTtmlTime(main.endTime)}"`;
	const linesXml = [];
	linesXml.push(`      ${wordSpans(main)}`);
	if (main.translatedLyric) linesXml.push(roleSpan("x-translation", main.translatedLyric));
	if (main.romanLyric) linesXml.push(roleSpan("x-roman", main.romanLyric));
	for (const bg of bgs) linesXml.push(bgSpan(bg));
	return `    <p${key}${agent}${begin}${end}>\n${linesXml.join("\n")}\n    </p>`;
};
/**
* 构建 TTML 头部元数据 XML 片段
* @param metadata - 歌词元数据对象
* @returns 头部 XML 字符串；无元数据时返回空字符串
*/
var buildHeadXml = (metadata) => {
	if (!metadata) return "";
	const metaLines = [];
	if (metadata.agents) for (const [id, agent] of Object.entries(metadata.agents)) {
		const type = agent.type || (id === "v2" ? "group" : "person");
		const nameXml = agent.name ? `\n        <ttm:name type="full">${escapeXml(agent.name)}</ttm:name>\n      ` : "";
		metaLines.push(`      <ttm:agent type="${escapeXml(type)}" xml:id="${escapeXml(agent.id || id)}">${nameXml}</ttm:agent>`);
	}
	if (metadata.songwriters && metadata.songwriters.length > 0) {
		const songwriterNodes = metadata.songwriters.map((writer) => `        <itunes:songwriter>${escapeXml(writer)}</itunes:songwriter>`).join("\n");
		metaLines.push(`      <itunes:songwriters>\n${songwriterNodes}\n      </itunes:songwriters>`);
	}
	const addAmllMeta = (key, value) => {
		metaLines.push(`      <amll:meta key="${escapeXml(key)}" value="${escapeXml(value)}" />`);
	};
	for (const val of metadata.title ?? []) addAmllMeta("musicName", val);
	for (const val of metadata.artist ?? []) addAmllMeta("artists", val);
	for (const val of metadata.album ?? []) addAmllMeta("album", val);
	for (const val of metadata.isrc ?? []) addAmllMeta("isrc", val);
	for (const val of metadata.authorIds ?? []) addAmllMeta("ttmlAuthorGithub", val);
	for (const val of metadata.authorNames ?? []) addAmllMeta("ttmlAuthorGithubLogin", val);
	if (metadata.platformIds) for (const [key, values] of Object.entries(metadata.platformIds)) for (const val of values ?? []) addAmllMeta(key, val);
	if (metadata.rawProperties) for (const [key, values] of Object.entries(metadata.rawProperties)) for (const val of values ?? []) addAmllMeta(key, val);
	if (metaLines.length === 0) return "";
	return `  <head>\n    <metadata>\n${metaLines.join("\n")}\n    </metadata>\n  </head>`;
};
/**
* 将歌词行序列化为标准 TTML XML
* @param input - 歌词行数组或包含元数据的解析结果对象
* @returns TTML XML 字符串
*/
var toTTML = (input) => {
	const lines = Array.isArray(input) ? input : input.lines;
	const metadata = Array.isArray(input) ? void 0 : input.metadata;
	const groups = [];
	for (const line of lines) if (line.isBG && groups.length) groups[groups.length - 1].bg.push(line);
	else groups.push({
		main: line,
		bg: []
	});
	const divBlocks = [];
	let currentPart;
	let currentLines = [];
	/**
	* 将当前累积的段落行刷新为包含歌曲分段的 div 块
	* @returns 无返回值
	*/
	const flushDiv = () => {
		if (currentLines.length === 0) return;
		const partAttr = currentPart ? ` itunes:song-part="${escapeXml(currentPart)}"` : "";
		divBlocks.push(`    <div${partAttr}>\n${currentLines.join("\n")}\n    </div>`);
		currentLines = [];
	};
	for (const group of groups) {
		if (group.main.songPart !== currentPart) {
			flushDiv();
			currentPart = group.main.songPart;
		}
		currentLines.push(`      ${paragraph(group.main, group.bg)}`);
	}
	flushDiv();
	const rootOpen = `<tt xmlns="http://www.w3.org/ns/ttml" xmlns:ttm="http://www.w3.org/ns/ttml#metadata" xmlns:itunes="http://music.apple.com/lyric-ttml-internal" xmlns:tts="http://www.w3.org/ns/ttml#styling" xmlns:amll="http://www.example.com/ns/amll"${metadata?.language ? ` xml:lang="${escapeXml(metadata.language)}"` : ""}${metadata?.timingMode ? ` itunes:timing="${escapeXml(metadata.timingMode)}"` : ""}>`;
	const headXml = buildHeadXml(metadata);
	const parts = ["<?xml version=\"1.0\" encoding=\"utf-8\"?>", rootOpen];
	if (headXml) parts.push(headXml);
	parts.push("  <body>", divBlocks.join("\n"), "  </body>", "</tt>");
	return parts.join("\n");
};
/**
* 歌词比较：判断候选歌词与基准歌词是否为同一版本，并估算时间偏移
* 误拒只会保留基准歌词，误判会显示错误歌词，因此阈值偏严
*/
/** 基准的有效词元少于该值时不足以判断 */
var MIN_BASELINE_TOKENS = 10;
/** 对齐矩阵上限，每格占 1 字节 */
var MAX_ALIGN_CELLS = 16e6;
/** 基准内容被候选覆盖的最低比例，官方歌词常混入制作信息和重复段，不能定得太高 */
var MIN_BASELINE_COVERAGE = .6;
/** 候选内容来自基准的最低比例，基准可能只有部分段落，因此比基准侧宽松 */
var MIN_CANDIDATE_COVERAGE = .4;
/** 计算偏移所需的最少行首对齐点 */
var MIN_ANCHORS = 3;
/** 时间差离散度上限，超过视为不同版本，同版本的行首时间也常有 2 秒左右的抖动 */
var MAX_OFFSET_SPREAD_MS = 3e3;
/** 达到该偏移才需要平移，更小的差异视为时间轴误差 */
var MIN_SHIFT_MS = 1e3;
/** 可平移时的离散度上限，时间差逐渐变化的版本无法靠整体平移对齐 */
var MAX_SHIFT_SPREAD_MS = 1e3;
var ALIGN_DIAGONAL = 0;
var ALIGN_UP = 1;
var ALIGN_LEFT = 2;
/** 语气词，两侧使用同一规则移除 */
var FILLER_TOKENS = /* @__PURE__ */ new Set([
	"啊",
	"嗯",
	"哦",
	"噢",
	"喔",
	"呀",
	"哎",
	"唉",
	"呃",
	"哈",
	"啦",
	"呵",
	"嘿",
	"ah",
	"hey",
	"hmm",
	"huh",
	"la",
	"mm",
	"na",
	"oh",
	"ooh",
	"uh",
	"um",
	"whoa",
	"woo",
	"wow",
	"yeah",
	"yo"
]);
/** 中日韩文字按单字切分，其余文字按词切分，避免拉丁字母级比较造成相似度虚高 */
var CJK_CHAR = "\\p{Script=Han}|\\p{Script=Hiragana}|\\p{Script=Katakana}|\\p{Script=Hangul}";
var TOKEN_RE = new RegExp(`${CJK_CHAR}|(?:(?!${CJK_CHAR})[\\p{L}\\p{M}\\p{N}])+`, "gu");
var APOSTROPHE_RE = /['’`]/g;
/**
* 把主歌词切分为词元，排除背景人声、翻译和元数据
* @param lines - 歌词行列表
* @param options - 比较选项
* @returns 有效行、词元及每个词元所属的行下标
*/
var tokenizeLines = (lines, options) => {
	const contentLines = stripLyricMetadata(lines.filter((line) => !line.isBG), { matchMetadata: options.matchMetadata });
	const tokens = [];
	const tokenLines = [];
	contentLines.forEach((line, lineIndex) => {
		const text = getLineText(line).normalize("NFKC").toLowerCase().replace(APOSTROPHE_RE, "");
		for (const [token] of text.matchAll(TOKEN_RE)) {
			if (FILLER_TOKENS.has(token)) continue;
			tokens.push(token);
			tokenLines.push(lineIndex);
		}
	});
	return {
		contentLines,
		tokens,
		tokenLines
	};
};
/**
* 用最长公共子序列对齐两组词元
* @param baseline - 基准词元
* @param candidate - 候选词元
* @returns 对齐的词元下标对，顺序从后往前
*/
var alignTokens = (baseline, candidate) => {
	const directions = new Uint8Array(baseline.length * candidate.length);
	let previous = new Uint16Array(candidate.length + 1);
	let current = new Uint16Array(candidate.length + 1);
	for (let row = 1; row <= baseline.length; row++) {
		const rowOffset = (row - 1) * candidate.length;
		for (let column = 1; column <= candidate.length; column++) {
			const cell = rowOffset + column - 1;
			if (baseline[row - 1] === candidate[column - 1]) {
				current[column] = previous[column - 1] + 1;
				directions[cell] = ALIGN_DIAGONAL;
			} else if (previous[column] >= current[column - 1]) {
				current[column] = previous[column];
				directions[cell] = ALIGN_UP;
			} else {
				current[column] = current[column - 1];
				directions[cell] = ALIGN_LEFT;
			}
		}
		[previous, current] = [current, previous];
	}
	const pairs = [];
	let row = baseline.length;
	let column = candidate.length;
	while (row > 0 && column > 0) {
		const direction = directions[(row - 1) * candidate.length + column - 1];
		if (direction === ALIGN_DIAGONAL) {
			row--;
			column--;
			pairs.push([row, column]);
		} else if (direction === ALIGN_UP) row--;
		else column--;
	}
	return pairs;
};
/**
* 比较候选歌词与基准歌词
* 只比较主歌词正文；简繁转换等异步处理需由调用方在比较前完成
* @param baseline - 基准歌词行
* @param candidate - 候选歌词行
* @param options - 比较选项，matchMetadata 用于排除歌名歌手行
* @returns 判定结果、双向覆盖率和时间偏移
*/
var compareLyrics = (baseline, candidate, options = {}) => {
	const base = tokenizeLines(baseline, options);
	const other = tokenizeLines(candidate, options);
	if (base.tokens.length < MIN_BASELINE_TOKENS || base.tokens.length * other.tokens.length > MAX_ALIGN_CELLS) return {
		verdict: "unknown",
		baselineCoverage: 0,
		candidateCoverage: 0,
		offsetMs: 0,
		offsetSpreadMs: 0
	};
	const pairs = alignTokens(base.tokens, other.tokens);
	const baselineCoverage = pairs.length / base.tokens.length;
	const candidateCoverage = other.tokens.length > 0 ? pairs.length / other.tokens.length : 0;
	const offsets = [];
	for (const [baseIndex, otherIndex] of pairs) {
		const baseLine = base.tokenLines[baseIndex];
		const otherLine = other.tokenLines[otherIndex];
		if (baseLine === base.tokenLines[baseIndex - 1]) continue;
		if (otherLine === other.tokenLines[otherIndex - 1]) continue;
		offsets.push(other.contentLines[otherLine].startTime - base.contentLines[baseLine].startTime);
	}
	offsets.sort((left, right) => left - right);
	const lastOffset = offsets.length - 1;
	const offsetMs = offsets[Math.floor(offsets.length / 2)] ?? 0;
	const offsetSpreadMs = lastOffset < 0 ? 0 : offsets[Math.floor(lastOffset * .8)] - offsets[Math.floor(lastOffset * .2)];
	let verdict;
	if (baselineCoverage < MIN_BASELINE_COVERAGE || candidateCoverage < MIN_CANDIDATE_COVERAGE) verdict = "different";
	else if (offsets.length < MIN_ANCHORS) verdict = "unknown";
	else if (offsetSpreadMs > MAX_OFFSET_SPREAD_MS) verdict = "different";
	else if (Math.abs(offsetMs) < MIN_SHIFT_MS) verdict = "same";
	else verdict = offsetSpreadMs <= MAX_SHIFT_SPREAD_MS ? "shifted" : "different";
	return {
		verdict,
		baselineCoverage,
		candidateCoverage,
		offsetMs,
		offsetSpreadMs
	};
};
/**
* 判断歌词是否有真实的逐字时间，只有单个片段或片段共用时间的行不算
* @param lines - 歌词行列表
* @returns 是否存在逐字时间
*/
var hasWordTiming = (lines) => lines.some((line) => {
	const timedWords = line.words.filter((word) => word.endTime > word.startTime);
	return timedWords.some((word) => word.startTime !== timedWords[0].startTime);
});
/**
* 计算单词的逐字扫动进度比例
* @param word - 单词时间区间
* @param lineStartTime - 所属行的起始时间（ms）
* @param currentMs - 当前播放毫秒
* @returns 扫动进度比例（0~1）
*/
var getWordSweepProgress = (word, lineStartTime, currentMs) => {
	const wordDuration = Math.abs(word.endTime - word.startTime) || 1;
	const preRoll = Math.min(80, wordDuration * .3);
	const adjustedStart = Math.max(lineStartTime, word.startTime - preRoll);
	const adjustedDuration = Math.max(1, word.endTime - adjustedStart);
	return Math.max(0, Math.min(1, (currentMs - adjustedStart) / adjustedDuration));
};
/**
* 批量转换歌词文本（支持主字、注音、翻译并安全回填）
* @param lines - 原始歌词行数组
* @param transformer - 文本批量转换函数
* @returns 转换后的全新歌词行数组
*/
var transformLyricText = async (lines, transformer) => {
	if (!lines || lines.length === 0) return lines;
	const textsToConvert = [];
	const textPositions = [];
	for (let lIdx = 0; lIdx < lines.length; lIdx++) {
		const line = lines[lIdx];
		if (line.translatedLyric) {
			textsToConvert.push(line.translatedLyric);
			textPositions.push({
				type: "translated",
				lineIndex: lIdx
			});
		}
		if (line.words) for (let wIdx = 0; wIdx < line.words.length; wIdx++) {
			const word = line.words[wIdx];
			if (word.word) {
				textsToConvert.push(word.word);
				textPositions.push({
					type: "word",
					lineIndex: lIdx,
					wordIndex: wIdx
				});
			}
			if (word.ruby) for (let rIdx = 0; rIdx < word.ruby.length; rIdx++) {
				const ruby = word.ruby[rIdx];
				if (ruby.word) {
					textsToConvert.push(ruby.word);
					textPositions.push({
						type: "ruby",
						lineIndex: lIdx,
						wordIndex: wIdx,
						rubyIndex: rIdx
					});
				}
			}
		}
	}
	if (textsToConvert.length === 0) return lines;
	const convertedTexts = await transformer(textsToConvert);
	if (!convertedTexts || convertedTexts.length !== textsToConvert.length) throw new Error("Transformer output length mismatch with input texts");
	const resultLines = lines.map((line) => ({
		...line,
		words: line.words.map((wordItem) => ({
			...wordItem,
			ruby: wordItem.ruby ? wordItem.ruby.map((rubyItem) => ({ ...rubyItem })) : void 0
		}))
	}));
	for (let textIndex = 0; textIndex < convertedTexts.length; textIndex++) {
		const pos = textPositions[textIndex];
		const converted = convertedTexts[textIndex];
		if (pos.type === "translated") resultLines[pos.lineIndex].translatedLyric = converted;
		else if (pos.type === "word") resultLines[pos.lineIndex].words[pos.wordIndex].word = converted;
		else if (pos.type === "ruby") {
			const rubyArr = resultLines[pos.lineIndex].words[pos.wordIndex].ruby;
			if (rubyArr?.[pos.rubyIndex]) rubyArr[pos.rubyIndex].word = converted;
		}
	}
	return resultLines;
};
//#endregion
export { Text as $, isShallow as $n, onServerPrefetch as $t, render as A, watch as An, hasInjectionContext as At, vShow as B, EffectScope as Bn, mergeDefaults as Bt, createSSRApp as C, useModel as Cn, toHandlerKey as Cr, defineSlots as Ct, initDirectivesForSSR as D, useTransitionState as Dn, guardReactiveProps as Dt, hydrate as E, useTemplateRef as En, getTransitionRawChildren as Et, vModelCheckbox as F, withCtx as Fn, initCustomFormatter as Ft, Comment as G, effect as Gn, onBeforeMount as Gt, withModifiers as H, TrackOpTypes as Hn, mergeProps as Ht, vModelDynamic as I, withDefaults as In, inject as It, Fragment as J, getCurrentWatcher as Jn, onDeactivated as Jt, ErrorCodes as K, effectScope as Kn, onBeforeUnmount as Kt, vModelRadio as L, withDirectives as Ln, isMemoSame as Lt, useCssVars as M, watchPostEffect as Mn, hydrateOnInteraction as Mt, useHost as N, watchSyncEffect as Nn, hydrateOnMediaQuery as Nt, nodeOps as O, version as On, h as Ot, useShadowRoot as P, withAsyncContext as Pn, hydrateOnVisible as Pt, Teleport as Q, isRef as Qn, onRenderTriggered as Qt, vModelSelect as R, withMemo as Rn, isRuntimeOnly as Rt, createApp as S, useId as Sn, toDisplayString as Sr, defineProps as St, defineSSRCustomElement as T, useSlots as Tn, getCurrentInstance as Tt, BaseTransition as U, TriggerOpTypes as Un, nextTick as Ut, withKeys as V, ReactiveEffect as Vn, mergeModels as Vt, BaseTransitionPropsValidators as W, customRef as Wn, onActivated as Wt, Static as X, isReactive as Xn, onMounted as Xt, KeepAlive as Y, isProxy as Yn, onErrorCaptured as Yt, Suspense as Z, isReadonly as Zn, onRenderTracked as Zt, toTTML as _, ssrContextKey as _n, camelize as _r, defineComponent as _t, detectFormat as a, pushScopeId as an, readonly as ar, createBaseVNode as at, TransitionGroup as b, transformVNodeArgs as bn, normalizeProps as br, defineModel as bt, getWordSweepProgress as c, renderList as cn, shallowReadonly as cr, createElementBlock as ct, parseLyric as d, resolveDirective as dn, toRaw as dr, createRenderer as dt, onUnmounted as en, markRaw as er, assertNumber as et, pickAdvanceOnEndIndex as f, resolveDynamicComponent as fn, toRef as fr, createSlots as ft, toLRC as g, setTransitionHooks as gn, unref as gr, defineAsyncComponent as gt, toEnhancedLRC as h, setDevtoolsHook as hn, triggerRef as hr, createVNode as ht, compareLyrics as i, provide as in, reactive as ir, computed as it, useCssModule as j, watchEffect as jn, hydrateOnIdle as jt, patchProp as k, warn as kn, handleError as kt, hasWordTiming as l, renderSlot as ln, shallowRef as lr, createHydrationRenderer as lt, stripLyricMetadata as m, setBlockTracking as mn, toValue as mr, createTextVNode as mt, applyTimestampOffset as n, openBlock as nn, onWatcherCleanup as nr, callWithErrorHandling as nt, extractLyricAuthors as o, queuePostFlushCb as on, ref as or, createBlock as ot, pickPrimaryIndex as p, resolveTransitionHooks as pn, toRefs as pr, createStaticVNode as pt, ErrorTypeStrings as q, getCurrentScope as qn, onBeforeUpdate as qt, clampLastLineEnd as r, popScopeId as rn, proxyRefs as rr, cloneVNode as rt, findLyricIndex as s, registerRuntimeCompiler as sn, shallowReactive as sr, createCommentVNode as st, applyLyricLanguages as t, onUpdated as tn, onScopeDispose as tr, callWithAsyncErrorHandling as tt, normalizeLyricLines as u, resolveComponent as un, stop as ur, createPropsRestProxy as ut, transformLyricText as v, ssrUtils as vn, capitalize as vr, defineEmits as vt, defineCustomElement as w, useSSRContext as wn, devtools as wt, VueElement as x, useAttrs as xn, normalizeStyle as xr, defineOptions as xt, Transition as y, toHandlers as yn, normalizeClass as yr, defineExpose as yt, vModelText as z, withScopeId as zn, isVNode as zt };
