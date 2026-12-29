import { r as __toESM } from "./rolldown-runtime-CxzVj0u6.js";
import { t as require_xlsx_min } from "./xlsx-D5oPiWOI.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// node_modules/.pnpm/@vue+shared@3.5.45/node_modules/@vue/shared/dist/shared.esm-bundler.js
/**
* @vue/shared v3.5.45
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
var isArray$1 = Array.isArray;
var isMap = (val) => toTypeString(val) === "[object Map]";
var isSet = (val) => toTypeString(val) === "[object Set]";
var isDate = (val) => toTypeString(val) === "[object Date]";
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
var camelize = /* @__PURE__ */ cacheStringFunction((str) => {
	return str.replace(camelizeRE, (c) => c.slice(1).toUpperCase());
});
var hyphenateRE = /\B([A-Z])/g;
var hyphenate = /* @__PURE__ */ cacheStringFunction((str) => str.replace(hyphenateRE, "-$1").toLowerCase());
var capitalize = /* @__PURE__ */ cacheStringFunction((str) => {
	return str.charAt(0).toUpperCase() + str.slice(1);
});
var toHandlerKey = /* @__PURE__ */ cacheStringFunction((str) => {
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
function normalizeStyle(value) {
	if (isArray$1(value)) {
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
	else if (isArray$1(value)) for (let i = 0; i < value.length; i++) {
		const normalized = normalizeClass(value[i]);
		if (normalized) res += normalized + " ";
	}
	else if (isObject(value)) {
		for (const name in value) if (value[name]) res += name + " ";
	}
	return res.trim();
}
var isSpecialBooleanAttr = /* @__PURE__ */ makeMap(`itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`);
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
	aValidType = isArray$1(a);
	bValidType = isArray$1(b);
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
	return isString(val) ? val : val == null ? "" : isArray$1(val) || isObject(val) && (val.toString === objectToString || !isFunction(val.toString)) ? isRef$1(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val);
};
var replacer = (_key, val) => {
	if (isRef$1(val)) return replacer(_key, val.value);
	else if (isMap(val)) return { [`Map(${val.size})`]: [...val.entries()].reduce((entries, [key, val2], i) => {
		entries[stringifySymbol(key, i) + " =>"] = val2;
		return entries;
	}, {}) };
	else if (isSet(val)) return { [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v)) };
	else if (isSymbol(val)) return stringifySymbol(val);
	else if (isObject(val) && !isArray$1(val) && !isPlainObject(val)) return String(val);
	return val;
};
var stringifySymbol = (v, i = "") => {
	var _a;
	return isSymbol(v) ? `Symbol(${(_a = v.description) != null ? _a : i})` : v;
};
// node_modules/.pnpm/@vue+reactivity@3.5.45/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
/**
* @vue/reactivity v3.5.45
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
function getCurrentScope() {
	return activeEffectScope;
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
		const targetIsArray = isArray$1(target);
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
		return reactiveReadArray(this).concat(...args.map((x) => isArray$1(x) ? reactiveReadArray(x) : x));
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
var builtInSymbols = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol));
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
		const targetIsArray = isArray$1(target);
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
		const isArrayWithIntegerKey = isArray$1(target) && isIntegerKey(key);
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
		track(target, "iterate", isArray$1(target) ? "length" : ITERATE_KEY);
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
function unref(ref2) {
	return /* @__PURE__ */ isRef(ref2) ? ref2.value : ref2;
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
var INITIAL_WATCHER_VALUE = {};
var cleanupMap = /* @__PURE__ */ new WeakMap();
var activeWatcher = void 0;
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
	} else if (isArray$1(source)) {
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
	else if (isArray$1(value)) for (let i = 0; i < value.length; i++) traverse(value[i], depth, seen);
	else if (isSet(value) || isMap(value)) value.forEach((v) => {
		traverse(v, depth, seen);
	});
	else if (isPlainObject(value)) {
		for (const key in value) traverse(value[key], depth, seen);
		for (const key of Object.getOwnPropertySymbols(value)) if (Object.prototype.propertyIsEnumerable.call(value, key)) traverse(value[key], depth, seen);
	}
	return value;
}
// node_modules/.pnpm/@vue+runtime-core@3.5.45/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
/**
* @vue/runtime-core v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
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
			handleError(err, instance, type, void 0, true);
		});
		return res;
	}
	if (isArray$1(fn)) {
		const values = [];
		for (let i = 0; i < fn.length; i++) values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
		return values;
	}
}
function handleError(err, instance, type, throwInDev = true, isAsyncError = false) {
	const contextVNode = instance ? instance.vnode : null;
	const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
	if (instance) {
		let cur = instance.parent;
		const exposedInstance = instance.proxy;
		const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
		while (cur) {
			const errorCapturedHooks = cur.ec;
			if (errorCapturedHooks && !cur.isUnmounted && (!isAsyncError || cur.scope.active)) {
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
function findInsertionIndex$1(id) {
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
		else queue.splice(findInsertionIndex$1(jobId), 0, job);
		job.flags |= 1;
		queueFlush();
	}
}
function queueFlush() {
	if (!currentFlushPromise) currentFlushPromise = resolvedPromise.then(flushJobs);
}
function queuePostFlushCb(cb) {
	if (!isArray$1(cb)) {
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
var currentRenderingInstance = null;
var currentScopeId = null;
function setCurrentRenderingInstance(instance) {
	const prev = currentRenderingInstance;
	currentRenderingInstance = instance;
	currentScopeId = instance && instance.type.__scopeId || null;
	return prev;
}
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
	let hookVNode = vnode;
	if (name === "beforeMount") vnode._mount = vnode;
	else if (name === "beforeUpdate") {
		const mount = prevVNode && prevVNode._mount;
		if (mount) {
			mount._latest = vnode;
			vnode._mount = mount;
		}
	} else if (name === "mounted") {
		const latest = vnode._latest;
		vnode._mount = vnode._latest = void 0;
		if (latest) {
			hookVNode = latest;
			latest._mount = void 0;
		}
	}
	const bindings = hookVNode.dirs;
	const oldBindings = prevVNode && prevVNode.dirs;
	for (let i = 0; i < bindings.length; i++) {
		let binding = bindings[i];
		if (oldBindings) binding.oldValue = oldBindings[i].value;
		else if (name === "mounted" && binding.oldValue !== void 0) binding = extend({}, binding, { oldValue: void 0 });
		let hook = binding.dir[name];
		if (hook) {
			pauseTracking();
			callWithAsyncErrorHandling(hook, instance, 8, [
				vnode.el,
				binding,
				hookVNode,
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
var enterCbKey = /* @__PURE__ */ Symbol("_enterCb");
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
			const enterHooks = resolveTransitionHooks(innerChild, rawProps, state, instance);
			if (innerChild.type !== Comment) setTransitionHooks(innerChild, enterHooks);
			let oldInnerChild = instance.subTree && getInnerChild$1(instance.subTree);
			if (oldInnerChild && oldInnerChild.type !== Comment && !isSameVNodeType(oldInnerChild, innerChild) && getTransitionRoot(instance.subTree)) {
				let leavingHooks = resolveTransitionHooks(oldInnerChild, rawProps, state, instance);
				setTransitionHooks(oldInnerChild, leavingHooks);
				if (mode === "out-in" && innerChild.type !== Comment) {
					state.isLeaving = true;
					leavingHooks.afterLeave = () => {
						state.isLeaving = false;
						if (!(instance.job.flags & 8)) {
							if (instance.effect.flags & 2) {
								const job = () => {
									if (!(instance.job.flags & 8)) instance.update();
								};
								job.i = instance;
								queueJob(job);
							} else instance.update();
						}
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
function resolveTransitionHooks(vnode, props, state, instance) {
	const { appear, mode, persisted = false, onBeforeEnter, onEnter, onAfterEnter, onEnterCancelled, onBeforeLeave, onLeave, onAfterLeave, onLeaveCancelled, onBeforeAppear, onAppear, onAfterAppear, onAppearCancelled } = props;
	const key = String(vnode.key);
	const leavingVNodesCache = getLeavingNodesForType(state, vnode);
	const callHook = (hook, args) => {
		hook && callWithAsyncErrorHandling(hook, instance, 9, args);
	};
	const callAsyncHook = (hook, args) => {
		const done = args[1];
		callHook(hook, args);
		if (isArray$1(hook)) {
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
			el[enterCbKey] = (cancelled) => {
				if (called) return;
				called = true;
				if (cancelled) callHook(cancelHook, [el]);
				else callHook(afterHook, [el]);
				if (hooks.delayedLeave) hooks.delayedLeave();
				el[enterCbKey] = void 0;
			};
			const done = el[enterCbKey].bind(null, false);
			if (hook) callAsyncHook(hook, [el, done]);
			else done();
		},
		leave(el, remove) {
			const key2 = String(vnode.key);
			if (el[enterCbKey]) el[enterCbKey](true);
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
			const cloned = resolveTransitionHooks(vnode2, props, state, instance);
			cloned.afterLeave = () => {
				if (hooks.afterLeave) hooks.afterLeave();
			};
			cloned.delayLeave = (el, earlyRemove, delayedLeave) => {
				if (hooks.delayLeave) hooks.delayLeave(el, earlyRemove, delayedLeave);
				else delayedLeave();
			};
			cloned.delayedLeave = () => {
				if (hooks.delayedLeave) hooks.delayedLeave();
			};
			return cloned;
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
		const suspense = vnode.suspense;
		if (suspense) {
			const branch = suspense.isHydrating ? suspense.pendingBranch : suspense.activeBranch;
			if (branch) setTransitionHooks(branch, hooks.clone(branch));
		} else {
			vnode.ssContent.transition = hooks.clone(vnode.ssContent);
			vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
		}
	} else {
		vnode.transition = hooks;
		if (vnode.type === Fragment && isArray$1(vnode.children)) {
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
		const child = isArray$1(vnode.children) && filterSingleRoot(vnode.children, false);
		return child ? getTransitionRoot(child) : void 0;
	}
	if (vnode.type !== Comment) return vnode;
}
// @__NO_SIDE_EFFECTS__
function defineComponent(options, extraOptions) {
	return isFunction(options) ? /* @__PURE__ */ (() => extend({ name: options.name }, extraOptions, { setup: options }))() : options;
}
function markAsyncBoundary(instance) {
	instance.ids = [
		instance.ids[0] + instance.ids[2]++ + "-",
		0,
		0
	];
}
function isTemplateRefKey(refs, key) {
	let desc;
	return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
}
var pendingSetRefMap = /* @__PURE__ */ new WeakMap();
function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
	if (isArray$1(rawRef)) {
		rawRef.forEach((r, i) => setRef(r, oldRawRef && (isArray$1(oldRawRef) ? oldRawRef[i] : oldRawRef), parentSuspense, vnode, isUnmount));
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
					if (isUnmount) isArray$1(existing) && remove(existing, refValue);
					else if (!isArray$1(existing)) {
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
getGlobalThis().requestIdleCallback;
getGlobalThis().cancelIdleCallback;
var isAsyncWrapper = (i) => !!i.type.__asyncLoader;
var isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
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
	const removal = injectHook("um", () => remove(keepAliveRoot[type], injected), target);
	removal.flags = 16;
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
var NULL_DYNAMIC_COMPONENT = /* @__PURE__ */ Symbol.for("v-ndc");
function resolveDynamicComponent(component) {
	if (isString(component)) return resolveAsset(COMPONENTS, component, false) || component;
	else return component || NULL_DYNAMIC_COMPONENT;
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
	const sourceIsArray = isArray$1(source);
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
function normalizePropsOrEmits(props) {
	return isArray$1(props) ? props.reduce((normalized, p) => (normalized[p] = null, normalized), {}) : props;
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
		if (isArray$1(hook)) hook.forEach((_hook) => register(_hook.bind(publicThis)));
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
	if (isArray$1(expose)) {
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
	if (isArray$1(injectOptions)) injectOptions = normalizeInject(injectOptions);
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
	callWithAsyncErrorHandling(isArray$1(hook) ? hook.map((h) => h.bind(instance.proxy)) : hook.bind(instance.proxy), instance, type);
}
function createWatcher(raw, ctx, publicThis, key) {
	let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
	if (isString(raw)) {
		const handler = ctx[raw];
		if (isFunction(handler)) watch(getter, handler);
	} else if (isFunction(raw)) watch(getter, raw.bind(publicThis));
	else if (isObject(raw)) {
		if (isArray$1(raw)) raw.forEach((r) => createWatcher(r, ctx, publicThis, key));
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
		if (globalMixins.length) globalMixins.forEach((m) => mergeOptions$1(resolved, m, optionMergeStrategies, true));
		mergeOptions$1(resolved, base, optionMergeStrategies);
	}
	if (isObject(base)) cache.set(base, resolved);
	return resolved;
}
function mergeOptions$1(to, from, strats, asMixin = false) {
	const { mixins, extends: extendsOptions } = from;
	if (extendsOptions) mergeOptions$1(to, extendsOptions, strats, true);
	if (mixins) mixins.forEach((m) => mergeOptions$1(to, m, strats, true));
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
	if (isArray$1(raw)) {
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
		if (isArray$1(to) && isArray$1(from)) return [.../* @__PURE__ */ new Set([...to, ...from])];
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
	if (isArray$1(raw)) raw.forEach((key) => normalized[key] = null);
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
	if (isArray$1(raw)) for (let i = 0; i < raw.length; i++) {
		const normalizedKey = camelize(raw[i]);
		if (validatePropName(normalizedKey)) normalized[normalizedKey] = EMPTY_OBJ;
	}
	else if (raw) for (const key in raw) {
		const normalizedKey = camelize(key);
		if (validatePropName(normalizedKey)) {
			const opt = raw[key];
			const prop = normalized[normalizedKey] = isArray$1(opt) || isFunction(opt) ? { type: opt } : extend({}, opt);
			const propType = prop.type;
			let shouldCast = false;
			let shouldCastTrue = true;
			if (isArray$1(propType)) for (let index = 0; index < propType.length; ++index) {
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
var normalizeSlotValue = (value) => isArray$1(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
var normalizeSlot$1 = (key, rawSlot, ctx) => {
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
		if (isFunction(value)) slots[key] = normalizeSlot$1(key, value, ctx);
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
		else if (transition && !transition.persisted) el[deferredEnterKey] = true;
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
					const unresolvedAsyncRoot = locateUnresolvedAsyncRoot(instance);
					if (unresolvedAsyncRoot) {
						if (next) {
							next.el = vnode.el;
							updateComponentPreRender(instance, next, optimized);
						}
						unresolvedAsyncRoot.asyncDep.then(() => {
							const retry = () => {
								if (instance.job.flags & 8) return;
								if (parentSuspense && parentSuspense.pendingBranch) queuePostRenderEffect(retry, parentSuspense);
								else update();
							};
							retry.flags = 48;
							queuePostRenderEffect(retry, parentSuspense);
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
				patch(prevTree, nextTree, hostParentNode(prevTree.el || resolveAsyncComponentPlaceholder(prevTree)), getNextHostNode(prevTree), instance, parentSuspense, namespace);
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
		if (shapeFlag & 256 && parentComponent.ctx.deactivate(vnode)) return;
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
		} else if (subTree) {
			subTree.transition = instance.vnode.transition;
			unmount(subTree, instance, parentSuspense, doRemove);
		}
		if (um) queuePostRenderEffect(um, parentSuspense);
		const markUnmounted = () => {
			instance.isUnmounted = true;
		};
		markUnmounted.flags = 16;
		queuePostRenderEffect(markUnmounted, parentSuspense);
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
	if (isArray$1(ch1) && isArray$1(ch2)) for (let i = 0; i < ch1.length; i++) {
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
function locateUnresolvedAsyncRoot(instance) {
	const subComponent = instance.subTree.component;
	if (subComponent) {
		if (subComponent.asyncDep && !subComponent.asyncResolved) return subComponent;
		else return locateUnresolvedAsyncRoot(subComponent);
	}
}
function invalidateMount(hooks) {
	if (hooks) for (let i = 0; i < hooks.length; i++) hooks[i].flags |= 8;
}
function resolveAsyncComponentPlaceholder(anchorVnode) {
	if (anchorVnode.placeholder) return anchorVnode.placeholder;
	const instance = anchorVnode.component;
	if (instance) return resolveAsyncComponentPlaceholder(instance.subTree);
	const suspense = anchorVnode.suspense;
	if (suspense && suspense.activeBranch) return resolveAsyncComponentPlaceholder(suspense.activeBranch);
	return null;
}
var isSuspense = (type) => type.__isSuspense;
var deferredEnterKey = /* @__PURE__ */ Symbol("_deferredEnter");
function queueEffectWithSuspense(fn, suspense) {
	if (suspense && suspense.pendingBranch) {
		if (isArray$1(fn)) suspense.effects.push(...fn);
		else suspense.effects.push(fn);
	} else queuePostFlushCb(fn);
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
			if (/* @__PURE__ */ isProxy(style) && !isArray$1(style)) style = extend({}, style);
			props.style = normalizeStyle(style);
		}
	}
	const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
	return createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, isBlockNode, true);
}
function guardReactiveProps(props) {
	if (!props) return null;
	if (/* @__PURE__ */ isProxy(props)) return extend({}, props);
	return isInternalObject(props) ? extend({}, props[rawAttrsKey] || props) : props;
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
		ref: extraProps && extraProps.ref ? mergeRef && ref ? isArray$1(ref) ? ref.concat(normalizeRef(extraProps)) : [ref, normalizeRef(extraProps)] : normalizeRef(extraProps) : ref,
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
	else if (isArray$1(child)) return createVNode(Fragment, null, child.slice());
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
	else if (isArray$1(children)) type = 16;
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
			if (incoming && existing !== incoming && !(isArray$1(existing) && existing.includes(incoming))) ret[key] = existing ? [].concat(existing, incoming) : incoming;
			else if (incoming == null && existing == null && !isModelListener(key)) ret[key] = incoming;
		} else if (key !== "") ret[key] = toMerge[key];
	}
	return ret;
}
function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
	callWithAsyncErrorHandling(hook, instance, 7, [vnode, prevVNode]);
}
var emptyAppContext = /* @__PURE__ */ createAppContext();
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
				handleError(e, instance, 0, void 0, true);
				instance.ssrRender = (_, push) => push("<!---->");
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
function finishComponentSetup(instance, isSSR, skipOptions) {
	const Component = instance.type;
	if (!instance.render) instance.render = Component.render || NOOP;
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
var rawAttrsKey = /* @__PURE__ */ Symbol();
var attrsProxyHandlers = { get(target, key) {
	track(target, "get", "");
	return key === rawAttrsKey ? target : target[key];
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
			if (isObject(propsOrChildren) && !isArray$1(propsOrChildren)) {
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
var version = "3.5.45";
// node_modules/.pnpm/@vue+runtime-dom@3.5.45/node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
/**
* @vue/runtime-dom v3.5.45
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
	if (isArray$1(hook)) hook.forEach((h2) => h2(...args));
	else if (hook) hook(...args);
};
var hasExplicitCallback = (hook) => {
	return hook ? isArray$1(hook) ? hook.some((h2) => h2.length > 1) : hook.length > 1 : false;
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
var CSS_VAR_TEXT = /* @__PURE__ */ Symbol("");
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
	if (isArray$1(val)) val.forEach((v) => setStyle(style, name, v));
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
		if (isArray$1(value)) {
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
var getModelAssigner = (vnode) => {
	const fn = vnode.props["onUpdate:modelValue"] || false;
	return isArray$1(fn) ? (value) => invokeArrayFns(fn, value) : fn;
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
			if (isArray$1(modelValue)) {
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
	if (isArray$1(value)) checked = looseIndexOf(value, vnode.props.value) > -1;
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
			const pending = el._pendingValue = [multiple, multiple ? isArray$1(assignedValue) ? selectedVal.slice() : selectedVal : assignedValue];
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
	mounted(el, { value, modifiers: { number } }) {
		setSelected(el, value, number);
	},
	beforeUpdate(el, { value }, vnode) {
		el._modelValue = value;
		el[assignKey] = getModelAssigner(vnode);
	},
	updated(el, { value, modifiers: { number } }) {
		const pending = el._pendingValue;
		el._pendingValue = void 0;
		if (!pending || pending[0] !== el.multiple || !isSameSelectValue(value, pending[1], pending[0])) setSelected(el, value, number);
	}
};
function isSameSelectValue(value, assignedValue, multiple) {
	if (!multiple) return looseEqual(value, assignedValue);
	if (isArray$1(value)) return looseEqual(value, assignedValue);
	if (isSet(value)) {
		if (value.size !== assignedValue.length) return false;
		for (const item of assignedValue) if (!value.has(item)) return false;
		return true;
	}
	return false;
}
function setSelected(el, value, number = false) {
	const isMultiple = el.multiple;
	const isArrayValue = isArray$1(value);
	if (isMultiple && !isArrayValue && !isSet(value)) return;
	for (let i = 0, l = el.options.length; i < l; i++) {
		const option = el.options[i];
		const optionValue = getValue(option);
		if (isMultiple) {
			if (isArrayValue) {
				const optionType = typeof optionValue;
				if (optionType === "string" || optionType === "number") option.selected = value.some((v) => String(v) === String(optionValue));
				else option.selected = looseIndexOf(value, optionValue) > -1;
			} else option.selected = value.has(optionValue) || number && typeof optionValue === "string" && value.has(looseToNumber(optionValue));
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
var rendererOptions = /* @__PURE__ */ extend({ patchProp }, nodeOps);
var renderer;
function ensureRenderer() {
	return renderer || (renderer = createRenderer(rendererOptions));
}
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
function resolveRootNamespace(container) {
	if (container instanceof SVGElement) return "svg";
	if (typeof MathMLElement === "function" && container instanceof MathMLElement) return "mathml";
}
function normalizeContainer(container) {
	if (isString(container)) return document.querySelector(container);
	return container;
}
// node_modules/.pnpm/vue-router@5.5.1_@vue+compiler-sfc@3.5.45_rolldown@1.2.19_vite@8.3.8_vue@3.5.45/node_modules/vue-router/dist/useApi-SF8tY_yo.js
/*!
* vue-router v5.5.1
* (c) 2026 Eduardo San Martin Morote
* @license MIT
*/
/**
* Checks if a path is absolute, meaning it starts with a `/`.
*
* @param path - path to check
*
* @internal
*/
var isAbsolutePath = (path) => path.startsWith("/");
/**
* Allows differentiating lazy components from functional components and vue-class-component
* @internal
*
* @param component
*/
function isRouteComponent(component) {
	return typeof component === "object" || "displayName" in component || "props" in component || "__vccOpts" in component;
}
function isESModule(obj) {
	return obj.__esModule || obj[Symbol.toStringTag] === "Module" || obj.default && isRouteComponent(obj.default);
}
var assign = Object.assign;
function applyToParams(fn, params) {
	const newParams = {};
	for (const key in params) {
		const value = params[key];
		newParams[key] = isArray(value) ? value.map(fn) : fn(value);
	}
	return newParams;
}
var noop = () => {};
/**
* Typesafe alternative to Array.isArray
* https://github.com/microsoft/TypeScript/pull/48228
*
* @internal
*/
var isArray = Array.isArray;
function mergeOptions(defaults, partialOptions) {
	const options = {};
	for (const key in defaults) options[key] = key in partialOptions ? partialOptions[key] : defaults[key];
	return options;
}
var NavigationFailureSymbol = Symbol("");
/**
* Creates a typed NavigationFailure object.
* @internal
* @param type - NavigationFailureType
* @param params - { from, to }
*/
function createRouterError(type, params) {
	return assign(/* @__PURE__ */ new Error(), {
		type,
		[NavigationFailureSymbol]: true
	}, params);
}
function isNavigationFailure(error, type) {
	return error instanceof Error && NavigationFailureSymbol in error && (type == null || !!(error.type & type));
}
/**
* RouteRecord being rendered by the closest ancestor Router View. Used for
* `onBeforeRouteUpdate` and `onBeforeRouteLeave`. rvlm stands for Router View
* Location Matched
*
* @internal
*/
var matchedRouteKey = Symbol("");
/**
* Allows overriding the router view depth to control which component in
* `matched` is rendered. rvd stands for Router View Depth
*
* @internal
*/
var viewDepthKey = Symbol("");
/**
* Allows overriding the router instance returned by `useRouter` in tests. r
* stands for router
*
* @internal
*/
var routerKey = Symbol("");
/**
* Allows overriding the current route returned by `useRoute` in tests. rl
* stands for route location
*
* @internal
*/
var routeLocationKey = Symbol("");
/**
* Allows overriding the current route used by router-view. Internally this is
* used when the `route` prop is passed.
*
* @internal
*/
var routerViewLocationKey = Symbol("");
/**
* Callbacks called by the closest ancestor router-view once it displays a new
* route. Used by `onRouteRendered()`.
*
* @internal
*/
var routerViewOnRouteRenderedKey = Symbol("");
/**
* Returns the router instance. Equivalent to using `$router` inside
* templates.
*/
function useRouter() {
	return inject(routerKey);
}
/**
* Returns the current route location. Equivalent to using `$route` inside
* templates. Inside a `<RouterView>` with a `route` prop, returns that route
* instead.
*/
function useRoute(_name) {
	return inject(routeLocationKey);
}
// node_modules/.pnpm/vue-router@5.5.1_@vue+compiler-sfc@3.5.45_rolldown@1.2.19_vite@8.3.8_vue@3.5.45/node_modules/vue-router/dist/devtools-RytpElE1.js
/*!
* vue-router v5.5.1
* (c) 2026 Eduardo San Martin Morote
* @license MIT
*/
var isBrowser = typeof document !== "undefined";
/**
* Encoding Rules (␣ = Space)
* - Path: ␣ " < > # ? { }
* - Query: ␣ " < > # & =
* - Hash: ␣ " < > `
*
* On top of that, the RFC3986 (https://tools.ietf.org/html/rfc3986#section-2.2)
* defines some extra characters to be encoded. Most browsers do not encode them
* in encodeURI https://github.com/whatwg/url/issues/369, so it may be safer to
* also encode `!'()*`. Leaving un-encoded only ASCII alphanumeric(`a-zA-Z0-9`)
* plus `-._~`. This extra safety should be applied to query by patching the
* string returned by encodeURIComponent encodeURI also encodes `[\]^`. `\`
* should be encoded to avoid ambiguity. Browsers (IE, FF, C) transform a `\`
* into a `/` if directly typed in. The _backtick_ (`````) should also be
* encoded everywhere because some browsers like FF encode it when directly
* written while others don't. Safari and IE don't encode ``"<>{}``` in hash.
*/
/**
* NOTE: `replaceAll()` is not faster than `replace()` with a global RegExp.
* Benchmarks do not show a clear benefit for these simple replacements:
* https://github.com/mathiasbynens/string-prototype-replace-regexp-benchmark
*/
var HASH_RE = /#/g;
var AMPERSAND_RE = /&/g;
var SLASH_RE = /\//g;
var EQUAL_RE = /=/g;
var IM_RE = /\?/g;
var PLUS_RE = /\+/g;
/**
* NOTE: It's not clear to me if we should encode the + symbol in queries, it
* seems to be less flexible than not doing so and I can't find out the legacy
* systems requiring this for regular requests like text/html. In the standard,
* the encoding of the plus character is only mentioned for
* application/x-www-form-urlencoded
* (https://url.spec.whatwg.org/#urlencoded-parsing) and most browsers seems lo
* leave the plus character as is in queries. To be more flexible, we allow the
* plus character on the query, but it can also be manually encoded by the user.
*
* Resources:
* - https://url.spec.whatwg.org/#urlencoded-parsing
* - https://stackoverflow.com/questions/1634271/url-encoding-the-space-character-or-20
*/
var ENC_BRACKET_OPEN_RE = /%5B/g;
var ENC_BRACKET_CLOSE_RE = /%5D/g;
var ENC_CARET_RE = /%5E/g;
var ENC_BACKTICK_RE = /%60/g;
var ENC_CURLY_OPEN_RE = /%7B/g;
var ENC_PIPE_RE = /%7C/g;
var ENC_CURLY_CLOSE_RE = /%7D/g;
var ENC_SPACE_RE = /%20/g;
/**
* Encode characters that need to be encoded on the path, search and hash
* sections of the URL.
*
* @internal
* @param text - string to encode
* @returns encoded string
*/
function commonEncode(text) {
	return text == null ? "" : encodeURI("" + text).replace(ENC_PIPE_RE, "|").replace(ENC_BRACKET_OPEN_RE, "[").replace(ENC_BRACKET_CLOSE_RE, "]");
}
/**
* Encode characters that need to be encoded on the hash section of the URL.
*
* @param text - string to encode
* @returns encoded string
*/
function encodeHash(text) {
	return commonEncode(text).replace(ENC_CURLY_OPEN_RE, "{").replace(ENC_CURLY_CLOSE_RE, "}").replace(ENC_CARET_RE, "^");
}
/**
* Encode characters that need to be encoded query values on the query
* section of the URL.
*
* @param text - string to encode
* @returns encoded string
*/
function encodeQueryValue(text) {
	return commonEncode(text).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CURLY_OPEN_RE, "{").replace(ENC_CURLY_CLOSE_RE, "}").replace(ENC_CARET_RE, "^");
}
/**
* Like `encodeQueryValue` but also encodes the `=` character.
*
* @param text - string to encode
*/
function encodeQueryKey(text) {
	return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
/**
* Encode characters that need to be encoded on the path section of the URL.
*
* @param text - string to encode
* @returns encoded string
*/
function encodePath(text) {
	return commonEncode(text).replace(HASH_RE, "%23").replace(IM_RE, "%3F");
}
/**
* Encode characters that need to be encoded on the path section of the URL as a
* param. This function encodes everything {@link encodePath} does plus the
* slash (`/`) character. If `text` is `null` or `undefined`, returns an empty
* string instead.
*
* @param text - string to encode
* @returns encoded string
*/
function encodeParam(text) {
	return encodePath(text).replace(SLASH_RE, "%2F");
}
function decode(text) {
	if (text == null) return null;
	try {
		return decodeURIComponent("" + text);
	} catch {}
	return "" + text;
}
var TRAILING_SLASH_RE = /\/$/;
var removeTrailingSlash = (path) => path.replace(TRAILING_SLASH_RE, "");
/**
* Transforms a URI into a normalized history location
*
* @param parseQuery
* @param location - URI to normalize
* @param currentLocation - current absolute location. Allows resolving relative
* paths. Must start with `/`. Defaults to `/`
* @returns a normalized history location
*/
function parseURL(parseQuery, location, currentLocation = "/") {
	let path, query = {}, searchString = "", hash = "";
	const hashPos = location.indexOf("#");
	let searchPos = location.indexOf("?");
	searchPos = hashPos >= 0 && searchPos > hashPos ? -1 : searchPos;
	if (searchPos >= 0) {
		path = location.slice(0, searchPos);
		searchString = location.slice(searchPos, hashPos > 0 ? hashPos : location.length);
		query = parseQuery(searchString.slice(1));
	}
	if (hashPos >= 0) {
		path = path || location.slice(0, hashPos);
		hash = location.slice(hashPos, location.length);
	}
	path = resolveRelativePath(path != null ? path : location, currentLocation);
	return {
		fullPath: path + searchString + hash,
		path,
		query,
		hash: decode(hash)
	};
}
/**
* Stringifies a URL object
*
* @param stringifyQuery
* @param location
*/
function stringifyURL(stringifyQuery, location) {
	const query = location.query ? stringifyQuery(location.query) : "";
	return location.path + (query && "?") + query + (location.hash || "");
}
/**
* Strips off the base from the beginning of a location.pathname in a non-case-sensitive way.
*
* @param pathname - location.pathname
* @param base - base to strip off
*/
function stripBase(pathname, base) {
	if (!base || !pathname.toLowerCase().startsWith(base.toLowerCase())) return pathname;
	return pathname.slice(base.length) || "/";
}
/**
* Checks if two RouteLocation are equal. This means that both locations are
* pointing towards the same {@link RouteRecord} and that all `params`, `query`
* parameters and `hash` are the same
*
* @param stringifyQuery - A function that takes a query object of type LocationQueryRaw and returns a string representation of it.
* @param a - first {@link RouteLocation}
* @param b - second {@link RouteLocation}
*/
function isSameRouteLocation(stringifyQuery, a, b) {
	const aLastIndex = a.matched.length - 1;
	const bLastIndex = b.matched.length - 1;
	return aLastIndex > -1 && aLastIndex === bLastIndex && isSameRouteRecord(a.matched[aLastIndex], b.matched[bLastIndex]) && isSameRouteLocationParams(a.params, b.params) && stringifyQuery(a.query) === stringifyQuery(b.query) && a.hash === b.hash;
}
/**
* Check if two `RouteRecords` are equal. Takes into account aliases: they are
* considered equal to the `RouteRecord` they are aliasing.
*
* @param a - first {@link RouteRecord}
* @param b - second {@link RouteRecord}
*/
function isSameRouteRecord(a, b) {
	return (a.aliasOf || a) === (b.aliasOf || b);
}
function isSameRouteLocationParams(a, b) {
	if (Object.keys(a).length !== Object.keys(b).length) return false;
	for (var key in a) if (!isSameRouteLocationParamsValue(a[key], b[key])) return false;
	return true;
}
function isSameRouteLocationParamsValue(a, b) {
	return isArray(a) ? isEquivalentArray(a, b) : isArray(b) ? isEquivalentArray(b, a) : (a && a.valueOf()) === (b && b.valueOf());
}
/**
* Check if two arrays are the same or if an array with one single entry is the
* same as another primitive value. Used to check query and parameters
*
* @param a - array of values
* @param b - array of values or a single value
*/
function isEquivalentArray(a, b) {
	return isArray(b) ? a.length === b.length && a.every((value, i) => value === b[i]) : a.length === 1 && a[0] === b;
}
/**
* Resolves a relative path that starts with `.`.
*
* @param to - path location we are resolving
* @param from - currentLocation.path, should start with `/`
*/
function resolveRelativePath(to, from) {
	if (isAbsolutePath(to)) return to;
	if (!to) return from;
	const fromSegments = from.split("/");
	const toSegments = to.split("/");
	const lastToSegment = toSegments[toSegments.length - 1];
	if (lastToSegment === ".." || lastToSegment === ".") toSegments.push("");
	let position = fromSegments.length - 1;
	let toPosition;
	let segment;
	for (toPosition = 0; toPosition < toSegments.length; toPosition++) {
		segment = toSegments[toPosition];
		if (segment === ".") continue;
		if (segment === "..") {
			if (position > 1) position--;
		} else break;
	}
	return fromSegments.slice(0, position).join("/") + "/" + toSegments.slice(toPosition).join("/");
}
/**
* Initial route location where the router is. Can be used in navigation guards
* to differentiate the initial navigation.
*
* @example
* ```js
* import { START_LOCATION } from 'vue-router'
*
* router.beforeEach((to, from) => {
*   if (from === START_LOCATION) {
*     // initial navigation
*   }
* })
* ```
*/
var START_LOCATION_NORMALIZED = {
	path: "/",
	name: void 0,
	params: {},
	query: {},
	hash: "",
	fullPath: "/",
	matched: [],
	meta: {},
	redirectedFrom: void 0
};
/**
* Creates the reactive route returned by `useRoute()` from a route ref.
*
* @internal
*/
function createReactiveRoute(routeRef) {
	const route = {};
	for (const key in START_LOCATION_NORMALIZED) Object.defineProperty(route, key, {
		get: () => routeRef.value[key],
		enumerable: true
	});
	return /* @__PURE__ */ shallowReactive(route);
}
/**
* Normalizes a base by removing any trailing slash and reading the base tag if
* present.
*
* @param base - base to normalize
*/
function normalizeBase(base) {
	if (!base) {
		if (isBrowser) {
			const baseEl = document.querySelector("base");
			base = baseEl && baseEl.getAttribute("href") || "/";
			base = base.replace(/^\w+:\/\/[^/]+/, "");
		} else base = "/";
	}
	if (base[0] !== "/" && base[0] !== "#") base = "/" + base;
	return removeTrailingSlash(base);
}
var BEFORE_HASH_RE = /^[^#]+#/;
function createHref(base, location) {
	return base.replace(BEFORE_HASH_RE, "#") + location;
}
function getElementPosition(el, offset) {
	const docRect = document.documentElement.getBoundingClientRect();
	const elRect = el.getBoundingClientRect();
	return {
		behavior: offset.behavior,
		left: elRect.left - docRect.left - (offset.left || 0),
		top: elRect.top - docRect.top - (offset.top || 0)
	};
}
function scrollToPosition(position) {
	let scrollToOptions;
	if ("el" in position) {
		const positionEl = position.el;
		const isIdSelector = typeof positionEl === "string" && positionEl.startsWith("#");
		const el = typeof positionEl === "string" ? isIdSelector ? document.getElementById(positionEl.slice(1)) : document.querySelector(positionEl) : positionEl;
		if (!el) return;
		scrollToOptions = getElementPosition(el, position);
	} else scrollToOptions = position;
	if ("scrollBehavior" in document.documentElement.style) window.scrollTo(scrollToOptions);
	else window.scrollTo(scrollToOptions.left != null ? scrollToOptions.left : window.scrollX, scrollToOptions.top != null ? scrollToOptions.top : window.scrollY);
}
/**
* Key of the scroll positions saved in `sessionStorage`. They persist across
* reloads and documents of the same tab.
*/
var SCROLL_KEY = "vue-router:scroll";
function readScrollPositions() {
	try {
		return assign({}, JSON.parse(sessionStorage[SCROLL_KEY]));
	} catch {
		return {};
	}
}
var scrollPositions = /*#__PURE__*/ readScrollPositions();
function persistScrollPositions() {
	try {
		sessionStorage[SCROLL_KEY] = JSON.stringify(scrollPositions);
	} catch {}
}
function getScrollKey(path, delta) {
	return (history.state ? history.state.position - delta : -1) + path;
}
/**
* Saves the position of the entry `delta` steps before the current one.
*/
function saveScrollPosition(path, delta = 0) {
	if (history.scrollRestoration === "manual") {
		scrollPositions[getScrollKey(path, delta)] = {
			left: window.scrollX,
			top: window.scrollY
		};
		persistScrollPositions();
	}
}
/**
* Consumes the saved position of the current entry.
*/
function getSavedScrollPosition(path) {
	const key = getScrollKey(path, 0);
	const scroll = scrollPositions[key];
	delete scrollPositions[key];
	persistScrollPositions();
	return scroll;
}
function invalidateScrollPositions(position, replace = false) {
	for (const key in scrollPositions) {
		const entryPosition = parseInt(key, 10);
		if (entryPosition === position || !replace && entryPosition > position) delete scrollPositions[key];
	}
	persistScrollPositions();
}
/**
* ScrollBehavior instance used by the router to compute and restore the scroll
* position when navigating.
*/
function isRouteLocation(route) {
	return typeof route === "string" || route && typeof route === "object";
}
function isRouteName(name) {
	return typeof name === "string" || typeof name === "symbol";
}
/**
* Transforms a queryString into a {@link LocationQuery} object. Accept both, a
* version with the leading `?` and without Should work as URLSearchParams

* @internal
*
* @param search - search string to parse
* @returns a query object
*/
function parseQuery(search) {
	const query = {};
	if (search === "" || search === "?") return query;
	const searchParams = (search[0] === "?" ? search.slice(1) : search).split("&");
	for (let i = 0; i < searchParams.length; ++i) {
		const searchParam = searchParams[i].replace(PLUS_RE, " ");
		const eqPos = searchParam.indexOf("=");
		const key = decode(eqPos < 0 ? searchParam : searchParam.slice(0, eqPos));
		const value = eqPos < 0 ? null : decode(searchParam.slice(eqPos + 1));
		if (key in query) {
			let currentValue = query[key];
			if (!isArray(currentValue)) currentValue = query[key] = [currentValue];
			currentValue.push(value);
		} else query[key] = value;
	}
	return query;
}
/**
* Stringifies a {@link LocationQueryRaw} object. Like `URLSearchParams`, it
* doesn't prepend a `?`
*
* @internal
*
* @param query - query object to stringify
* @returns string version of the query without the leading `?`
*/
function stringifyQuery(query) {
	let search = "";
	for (let key in query) {
		const value = query[key];
		key = encodeQueryKey(key);
		if (value == null) {
			if (value !== void 0) search += (search.length ? "&" : "") + key;
			continue;
		}
		(isArray(value) ? value.map((v) => v && encodeQueryValue(v)) : [value && encodeQueryValue(value)]).forEach((value) => {
			if (value !== void 0) {
				search += (search.length ? "&" : "") + key;
				if (value != null) search += "=" + value;
			}
		});
	}
	return search;
}
/**
* Transforms a {@link LocationQueryRaw} into a {@link LocationQuery} by casting
* numbers into strings, removing keys with an undefined value and replacing
* undefined with null in arrays
*
* @param query - query object to normalize
* @returns a normalized query object
*/
function normalizeQuery(query) {
	const normalizedQuery = {};
	for (const key in query) {
		const value = query[key];
		if (value !== void 0) normalizedQuery[key] = isArray(value) ? value.map((v) => v == null ? null : "" + v) : value == null ? value : "" + value;
	}
	return normalizedQuery;
}
/**
* Create a list of callbacks that can be reset. Used to create before and after navigation guards list
*/
function useCallbacks() {
	let handlers = [];
	function add(handler) {
		handlers.push(handler);
		return () => {
			const i = handlers.indexOf(handler);
			if (i > -1) handlers.splice(i, 1);
		};
	}
	function reset() {
		handlers = [];
	}
	return {
		add,
		list: () => handlers.slice(),
		reset
	};
}
function guardToPromiseFn(guard, to, from, record, name, runWithContext = (fn) => fn()) {
	const enterCallbackArray = record && (record.enterCallbacks[name] = record.enterCallbacks[name] || []);
	return () => new Promise((resolve, reject) => {
		const next = (valid) => {
			if (valid === false) reject(createRouterError(4, {
				from,
				to
			}));
			else if (valid instanceof Error) reject(valid);
			else if (isRouteLocation(valid)) reject(createRouterError(2, {
				from: to,
				to: valid
			}));
			else {
				if (enterCallbackArray && record.enterCallbacks[name] === enterCallbackArray && typeof valid === "function") enterCallbackArray.push(valid);
				resolve();
			}
		};
		const guardReturn = runWithContext(() => guard.call(record && record.instances[name], to, from, next));
		let guardCall = Promise.resolve(guardReturn);
		if (guard.length < 3) guardCall = guardCall.then(next);
		guardCall.catch((err) => reject(err));
	});
}
function extractComponentsGuards(matched, guardType, to, from, runWithContext = (fn) => fn()) {
	const guards = [];
	for (const record of matched) for (const name in record.components) {
		let rawComponent = record.components[name];
		if (guardType !== "beforeRouteEnter" && !record.instances[name]) continue;
		if (isRouteComponent(rawComponent)) {
			const guard = (rawComponent.__vccOpts || rawComponent)[guardType];
			guard && guards.push(guardToPromiseFn(guard, to, from, record, name, runWithContext));
		} else {
			let componentPromise = rawComponent();
			guards.push(() => componentPromise.then((resolved) => {
				if (!resolved) throw new Error(`Couldn't resolve component "${name}" at "${record.path}"`);
				const resolvedComponent = isESModule(resolved) ? resolved.default : resolved;
				record.mods[name] = resolved;
				record.components[name] = resolvedComponent;
				const guard = (resolvedComponent.__vccOpts || resolvedComponent)[guardType];
				return guard && guardToPromiseFn(guard, to, from, record, name, runWithContext)();
			}));
		}
	}
	return guards;
}
/**
* Split the leaving, updating, and entering records.
* @internal
*
* @param  to - Location we are navigating to
* @param from - Location we are navigating from
*/
function extractChangingRecords(to, from) {
	const leavingRecords = [];
	const updatingRecords = [];
	const enteringRecords = [];
	const len = Math.max(from.matched.length, to.matched.length);
	for (let i = 0; i < len; i++) {
		const recordFrom = from.matched[i];
		if (recordFrom) {
			if (to.matched.find((record) => isSameRouteRecord(record, recordFrom))) updatingRecords.push(recordFrom);
			else leavingRecords.push(recordFrom);
		}
		const recordTo = to.matched[i];
		if (recordTo) {
			if (!from.matched.find((record) => isSameRouteRecord(record, recordTo))) enteringRecords.push(recordTo);
		}
	}
	return [
		leavingRecords,
		updatingRecords,
		enteringRecords
	];
}
/**
* Returns the internal behavior of a {@link RouterLink} without the rendering part.
*
* @param props - a `to` location and an optional `replace` flag
*/
function useLink(props) {
	const router = inject(routerKey);
	const currentRoute = inject(routeLocationKey);
	const route = computed(() => {
		const to = unref(props.to);
		return router.resolve(to);
	});
	const activeRecordIndex = computed(() => {
		const { matched } = route.value;
		const { length } = matched;
		const routeMatched = matched[length - 1];
		const currentMatched = currentRoute.matched;
		if (!routeMatched || !currentMatched.length) return -1;
		const index = currentMatched.findIndex(isSameRouteRecord.bind(null, routeMatched));
		if (index > -1) return index;
		const parentRecordPath = getOriginalPath(matched[length - 2]);
		return length > 1 && getOriginalPath(routeMatched) === parentRecordPath && currentMatched[currentMatched.length - 1].path !== parentRecordPath ? currentMatched.findIndex(isSameRouteRecord.bind(null, matched[length - 2])) : index;
	});
	const isActive = computed(() => activeRecordIndex.value > -1 && includesParams(currentRoute.params, route.value.params));
	const isExactActive = computed(() => activeRecordIndex.value > -1 && activeRecordIndex.value === currentRoute.matched.length - 1 && isSameRouteLocationParams(currentRoute.params, route.value.params));
	function navigate(e = {}) {
		if (guardEvent(e)) {
			const p = router[unref(props.replace) ? "replace" : "push"](unref(props.to)).catch(noop);
			if (props.viewTransition && typeof document !== "undefined" && "startViewTransition" in document) document.startViewTransition(() => p);
			return p;
		}
		return Promise.resolve();
	}
	/**
	* NOTE: update {@link _RouterLinkI}'s `$slots` type when updating this
	*/
	return {
		route,
		href: computed(() => route.value.href),
		isActive,
		isExactActive,
		navigate
	};
}
/** @internal */
function preferSingleVNode(vnodes) {
	return vnodes.length === 1 ? vnodes[0] : vnodes;
}
/**
* Component to render a link that triggers a navigation on click.
*/
var RouterLink = /* @__PURE__ */ defineComponent({
	name: "RouterLink",
	compatConfig: { MODE: 3 },
	props: {
		to: {
			type: [String, Object],
			required: true
		},
		replace: Boolean,
		activeClass: String,
		exactActiveClass: String,
		custom: Boolean,
		ariaCurrentValue: {
			type: String,
			default: "page"
		},
		viewTransition: Boolean
	},
	useLink,
	setup(props, { slots }) {
		const link = /* @__PURE__ */ reactive(useLink(props));
		const { options } = inject(routerKey);
		const elClass = computed(() => ({
			[getLinkClass(props.activeClass, options.linkActiveClass, "router-link-active")]: link.isActive,
			[getLinkClass(props.exactActiveClass, options.linkExactActiveClass, "router-link-exact-active")]: link.isExactActive
		}));
		return () => {
			const children = slots.default && preferSingleVNode(slots.default(link));
			return props.custom ? children : h("a", {
				"aria-current": link.isExactActive ? props.ariaCurrentValue : null,
				href: link.href,
				onClick: link.navigate,
				class: elClass.value
			}, children);
		};
	}
});
/** @internal */
function guardEvent(e) {
	if (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return;
	if (e.defaultPrevented) return;
	if (e.button !== void 0 && e.button !== 0) return;
	if (e.currentTarget && e.currentTarget.getAttribute) {
		const target = e.currentTarget.getAttribute("target");
		if (/\b_blank\b/i.test(target)) return;
	}
	if (e.preventDefault) e.preventDefault();
	return true;
}
/** @internal */
function includesParams(outer, inner) {
	for (const key in inner) {
		const innerValue = inner[key];
		const outerValue = outer[key];
		if (isArray(innerValue)) {
			if (!isArray(outerValue) || outerValue.length !== innerValue.length || innerValue.some((value, i) => value.valueOf() !== outerValue[i].valueOf())) return false;
		} else if (innerValue !== outerValue) return false;
	}
	return true;
}
/**
* Get the original path value of a record by following its aliasOf
* @param record
*/
function getOriginalPath(record) {
	return record ? record.aliasOf ? record.aliasOf.path : record.path : "";
}
/**
* Utility class to get the active class based on defaults.
* @param propClass
* @param globalClass
* @param defaultClass
*/
var getLinkClass = (propClass, globalClass, defaultClass) => propClass != null ? propClass : globalClass != null ? globalClass : defaultClass;
// node_modules/.pnpm/vue-router@5.5.1_@vue+compiler-sfc@3.5.45_rolldown@1.2.19_vite@8.3.8_vue@3.5.45/node_modules/vue-router/dist/vue-router.js
/*!
* vue-router v5.5.1
* (c) 2026 Eduardo San Martin Morote
* @license MIT
*/
/**
* Creates a normalized history location from a window.location object
* @param base - The base path
* @param location - The window.location object
*/
function createCurrentLocation(base, location) {
	const { pathname, search, hash } = location;
	const hashPos = base.indexOf("#");
	if (hashPos > -1) {
		let slicePos = hash.includes(base.slice(hashPos)) ? base.slice(hashPos).length : 1;
		let pathFromHash = hash.slice(slicePos);
		if (pathFromHash[0] !== "/") pathFromHash = "/" + pathFromHash;
		return stripBase(pathFromHash, "");
	}
	return stripBase(pathname, base) + search + hash;
}
function useHistoryListeners(base, historyState, currentLocation, replace) {
	let listeners = [];
	let teardowns = [];
	let pauseState = null;
	const popStateHandler = ({ state }) => {
		const to = createCurrentLocation(base, location);
		const from = currentLocation.value;
		const fromState = historyState.value;
		let delta = 0;
		if (state) {
			currentLocation.value = to;
			historyState.value = state;
			if (pauseState && pauseState === from) {
				pauseState = null;
				return;
			}
			delta = fromState ? state.position - fromState.position : 0;
		} else replace(to);
		listeners.forEach((listener) => {
			listener(currentLocation.value, from, {
				delta,
				type: "pop",
				direction: delta ? delta > 0 ? "forward" : "back" : ""
			});
		});
	};
	function pauseListeners() {
		pauseState = currentLocation.value;
	}
	function listen(callback) {
		listeners.push(callback);
		const teardown = () => {
			const index = listeners.indexOf(callback);
			if (index > -1) listeners.splice(index, 1);
		};
		teardowns.push(teardown);
		return teardown;
	}
	function pageHideListener() {
		saveScrollPosition(currentLocation.value);
	}
	function destroy() {
		for (const teardown of teardowns) teardown();
		teardowns = [];
		window.removeEventListener("popstate", popStateHandler);
		window.removeEventListener("pagehide", pageHideListener);
	}
	window.addEventListener("popstate", popStateHandler);
	window.addEventListener("pagehide", pageHideListener);
	return {
		pauseListeners,
		listen,
		destroy
	};
}
/**
* Creates a state object
*/
function buildState(back, current, forward, replaced = false) {
	return {
		back,
		current,
		forward,
		replaced,
		position: window.history.length
	};
}
function useHistoryStateNavigation(base) {
	const { history, location } = window;
	const currentLocation = { value: createCurrentLocation(base, location) };
	const historyState = { value: history.state };
	if (!historyState.value) changeLocation(currentLocation.value, {
		back: null,
		current: currentLocation.value,
		forward: null,
		position: history.length - 1,
		replaced: true
	}, true);
	function changeLocation(to, state, replace) {
		/**
		* if a base tag is provided, and we are on a normal domain, we have to
		* respect the provided `base` attribute because pushState() will use it and
		* potentially erase anything before the `#` like at
		* https://github.com/vuejs/router/issues/685 where a base of
		* `/folder/#` but a base of `/` would erase the `/folder/` section. If
		* there is no host, the `<base>` tag makes no sense and if there isn't a
		* base tag we can just use everything after the `#`.
		*/
		const hashIndex = base.indexOf("#");
		const url = hashIndex > -1 ? (location.host && document.querySelector("base") ? base : base.slice(hashIndex)) + to : "/." + base + to;
		try {
			history[replace ? "replaceState" : "pushState"](state, "", url);
			historyState.value = state;
		} catch (err) {
			console.error(err);
			location[replace ? "replace" : "assign"](url);
		}
	}
	function replace(to, data) {
		const state = assign({}, history.state, buildState(historyState.value.back, to, historyState.value.forward, true), data, { position: historyState.value.position });
		changeLocation(to, state, true);
		invalidateScrollPositions(state.position, true);
		currentLocation.value = to;
	}
	function push(to, data) {
		const currentState = assign({}, historyState.value, history.state, { forward: to });
		changeLocation(currentState.current, currentState, true);
		invalidateScrollPositions(currentState.position);
		saveScrollPosition(currentState.current);
		changeLocation(to, assign({}, buildState(currentLocation.value, to, null), { position: currentState.position + 1 }, data), false);
		currentLocation.value = to;
	}
	return {
		location: currentLocation,
		state: historyState,
		push,
		replace
	};
}
/**
* Creates an HTML5 history. Most common history for single page applications.
*
* @param base -
*/
function createWebHistory(base) {
	base = normalizeBase(base);
	const historyNavigation = useHistoryStateNavigation(base);
	const historyListeners = useHistoryListeners(base, historyNavigation.state, historyNavigation.location, historyNavigation.replace);
	function go(delta, triggerListeners = true) {
		if (!triggerListeners) historyListeners.pauseListeners();
		history.go(delta);
	}
	const routerHistory = assign({
		location: "",
		base,
		go,
		createHref: createHref.bind(null, base)
	}, historyNavigation, historyListeners);
	Object.defineProperty(routerHistory, "location", {
		enumerable: true,
		get: () => historyNavigation.location.value
	});
	Object.defineProperty(routerHistory, "state", {
		enumerable: true,
		get: () => historyNavigation.state.value
	});
	return routerHistory;
}
var ROOT_TOKEN = {
	type: 0,
	value: ""
};
var VALID_PARAM_RE = /[a-zA-Z0-9_]/;
function tokenizePath(path) {
	if (!path) return [[]];
	if (path === "/") return [[ROOT_TOKEN]];
	if (!isAbsolutePath(path)) throw new Error(`Invalid path "${path}"`);
	function crash(message) {
		throw new Error(`ERR (${state})/"${buffer}": ${message}`);
	}
	let state = 0;
	let previousState = state;
	const tokens = [];
	let segment;
	function finalizeSegment() {
		if (segment) tokens.push(segment);
		segment = [];
	}
	let i = 0;
	let char;
	let buffer = "";
	let customRe = "";
	function consumeBuffer() {
		if (!buffer) return;
		if (state === 0) segment.push({
			type: 0,
			value: buffer
		});
		else if (state === 1 || state === 2 || state === 3) {
			if (segment.length > 1 && (char === "*" || char === "+")) crash(`A repeatable param (${buffer}) must be alone in its segment. eg: '/:ids+.`);
			segment.push({
				type: 1,
				value: buffer,
				regexp: customRe,
				repeatable: char === "*" || char === "+",
				optional: char === "*" || char === "?"
			});
		} else crash("Invalid state to consume buffer");
		buffer = "";
	}
	function addCharToBuffer() {
		buffer += char;
	}
	while (i < path.length) {
		char = path[i++];
		switch (state) {
			case 0:
				if (char === "\\") {
					previousState = state;
					state = 4;
				} else if (char === "/") {
					if (buffer) consumeBuffer();
					finalizeSegment();
				} else if (char === ":") {
					consumeBuffer();
					state = 1;
				} else addCharToBuffer();
				break;
			case 4:
				addCharToBuffer();
				state = previousState;
				break;
			case 1:
				if (char === "(") state = 2;
				else if (VALID_PARAM_RE.test(char)) addCharToBuffer();
				else {
					consumeBuffer();
					state = 0;
					if (char !== "*" && char !== "?" && char !== "+") i--;
				}
				break;
			case 2:
				if (char === ")") {
					if (customRe[customRe.length - 1] == "\\") customRe = customRe.slice(0, -1) + char;
					else state = 3;
				} else customRe += char;
				break;
			case 3:
				consumeBuffer();
				state = 0;
				if (char !== "*" && char !== "?" && char !== "+") i--;
				customRe = "";
				break;
			default: crash("Unknown state");
		}
	}
	if (state === 2) crash(`Unfinished custom RegExp for param "${buffer}"`);
	consumeBuffer();
	finalizeSegment();
	return tokens;
}
var BASE_PARAM_PATTERN = "[^/]+?";
var BASE_PATH_PARSER_OPTIONS = {
	sensitive: false,
	strict: false,
	start: true,
	end: true
};
var REGEX_CHARS_RE = /[.+*?^${}()[\]/\\|]/g;
/**
* Creates a path parser from an array of Segments (a segment is an array of Tokens)
*
* @param segments - array of segments returned by tokenizePath
* @param extraOptions - optional options for the regexp
* @returns a PathParser
*/
function tokensToParser(segments, extraOptions) {
	const options = assign({}, BASE_PATH_PARSER_OPTIONS, extraOptions);
	const score = [];
	let pattern = options.start ? "^" : "";
	const keys = [];
	const hasBackreference = segments.some((segment) => segment.some((token) => token.type === 1 && /\\[1-9k]/.test(token.regexp || "")));
	for (const segment of segments) {
		const segmentScores = segment.length ? [] : [90];
		if (options.strict && !segment.length) pattern += "/";
		for (let tokenIndex = 0; tokenIndex < segment.length; tokenIndex++) {
			const token = segment[tokenIndex];
			let subSegmentScore = 40 + (options.sensitive ? .25 : 0);
			if (token.type === 0) {
				if (!tokenIndex) pattern += "/";
				pattern += token.value.replace(REGEX_CHARS_RE, "\\$&");
				subSegmentScore += 40;
			} else if (token.type === 1) {
				const { value, repeatable, optional, regexp } = token;
				keys.push({
					name: value,
					repeatable,
					optional
				});
				const re = regexp ? regexp : BASE_PARAM_PATTERN;
				if (re !== BASE_PARAM_PATTERN) {
					subSegmentScore += 10;
					try {
						new RegExp(`(${re})`);
					} catch (err) {
						throw new Error(`Invalid custom RegExp for param "${value}" (${re}): ` + err.message);
					}
				}
				let subPattern = repeatable && re !== ".+" && re !== ".*" ? `((?:${re})(?:/(?:${re}))*)` : `(${re})`;
				const next = segment[tokenIndex + 1];
				const afterNext = segment[tokenIndex + 2];
				if (!hasBackreference && !regexp && !repeatable && afterNext && afterNext.type === 1 && !afterNext.regexp && next.type === 0) subPattern = `([^/](?:(?!${next.value.replace(REGEX_CHARS_RE, "\\$&")})[^/])*)`;
				if (!tokenIndex) subPattern = optional && segment.length < 2 ? `(?:/${subPattern})` : "/" + subPattern;
				if (optional) subPattern += "?";
				pattern += subPattern;
				subSegmentScore += 20;
				if (optional) subSegmentScore += -8;
				if (repeatable) subSegmentScore += -20;
				if (re === ".*") subSegmentScore += -50;
			}
			segmentScores.push(subSegmentScore);
		}
		score.push(segmentScores);
	}
	if (options.strict && options.end) {
		const i = score.length - 1;
		score[i][score[i].length - 1] += .7000000000000001;
	}
	if (!options.strict) pattern += "/?";
	if (options.end) pattern += "$";
	else if (options.strict && !pattern.endsWith("/")) pattern += "(?:/|$)";
	const re = new RegExp(pattern, options.sensitive ? "" : "i");
	function parse(path) {
		const match = path.match(re);
		const params = {};
		if (!match) return null;
		for (let i = 1; i < match.length; i++) {
			const value = match[i] || "";
			const key = keys[i - 1];
			params[key.name] = value && key.repeatable ? value.split("/") : value;
		}
		return params;
	}
	function stringify(params) {
		let path = "";
		let avoidDuplicatedSlash = false;
		for (const segment of segments) {
			if (!avoidDuplicatedSlash || !path.endsWith("/")) path += "/";
			avoidDuplicatedSlash = false;
			for (const token of segment) if (token.type === 0) path += token.value;
			else if (token.type === 1) {
				const { value, repeatable, optional } = token;
				const param = value in params ? params[value] : "";
				if (isArray(param) && !repeatable) throw new Error(`Provided param "${value}" is an array but it is not repeatable (* or + modifiers)`);
				const text = isArray(param) ? param.join("/") : param;
				if (!text) {
					if (optional) {
						if (segment.length < 2) {
							if (path.endsWith("/")) path = path.slice(0, -1);
							else avoidDuplicatedSlash = true;
						}
					} else throw new Error(`Missing required param "${value}"`);
				}
				path += text;
			}
		}
		return path || "/";
	}
	return {
		re,
		score,
		keys,
		parse,
		stringify
	};
}
/**
* Compares an array of numbers as used in PathParser.score and returns a
* number. This function can be used to `sort` an array
*
* @param a - first array of numbers
* @param b - second array of numbers
* @returns 0 if both are equal, < 0 if a should be sorted first, > 0 if b
* should be sorted first
*/
function compareScoreArray(a, b) {
	let i = 0;
	while (i < a.length && i < b.length) {
		const diff = b[i] - a[i];
		if (diff) return diff;
		i++;
	}
	if (a.length < b.length) return a.length === 1 && a[0] === 80 ? -1 : 1;
	else if (a.length > b.length) return b.length === 1 && b[0] === 80 ? 1 : -1;
	return 0;
}
/**
* Compare function that can be used with `sort` to sort an array of PathParser
*
* @param a - first PathParser
* @param b - second PathParser
* @returns 0 if both are equal, < 0 if a should be sorted first, > 0 if b
*/
function comparePathParserScore(a, b) {
	let i = 0;
	const aScore = a.score;
	const bScore = b.score;
	while (i < aScore.length && i < bScore.length) {
		const comp = compareScoreArray(aScore[i], bScore[i]);
		if (comp) return comp;
		i++;
	}
	if (Math.abs(bScore.length - aScore.length) === 1) {
		if (isLastScoreNegative(aScore)) return 1;
		if (isLastScoreNegative(bScore)) return -1;
	}
	return bScore.length - aScore.length;
}
/**
* This allows detecting splats at the end of a path: /home/:id(.*)*
*
* @param score - score to check
* @returns true if the last entry is negative
*/
function isLastScoreNegative(score) {
	const last = score[score.length - 1];
	return score.length > 0 && last[last.length - 1] < 0;
}
var PATH_PARSER_OPTIONS_DEFAULTS = {
	strict: false,
	end: true,
	sensitive: false
};
function createRouteRecordMatcher(record, parent, options) {
	const matcher = assign(tokensToParser(tokenizePath(record.path), options), {
		record,
		parent,
		children: [],
		alias: []
	});
	if (parent) {
		if (!matcher.record.aliasOf === !parent.record.aliasOf) parent.children.push(matcher);
	}
	return matcher;
}
/**
* Creates a Router Matcher.
*
* @internal
* @param routes - array of initial routes
* @param globalOptions - global route options
*/
function createRouterMatcher(routes, globalOptions) {
	const matchers = [];
	const matcherMap = /* @__PURE__ */ new Map();
	globalOptions = mergeOptions(PATH_PARSER_OPTIONS_DEFAULTS, globalOptions);
	function getRecordMatcher(name) {
		return matcherMap.get(name);
	}
	function addRoute(record, parent, originalRecord) {
		const isRootAdd = !originalRecord;
		const mainNormalizedRecord = normalizeRouteRecord(record);
		mainNormalizedRecord.aliasOf = originalRecord && originalRecord.record;
		const options = mergeOptions(globalOptions, record);
		const normalizedRecords = [mainNormalizedRecord];
		if ("alias" in record) {
			const aliases = typeof record.alias === "string" ? [record.alias] : record.alias;
			for (const alias of aliases) normalizedRecords.push(normalizeRouteRecord(assign({}, mainNormalizedRecord, {
				components: originalRecord ? originalRecord.record.components : mainNormalizedRecord.components,
				path: alias,
				aliasOf: originalRecord ? originalRecord.record : mainNormalizedRecord
			})));
		}
		let matcher;
		let originalMatcher;
		for (const normalizedRecord of normalizedRecords) {
			const { path } = normalizedRecord;
			if (parent && !isAbsolutePath(path)) {
				const parentPath = parent.record.path;
				const connectingSlash = parentPath[parentPath.length - 1] === "/" ? "" : "/";
				normalizedRecord.path = parent.record.path + (path && connectingSlash + path);
			}
			matcher = createRouteRecordMatcher(normalizedRecord, parent, options);
			if (originalRecord) originalRecord.alias.push(matcher);
			else {
				originalMatcher = originalMatcher || matcher;
				if (originalMatcher !== matcher) originalMatcher.alias.push(matcher);
				if (isRootAdd && record.name && !isAliasRecord(matcher)) removeRoute(record.name);
			}
			if (isMatchable(matcher)) insertMatcher(matcher);
			if (mainNormalizedRecord.children) {
				const children = mainNormalizedRecord.children;
				for (let i = 0; i < children.length; i++) addRoute(children[i], matcher, originalRecord && originalRecord.children[i]);
			}
			originalRecord = originalRecord || matcher;
		}
		return originalMatcher ? () => {
			removeRoute(originalMatcher);
		} : noop;
	}
	function removeRoute(matcherRef) {
		if (isRouteName(matcherRef)) {
			const matcher = matcherMap.get(matcherRef);
			if (matcher) {
				matcherMap.delete(matcherRef);
				matchers.splice(matchers.indexOf(matcher), 1);
				matcher.children.forEach(removeRoute);
				matcher.alias.forEach(removeRoute);
			}
		} else {
			const index = matchers.indexOf(matcherRef);
			if (index > -1) {
				matchers.splice(index, 1);
				if (matcherRef.record.name) matcherMap.delete(matcherRef.record.name);
				matcherRef.children.forEach(removeRoute);
				matcherRef.alias.forEach(removeRoute);
			}
		}
	}
	function getRoutes() {
		return matchers;
	}
	function insertMatcher(matcher) {
		const index = findInsertionIndex(matcher, matchers);
		matchers.splice(index, 0, matcher);
		if (matcher.record.name && !isAliasRecord(matcher)) matcherMap.set(matcher.record.name, matcher);
	}
	function resolve(location, currentLocation) {
		let matcher;
		let params = {};
		let path;
		let name;
		if ("name" in location && location.name) {
			matcher = matcherMap.get(location.name);
			if (!matcher) throw createRouterError(1, { location });
			name = matcher.record.name;
			params = assign(pickParams(currentLocation.params, matcher.keys.filter((k) => !k.optional).concat(matcher.parent ? matcher.parent.keys.filter((k) => k.optional) : []).map((k) => k.name)), location.params && pickParams(location.params, matcher.keys.map((k) => k.name)));
			path = matcher.stringify(params);
		} else if (location.path != null) {
			path = location.path;
			matcher = matchers.find((m) => m.re.test(path));
			if (matcher) {
				params = matcher.parse(path);
				name = matcher.record.name;
				matcher.keys.forEach((key) => {
					if (key.optional && !params[key.name]) delete params[key.name];
				});
			}
		} else {
			matcher = currentLocation.name ? matcherMap.get(currentLocation.name) : matchers.find((m) => m.re.test(currentLocation.path));
			if (!matcher) throw createRouterError(1, {
				location,
				currentLocation
			});
			name = matcher.record.name;
			params = assign({}, currentLocation.params, location.params);
			path = matcher.stringify(params);
		}
		const matched = [];
		let parentMatcher = matcher;
		while (parentMatcher) {
			matched.unshift(parentMatcher.record);
			parentMatcher = parentMatcher.parent;
		}
		return {
			name,
			path,
			params,
			matched,
			meta: mergeMetaFields(matched)
		};
	}
	routes.forEach((route) => addRoute(route));
	function clearRoutes() {
		matchers.length = 0;
		matcherMap.clear();
	}
	return {
		addRoute,
		resolve,
		removeRoute,
		clearRoutes,
		getRoutes,
		getRecordMatcher
	};
}
/**
* Picks an object param to contain only specified keys.
*
* @param params - params object to pick from
* @param keys - keys to pick
*/
function pickParams(params, keys) {
	const newParams = {};
	for (const key of keys) if (key in params) newParams[key] = params[key];
	return newParams;
}
/**
* Normalizes a RouteRecordRaw. Creates a copy
*
* @param record
* @returns the normalized version
*/
function normalizeRouteRecord(record) {
	const normalized = {
		path: record.path,
		redirect: record.redirect,
		name: record.name,
		meta: record.meta || {},
		aliasOf: record.aliasOf,
		beforeEnter: record.beforeEnter,
		props: normalizeRecordProps(record),
		children: record.children || [],
		instances: {},
		leaveGuards: /* @__PURE__ */ new Set(),
		updateGuards: /* @__PURE__ */ new Set(),
		enterCallbacks: {},
		components: "components" in record ? record.components || null : record.component && { default: record.component }
	};
	Object.defineProperty(normalized, "mods", { value: {} });
	return normalized;
}
/**
* Normalize the optional `props` in a record to always be an object similar to
* components. Also accept a boolean for components.
* @param record
*/
function normalizeRecordProps(record) {
	const propsObject = {};
	const props = record.props || false;
	if ("component" in record) propsObject.default = props;
	else for (const name in record.components) propsObject[name] = typeof props === "object" ? props[name] : props;
	return propsObject;
}
/**
* Checks if a record or any of its parent is an alias
* @param record
*/
function isAliasRecord(record) {
	while (record) {
		if (record.record.aliasOf) return true;
		record = record.parent;
	}
	return false;
}
/**
* Merge meta fields of an array of records
*
* @param matched - array of matched records
*/
function mergeMetaFields(matched) {
	return matched.reduce((meta, record) => assign(meta, record.meta), {});
}
/**
* Performs a binary search to find the correct insertion index for a new matcher.
*
* Matchers are primarily sorted by their score. If scores are tied then we also consider parent/child relationships,
* with descendants coming before ancestors. If there's still a tie, new routes are inserted after existing routes.
*
* @param matcher - new matcher to be inserted
* @param matchers - existing matchers
*/
function findInsertionIndex(matcher, matchers) {
	let lower = 0;
	let upper = matchers.length;
	while (lower !== upper) {
		const mid = lower + upper >> 1;
		if (comparePathParserScore(matcher, matchers[mid]) < 0) upper = mid;
		else lower = mid + 1;
	}
	const insertionAncestor = getInsertionAncestor(matcher);
	if (insertionAncestor) upper = matchers.lastIndexOf(insertionAncestor, upper - 1);
	return upper;
}
function getInsertionAncestor(matcher) {
	let ancestor = matcher;
	while (ancestor = ancestor.parent) if (isMatchable(ancestor) && comparePathParserScore(matcher, ancestor) === 0) return ancestor;
}
/**
* Checks if a matcher can be reachable. This means if it's possible to reach it as a route. For example, routes without
* a component, or name, or redirect, are just used to group other routes.
* @param matcher
* @param matcher.record record of the matcher
* @returns
*/
function isMatchable({ record }) {
	return !!(record.name || record.components && Object.keys(record.components).length || record.redirect);
}
var RouterViewImpl = /*#__PURE__*/ defineComponent({
	name: "RouterView",
	inheritAttrs: false,
	props: {
		name: {
			type: String,
			default: "default"
		},
		route: Object
	},
	compatConfig: { MODE: 3 },
	setup(props, { attrs, slots }) {
		const injectedRoute = inject(routerViewLocationKey);
		const routeToDisplay = computed(() => props.route || injectedRoute.value);
		const injectedDepth = inject(viewDepthKey, 0);
		const depth = computed(() => {
			let initialDepth = unref(injectedDepth);
			const { matched } = routeToDisplay.value;
			let matchedRoute;
			while ((matchedRoute = matched[initialDepth]) && !matchedRoute.components) initialDepth++;
			return initialDepth;
		});
		const matchedRouteRef = computed(() => routeToDisplay.value.matched[depth.value]);
		provide(viewDepthKey, computed(() => depth.value + 1));
		provide(matchedRouteKey, matchedRouteRef);
		provide(routerViewLocationKey, routeToDisplay);
		provide(routeLocationKey, createReactiveRoute(routeToDisplay));
		const onRouteRenderedCallbacks = /* @__PURE__ */ new Set();
		provide(routerViewOnRouteRenderedKey, onRouteRenderedCallbacks);
		const viewRef = /* @__PURE__ */ ref();
		let settledRoute = START_LOCATION_NORMALIZED;
		const { app } = getCurrentInstance().appContext;
		watch(() => [
			viewRef.value,
			matchedRouteRef.value,
			props.name
		], ([instance, to, name], [oldInstance, from, _oldName]) => {
			if (to) {
				to.instances[name] = instance;
				if (from && from !== to && instance && instance === oldInstance) {
					if (!to.leaveGuards.size) to.leaveGuards = from.leaveGuards;
					if (!to.updateGuards.size) to.updateGuards = from.updateGuards;
				}
			}
			if (instance && to && (!from || !isSameRouteRecord(to, from) || !oldInstance)) (to.enterCallbacks[name] || []).forEach((callback) => callback(instance));
		}, { flush: "post" });
		return () => {
			const route = routeToDisplay.value;
			const currentName = props.name;
			const matchedRoute = matchedRouteRef.value;
			const ViewComponent = matchedRoute && matchedRoute.components[currentName];
			if (!ViewComponent) return normalizeSlot(slots.default, {
				Component: ViewComponent,
				route
			});
			const routePropsOption = matchedRoute.props[currentName];
			const routeProps = routePropsOption ? routePropsOption === true ? route.params : typeof routePropsOption === "function" ? routePropsOption(route) : routePropsOption : null;
			const onVnodeUnmounted = (vnode) => {
				if (vnode.component.isUnmounted) matchedRoute.instances[currentName] = null;
			};
			const onVnodeSettled = (vnode) => nextTick(() => {
				while (!vnode.el && vnode.component) vnode = vnode.component.subTree;
				if (settledRoute === route || routeToDisplay.value !== route || vnode.el?.getRootNode() !== app._container.getRootNode()) return;
				const from = settledRoute;
				settledRoute = route;
				for (const callback of onRouteRenderedCallbacks) callback(route, from);
			});
			const component = h(ViewComponent, assign({}, routeProps, attrs, {
				onVnodeUnmounted,
				onVnodeMounted: onVnodeSettled,
				onVnodeUpdated: onVnodeSettled,
				ref: viewRef
			}));
			return normalizeSlot(slots.default, {
				Component: component,
				route
			}) || component;
		};
	}
});
function normalizeSlot(slot, data) {
	if (!slot) return null;
	const slotContent = slot(data);
	return slotContent.length === 1 ? slotContent[0] : slotContent;
}
/**
* Component to display the current route the user is at.
*/
var RouterView = RouterViewImpl;
/**
* Creates a Router instance that can be used by a Vue app.
*
* @param options - {@link RouterOptions}
*/
function createRouter(options) {
	const matcher = options.matcher || createRouterMatcher(options.routes, options);
	const parseQuery$1 = options.parseQuery || parseQuery;
	const stringifyQuery$1 = options.stringifyQuery || stringifyQuery;
	const routerHistory = options.history;
	const beforeGuards = useCallbacks();
	const beforeResolveGuards = useCallbacks();
	const afterGuards = useCallbacks();
	const currentRoute = /* @__PURE__ */ shallowRef(START_LOCATION_NORMALIZED);
	const routesVersion = /* @__PURE__ */ shallowRef(0);
	let pendingLocation = START_LOCATION_NORMALIZED;
	if (isBrowser && options.scrollBehavior && "scrollRestoration" in history) history.scrollRestoration = "manual";
	const normalizeParams = applyToParams.bind(null, (paramValue) => "" + paramValue);
	const encodeParams = applyToParams.bind(null, encodeParam);
	const decodeParams = applyToParams.bind(null, decode);
	function addRoute(parentOrRoute, route) {
		let parent;
		let record;
		if (isRouteName(parentOrRoute)) {
			parent = matcher.getRecordMatcher(parentOrRoute);
			record = route;
		} else record = parentOrRoute;
		const removeRoute = matcher.addRoute(record, parent);
		routesVersion.value++;
		return () => {
			removeRoute();
			routesVersion.value++;
		};
	}
	function removeRoute(name) {
		const recordMatcher = matcher.getRecordMatcher(name);
		if (recordMatcher) {
			matcher.removeRoute(recordMatcher);
			routesVersion.value++;
		}
	}
	function clearRoutes() {
		matcher.clearRoutes();
		routesVersion.value++;
	}
	function getRoutes() {
		return matcher.getRoutes().map((routeMatcher) => routeMatcher.record);
	}
	function hasRoute(name) {
		return !!matcher.getRecordMatcher(name);
	}
	function resolve(rawLocation, currentLocation) {
		routesVersion.value;
		if (typeof rawLocation === "string") {
			currentLocation = currentLocation || (rawLocation.startsWith("/") ? START_LOCATION_NORMALIZED : currentRoute.value);
			const locationNormalized = parseURL(parseQuery$1, rawLocation, currentLocation.path);
			const matchedRoute = matcher.resolve({ path: locationNormalized.path }, currentLocation);
			const href = routerHistory.createHref(locationNormalized.fullPath);
			return assign(locationNormalized, matchedRoute, {
				params: decodeParams(matchedRoute.params),
				redirectedFrom: void 0,
				href
			});
		}
		currentLocation = assign({}, currentLocation || (rawLocation.path != null && rawLocation.path.startsWith("/") && !("name" in rawLocation && rawLocation.name) ? START_LOCATION_NORMALIZED : currentRoute.value));
		let matcherLocation;
		if (rawLocation.path != null) matcherLocation = assign({}, rawLocation, { path: parseURL(parseQuery$1, rawLocation.path, currentLocation.path).path });
		else {
			const targetParams = assign({}, rawLocation.params);
			for (const key in targetParams) if (targetParams[key] == null) delete targetParams[key];
			matcherLocation = assign({}, rawLocation, { params: encodeParams(targetParams) });
			currentLocation.params = encodeParams(currentLocation.params);
		}
		const matchedRoute = matcher.resolve(matcherLocation, currentLocation);
		const hash = rawLocation.hash || "";
		matchedRoute.params = normalizeParams(decodeParams(matchedRoute.params));
		const fullPath = stringifyURL(stringifyQuery$1, assign({}, rawLocation, {
			hash: encodeHash(hash),
			path: matchedRoute.path
		}));
		const href = routerHistory.createHref(fullPath);
		return assign({
			fullPath,
			hash,
			query: stringifyQuery$1 === stringifyQuery ? normalizeQuery(rawLocation.query) : rawLocation.query || {}
		}, matchedRoute, {
			redirectedFrom: void 0,
			href
		});
	}
	function locationAsObject(to) {
		return typeof to === "string" ? parseURL(parseQuery$1, to, currentRoute.value.path) : assign({}, to);
	}
	function checkCanceledNavigation(to, from) {
		if (pendingLocation !== to) return createRouterError(8, {
			from,
			to
		});
	}
	function push(to) {
		return pushWithRedirect(to);
	}
	function replace(to) {
		return push(assign(locationAsObject(to), { replace: true }));
	}
	function handleRedirectRecord(to, from) {
		const lastMatched = to.matched[to.matched.length - 1];
		if (lastMatched && lastMatched.redirect) {
			const { redirect } = lastMatched;
			let newTargetLocation = typeof redirect === "function" ? redirect(to, from) : redirect;
			if (typeof newTargetLocation === "string") {
				newTargetLocation = newTargetLocation.includes("?") || newTargetLocation.includes("#") ? newTargetLocation = locationAsObject(newTargetLocation) : { path: newTargetLocation };
				newTargetLocation.params = {};
			}
			return assign({
				query: to.query,
				hash: to.hash,
				params: newTargetLocation.path != null ? {} : to.params
			}, newTargetLocation);
		}
	}
	function pushWithRedirect(to, redirectedFrom) {
		const targetLocation = pendingLocation = resolve(to);
		const from = currentRoute.value;
		const data = to.state;
		const force = to.force;
		const replace = to.replace === true;
		const shouldRedirect = handleRedirectRecord(targetLocation, from);
		if (shouldRedirect) return pushWithRedirect(assign(locationAsObject(shouldRedirect), {
			state: typeof shouldRedirect === "object" ? assign({}, data, shouldRedirect.state) : data,
			force,
			replace
		}), redirectedFrom || targetLocation);
		const toLocation = targetLocation;
		toLocation.redirectedFrom = redirectedFrom;
		let failure;
		if (!force && isSameRouteLocation(stringifyQuery$1, from, targetLocation)) {
			failure = createRouterError(16, {
				to: toLocation,
				from
			});
			handleScroll(from, from);
		}
		return (failure ? Promise.resolve(failure) : navigate(toLocation, from)).catch((error) => isNavigationFailure(error) ? isNavigationFailure(error, 2) ? error : markAsReady(error) : triggerError(error, toLocation, from)).then((failure) => {
			if (failure) {
				if (isNavigationFailure(failure, 2)) return pushWithRedirect(assign({ replace }, locationAsObject(failure.to), {
					state: typeof failure.to === "object" ? assign({}, data, failure.to.state) : data,
					force
				}), redirectedFrom || toLocation);
			} else failure = finalizeNavigation(toLocation, from, true, replace, data);
			triggerAfterEach(toLocation, from, failure);
			return failure;
		});
	}
	/**
	* Helper to reject and skip all navigation guards if a new navigation happened
	* @param to
	* @param from
	*/
	function checkCanceledNavigationAndReject(to, from) {
		const error = checkCanceledNavigation(to, from);
		return error ? Promise.reject(error) : Promise.resolve();
	}
	function runWithContext(fn) {
		const app = installedApps.values().next().value;
		return app && typeof app.runWithContext === "function" ? app.runWithContext(fn) : fn();
	}
	function navigate(to, from) {
		let guards;
		const [leavingRecords, updatingRecords, enteringRecords] = extractChangingRecords(to, from);
		guards = extractComponentsGuards(leavingRecords.reverse(), "beforeRouteLeave", to, from);
		for (const record of leavingRecords) record.leaveGuards.forEach((guard) => {
			guards.push(guardToPromiseFn(guard, to, from));
		});
		const canceledNavigationCheck = checkCanceledNavigationAndReject.bind(null, to, from);
		guards.push(canceledNavigationCheck);
		return runGuardQueue(guards).then(() => {
			guards = [];
			for (const guard of beforeGuards.list()) guards.push(guardToPromiseFn(guard, to, from));
			guards.push(canceledNavigationCheck);
			return runGuardQueue(guards);
		}).then(() => {
			guards = extractComponentsGuards(updatingRecords, "beforeRouteUpdate", to, from);
			for (const record of updatingRecords) record.updateGuards.forEach((guard) => {
				guards.push(guardToPromiseFn(guard, to, from));
			});
			guards.push(canceledNavigationCheck);
			return runGuardQueue(guards);
		}).then(() => {
			guards = [];
			for (const record of enteringRecords) if (record.beforeEnter) {
				if (isArray(record.beforeEnter)) for (const beforeEnter of record.beforeEnter) guards.push(guardToPromiseFn(beforeEnter, to, from));
				else guards.push(guardToPromiseFn(record.beforeEnter, to, from));
			}
			guards.push(canceledNavigationCheck);
			return runGuardQueue(guards);
		}).then(() => {
			to.matched.forEach((record) => record.enterCallbacks = {});
			guards = extractComponentsGuards(enteringRecords, "beforeRouteEnter", to, from, runWithContext);
			guards.push(canceledNavigationCheck);
			return runGuardQueue(guards);
		}).then(() => {
			guards = [];
			for (const guard of beforeResolveGuards.list()) guards.push(guardToPromiseFn(guard, to, from));
			guards.push(canceledNavigationCheck);
			return runGuardQueue(guards);
		}).catch((err) => isNavigationFailure(err, 8) ? err : Promise.reject(err));
	}
	function triggerAfterEach(to, from, failure) {
		afterGuards.list().forEach((guard) => runWithContext(() => guard(to, from, failure)));
	}
	/**
	* - Cleans up any navigation guards
	* - Changes the url if necessary
	* - Calls the scrollBehavior
	*/
	function finalizeNavigation(toLocation, from, isPush, replace, data) {
		const error = checkCanceledNavigation(toLocation, from);
		if (error) return error;
		const isFirstNavigation = from === START_LOCATION_NORMALIZED;
		const savedPosition = isBrowser && (isFirstNavigation || !isPush) && getSavedScrollPosition(toLocation.fullPath);
		if (isPush) {
			if (replace || isFirstNavigation) routerHistory.replace(toLocation.fullPath, data);
			else routerHistory.push(toLocation.fullPath, data);
		}
		currentRoute.value = toLocation;
		handleScroll(toLocation, from, savedPosition);
		markAsReady();
	}
	let removeHistoryListener;
	function setupListeners() {
		if (removeHistoryListener) return;
		removeHistoryListener = routerHistory.listen((to, _from, info) => {
			if (!router.listening) return;
			const toLocation = resolve(to);
			const shouldRedirect = handleRedirectRecord(toLocation, router.currentRoute.value);
			if (shouldRedirect) {
				pushWithRedirect(assign(shouldRedirect, {
					replace: true,
					force: true
				}), toLocation).catch(noop);
				return;
			}
			pendingLocation = toLocation;
			const from = currentRoute.value;
			if (isBrowser && info.delta) saveScrollPosition(from.fullPath, info.delta);
			navigate(toLocation, from).catch((error) => {
				if (isNavigationFailure(error, 12)) return error;
				if (isNavigationFailure(error, 2)) {
					pushWithRedirect(assign(locationAsObject(error.to), { force: true }), toLocation).then((failure) => {
						if (isNavigationFailure(failure, 20) && !info.delta && info.type === "pop") routerHistory.go(-1, false);
					}).catch(noop);
					return Promise.reject();
				}
				if (info.delta) routerHistory.go(-info.delta, false);
				return triggerError(error, toLocation, from);
			}).then((failure) => {
				failure = failure || finalizeNavigation(toLocation, from, false);
				if (failure) {
					if (info.delta && !isNavigationFailure(failure, 8)) routerHistory.go(-info.delta, false);
					else if (info.type === "pop" && isNavigationFailure(failure, 20)) routerHistory.go(-1, false);
				}
				triggerAfterEach(toLocation, from, failure);
			}).catch(noop);
		});
	}
	let readyHandlers = useCallbacks();
	let errorListeners = useCallbacks();
	let ready;
	/**
	* Trigger errorListeners added via onError and throws the error as well
	*
	* @param error - error to throw
	* @param to - location we were navigating to when the error happened
	* @param from - location we were navigating from when the error happened
	* @returns the error as a rejected promise
	*/
	function triggerError(error, to, from) {
		markAsReady(error);
		const list = errorListeners.list();
		if (list.length) list.forEach((handler) => handler(error, to, from));
		else console.error(error);
		return Promise.reject(error);
	}
	function isReady() {
		if (ready && currentRoute.value !== START_LOCATION_NORMALIZED) return Promise.resolve();
		return new Promise((resolve, reject) => {
			readyHandlers.add([resolve, reject]);
		});
	}
	function markAsReady(err) {
		if (!ready) {
			ready = !err;
			setupListeners();
			readyHandlers.list().forEach(([resolve, reject]) => err ? reject(err) : resolve());
			readyHandlers.reset();
		}
		return err;
	}
	function handleScroll(to, from, savedPosition) {
		const { scrollBehavior } = options;
		if (!isBrowser || !scrollBehavior) return Promise.resolve();
		return nextTick().then(() => scrollBehavior(to, from, savedPosition || null)).then((position) => to === currentRoute.value && position && scrollToPosition(position)).catch((err) => to === currentRoute.value && triggerError(err, to, from));
	}
	const go = (delta) => routerHistory.go(delta);
	let started;
	const installedApps = /* @__PURE__ */ new Set();
	const router = {
		currentRoute,
		listening: true,
		addRoute,
		removeRoute,
		clearRoutes,
		hasRoute,
		getRoutes,
		resolve,
		options,
		push,
		replace,
		go,
		back: () => go(-1),
		forward: () => go(1),
		beforeEach: beforeGuards.add,
		beforeResolve: beforeResolveGuards.add,
		afterEach: afterGuards.add,
		onError: errorListeners.add,
		isReady,
		install(app) {
			app.component("RouterLink", RouterLink);
			app.component("RouterView", RouterView);
			app.config.globalProperties.$router = router;
			Object.defineProperty(app.config.globalProperties, "$route", {
				enumerable: true,
				get: () => unref(currentRoute)
			});
			if (isBrowser && !started && currentRoute.value === START_LOCATION_NORMALIZED) {
				started = true;
				push(routerHistory.location).catch((err) => {});
			}
			app.provide(routerKey, router);
			app.provide(routeLocationKey, createReactiveRoute(currentRoute));
			app.provide(routerViewLocationKey, currentRoute);
			const unmountApp = app.unmount;
			installedApps.add(app);
			app.unmount = function() {
				installedApps.delete(app);
				if (installedApps.size < 1) {
					pendingLocation = START_LOCATION_NORMALIZED;
					removeHistoryListener && removeHistoryListener();
					removeHistoryListener = null;
					currentRoute.value = START_LOCATION_NORMALIZED;
					started = false;
					ready = false;
				}
				unmountApp();
			};
		}
	};
	function runGuardQueue(guards) {
		return guards.reduce((promise, guard) => promise.then(() => runWithContext(guard)), Promise.resolve());
	}
	return router;
}
// src/services/api.js
var API_URL = "/api";
var BACKEND_ORIGIN = API_URL.replace(/\/api\/?$/, "");
var TOKEN_KEY$1 = "sandrintime_token";
function resolveImageUrl(url) {
	if (!url) return "";
	if (url.startsWith("/uploads/")) return `${BACKEND_ORIGIN}${url}`;
	return url;
}
function getToken() {
	return localStorage.getItem(TOKEN_KEY$1);
}
function handleApiError(response, data) {
	if (response.status === 401 && getToken()) localStorage.removeItem(TOKEN_KEY$1);
	if (response.status === 429) throw new Error("Слишком много запросов. Пожалуйста, подождите немного и попробуйте снова.");
	let errorMessage = "Ошибка при обращении к серверу";
	if (typeof data?.detail === "string") errorMessage = data.detail;
	else if (Array.isArray(data?.detail) && data.detail[0]?.msg) errorMessage = data.detail[0].msg.replace("Value error, ", "");
	throw new Error(errorMessage);
}
async function request(endpoint, options = {}) {
	const token = getToken();
	const headers = {
		"Content-Type": "application/json",
		...token ? { Authorization: `Bearer ${token}` } : {},
		...options.headers
	};
	const response = await fetch(`${API_URL}${endpoint}`, {
		...options,
		headers
	});
	const data = await response.json().catch(() => ({}));
	if (!response.ok) handleApiError(response, data);
	return data;
}
async function requestFormData(endpoint, formData) {
	const token = getToken();
	const response = await fetch(`${API_URL}${endpoint}`, {
		method: "POST",
		headers: token ? { Authorization: `Bearer ${token}` } : {},
		body: formData
	});
	const data = await response.json().catch(() => ({}));
	if (!response.ok) handleApiError(response, data);
	return data;
}
var api = {
	getProducts() {
		return request("/products");
	},
	register(payload) {
		return request("/auth/register", {
			method: "POST",
			body: JSON.stringify(payload)
		});
	},
	login(payload) {
		return request("/auth/login", {
			method: "POST",
			body: JSON.stringify(payload)
		});
	},
	forgotPassword(payload) {
		return request("/auth/forgot-password", {
			method: "POST",
			body: JSON.stringify(payload)
		});
	},
	resetPassword(payload) {
		return request("/auth/reset-password", {
			method: "POST",
			body: JSON.stringify(payload)
		});
	},
	createOrder(payload) {
		return request("/orders", {
			method: "POST",
			body: JSON.stringify(payload)
		});
	},
	switchRole(payload) {
		return request("/auth/role", {
			method: "PATCH",
			body: JSON.stringify(payload)
		});
	},
	getMe() {
		return request("/auth/me");
	},
	getOrders() {
		return request("/orders");
	},
	checkUnp(unp) {
		return request(`/unp/${unp}`);
	},
	getCategories() {
		return request("/categories");
	},
	async sendExcelToEmail(blob, filename, docType = "pricelist") {
		const formData = new FormData();
		formData.append("file", blob, filename);
		const token = getToken();
		const params = new URLSearchParams({ doc_type: docType });
		const response = await fetch(`${API_URL}/email/send-excel?${params.toString()}`, {
			method: "POST",
			headers: token ? { Authorization: `Bearer ${token}` } : {},
			body: formData
		});
		const data = await response.json().catch(() => ({}));
		if (!response.ok) handleApiError(response, data);
		return data;
	},
	adminGetWholesaleRequests() {
		return request("/admin/wholesale-requests");
	},
	adminReviewWholesale(userId, decision) {
		return request(`/admin/users/${userId}/wholesale-status`, {
			method: "PATCH",
			body: JSON.stringify({ decision })
		});
	},
	async adminSendWholesaleNewsletter({ subject, message, userIds = [], priceBlob = null, priceFilename = "" }) {
		const formData = new FormData();
		formData.append("subject", subject);
		formData.append("message", message);
		formData.append("user_ids_json", JSON.stringify(userIds));
		if (priceBlob && priceFilename) formData.append("file", priceBlob, priceFilename);
		return requestFormData("/admin/wholesale/newsletter", formData);
	},
	adminGetOrders(statusFilter = "active", limit = 20, offset = 0) {
		return request(`/admin/orders?${new URLSearchParams({
			status_filter: statusFilter,
			limit: String(limit),
			offset: String(offset)
		}).toString()}`);
	},
	adminDeleteOrder(orderId) {
		return request(`/admin/orders/${orderId}`, { method: "DELETE" });
	},
	adminUpdateOrder(orderId, payload) {
		return request(`/admin/orders/${orderId}`, {
			method: "PATCH",
			body: JSON.stringify(payload)
		});
	},
	adminCreateProduct(payload) {
		return request("/admin/products", {
			method: "POST",
			body: JSON.stringify(payload)
		});
	},
	adminUpdateProduct(productId, payload) {
		return request(`/admin/products/${productId}`, {
			method: "PUT",
			body: JSON.stringify(payload)
		});
	},
	adminToggleProductVisibility(productId, isHidden) {
		return request(`/admin/products/${productId}/visibility`, {
			method: "PATCH",
			body: JSON.stringify({ isHidden })
		});
	},
	adminDeleteProduct(productId) {
		return request(`/admin/products/${productId}`, { method: "DELETE" });
	},
	adminBulkDeleteProducts(ids) {
		return request("/admin/products/bulk-delete", {
			method: "POST",
			body: JSON.stringify({ ids })
		});
	},
	adminBulkUpdateProducts(payload) {
		return request("/admin/products/bulk-update", {
			method: "POST",
			body: JSON.stringify(payload)
		});
	},
	adminBulkCreateProducts(payload) {
		return request("/admin/products/bulk-create", {
			method: "POST",
			body: JSON.stringify(payload)
		});
	},
	async adminUploadImage(file) {
		const formData = new FormData();
		formData.append("file", file);
		return requestFormData("/admin/upload-image", formData);
	},
	adminCreateCategory(payload) {
		return request("/admin/categories", {
			method: "POST",
			body: JSON.stringify(payload)
		});
	},
	adminUpdateCategory(categoryId, payload) {
		return request(`/admin/categories/${categoryId}`, {
			method: "PUT",
			body: JSON.stringify(payload)
		});
	},
	adminDeleteCategory(categoryId) {
		return request(`/admin/categories/${categoryId}`, { method: "DELETE" });
	},
	async adminExportBackup() {
		const token = getToken();
		const response = await fetch(`${API_URL}/admin/backup/export`, {
			method: "GET",
			headers: token ? { Authorization: `Bearer ${token}` } : {}
		});
		if (!response.ok) handleApiError(response, await response.json().catch(() => ({})));
		const blob = await response.blob();
		const filename = (response.headers.get("Content-Disposition") || "").match(/filename="?([^"]+)"?/i)?.[1] || `sandrintime-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.zip`;
		const url = window.URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = filename;
		document.body.appendChild(link);
		link.click();
		link.remove();
		window.URL.revokeObjectURL(url);
	},
	async adminImportBackup(file) {
		const formData = new FormData();
		formData.append("file", file);
		return requestFormData("/admin/backup/import", formData);
	},
	adminTestTelegram() {
		return request("/admin/telegram/test", { method: "POST" });
	},
	adminTestEmail() {
		return request("/admin/email/test", { method: "POST" });
	},
	getDocument(slug) {
		return request(`/documents/${slug}`);
	},
	adminUpdateDocument(slug, payload) {
		return request(`/admin/documents/${slug}`, {
			method: "PUT",
			body: JSON.stringify(payload)
		});
	},
	adminUploadDocumentDocx(slug, file) {
		const formData = new FormData();
		formData.append("file", file);
		return requestFormData(`/admin/documents/${slug}/upload-docx`, formData);
	}
};
// src/utils/storage.js
/**
* Безопасный парсинг JSON из localStorage.
* Safe JSON parsing from localStorage.
*
* @param {string|null} raw
* @param {*} fallback
* @returns {*}
*/
function safeParseJSON(raw, fallback = null) {
	if (!raw) return fallback;
	try {
		return JSON.parse(raw);
	} catch {
		return fallback;
	}
}
/**
* Проверка схемы пользователя, восстановленного из localStorage.
* Validate the user schema restored from localStorage.
*
* Должны совпадать с бэкендом / Must match the backend:
* - id: number
* - role: 'retail' | 'wholesale' | 'admin'
* - email: string
*
* @param {*} user
* @returns {boolean}
*/
function isValidUser(user) {
	if (!user || typeof user !== "object") return false;
	if (typeof user.id !== "number" || user.id <= 0) return false;
	if (typeof user.role !== "string") return false;
	if (![
		"retail",
		"wholesale",
		"admin"
	].includes(user.role)) return false;
	if (typeof user.email !== "string" || !user.email.includes("@")) return false;
	return true;
}
/**
* Проверка токена: непустая строка, похожая на JWT (3 сегмента через точку).
* Validate a token: non-empty string looking like a JWT (3 dot-separated segments).
*
* @param {*} token
* @returns {boolean}
*/
function isValidToken(token) {
	if (typeof token !== "string") return false;
	const parts = token.split(".");
	return parts.length === 3 && parts.every((p) => p.length > 0);
}
// src/composables/useAuth.js
var TOKEN_KEY = "sandrintime_token";
var USER_KEY = "sandrintime_user";
var ROLE_KEY = "sandrintime_role";
function useAuth() {
	const currentUser = /* @__PURE__ */ ref(null);
	const userOrders = /* @__PURE__ */ ref([]);
	const userRole = computed(() => currentUser.value?.role || "retail");
	const isAdmin = computed(() => currentUser.value?.role === "admin");
	const loadUserOrders = async () => {
		if (!localStorage.getItem(TOKEN_KEY) || !currentUser.value) {
			userOrders.value = [];
			return;
		}
		try {
			userOrders.value = await api.getOrders();
		} catch (err) {
			console.error("Ошибка загрузки заявок:", err);
			if (err.message.includes("Сессия истекла") || err.message.includes("авторизованы")) handleLogout();
		}
	};
	const setUser = async (updatedUser, token) => {
		if (!updatedUser) return;
		const nextUser = {
			id: updatedUser.id,
			role: updatedUser.role,
			wholesaleStatus: updatedUser.wholesaleStatus || null,
			email: updatedUser.email,
			name: updatedUser.name,
			companyName: updatedUser.companyName || null,
			contactName: updatedUser.contactName,
			unp: updatedUser.unp
		};
		if (!isValidUser(nextUser)) {
			console.error("[useAuth] Invalid user payload, ignoring");
			return;
		}
		if (token && !isValidToken(token)) {
			console.error("[useAuth] Invalid token, ignoring");
			return;
		}
		currentUser.value = nextUser;
		localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
		if (token) localStorage.setItem(TOKEN_KEY, token);
		localStorage.setItem(ROLE_KEY, nextUser.role || "retail");
		await loadUserOrders();
	};
	const handleLogout = () => {
		currentUser.value = null;
		userOrders.value = [];
		localStorage.removeItem(USER_KEY);
		localStorage.removeItem(TOKEN_KEY);
		localStorage.removeItem(ROLE_KEY);
	};
	const initAuth = async () => {
		const savedUserRaw = localStorage.getItem(USER_KEY);
		const token = localStorage.getItem(TOKEN_KEY);
		if (savedUserRaw && !isValidToken(token || "")) {
			localStorage.removeItem(USER_KEY);
			localStorage.removeItem(TOKEN_KEY);
			localStorage.removeItem(ROLE_KEY);
			return;
		}
		if (!savedUserRaw) return;
		const parsedUser = safeParseJSON(savedUserRaw, null);
		if (!isValidUser(parsedUser)) {
			localStorage.removeItem(USER_KEY);
			localStorage.removeItem(TOKEN_KEY);
			localStorage.removeItem(ROLE_KEY);
			return;
		}
		currentUser.value = parsedUser;
		await loadUserOrders();
	};
	return {
		currentUser,
		userOrders,
		userRole,
		isAdmin,
		loadUserOrders,
		setUser,
		handleLogout,
		initAuth
	};
}
// src/composables/useCart.js
var CART_KEY = "sandrintime_cart";
/**
* Безопасно читает корзину из localStorage.
* Safely reads the cart from localStorage.
*/
function readInitialCart() {
	try {
		const raw = localStorage.getItem(CART_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (Array.isArray(parsed)) return parsed;
		localStorage.removeItem(CART_KEY);
		return [];
	} catch {
		localStorage.removeItem(CART_KEY);
		return [];
	}
}
/**
* @param {Object} opts
* @param {import('vue').Ref<object|null>} opts.currentUser — текущий пользователь (ref)
* @param {(product: object, quantity: number) => void} opts.onUnauthorized
*   Колбэк, если гость пытается добавить товар: сохраняет отложенный товар и открывает AuthModal.
*   Callback for a guest trying to add to cart: save pending product & open AuthModal.
*/
function useCart({ currentUser, onUnauthorized }) {
	const cartItems = /* @__PURE__ */ ref(readInitialCart());
	const totalCartCount = computed(() => {
		return cartItems.value.reduce((sum, item) => sum + item.quantity, 0);
	});
	watch(cartItems, (newCart) => {
		localStorage.setItem(CART_KEY, JSON.stringify(newCart));
	}, { deep: true });
	const addProduct = (product, qtyToAdd) => {
		if (!currentUser.value) {
			onUnauthorized?.(product, qtyToAdd);
			return;
		}
		const existing = cartItems.value.find((item) => item.id === product.id);
		if (existing) existing.quantity += qtyToAdd;
		else cartItems.value.push({
			id: product.id,
			sku: product.sku,
			name: product.name,
			icon: product.icon,
			image: product.image || null,
			retailPrice: product.retailPrice,
			wholesalePrice: product.wholesalePrice,
			minWholesaleQty: product.minWholesaleQty || 1,
			quantity: qtyToAdd
		});
	};
	const addToCart = (product) => addProduct(product, 1);
	/**
	* Повтор заказа из личного кабинета (по позициям OrderItem).
	* Repeat a previous order (based on OrderItem rows).
	*/
	const repeatOrder = (itemsToRepeat) => {
		itemsToRepeat.forEach((item) => {
			const existing = cartItems.value.find((c) => c.id === item.product_id);
			if (existing) existing.quantity += item.quantity;
			else cartItems.value.push({
				id: item.product_id,
				sku: item.sku,
				name: item.name,
				icon: "⌚",
				image: null,
				retailPrice: item.unit_price,
				wholesalePrice: item.unit_price,
				quantity: item.quantity
			});
		});
	};
	const updateQty = ({ id, delta }) => {
		const item = cartItems.value.find((i) => i.id === id);
		if (!item) return;
		item.quantity += delta;
		if (item.quantity <= 0) removeItem(id);
	};
	const setQty = ({ id, quantity }) => {
		if (quantity <= 0) {
			removeItem(id);
			return;
		}
		const target = cartItems.value.find((item) => item.id === id);
		if (target) target.quantity = quantity;
	};
	const removeItem = (id) => {
		cartItems.value = cartItems.value.filter((i) => i.id !== id);
	};
	const clearCart = () => {
		cartItems.value = [];
	};
	/**
	* Отправляет заявку на сервер и очищает корзину при успехе.
	* Sends the order to the backend and clears the cart on success.
	* UI-состояние (попап успеха, закрытие drawer) остаётся в App.vue.
	* UI state (success popup, drawer close) stays in App.vue.
	*/
	const checkout = async (orderPayload) => {
		const createdOrder = await api.createOrder(orderPayload);
		cartItems.value = [];
		return createdOrder;
	};
	return {
		cartItems,
		totalCartCount,
		addProduct,
		addToCart,
		repeatOrder,
		updateQty,
		setQty,
		removeItem,
		clearCart,
		checkout
	};
}
// src/composables/useSeoMeta.js
var SITE_ORIGIN = "https://sandrintime.by";
var DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/favicon.png`;
var TITLES_BY_ROUTE = {
	home: "Часы оптом в Беларуси — наручные, настенные, настольные часы и будильники | СандринТайм",
	catalog: "Каталог часов оптом и в розницу — наручные, настенные, настольные, будильники | СандринТайм",
	about: "О компании ООО «Сандринтайм» — поставщик часов оптом в Беларуси | СандринТайм",
	cooperation: "Часы оптом в Беларуси — оптовые цены и условия сотрудничества | СандринТайм",
	privacy: "Политика в отношении обработки персональных данных — СандринТайм"
};
var DESCRIPTIONS_BY_ROUTE = {
	home: "Часы оптом в Беларуси от ООО «Сандринтайм»: наручные, настенные, настольные часы и будильники. Оптовые цены в BYN, работа с юрлицами и ИП по УНП, доставка по РБ.",
	catalog: "Каталог часов и будильников оптом и в розницу: наручные, настенные, настольные часы, будильники. Цены в BYN, выгрузка прайса в Excel, доставка по Беларуси.",
	about: "ООО «Сандринтайм» (УНП 690876665) — поставщик наручных, настенных, настольных часов и будильников оптом и в розницу в Республике Беларусь.",
	cooperation: "Часы оптом в Беларуси от поставщика: оптовые цены в личном кабинете, прайс в Excel, работа с юрлицами и ИП по УНП, договор и документы, доставка по РБ.",
	privacy: "Политика обработки персональных данных ООО «Сандринтайм» в соответствии с законодательством Республики Беларусь (Закон № 99-З)."
};
var DEFAULT_TITLE = "Часы оптом в Беларуси — наручные, настенные, настольные часы и будильники | СандринТайм";
var DEFAULT_DESC = "Часы оптом в Беларуси от ООО «Сандринтайм»: наручные, настенные, настольные часы и будильники. Оптовые цены в BYN, работа с юрлицами и ИП по УНП, доставка по РБ.";
var COOPERATION_FAQ_SCHEMA = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: [
		{
			"@type": "Question",
			name: "Как купить часы оптом в Беларуси?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Зарегистрируйтесь на сайте с указанием УНП или свяжитесь с менеджером по телефону, подтвердите оптовый статус и получите доступ к оптовым ценам в личном кабинете. После этого сформируйте заказ и согласуйте отгрузку."
			}
		},
		{
			"@type": "Question",
			name: "Какая минимальная оптовая партия часов?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Минимальная оптовая партия указана в карточке каждой модели (параметр «Мин. оптовая партия»). Для оптовых покупателей действуют отдельные оптовые цены в BYN."
			}
		},
		{
			"@type": "Question",
			name: "Работаете ли вы с юрлицами и ИП по договору?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Да, ООО «Сандринтайм» работает с юридическими лицами и индивидуальными предпринимателями по УНП. Предоставляем договор и сопроводительные документы (ТН/ТТН), оплата по 100% предоплате наличным или безналичным путём."
			}
		},
		{
			"@type": "Question",
			name: "Как получить оптовый прайс-лист на часы?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "В личном кабинете оптового покупателя доступны оптовые цены и выгрузка актуального прайс-листа в Excel (.xlsx). Также прайс можно запросить у менеджера по телефону или email."
			}
		}
	]
};
function setMetaTag(attrName, attrValue, content) {
	if (!content) return;
	let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
	if (!tag) {
		tag = document.createElement("meta");
		tag.setAttribute(attrName, attrValue);
		document.head.appendChild(tag);
	}
	tag.setAttribute("content", content);
}
function setCanonicalLink(canonicalUrl) {
	let link = document.querySelector("link[rel=\"canonical\"]");
	if (!link) {
		link = document.createElement("link");
		link.setAttribute("rel", "canonical");
		document.head.appendChild(link);
	}
	link.setAttribute("href", canonicalUrl);
}
function setProductJsonLd(prod, pageUrl, desc, imgUrl) {
	const scriptId = "dynamic-product-jsonld";
	let scriptTag = document.getElementById(scriptId);
	if (!prod) {
		if (scriptTag) scriptTag.remove();
		return;
	}
	const priceNum = Number(prod.retailPrice || 0);
	const inStock = Number(prod.stock || 0) > 0;
	const schema = {
		"@context": "https://schema.org",
		"@type": "Product",
		name: prod.name,
		sku: prod.sku,
		description: desc,
		url: pageUrl,
		brand: {
			"@type": "Brand",
			name: "СандринТайм"
		},
		offers: {
			"@type": "Offer",
			url: pageUrl,
			priceCurrency: "BYN",
			price: priceNum.toFixed(2),
			availability: inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
			seller: {
				"@type": "Organization",
				name: "ООО «Сандринтайм»"
			}
		}
	};
	if (imgUrl) schema.image = [imgUrl];
	if (!scriptTag) {
		scriptTag = document.createElement("script");
		scriptTag.id = scriptId;
		scriptTag.type = "application/ld+json";
		document.head.appendChild(scriptTag);
	}
	scriptTag.textContent = JSON.stringify(schema);
}
/**
* Синхронизирует FAQPage JSON-LD только со страницей /cooperation,
* чтобы разметка соответствовала видимому FAQ.
* Keeps FAQPage JSON-LD only on /cooperation so it matches visible FAQ content.
*/
function setFaqJsonLd(enabled) {
	const scriptId = "dynamic-faq-jsonld";
	let scriptTag = document.getElementById(scriptId);
	if (!enabled) {
		if (scriptTag) scriptTag.remove();
		return;
	}
	if (!scriptTag) {
		scriptTag = document.createElement("script");
		scriptTag.id = scriptId;
		scriptTag.type = "application/ld+json";
		document.head.appendChild(scriptTag);
	}
	scriptTag.textContent = JSON.stringify(COOPERATION_FAQ_SCHEMA);
}
function useSeoMeta(selectedProduct) {
	const route = useRoute();
	watch([selectedProduct, () => route.fullPath], ([prod]) => {
		const routeCanonicalUrl = `${SITE_ORIGIN}${route.path === "/" ? "/" : route.path.replace(/\/+$/, "")}`;
		if (prod) {
			const encodedSku = encodeURIComponent(String(prod.sku || "").trim());
			const productCanonicalUrl = encodedSku ? `${SITE_ORIGIN}/product/${encodedSku}` : routeCanonicalUrl;
			const priceText = `${Number(prod.retailPrice || 0).toFixed(2).replace(".", ",")} BYN`;
			const title = `${prod.name} (Арт. ${prod.sku}) — ${priceText} | СандринТайм`;
			const desc = prod.description || `${prod.name}. ${prod.specs || ""}. Официальная гарантия, доставка по всей Республике Беларусь.`;
			const imgUrl = prod.image ? new URL(resolveImageUrl(prod.image), SITE_ORIGIN).href : DEFAULT_OG_IMAGE;
			document.title = title;
			setCanonicalLink(productCanonicalUrl);
			setMetaTag("name", "description", desc);
			setMetaTag("property", "og:type", "product");
			setMetaTag("property", "og:title", title);
			setMetaTag("property", "og:description", desc);
			setMetaTag("property", "og:url", productCanonicalUrl);
			setMetaTag("property", "og:image", imgUrl);
			setMetaTag("name", "twitter:title", title);
			setMetaTag("name", "twitter:description", desc);
			setMetaTag("name", "twitter:image", imgUrl);
			setProductJsonLd(prod, productCanonicalUrl, desc, imgUrl);
			setFaqJsonLd(false);
			return;
		}
		const routeName = route.name || "home";
		const defaultTitle = TITLES_BY_ROUTE[routeName] || TITLES_BY_ROUTE.home || DEFAULT_TITLE;
		const defaultDesc = DESCRIPTIONS_BY_ROUTE[routeName] || DEFAULT_DESC;
		const defaultImg = DEFAULT_OG_IMAGE;
		document.title = defaultTitle;
		setCanonicalLink(routeCanonicalUrl);
		setMetaTag("name", "description", defaultDesc);
		setMetaTag("property", "og:type", "website");
		setMetaTag("property", "og:title", defaultTitle);
		setMetaTag("property", "og:description", defaultDesc);
		setMetaTag("property", "og:url", routeCanonicalUrl);
		setMetaTag("property", "og:image", defaultImg);
		setMetaTag("name", "twitter:title", defaultTitle);
		setMetaTag("name", "twitter:description", defaultDesc);
		setMetaTag("name", "twitter:image", defaultImg);
		setProductJsonLd(null, routeCanonicalUrl, defaultDesc, defaultImg);
		setFaqJsonLd(routeName === "cooperation");
	}, { immediate: true });
}
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/shared/src/utils/hasA11yProp.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
	return false;
};
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/shared/src/utils/isEmptyString.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var isEmptyString = (value) => value === "";
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/shared/src/utils/mergeClasses.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/shared/src/utils/toKebabCase.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/shared/src/utils/toCamelCase.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/shared/src/utils/toPascalCase.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toPascalCase = (string) => {
	const camelCase = toCamelCase(string);
	return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/defaultAttributes.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/Icon.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Icon = ({ name, iconNode, absoluteStrokeWidth, "absolute-stroke-width": absoluteStrokeWidthKebabCase, strokeWidth, "stroke-width": strokeWidthKebabCase, size = defaultAttributes.width, color = defaultAttributes.stroke, ...props }, { slots }) => {
	return h("svg", {
		...defaultAttributes,
		...props,
		width: size,
		height: size,
		stroke: color,
		"stroke-width": isEmptyString(absoluteStrokeWidth) || isEmptyString(absoluteStrokeWidthKebabCase) || absoluteStrokeWidth === true || absoluteStrokeWidthKebabCase === true ? Number(strokeWidth || strokeWidthKebabCase || defaultAttributes["stroke-width"]) * 24 / Number(size) : strokeWidth || strokeWidthKebabCase || defaultAttributes["stroke-width"],
		class: mergeClasses("lucide", props.class, ...name ? [`lucide-${toKebabCase(toPascalCase(name))}-icon`, `lucide-${toKebabCase(name)}`] : ["lucide-icon"]),
		...!slots.default && !hasA11yProp(props) && { "aria-hidden": "true" }
	}, [...iconNode.map((child) => h(...child)), ...slots.default ? [slots.default()] : []]);
};
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/createLucideIcon.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var createLucideIcon = (iconName, iconNode) => (props, { slots, attrs }) => h(Icon, {
	...attrs,
	...props,
	iconNode,
	name: iconName
}, slots);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/alarm-clock.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var AlarmClock = createLucideIcon("alarm-clock", [
	["circle", {
		cx: "12",
		cy: "13",
		r: "8",
		key: "3y4lt7"
	}],
	["path", {
		d: "M12 9v4l2 2",
		key: "1c63tq"
	}],
	["path", {
		d: "M5 3 2 6",
		key: "18tl5t"
	}],
	["path", {
		d: "m22 6-3-3",
		key: "1opdir"
	}],
	["path", {
		d: "M6.38 18.7 4 21",
		key: "17xu3x"
	}],
	["path", {
		d: "M17.64 18.67 20 21",
		key: "kv2oe2"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/archive.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Archive = createLucideIcon("archive", [
	["rect", {
		width: "20",
		height: "5",
		x: "2",
		y: "3",
		rx: "1",
		key: "1wp1u1"
	}],
	["path", {
		d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",
		key: "1s80jp"
	}],
	["path", {
		d: "M10 12h4",
		key: "a56b0p"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/arrow-left.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowLeft = createLucideIcon("arrow-left", [["path", {
	d: "m12 19-7-7 7-7",
	key: "1l729n"
}], ["path", {
	d: "M19 12H5",
	key: "x3x0zl"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/arrow-right.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowRight = createLucideIcon("arrow-right", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "m12 5 7 7-7 7",
	key: "xquz4c"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/arrow-up-right.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowUpRight = createLucideIcon("arrow-up-right", [["path", {
	d: "M7 7h10v10",
	key: "1tivn9"
}], ["path", {
	d: "M7 17 17 7",
	key: "1vkiza"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/arrow-up.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowUp = createLucideIcon("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/badge-check.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BadgeCheck = createLucideIcon("badge-check", [["path", {
	d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
	key: "3c2336"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/battery-charging.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BatteryCharging = createLucideIcon("battery-charging", [
	["path", {
		d: "m11 7-3 5h4l-3 5",
		key: "b4a64w"
	}],
	["path", {
		d: "M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935",
		key: "lre1cr"
	}],
	["path", {
		d: "M22 14v-4",
		key: "14q9d5"
	}],
	["path", {
		d: "M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936",
		key: "13q5k0"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/boxes.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Boxes = createLucideIcon("boxes", [
	["path", {
		d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",
		key: "lc1i9w"
	}],
	["path", {
		d: "m7 16.5-4.74-2.85",
		key: "1o9zyk"
	}],
	["path", {
		d: "m7 16.5 5-3",
		key: "va8pkn"
	}],
	["path", {
		d: "M7 16.5v5.17",
		key: "jnp8gn"
	}],
	["path", {
		d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",
		key: "8zsnat"
	}],
	["path", {
		d: "m17 16.5-5-3",
		key: "8arw3v"
	}],
	["path", {
		d: "m17 16.5 4.74-2.85",
		key: "8rfmw"
	}],
	["path", {
		d: "M17 16.5v5.17",
		key: "k6z78m"
	}],
	["path", {
		d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",
		key: "1xygjf"
	}],
	["path", {
		d: "M12 8 7.26 5.15",
		key: "1vbdud"
	}],
	["path", {
		d: "m12 8 4.74-2.85",
		key: "3rx089"
	}],
	["path", {
		d: "M12 13.5V8",
		key: "1io7kd"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/building-2.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Building2 = createLucideIcon("building-2", [
	["path", {
		d: "M10 12h4",
		key: "a56b0p"
	}],
	["path", {
		d: "M10 8h4",
		key: "1sr2af"
	}],
	["path", {
		d: "M14 21v-3a2 2 0 0 0-4 0v3",
		key: "1rgiei"
	}],
	["path", {
		d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",
		key: "secmi2"
	}],
	["path", {
		d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",
		key: "16ra0t"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/calculator.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Calculator = createLucideIcon("calculator", [
	["rect", {
		width: "16",
		height: "20",
		x: "4",
		y: "2",
		rx: "2",
		key: "1nb95v"
	}],
	["line", {
		x1: "8",
		x2: "16",
		y1: "6",
		y2: "6",
		key: "x4nwl0"
	}],
	["line", {
		x1: "16",
		x2: "16",
		y1: "14",
		y2: "18",
		key: "wjye3r"
	}],
	["path", {
		d: "M16 10h.01",
		key: "1m94wz"
	}],
	["path", {
		d: "M12 10h.01",
		key: "1nrarc"
	}],
	["path", {
		d: "M8 10h.01",
		key: "19clt8"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}],
	["path", {
		d: "M12 18h.01",
		key: "mhygvu"
	}],
	["path", {
		d: "M8 18h.01",
		key: "lrp35t"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/calendar-clock.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CalendarClock = createLucideIcon("calendar-clock", [
	["path", {
		d: "M16 14v2.2l1.6 1",
		key: "fo4ql5"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["path", {
		d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5",
		key: "1osxxc"
	}],
	["path", {
		d: "M3 10h5",
		key: "r794hk"
	}],
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["circle", {
		cx: "16",
		cy: "16",
		r: "6",
		key: "qoo3c4"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/calendar.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Calendar = createLucideIcon("calendar", [
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		key: "1hopcy"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/check-check.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CheckCheck = createLucideIcon("check-check", [["path", {
	d: "M18 6 7 17l-5-5",
	key: "116fxf"
}], ["path", {
	d: "m22 10-7.5 7.5L13 16",
	key: "ke71qq"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/check.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Check = createLucideIcon("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/chevron-down.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronDown = createLucideIcon("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/chevron-left.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronLeft = createLucideIcon("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/chevron-right.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronRight = createLucideIcon("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/chevron-up.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronUp = createLucideIcon("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/chevrons-down-up.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronsDownUp = createLucideIcon("chevrons-down-up", [["path", {
	d: "m7 20 5-5 5 5",
	key: "13a0gw"
}], ["path", {
	d: "m7 4 5 5 5-5",
	key: "1kwcof"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/chevrons-up-down.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronsUpDown = createLucideIcon("chevrons-up-down", [["path", {
	d: "m7 15 5 5 5-5",
	key: "1hf1tw"
}], ["path", {
	d: "m7 9 5-5 5 5",
	key: "sgt6xg"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/circle-alert.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleAlert = createLucideIcon("circle-alert", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "8",
		y2: "12",
		key: "1pkeuh"
	}],
	["line", {
		x1: "12",
		x2: "12.01",
		y1: "16",
		y2: "16",
		key: "4dfq90"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/circle-check.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleCheck = createLucideIcon("circle-check", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/circle-plus.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CirclePlus = createLucideIcon("circle-plus", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M8 12h8",
		key: "1wcyev"
	}],
	["path", {
		d: "M12 8v8",
		key: "napkw2"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/circle-x.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleX = createLucideIcon("circle-x", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "m15 9-6 6",
		key: "1uzhvr"
	}],
	["path", {
		d: "m9 9 6 6",
		key: "z0biqf"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/clipboard-check.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ClipboardCheck = createLucideIcon("clipboard-check", [
	["rect", {
		width: "8",
		height: "4",
		x: "8",
		y: "2",
		rx: "1",
		ry: "1",
		key: "tgr4d6"
	}],
	["path", {
		d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
		key: "116196"
	}],
	["path", {
		d: "m9 14 2 2 4-4",
		key: "df797q"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/clipboard-list.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ClipboardList = createLucideIcon("clipboard-list", [
	["rect", {
		width: "8",
		height: "4",
		x: "8",
		y: "2",
		rx: "1",
		ry: "1",
		key: "tgr4d6"
	}],
	["path", {
		d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
		key: "116196"
	}],
	["path", {
		d: "M12 11h4",
		key: "1jrz19"
	}],
	["path", {
		d: "M12 16h4",
		key: "n85exb"
	}],
	["path", {
		d: "M8 11h.01",
		key: "1dfujw"
	}],
	["path", {
		d: "M8 16h.01",
		key: "18s6g9"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/clipboard-paste.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ClipboardPaste = createLucideIcon("clipboard-paste", [
	["path", {
		d: "M11 14h10",
		key: "1w8e9d"
	}],
	["path", {
		d: "M16 4h2a2 2 0 0 1 2 2v1.344",
		key: "1e62lh"
	}],
	["path", {
		d: "m17 18 4-4-4-4",
		key: "z2g111"
	}],
	["path", {
		d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113",
		key: "bjbb7m"
	}],
	["rect", {
		x: "8",
		y: "2",
		width: "8",
		height: "4",
		rx: "1",
		key: "ublpy"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/clock.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Clock = createLucideIcon("clock", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "M12 6v6l4 2",
	key: "mmk7yg"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/code-xml.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CodeXml = createLucideIcon("code-xml", [
	["path", {
		d: "m18 16 4-4-4-4",
		key: "1inbqp"
	}],
	["path", {
		d: "m6 8-4 4 4 4",
		key: "15zrgr"
	}],
	["path", {
		d: "m14.5 4-5 16",
		key: "e7oirm"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/copy.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Copy = createLucideIcon("copy", [["rect", {
	width: "14",
	height: "14",
	x: "8",
	y: "8",
	rx: "2",
	ry: "2",
	key: "17jyea"
}], ["path", {
	d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
	key: "zix9uf"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/cpu.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Cpu = createLucideIcon("cpu", [
	["path", {
		d: "M12 20v2",
		key: "1lh1kg"
	}],
	["path", {
		d: "M12 2v2",
		key: "tus03m"
	}],
	["path", {
		d: "M17 20v2",
		key: "1rnc9c"
	}],
	["path", {
		d: "M17 2v2",
		key: "11trls"
	}],
	["path", {
		d: "M2 12h2",
		key: "1t8f8n"
	}],
	["path", {
		d: "M2 17h2",
		key: "7oei6x"
	}],
	["path", {
		d: "M2 7h2",
		key: "asdhe0"
	}],
	["path", {
		d: "M20 12h2",
		key: "1q8mjw"
	}],
	["path", {
		d: "M20 17h2",
		key: "1fpfkl"
	}],
	["path", {
		d: "M20 7h2",
		key: "1o8tra"
	}],
	["path", {
		d: "M7 20v2",
		key: "4gnj0m"
	}],
	["path", {
		d: "M7 2v2",
		key: "1i4yhu"
	}],
	["rect", {
		x: "4",
		y: "4",
		width: "16",
		height: "16",
		rx: "2",
		key: "1vbyd7"
	}],
	["rect", {
		x: "8",
		y: "8",
		width: "8",
		height: "8",
		rx: "1",
		key: "z9xiuo"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/credit-card.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CreditCard = createLucideIcon("credit-card", [["rect", {
	width: "20",
	height: "14",
	x: "2",
	y: "5",
	rx: "2",
	key: "ynyp8z"
}], ["line", {
	x1: "2",
	x2: "22",
	y1: "10",
	y2: "10",
	key: "1b3vmo"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/database.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Database = createLucideIcon("database", [
	["ellipse", {
		cx: "12",
		cy: "5",
		rx: "9",
		ry: "3",
		key: "msslwz"
	}],
	["path", {
		d: "M3 5V19A9 3 0 0 0 21 19V5",
		key: "1wlel7"
	}],
	["path", {
		d: "M3 12A9 3 0 0 0 21 12",
		key: "mv7ke4"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/download.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Download = createLucideIcon("download", [
	["path", {
		d: "M12 15V3",
		key: "m9g1x1"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["path", {
		d: "m7 10 5 5 5-5",
		key: "brsn70"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/external-link.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ExternalLink = createLucideIcon("external-link", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "M10 14 21 3",
		key: "gplh6r"
	}],
	["path", {
		d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
		key: "a6xqqp"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/eye-off.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var EyeOff = createLucideIcon("eye-off", [
	["path", {
		d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
		key: "ct8e1f"
	}],
	["path", {
		d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
		key: "151rxh"
	}],
	["path", {
		d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
		key: "13bj9a"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/eye.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Eye = createLucideIcon("eye", [["path", {
	d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
	key: "1nclc0"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/file-archive.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileArchive = createLucideIcon("file-archive", [
	["path", {
		d: "M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5",
		key: "4pqfef"
	}],
	["path", {
		d: "M14 2v5a1 1 0 0 0 1 1h5",
		key: "wfsgrz"
	}],
	["path", {
		d: "M8 12v-1",
		key: "1ej8lb"
	}],
	["path", {
		d: "M8 18v-2",
		key: "qcmpov"
	}],
	["path", {
		d: "M8 7V6",
		key: "1nbb54"
	}],
	["circle", {
		cx: "8",
		cy: "20",
		r: "2",
		key: "ckkr5m"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/file-spreadsheet.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileSpreadsheet = createLucideIcon("file-spreadsheet", [
	["path", {
		d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
		key: "1oefj6"
	}],
	["path", {
		d: "M14 2v5a1 1 0 0 0 1 1h5",
		key: "wfsgrz"
	}],
	["path", {
		d: "M8 13h2",
		key: "yr2amv"
	}],
	["path", {
		d: "M14 13h2",
		key: "un5t4a"
	}],
	["path", {
		d: "M8 17h2",
		key: "2yhykz"
	}],
	["path", {
		d: "M14 17h2",
		key: "10kma7"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/file-text.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileText = createLucideIcon("file-text", [
	["path", {
		d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
		key: "1oefj6"
	}],
	["path", {
		d: "M14 2v5a1 1 0 0 0 1 1h5",
		key: "wfsgrz"
	}],
	["path", {
		d: "M10 9H8",
		key: "b1mrlr"
	}],
	["path", {
		d: "M16 13H8",
		key: "t4e002"
	}],
	["path", {
		d: "M16 17H8",
		key: "z1uh3a"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/file-up.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileUp = createLucideIcon("file-up", [
	["path", {
		d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
		key: "1oefj6"
	}],
	["path", {
		d: "M14 2v5a1 1 0 0 0 1 1h5",
		key: "wfsgrz"
	}],
	["path", {
		d: "M12 12v6",
		key: "3ahymv"
	}],
	["path", {
		d: "m15 15-3-3-3 3",
		key: "15xj92"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/folder-tree.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FolderTree = createLucideIcon("folder-tree", [
	["path", {
		d: "M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
		key: "hod4my"
	}],
	["path", {
		d: "M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
		key: "w4yl2u"
	}],
	["path", {
		d: "M3 5a2 2 0 0 0 2 2h3",
		key: "f2jnh7"
	}],
	["path", {
		d: "M3 3v13a2 2 0 0 0 2 2h3",
		key: "k8epm1"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/frame.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Frame = createLucideIcon("frame", [
	["line", {
		x1: "22",
		x2: "2",
		y1: "6",
		y2: "6",
		key: "15w7dq"
	}],
	["line", {
		x1: "22",
		x2: "2",
		y1: "18",
		y2: "18",
		key: "1ip48p"
	}],
	["line", {
		x1: "6",
		x2: "6",
		y1: "2",
		y2: "22",
		key: "a2lnyx"
	}],
	["line", {
		x1: "18",
		x2: "18",
		y1: "2",
		y2: "22",
		key: "8vb6jd"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/gift.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Gift = createLucideIcon("gift", [
	["path", {
		d: "M12 7v14",
		key: "1akyts"
	}],
	["path", {
		d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8",
		key: "1sqzm4"
	}],
	["path", {
		d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5",
		key: "kc0143"
	}],
	["rect", {
		x: "3",
		y: "7",
		width: "18",
		height: "4",
		rx: "1",
		key: "1hberx"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/grip-vertical.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var GripVertical = createLucideIcon("grip-vertical", [
	["circle", {
		cx: "9",
		cy: "12",
		r: "1",
		key: "1vctgf"
	}],
	["circle", {
		cx: "9",
		cy: "5",
		r: "1",
		key: "hp0tcf"
	}],
	["circle", {
		cx: "9",
		cy: "19",
		r: "1",
		key: "fkjjf6"
	}],
	["circle", {
		cx: "15",
		cy: "12",
		r: "1",
		key: "1tmaij"
	}],
	["circle", {
		cx: "15",
		cy: "5",
		r: "1",
		key: "19l28e"
	}],
	["circle", {
		cx: "15",
		cy: "19",
		r: "1",
		key: "f4zoj3"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/handshake.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Handshake = createLucideIcon("handshake", [
	["path", {
		d: "m11 17 2 2a1 1 0 1 0 3-3",
		key: "efffak"
	}],
	["path", {
		d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
		key: "9pr0kb"
	}],
	["path", {
		d: "m21 3 1 11h-2",
		key: "1tisrp"
	}],
	["path", {
		d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",
		key: "1uvwmv"
	}],
	["path", {
		d: "M3 4h8",
		key: "1ep09j"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/house.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var House = createLucideIcon("house", [["path", {
	d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",
	key: "5wwlr5"
}], ["path", {
	d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
	key: "r6nss1"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/image.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Image = createLucideIcon("image", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		ry: "2",
		key: "1m3agn"
	}],
	["circle", {
		cx: "9",
		cy: "9",
		r: "2",
		key: "af1f0g"
	}],
	["path", {
		d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",
		key: "1xmnt7"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/info.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Info = createLucideIcon("info", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 16v-4",
		key: "1dtifu"
	}],
	["path", {
		d: "M12 8h.01",
		key: "e9boi3"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/key-round.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var KeyRound = createLucideIcon("key-round", [["path", {
	d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
	key: "1s6t7t"
}], ["circle", {
	cx: "16.5",
	cy: "7.5",
	r: ".5",
	fill: "currentColor",
	key: "w0ekpg"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/layers.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Layers = createLucideIcon("layers", [
	["path", {
		d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
		key: "zw3jo"
	}],
	["path", {
		d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
		key: "1wduqc"
	}],
	["path", {
		d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
		key: "kqbvx6"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/layout-grid.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LayoutGrid = createLucideIcon("layout-grid", [
	["rect", {
		width: "7",
		height: "7",
		x: "3",
		y: "3",
		rx: "1",
		key: "1g98yp"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "14",
		y: "3",
		rx: "1",
		key: "6d4xhi"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "14",
		y: "14",
		rx: "1",
		key: "nxv5o0"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "3",
		y: "14",
		rx: "1",
		key: "1bb6yr"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/lightbulb.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Lightbulb = createLucideIcon("lightbulb", [
	["path", {
		d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
		key: "1gvzjb"
	}],
	["path", {
		d: "M9 18h6",
		key: "x1upvd"
	}],
	["path", {
		d: "M10 22h4",
		key: "ceow96"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/link-2.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Link2 = createLucideIcon("link-2", [
	["path", {
		d: "M9 17H7A5 5 0 0 1 7 7h2",
		key: "8i5ue5"
	}],
	["path", {
		d: "M15 7h2a5 5 0 1 1 0 10h-2",
		key: "1b9ql8"
	}],
	["line", {
		x1: "8",
		x2: "16",
		y1: "12",
		y2: "12",
		key: "1jonct"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/list-filter.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ListFilter = createLucideIcon("list-filter", [
	["path", {
		d: "M2 5h20",
		key: "1fs1ex"
	}],
	["path", {
		d: "M6 12h12",
		key: "8npq4p"
	}],
	["path", {
		d: "M9 19h6",
		key: "456am0"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/loader-circle.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LoaderCircle = createLucideIcon("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/mail.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Mail = createLucideIcon("mail", [["path", {
	d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
	key: "132q7q"
}], ["rect", {
	x: "2",
	y: "4",
	width: "20",
	height: "16",
	rx: "2",
	key: "izxlao"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/map-pin.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MapPin = createLucideIcon("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/menu.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Menu = createLucideIcon("menu", [
	["path", {
		d: "M4 5h16",
		key: "1tepv9"
	}],
	["path", {
		d: "M4 12h16",
		key: "1lakjw"
	}],
	["path", {
		d: "M4 19h16",
		key: "1djgab"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/monitor.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Monitor = createLucideIcon("monitor", [
	["rect", {
		width: "20",
		height: "14",
		x: "2",
		y: "3",
		rx: "2",
		key: "48i651"
	}],
	["line", {
		x1: "8",
		x2: "16",
		y1: "21",
		y2: "21",
		key: "1svkeh"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "17",
		y2: "21",
		key: "vw1qmm"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/package-check.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var PackageCheck = createLucideIcon("package-check", [
	["path", {
		d: "M12 22V12",
		key: "d0xqtd"
	}],
	["path", {
		d: "m16 17 2 2 4-4",
		key: "uh5qu3"
	}],
	["path", {
		d: "M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753",
		key: "kpkbpo"
	}],
	["path", {
		d: "M3.29 7 12 12l8.71-5",
		key: "19ckod"
	}],
	["path", {
		d: "m7.5 4.27 8.997 5.148",
		key: "9yrvtv"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/package.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Package = createLucideIcon("package", [
	["path", {
		d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
		key: "1a0edw"
	}],
	["path", {
		d: "M12 22V12",
		key: "d0xqtd"
	}],
	["polyline", {
		points: "3.29 7 12 12 20.71 7",
		key: "ousv84"
	}],
	["path", {
		d: "m7.5 4.27 9 5.15",
		key: "1c824w"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/palette.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Palette = createLucideIcon("palette", [
	["path", {
		d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
		key: "e79jfc"
	}],
	["circle", {
		cx: "13.5",
		cy: "6.5",
		r: ".5",
		fill: "currentColor",
		key: "1okk4w"
	}],
	["circle", {
		cx: "17.5",
		cy: "10.5",
		r: ".5",
		fill: "currentColor",
		key: "f64h9f"
	}],
	["circle", {
		cx: "6.5",
		cy: "12.5",
		r: ".5",
		fill: "currentColor",
		key: "qy21gx"
	}],
	["circle", {
		cx: "8.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor",
		key: "fotxhn"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/paperclip.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Paperclip = createLucideIcon("paperclip", [["path", {
	d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",
	key: "1miecu"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/pencil.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Pencil = createLucideIcon("pencil", [["path", {
	d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
	key: "1a8usu"
}], ["path", {
	d: "m15 5 4 4",
	key: "1mk7zo"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/percent.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Percent = createLucideIcon("percent", [
	["line", {
		x1: "19",
		x2: "5",
		y1: "5",
		y2: "19",
		key: "1x9vlm"
	}],
	["circle", {
		cx: "6.5",
		cy: "6.5",
		r: "2.5",
		key: "4mh3h7"
	}],
	["circle", {
		cx: "17.5",
		cy: "17.5",
		r: "2.5",
		key: "1mdrzq"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/phone-call.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var PhoneCall = createLucideIcon("phone-call", [
	["path", {
		d: "M13 2a9 9 0 0 1 9 9",
		key: "1itnx2"
	}],
	["path", {
		d: "M13 6a5 5 0 0 1 5 5",
		key: "11nki7"
	}],
	["path", {
		d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
		key: "9njp5v"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/phone.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Phone = createLucideIcon("phone", [["path", {
	d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
	key: "9njp5v"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/radio.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Radio = createLucideIcon("radio", [
	["path", {
		d: "M16.247 7.761a6 6 0 0 1 0 8.478",
		key: "1fwjs5"
	}],
	["path", {
		d: "M19.075 4.933a10 10 0 0 1 0 14.134",
		key: "ehdyv1"
	}],
	["path", {
		d: "M4.925 19.067a10 10 0 0 1 0-14.134",
		key: "1q22gi"
	}],
	["path", {
		d: "M7.753 16.239a6 6 0 0 1 0-8.478",
		key: "r2q7qm"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "2",
		key: "1c9p78"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/receipt.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Receipt = createLucideIcon("receipt", [
	["path", {
		d: "M12 17V7",
		key: "pyj7ub"
	}],
	["path", {
		d: "M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8",
		key: "1elt7d"
	}],
	["path", {
		d: "M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",
		key: "ycz6yz"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/refresh-cw.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RefreshCw = createLucideIcon("refresh-cw", [
	["path", {
		d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
		key: "v9h5vc"
	}],
	["path", {
		d: "M21 3v5h-5",
		key: "1q7to0"
	}],
	["path", {
		d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
		key: "3uifl3"
	}],
	["path", {
		d: "M8 16H3v5",
		key: "1cv678"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/rocket.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Rocket = createLucideIcon("rocket", [
	["path", {
		d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",
		key: "qeys4"
	}],
	["path", {
		d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",
		key: "u4xsad"
	}],
	["path", {
		d: "M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",
		key: "676m9"
	}],
	["path", {
		d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",
		key: "92ym6u"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/rotate-ccw.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RotateCcw = createLucideIcon("rotate-ccw", [["path", {
	d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
	key: "1357e3"
}], ["path", {
	d: "M3 3v5h5",
	key: "1xhq8a"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/rotate-cw.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RotateCw = createLucideIcon("rotate-cw", [["path", {
	d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",
	key: "1p45f6"
}], ["path", {
	d: "M21 3v5h-5",
	key: "1q7to0"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/save.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Save = createLucideIcon("save", [
	["path", {
		d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		key: "1c8476"
	}],
	["path", {
		d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
		key: "1ydtos"
	}],
	["path", {
		d: "M7 3v4a1 1 0 0 0 1 1h7",
		key: "t51u73"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/search.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Search = createLucideIcon("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/send.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Send = createLucideIcon("send", [["path", {
	d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
	key: "1ffxy3"
}], ["path", {
	d: "m21.854 2.147-10.94 10.939",
	key: "12cjpa"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/settings.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Settings = createLucideIcon("settings", [["path", {
	d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
	key: "1i5ecw"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/share-2.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Share2 = createLucideIcon("share-2", [
	["circle", {
		cx: "18",
		cy: "5",
		r: "3",
		key: "gq8acd"
	}],
	["circle", {
		cx: "6",
		cy: "12",
		r: "3",
		key: "w7nqdw"
	}],
	["circle", {
		cx: "18",
		cy: "19",
		r: "3",
		key: "1xt0gg"
	}],
	["line", {
		x1: "8.59",
		x2: "15.42",
		y1: "13.51",
		y2: "17.49",
		key: "47mynk"
	}],
	["line", {
		x1: "15.41",
		x2: "8.59",
		y1: "6.51",
		y2: "10.49",
		key: "1n3mei"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/shield-alert.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldAlert = createLucideIcon("shield-alert", [
	["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}],
	["path", {
		d: "M12 8v4",
		key: "1got3b"
	}],
	["path", {
		d: "M12 16h.01",
		key: "1drbdi"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/shield-check.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldCheck = createLucideIcon("shield-check", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/shopping-bag.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShoppingBag = createLucideIcon("shopping-bag", [
	["path", {
		d: "M16 10a4 4 0 0 1-8 0",
		key: "1ltviw"
	}],
	["path", {
		d: "M3.103 6.034h17.794",
		key: "awc11p"
	}],
	["path", {
		d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",
		key: "o988cm"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/shopping-cart.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShoppingCart = createLucideIcon("shopping-cart", [
	["circle", {
		cx: "8",
		cy: "21",
		r: "1",
		key: "jimo8o"
	}],
	["circle", {
		cx: "19",
		cy: "21",
		r: "1",
		key: "13723u"
	}],
	["path", {
		d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
		key: "9zh506"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/sparkles.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sparkles = createLucideIcon("sparkles", [
	["path", {
		d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
		key: "1s2grr"
	}],
	["path", {
		d: "M20 2v4",
		key: "1rf3ol"
	}],
	["path", {
		d: "M22 4h-4",
		key: "gwowj6"
	}],
	["circle", {
		cx: "4",
		cy: "20",
		r: "2",
		key: "6kqj1y"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/store.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Store = createLucideIcon("store", [
	["path", {
		d: "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5",
		key: "slp6dd"
	}],
	["path", {
		d: "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",
		key: "o0xfot"
	}],
	["path", {
		d: "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05",
		key: "wn3emo"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/thermometer.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Thermometer = createLucideIcon("thermometer", [["path", {
	d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z",
	key: "17jzev"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/trash-2.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Trash2 = createLucideIcon("trash-2", [
	["path", {
		d: "M10 11v6",
		key: "nco0om"
	}],
	["path", {
		d: "M14 11v6",
		key: "outv1u"
	}],
	["path", {
		d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
		key: "miytrc"
	}],
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
		key: "e791ji"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/triangle-alert.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TriangleAlert = createLucideIcon("triangle-alert", [
	["path", {
		d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
		key: "wmoenq"
	}],
	["path", {
		d: "M12 9v4",
		key: "juzpu7"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/truck.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Truck = createLucideIcon("truck", [
	["path", {
		d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",
		key: "wrbu53"
	}],
	["path", {
		d: "M15 18H9",
		key: "1lyqi6"
	}],
	["path", {
		d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
		key: "lysw3i"
	}],
	["circle", {
		cx: "17",
		cy: "18",
		r: "2",
		key: "332jqn"
	}],
	["circle", {
		cx: "7",
		cy: "18",
		r: "2",
		key: "19iecd"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/upload.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Upload = createLucideIcon("upload", [
	["path", {
		d: "M12 3v12",
		key: "1x0j5s"
	}],
	["path", {
		d: "m17 8-5-5-5 5",
		key: "7q97r8"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/user.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var User = createLucideIcon("user", [["path", {
	d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
	key: "975kel"
}], ["circle", {
	cx: "12",
	cy: "7",
	r: "4",
	key: "17ys0d"
}]]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/watch.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Watch = createLucideIcon("watch", [
	["path", {
		d: "M12 10v2.2l1.6 1",
		key: "n3r21l"
	}],
	["path", {
		d: "m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05",
		key: "18k57s"
	}],
	["path", {
		d: "m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05",
		key: "16ny36"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "6",
		key: "1vlfrh"
	}]
]);
// node_modules/.pnpm/lucide-vue-next@1.0.0_vue@3.5.45/node_modules/lucide-vue-next/dist/esm/icons/x.js
/**
* @license lucide-vue-next v1.0.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var X = createLucideIcon("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
// \0plugin-vue:export-helper
var _plugin_vue_export_helper_default = (sfc, props) => {
	const target = sfc.__vccOpts || sfc;
	for (const [key, val] of props) target[key] = val;
	return target;
};
// src/components/CategoryIcon.vue
var CATEGORY_ICON_OPTIONS = [
	{
		key: "clock",
		label: "Часы настенные",
		component: Clock
	},
	{
		key: "table_clock",
		label: "Часы настольные",
		component: CalendarClock
	},
	{
		key: "alarm",
		label: "Будильники",
		component: AlarmClock
	},
	{
		key: "digital_clock",
		label: "Часы электронные",
		component: Monitor
	},
	{
		key: "calculator",
		label: "Калькуляторы",
		component: Calculator
	},
	{
		key: "watch",
		label: "Часы наручные",
		component: Watch
	},
	{
		key: "straps",
		label: "Ремешки, браслеты",
		component: Link2
	},
	{
		key: "photo_frame",
		label: "Фоторамки",
		component: Frame
	},
	{
		key: "new",
		label: "Новинки / Хиты",
		component: Sparkles
	},
	{
		key: "gift",
		label: "Подарки",
		component: Gift
	},
	{
		key: "promo",
		label: "Скидки / Акции",
		component: Percent
	},
	{
		key: "electronics",
		label: "Электроника",
		component: Cpu
	},
	{
		key: "lightbulb",
		label: "Подсветка",
		component: Lightbulb
	},
	{
		key: "accessories",
		label: "Батарейки",
		component: BatteryCharging
	}
];
var iconMap = {
	all: LayoutGrid,
	...Object.fromEntries(CATEGORY_ICON_OPTIONS.map((item) => [item.key, item.component])),
	weather: Thermometer,
	radio: Radio,
	"⌚": Watch,
	"🕰️": Clock,
	"🕰": Clock,
	"⏰": AlarmClock,
	"⏱️": AlarmClock,
	"🌡️": Thermometer,
	"🌡": Thermometer,
	"⛅": Thermometer,
	"📻": Radio,
	"🔋": BatteryCharging,
	"🔌": Cpu,
	"🎁": Gift,
	"✨": Sparkles,
	"📋": LayoutGrid
};
var CategoryIcon_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "CategoryIcon",
	props: {
		icon: {
			type: String,
			default: ""
		},
		size: {
			type: [Number, String],
			default: 18
		}
	},
	setup(__props) {
		const props = __props;
		const resolvedComponent = computed(() => {
			return iconMap[(props.icon || "").trim()] || Watch;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(resolveDynamicComponent(resolvedComponent.value), {
				size: Number(__props.size),
				"stroke-width": 2,
				class: "category-svg-icon"
			}, null, 8, ["size"]);
		};
	}
}, [["__scopeId", "data-v-73549109"]]);
// src/components/Navbar.vue
var _hoisted_1$39 = { class: "header" };
var _hoisted_2$39 = { class: "container header-inner" };
var _hoisted_3$39 = {
	class: "desktop-nav",
	"aria-label": "Основная навигация"
};
var _hoisted_4$39 = { class: "search-group" };
var _hoisted_5$38 = {
	type: "submit",
	class: "search-submit",
	"aria-label": "Найти"
};
var _hoisted_6$34 = { class: "header-actions" };
var _hoisted_7$33 = { class: "auth-buttons" };
var _hoisted_8$32 = {
	key: 0,
	class: "user-profile-pill"
};
var _hoisted_9$30 = { class: "user-meta" };
var _hoisted_10$29 = { class: "user-name" };
var _hoisted_11$28 = {
	key: 0,
	class: "user-badge wholesale"
};
var _hoisted_12$24 = {
	key: 1,
	class: "user-badge"
};
var _hoisted_13$22 = {
	key: 0,
	class: "cart-badge"
};
var _hoisted_14$19 = {
	key: 0,
	class: "catalog-drawer"
};
var _hoisted_15$15 = { class: "drawer-header" };
var _hoisted_16$15 = { class: "drawer-body" };
var _hoisted_17$14 = { class: "category-list" };
var _hoisted_18$14 = { class: "cat-icon" };
var _hoisted_19$13 = ["onMouseenter", "onClick"];
var _hoisted_20$12 = { class: "cat-icon" };
var _hoisted_21$10 = { class: "cat-name" };
var _hoisted_22$9 = { class: "cat-icon" };
var _hoisted_23$9 = { class: "cat-icon" };
var _hoisted_24$9 = {
	key: 0,
	class: "subcategory-panel"
};
var _hoisted_25$9 = { class: "subcat-title" };
var _hoisted_26$9 = { class: "subcat-list" };
var _hoisted_27$9 = ["onClick"];
var _hoisted_28$9 = { class: "drawer-mobile-auth" };
var _hoisted_29$9 = {
	key: 0,
	class: "mobile-user-card"
};
var _hoisted_30$8 = { class: "mobile-user-name" };
var _hoisted_31$8 = {
	key: 0,
	class: "user-badge wholesale"
};
var _hoisted_32$8 = {
	key: 1,
	class: "user-badge"
};
var Navbar_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "Navbar",
	props: {
		cartCount: {
			type: Number,
			default: 0
		},
		currentUser: {
			type: Object,
			default: null
		},
		categories: {
			type: Array,
			default: () => []
		}
	},
	emits: [
		"open-auth",
		"logout",
		"open-cart",
		"update-search",
		"select-category",
		"open-account",
		"go-home",
		"go-catalog",
		"go-about",
		"go-cooperation"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const isCatalogOpen = /* @__PURE__ */ ref(false);
		const activeCategory = /* @__PURE__ */ ref(0);
		const searchQuery = /* @__PURE__ */ ref("");
		const toggleCatalog = () => {
			isCatalogOpen.value = !isCatalogOpen.value;
		};
		const closeCatalog = () => {
			isCatalogOpen.value = false;
		};
		const onSearchInput = () => {
			emit("update-search", searchQuery.value);
		};
		const handleSearch = () => {
			emit("update-search", searchQuery.value);
		};
		const clearSearch = () => {
			searchQuery.value = "";
			emit("update-search", "");
		};
		const selectCategory = (categoryName, subcategoryName = "") => {
			emit("select-category", {
				category: categoryName,
				subcategory: subcategoryName
			});
			closeCatalog();
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [
				createBaseVNode("header", _hoisted_1$39, [createBaseVNode("div", _hoisted_2$39, [
					createBaseVNode("a", {
						href: "/",
						class: "logo-slot",
						onClick: _cache[0] || (_cache[0] = withModifiers(($event) => {
							clearSearch();
							closeCatalog();
							emit("go-home");
						}, ["prevent"]))
					}, [..._cache[19] || (_cache[19] = [createBaseVNode("span", { class: "brand-name" }, [createTextVNode("Сандрин"), createBaseVNode("span", { class: "brand-accent" }, "Тайм")], -1)])]),
					createBaseVNode("nav", _hoisted_3$39, [
						createBaseVNode("a", {
							href: "/",
							class: normalizeClass(["nav-pill", { active: _ctx.$route.name === "home" }]),
							onClick: _cache[1] || (_cache[1] = withModifiers(($event) => {
								clearSearch();
								emit("go-home");
							}, ["prevent"]))
						}, [createVNode(unref(House), {
							size: 16,
							"stroke-width": 2.2
						}), _cache[20] || (_cache[20] = createBaseVNode("span", null, "Главная", -1))], 2),
						createBaseVNode("a", {
							href: "/catalog",
							class: normalizeClass(["nav-pill", { active: _ctx.$route.name === "catalog" || _ctx.$route.name === "product" }]),
							onClick: _cache[2] || (_cache[2] = withModifiers(($event) => emit("go-catalog"), ["prevent"]))
						}, [createVNode(unref(Watch), {
							size: 16,
							"stroke-width": 2.2
						}), _cache[21] || (_cache[21] = createBaseVNode("span", null, "Каталог", -1))], 2),
						createBaseVNode("a", {
							href: "/about",
							class: normalizeClass(["nav-pill", { active: _ctx.$route.name === "about" }]),
							onClick: _cache[3] || (_cache[3] = withModifiers(($event) => emit("go-about"), ["prevent"]))
						}, [createVNode(unref(Info), {
							size: 16,
							"stroke-width": 2.2
						}), _cache[22] || (_cache[22] = createBaseVNode("span", null, "О нас", -1))], 2),
						createBaseVNode("a", {
							href: "/cooperation",
							class: normalizeClass(["nav-pill", { active: _ctx.$route.name === "cooperation" }]),
							title: "Часы оптом в Беларуси — условия сотрудничества",
							onClick: _cache[4] || (_cache[4] = withModifiers(($event) => emit("go-cooperation"), ["prevent"]))
						}, [createVNode(unref(Handshake), {
							size: 16,
							"stroke-width": 2.2
						}), _cache[23] || (_cache[23] = createBaseVNode("span", null, "Часы опт", -1))], 2),
						!__props.currentUser ? (openBlock(), createElementBlock("button", {
							key: 0,
							type: "button",
							class: "nav-pill",
							onClick: _cache[5] || (_cache[5] = ($event) => emit("open-auth", "register"))
						}, [createVNode(unref(Building2), {
							size: 16,
							"stroke-width": 2.2
						}), _cache[24] || (_cache[24] = createBaseVNode("span", null, "Опт / Юрлицам", -1))])) : (openBlock(), createElementBlock("button", {
							key: 1,
							type: "button",
							class: "nav-pill",
							onClick: _cache[6] || (_cache[6] = ($event) => emit("open-account"))
						}, [createVNode(unref(ClipboardList), {
							size: 16,
							"stroke-width": 2.2
						}), _cache[25] || (_cache[25] = createBaseVNode("span", null, "Мои заявки", -1))]))
					]),
					createBaseVNode("div", _hoisted_4$39, [createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["wb-catalog-btn", { "is-active": isCatalogOpen.value }]),
						onClick: toggleCatalog,
						"aria-label": "Открыть каталог товаров"
					}, [!isCatalogOpen.value ? (openBlock(), createBlock(unref(Menu), {
						key: 0,
						size: 22,
						"stroke-width": 2.3
					})) : (openBlock(), createBlock(unref(X), {
						key: 1,
						size: 22,
						"stroke-width": 2.3
					}))], 2), createBaseVNode("form", {
						class: "search-bar",
						onSubmit: withModifiers(handleSearch, ["prevent"])
					}, [
						withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => searchQuery.value = $event),
							onInput: onSearchInput,
							type: "text",
							class: "search-input",
							placeholder: "Найти часы, бренд или артикул..."
						}, null, 544), [[vModelText, searchQuery.value]]),
						searchQuery.value ? (openBlock(), createElementBlock("button", {
							key: 0,
							type: "button",
							class: "search-clear",
							onClick: clearSearch,
							"aria-label": "Очистить поиск"
						}, [createVNode(unref(X), { size: 15 })])) : createCommentVNode("", true),
						createBaseVNode("button", _hoisted_5$38, [createVNode(unref(Search), {
							size: 19,
							"stroke-width": 2.2
						})])
					], 32)]),
					createBaseVNode("div", _hoisted_6$34, [createBaseVNode("div", _hoisted_7$33, [__props.currentUser ? (openBlock(), createElementBlock("div", _hoisted_8$32, [createBaseVNode("div", {
						class: "user-clickable-area",
						onClick: _cache[8] || (_cache[8] = ($event) => emit("open-account")),
						title: "Открыть личный кабинет"
					}, [createBaseVNode("div", { class: normalizeClass(["user-avatar", { wholesale: __props.currentUser.role === "wholesale" }]) }, [__props.currentUser.role === "wholesale" ? (openBlock(), createBlock(unref(Building2), {
						key: 0,
						size: 16,
						color: "#f59e0b"
					})) : (openBlock(), createBlock(unref(User), {
						key: 1,
						size: 16,
						color: "#A3D2F9"
					}))], 2), createBaseVNode("div", _hoisted_9$30, [createBaseVNode("span", _hoisted_10$29, toDisplayString(__props.currentUser.name), 1), __props.currentUser.role === "wholesale" ? (openBlock(), createElementBlock("span", _hoisted_11$28, " УНП " + toDisplayString(__props.currentUser.unp), 1)) : (openBlock(), createElementBlock("span", _hoisted_12$24, "Мои заявки"))])]), createBaseVNode("button", {
						type: "button",
						class: "btn-logout",
						onClick: _cache[9] || (_cache[9] = ($event) => emit("logout")),
						title: "Выйти из аккаунта"
					}, " Выйти ")])) : (openBlock(), createElementBlock("button", {
						key: 1,
						type: "button",
						class: "btn-login",
						onClick: _cache[10] || (_cache[10] = ($event) => emit("open-auth", "login"))
					}, [createVNode(unref(User), {
						size: 18,
						"stroke-width": 2.2
					}), _cache[26] || (_cache[26] = createBaseVNode("span", null, "Войти", -1))]))]), createBaseVNode("button", {
						type: "button",
						class: "btn-cart",
						"aria-label": "Корзина",
						onClick: _cache[11] || (_cache[11] = ($event) => {
							closeCatalog();
							emit("open-cart");
						})
					}, [
						createVNode(unref(ShoppingCart), {
							size: 20,
							"stroke-width": 2.1
						}),
						_cache[27] || (_cache[27] = createBaseVNode("span", { class: "cart-text" }, "Корзина", -1)),
						__props.cartCount > 0 ? (openBlock(), createElementBlock("span", _hoisted_13$22, toDisplayString(__props.cartCount), 1)) : createCommentVNode("", true)
					])])
				])]),
				createVNode(Transition, { name: "fade" }, {
					default: withCtx(() => [isCatalogOpen.value ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: "drawer-backdrop",
						onClick: closeCatalog
					})) : createCommentVNode("", true)]),
					_: 1
				}),
				createVNode(Transition, { name: "slide-left" }, {
					default: withCtx(() => [isCatalogOpen.value ? (openBlock(), createElementBlock("aside", _hoisted_14$19, [createBaseVNode("div", _hoisted_15$15, [_cache[28] || (_cache[28] = createBaseVNode("h2", { class: "drawer-title" }, "Каталог товаров", -1)), createBaseVNode("button", {
						type: "button",
						class: "drawer-close",
						onClick: closeCatalog,
						"aria-label": "Закрыть"
					}, [createVNode(unref(X), { size: 18 })])]), createBaseVNode("div", _hoisted_16$15, [
						createBaseVNode("ul", _hoisted_17$14, [
							createBaseVNode("li", {
								class: "category-item",
								onClick: _cache[12] || (_cache[12] = ($event) => selectCategory(""))
							}, [
								createBaseVNode("span", _hoisted_18$14, [createVNode(unref(LayoutGrid), { size: 18 })]),
								_cache[29] || (_cache[29] = createBaseVNode("span", { class: "cat-name" }, "Все товары каталога", -1)),
								createVNode(unref(ChevronRight), {
									size: 16,
									class: "cat-arrow"
								})
							]),
							(openBlock(true), createElementBlock(Fragment, null, renderList(__props.categories, (cat, index) => {
								return openBlock(), createElementBlock("li", {
									key: cat.id,
									class: normalizeClass(["category-item", { active: activeCategory.value === index }]),
									onMouseenter: ($event) => activeCategory.value = index,
									onClick: ($event) => selectCategory(cat.name)
								}, [
									createBaseVNode("span", _hoisted_20$12, [createVNode(CategoryIcon_default, {
										icon: cat.icon,
										size: 18
									}, null, 8, ["icon"])]),
									createBaseVNode("span", _hoisted_21$10, toDisplayString(cat.name), 1),
									createVNode(unref(ChevronRight), {
										size: 16,
										class: "cat-arrow"
									})
								], 42, _hoisted_19$13);
							}), 128)),
							_cache[32] || (_cache[32] = createBaseVNode("li", { class: "drawer-info-divider" }, "Информация", -1)),
							createBaseVNode("li", {
								class: normalizeClass(["category-item drawer-info-item", { active: _ctx.$route.name === "about" }]),
								onClick: _cache[13] || (_cache[13] = ($event) => {
									closeCatalog();
									emit("go-about");
								})
							}, [
								createBaseVNode("span", _hoisted_22$9, [createVNode(unref(Info), { size: 18 })]),
								_cache[30] || (_cache[30] = createBaseVNode("span", { class: "cat-name" }, "О компании", -1)),
								createVNode(unref(ChevronRight), {
									size: 16,
									class: "cat-arrow"
								})
							], 2),
							createBaseVNode("li", {
								class: normalizeClass(["category-item drawer-info-item", { active: _ctx.$route.name === "cooperation" }]),
								onClick: _cache[14] || (_cache[14] = ($event) => {
									closeCatalog();
									emit("go-cooperation");
								})
							}, [
								createBaseVNode("span", _hoisted_23$9, [createVNode(unref(Handshake), { size: 18 })]),
								_cache[31] || (_cache[31] = createBaseVNode("span", { class: "cat-name" }, "Часы оптом — Условия сотрудничества", -1)),
								createVNode(unref(ChevronRight), {
									size: 16,
									class: "cat-arrow"
								})
							], 2)
						]),
						__props.categories[activeCategory.value] ? (openBlock(), createElementBlock("div", _hoisted_24$9, [createBaseVNode("h3", _hoisted_25$9, toDisplayString(__props.categories[activeCategory.value].name), 1), createBaseVNode("ul", _hoisted_26$9, [createBaseVNode("li", null, [createBaseVNode("a", {
							href: "#catalog",
							class: "subcat-link all-cat-link",
							onClick: _cache[15] || (_cache[15] = withModifiers(($event) => selectCategory(__props.categories[activeCategory.value].name, ""), ["prevent"]))
						}, " Смотреть все в разделе «" + toDisplayString(__props.categories[activeCategory.value].name) + "» → ", 1)]), (openBlock(true), createElementBlock(Fragment, null, renderList(__props.categories[activeCategory.value].subcategories, (sub) => {
							return openBlock(), createElementBlock("li", { key: sub }, [createBaseVNode("a", {
								href: "#catalog",
								class: "subcat-link",
								onClick: withModifiers(($event) => selectCategory(__props.categories[activeCategory.value].name, sub), ["prevent"])
							}, toDisplayString(sub), 9, _hoisted_27$9)]);
						}), 128))])])) : createCommentVNode("", true),
						createBaseVNode("div", _hoisted_28$9, [__props.currentUser ? (openBlock(), createElementBlock("div", _hoisted_29$9, [createBaseVNode("div", {
							class: "mobile-user-info",
							onClick: _cache[16] || (_cache[16] = ($event) => {
								closeCatalog();
								emit("open-account");
							})
						}, [createBaseVNode("span", _hoisted_30$8, toDisplayString(__props.currentUser.name), 1), __props.currentUser.role === "wholesale" ? (openBlock(), createElementBlock("span", _hoisted_31$8, " Опт • УНП " + toDisplayString(__props.currentUser.unp), 1)) : (openBlock(), createElementBlock("span", _hoisted_32$8, "Розничный покупатель"))]), createBaseVNode("button", {
							type: "button",
							class: "btn-logout mobile-logout-btn",
							onClick: _cache[17] || (_cache[17] = ($event) => {
								closeCatalog();
								emit("logout");
							})
						}, " Выйти ")])) : (openBlock(), createElementBlock("button", {
							key: 1,
							type: "button",
							class: "btn-login full-btn",
							onClick: _cache[18] || (_cache[18] = ($event) => {
								closeCatalog();
								emit("open-auth", "login");
							})
						}, " Войти или зарегистрироваться "))])
					])])) : createCommentVNode("", true)]),
					_: 1
				})
			], 64);
		};
	}
}, [["__scopeId", "data-v-c6b9b989"]]);
// src/utils/orderStatuses.js
var import_xlsx_min = /* @__PURE__ */ __toESM(require_xlsx_min(), 1);
/**
* Нормализация legacy-статусов из старых заказов в БД.
* Normalize legacy statuses from older database records.
*/
function normalizeOrderStatus(status) {
	if (status === "europost_pending") return "delivery_clarifying";
	return status || "processing";
}
/**
* Единый справочник статусов заказа.
* Single source of truth for order statuses across admin, account, and Excel export.
*/
var ORDER_STATUS_META = {
	processing: {
		value: "processing",
		label: "В обработке",
		shortLabel: "В обработке",
		icon: Clock,
		bg: "#e0f2fe",
		color: "#0369a1",
		isArchive: false
	},
	delivery_clarifying: {
		value: "delivery_clarifying",
		label: "Уточняется стоимость доставки",
		shortLabel: "Уточн. доставка",
		icon: Calculator,
		bg: "#fef3c7",
		color: "#92400e",
		isArchive: false
	},
	awaiting_payment: {
		value: "awaiting_payment",
		label: "Ожидает оплаты / Счёт выставлен",
		shortLabel: "Ожидает оплаты",
		icon: Receipt,
		bg: "#ffedd5",
		color: "#9a3412",
		isArchive: false
	},
	paid: {
		value: "paid",
		label: "Оплачен",
		shortLabel: "Оплачен",
		icon: BadgeCheck,
		bg: "#ccfbf1",
		color: "#0f766e",
		isArchive: false
	},
	accepted: {
		value: "accepted",
		label: "Принят в работу",
		shortLabel: "Принят в работу",
		icon: ClipboardCheck,
		bg: "#dbeafe",
		color: "#1d4ed8",
		isArchive: false
	},
	assembling: {
		value: "assembling",
		label: "На сборке",
		shortLabel: "На сборке",
		icon: Boxes,
		bg: "#e0e7ff",
		color: "#4338ca",
		isArchive: false
	},
	shipped: {
		value: "shipped",
		label: "Передан в доставку",
		shortLabel: "В доставке",
		icon: Truck,
		bg: "#ede9fe",
		color: "#5b21b6",
		isArchive: false
	},
	ready_pickup: {
		value: "ready_pickup",
		label: "Готов к отгрузке / Самовывозу",
		shortLabel: "Готов к отгрузке",
		icon: Store,
		bg: "#dcfce7",
		color: "#166534",
		isArchive: false
	},
	completed: {
		value: "completed",
		label: "Выполнен / Доставлен",
		shortLabel: "Выполнен",
		icon: CircleCheck,
		bg: "#f1f5f9",
		color: "#334155",
		isArchive: true
	},
	cancelled: {
		value: "cancelled",
		label: "Отменён",
		shortLabel: "Отменён",
		icon: CircleX,
		bg: "#fee2e2",
		color: "#b91c1c",
		isArchive: true
	}
};
/** Список всех статусов в логическом порядке воронки (для <select> в админке) */
var ORDER_STATUS_LIST = Object.values(ORDER_STATUS_META);
/** Список только активных статусов (для кнопок-фильтров в AdminOrdersTab) */
var ACTIVE_ORDER_STATUS_LIST = ORDER_STATUS_LIST.filter((s) => !s.isArchive);
/** Получить метаданные статуса (с автоматической нормализацией legacy-ключей) */
function getOrderStatusMeta(status) {
	return ORDER_STATUS_META[normalizeOrderStatus(status)] || ORDER_STATUS_META.processing;
}
// src/utils/excelStyles.js
/**
* Фирменная цветовая палитра Excel-документов ООО «Сандринтайм».
* Brand color palette for SandrinTime Excel workbooks.
*/
var EXCEL_PALETTE = {
	navy: "0F172A",
	navyLight: "1E293B",
	sky: "A3D2F9",
	skySoft: "E0F2FE",
	skyTint: "F0F9FF",
	zebra: "F8FAFC",
	white: "FFFFFF",
	amber: "FEF3C7",
	amberText: "92400E",
	amberBorder: "F59E0B",
	greenSoft: "DCFCE7",
	greenText: "166534",
	redSoft: "FEE2E2",
	redText: "B91C1C",
	border: "CBD5E1",
	textMain: "0F172A",
	textMuted: "475569"
};
var THIN_BORDER = {
	top: {
		style: "thin",
		color: { rgb: EXCEL_PALETTE.border }
	},
	bottom: {
		style: "thin",
		color: { rgb: EXCEL_PALETTE.border }
	},
	left: {
		style: "thin",
		color: { rgb: EXCEL_PALETTE.border }
	},
	right: {
		style: "thin",
		color: { rgb: EXCEL_PALETTE.border }
	}
};
var HEADER_BORDER = {
	top: {
		style: "medium",
		color: { rgb: EXCEL_PALETTE.navy }
	},
	bottom: {
		style: "medium",
		color: { rgb: EXCEL_PALETTE.navy }
	},
	left: {
		style: "thin",
		color: { rgb: EXCEL_PALETTE.textMuted }
	},
	right: {
		style: "thin",
		color: { rgb: EXCEL_PALETTE.textMuted }
	}
};
var TOTAL_BORDER = {
	top: {
		style: "medium",
		color: { rgb: EXCEL_PALETTE.navy }
	},
	bottom: {
		style: "double",
		color: { rgb: EXCEL_PALETTE.navy }
	},
	left: {
		style: "thin",
		color: { rgb: EXCEL_PALETTE.border }
	},
	right: {
		style: "thin",
		color: { rgb: EXCEL_PALETTE.border }
	}
};
/**
* Стилизует шапку документа (строка 0) и блок реквизитов (строки 1 .. tableHeaderRowIdx - 1).
* Акцентирует внимание на ключевых полях: статус, трек-номер, УНП, комментарий.
*/
function styleDocumentHeaderBlock(ws, rows, tableHeaderRowIdx, colCount = 6, options = {}) {
	const { statusKey = null, commentRowIdx = -1, statusRowIdx = -1 } = options;
	const statusMeta = statusKey ? getOrderStatusMeta(statusKey) : null;
	const statusBgHex = statusMeta ? statusMeta.bg.replace("#", "").toUpperCase() : EXCEL_PALETTE.skySoft;
	const statusColorHex = statusMeta ? statusMeta.color.replace("#", "").toUpperCase() : EXCEL_PALETTE.navy;
	for (let r = 0; r < tableHeaderRowIdx; r++) {
		const rowArr = rows[r] || [];
		const isEmptyRow = rowArr.every((v) => v === "" || v === null || v === void 0);
		for (let c = 0; c < colCount; c++) {
			const ref = import_xlsx_min.default.utils.encode_cell({
				r,
				c
			});
			if (!ws[ref]) ws[ref] = {
				t: "s",
				v: ""
			};
			if (r === 0) {
				ws[ref].s = {
					font: {
						bold: true,
						sz: 12,
						color: { rgb: EXCEL_PALETTE.navy }
					},
					fill: { fgColor: { rgb: EXCEL_PALETTE.sky } },
					alignment: {
						horizontal: c === 1 || c === 4 ? "left" : "left",
						vertical: "center"
					},
					border: {
						top: {
							style: "medium",
							color: { rgb: EXCEL_PALETTE.navy }
						},
						bottom: {
							style: "medium",
							color: { rgb: EXCEL_PALETTE.navy }
						}
					}
				};
				continue;
			}
			if (isEmptyRow) continue;
			if (r === commentRowIdx) {
				ws[ref].s = {
					font: {
						bold: c === 0,
						italic: c > 0,
						sz: 10,
						color: { rgb: EXCEL_PALETTE.amberText }
					},
					fill: { fgColor: { rgb: EXCEL_PALETTE.amber } },
					alignment: {
						horizontal: "left",
						vertical: "center",
						wrapText: true
					},
					border: THIN_BORDER
				};
				continue;
			}
			if (r === statusRowIdx) {
				if (c === 1 && statusMeta) {
					ws[ref].s = {
						font: {
							bold: true,
							sz: 10,
							color: { rgb: statusColorHex }
						},
						fill: { fgColor: { rgb: statusBgHex } },
						alignment: {
							horizontal: "center",
							vertical: "center"
						},
						border: THIN_BORDER
					};
					continue;
				}
				if (c === 4 && String(rowArr[4] || "").trim() && rowArr[4] !== "—") {
					ws[ref].s = {
						font: {
							bold: true,
							sz: 10.5,
							color: { rgb: EXCEL_PALETTE.navy }
						},
						fill: { fgColor: { rgb: EXCEL_PALETTE.skySoft } },
						alignment: {
							horizontal: "center",
							vertical: "center"
						},
						border: THIN_BORDER
					};
					continue;
				}
			}
			const isLabelCol = (c === 0 || c === 3) && String(rowArr[c] || "").trim() !== "";
			const isImportantVal = r === 2 && (c === 1 || c === 4);
			ws[ref].s = {
				font: {
					bold: isLabelCol || isImportantVal,
					sz: 10,
					color: { rgb: isLabelCol ? EXCEL_PALETTE.navy : EXCEL_PALETTE.textMain }
				},
				fill: { fgColor: { rgb: isLabelCol ? EXCEL_PALETTE.skySoft : EXCEL_PALETTE.white } },
				alignment: {
					horizontal: "left",
					vertical: "center",
					wrapText: true
				},
				border: THIN_BORDER
			};
		}
	}
}
/**
* Стилизует стандартную 6-колоночную таблицу товаров заказа/сметы:
* [№, Артикул, Наименование, Кол-во, Цена, Сумма] + строка ИТОГО.
*/
function styleOrderItemsTable(ws, tableHeaderRowIdx, totalRowIdx) {
	const colCount = 6;
	for (let c = 0; c < colCount; c++) {
		const ref = import_xlsx_min.default.utils.encode_cell({
			r: tableHeaderRowIdx,
			c
		});
		if (!ws[ref]) ws[ref] = {
			t: "s",
			v: ""
		};
		ws[ref].s = {
			font: {
				bold: true,
				sz: 10.5,
				color: { rgb: EXCEL_PALETTE.white }
			},
			fill: { fgColor: { rgb: EXCEL_PALETTE.navy } },
			alignment: {
				horizontal: c === 2 ? "left" : "center",
				vertical: "center",
				wrapText: true
			},
			border: HEADER_BORDER
		};
	}
	for (let r = tableHeaderRowIdx + 1; r < totalRowIdx; r++) {
		const rowBg = (r - tableHeaderRowIdx) % 2 === 0 ? EXCEL_PALETTE.zebra : EXCEL_PALETTE.white;
		for (let c = 0; c < colCount; c++) {
			const ref = import_xlsx_min.default.utils.encode_cell({
				r,
				c
			});
			if (!ws[ref]) ws[ref] = {
				t: "s",
				v: ""
			};
			const isSku = c === 1;
			const isQty = c === 3;
			const isSum = c === 5;
			ws[ref].s = {
				font: {
					bold: isSku || isQty || isSum,
					sz: 10,
					color: { rgb: EXCEL_PALETTE.textMain }
				},
				fill: { fgColor: { rgb: isQty ? EXCEL_PALETTE.skyTint : rowBg } },
				alignment: {
					horizontal: c === 0 || c === 1 || c === 3 ? "center" : c >= 4 ? "right" : "left",
					vertical: "center",
					wrapText: true
				},
				border: THIN_BORDER
			};
			if (c >= 4) ws[ref].z = "0.00";
		}
	}
	for (let c = 0; c < colCount; c++) {
		const ref = import_xlsx_min.default.utils.encode_cell({
			r: totalRowIdx,
			c
		});
		if (!ws[ref]) ws[ref] = {
			t: "s",
			v: ""
		};
		ws[ref].s = {
			font: {
				bold: true,
				sz: 11,
				color: { rgb: EXCEL_PALETTE.navy }
			},
			fill: { fgColor: { rgb: EXCEL_PALETTE.amber } },
			alignment: {
				horizontal: c === 3 ? "center" : c >= 4 ? "right" : "left",
				vertical: "center"
			},
			border: TOTAL_BORDER
		};
		if (c === 5) ws[ref].z = "0.00";
	}
}
// src/utils/excelExport.js
var XLSX_MIME = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
/**
* Определяем iOS / iPadOS (включая iPad в режиме "Запросить настольный веб-сайт")
*/
function isIOSDevice() {
	if (typeof navigator === "undefined") return false;
	const ua = navigator.userAgent || "";
	return /iPad|iPhone|iPod/.test(ua) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
/**
* Преобразует книгу SheetJS (workbook) в объект Blob
*/
function workbookToBlob(workbook) {
	const wbout = import_xlsx_min.default.write(workbook, {
		bookType: "xlsx",
		type: "array"
	});
	return new Blob([wbout], { type: XLSX_MIME });
}
/**
* Кроссплатформенное сохранение книги Excel (.xlsx),
* корректно работающее на iPhone (iOS Safari), Android и ПК.
*/
async function saveWorkbookCrossPlatform(workbook, filename) {
	const blob = workbookToBlob(workbook);
	if (isIOSDevice()) {
		try {
			const file = new File([blob], filename, { type: XLSX_MIME });
			if (navigator.canShare && navigator.canShare({ files: [file] })) {
				await navigator.share({
					files: [file],
					title: filename
				});
				return;
			}
		} catch (err) {
			if (err && err.name === "AbortError") return;
			console.warn("navigator.share не сработал, пробуем fallback:", err);
		}
		const blobUrl = URL.createObjectURL(blob);
		window.open(blobUrl, "_blank");
		setTimeout(() => URL.revokeObjectURL(blobUrl), 6e4);
		return;
	}
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.style.display = "none";
	document.body.appendChild(link);
	link.click();
	link.remove();
	setTimeout(() => URL.revokeObjectURL(url), 1e4);
}
/**
* Экспорт заявки из админ-панели в стилизованный Excel (.xlsx)
*/
async function exportAdminOrderToExcel(order) {
	if (!order) return;
	const buyerName = order.role === "wholesale" ? `${order.companyName || "Юрлицо"} (${order.recipient?.full_name || "—"})` : order.recipient?.full_name || "Розничный покупатель";
	let deliveryText = "Самовывоз -";
	if (order.delivery?.method === "europost") deliveryText = `Европочта: г. ${order.delivery.city || "—"}, ${order.delivery.office || "—"}`;
	else if (order.delivery?.method === "manager") deliveryText = "Согласование с менеджером (Опт)";
	const rows = [
		[
			"ЗАЯВКА ПОКУПАТЕЛЯ №",
			order.number || "",
			"",
			"Дата оформления:",
			order.createdAt || "",
			""
		],
		[
			"Статус заявки:",
			getOrderStatusMeta(order.status).label,
			"",
			"Трек-номер:",
			order.trackCode || "—",
			""
		],
		[],
		[
			"ПОСТАВЩИК:",
			"ООО «Сандринтайм»",
			"",
			"ПОКУПАТЕЛЬ:",
			buyerName,
			""
		],
		[
			"УНП поставщика:",
			"690876665",
			"",
			"УНП покупателя:",
			order.unp || "—",
			""
		],
		[
			"Юр. адрес:",
			"223053, Минский р-н, Боровлянский с/с, д. Боровая, д. 7, ком. 1",
			"",
			"Телефон:",
			order.recipient?.phone || "—",
			""
		],
		[
			"Точка продаж:",
			" - ",
			"",
			"Способ доставки:",
			deliveryText,
			""
		]
	];
	let commentRowIdx = -1;
	if (order.comment) {
		commentRowIdx = rows.length;
		rows.push([
			"Комментарий клиента:",
			order.comment,
			"",
			"",
			"",
			""
		]);
	}
	rows.push([]);
	const tableHeaderRowIdx = rows.length;
	rows.push([
		"№",
		"Артикул (SKU)",
		"Наименование товара",
		"Кол-во (шт.)",
		"Цена за шт. (BYN)",
		"Сумма (BYN)"
	]);
	const items = Array.isArray(order.items) ? order.items : [];
	items.forEach((item, idx) => {
		const qty = Number(item.quantity || 0);
		const price = Number(item.unit_price || 0);
		rows.push([
			idx + 1,
			item.sku || "",
			item.name || "",
			qty,
			Number(price.toFixed(2)),
			Number((qty * price).toFixed(2))
		]);
	});
	const totalRowIdx = rows.length;
	const totalQty = items.reduce((acc, i) => acc + Number(i.quantity || 0), 0);
	rows.push([
		"",
		"",
		"ИТОГО ПО ЗАЯВКЕ:",
		totalQty,
		"",
		Number(Number(order.products_total_byn || 0).toFixed(2))
	]);
	const ws = import_xlsx_min.default.utils.aoa_to_sheet(rows);
	styleDocumentHeaderBlock(ws, rows, tableHeaderRowIdx, 6, {
		statusKey: order.status,
		statusRowIdx: 1,
		commentRowIdx
	});
	styleOrderItemsTable(ws, tableHeaderRowIdx, totalRowIdx);
	ws["!cols"] = [
		{ wch: 20 },
		{ wch: 26 },
		{ wch: 44 },
		{ wch: 18 },
		{ wch: 24 },
		{ wch: 18 }
	];
	ws["!rows"] = rows.map((_, idx) => ({ hpt: idx === 0 ? 28 : idx === tableHeaderRowIdx ? 28 : 22 }));
	const wb = import_xlsx_min.default.utils.book_new();
	import_xlsx_min.default.utils.book_append_sheet(wb, ws, `Заказ_${order.number || order.id}`);
	await saveWorkbookCrossPlatform(wb, `Zayavka_${String(order.number || order.id).replace(/[^A-Za-zА-Яа-яЁё0-9_-]/g, "_")}_SandrinTime.xlsx`);
}
/**
* Формирует Blob актуального оптового прайс-листа (.xlsx) по списку товаров
*/
function buildWholesalePriceBlob(products = []) {
	const visibleProducts = products.filter((p) => !p.isHidden);
	const rows = [
		[
			"АКТУАЛЬНЫЙ ОПТОВЫЙ ПРАЙС-ЛИСТ — ООО «Сандринтайм»",
			"",
			"",
			"",
			"",
			""
		],
		[
			"Дата формирования:",
			(/* @__PURE__ */ new Date()).toLocaleDateString("ru-RU"),
			"",
			"Тел. оптового отдела:",
			"+375 29 989 1024",
			""
		],
		[],
		[
			"Артикул",
			"Категория",
			"Наименование товара",
			"Опт цена (BYN)",
			"Мин. партия (шт.)",
			"Остаток (шт.)"
		]
	];
	visibleProducts.forEach((p) => {
		rows.push([
			p.sku || "",
			p.category || "",
			p.name || "",
			Number(Number(p.wholesalePrice || 0).toFixed(2)),
			Number(p.minWholesaleQty || 1),
			Number(p.stock || 0)
		]);
	});
	const ws = import_xlsx_min.default.utils.aoa_to_sheet(rows);
	ws["!autofilter"] = { ref: `A4:F${rows.length}` };
	ws["!freeze"] = {
		xSplit: 0,
		ySplit: 4
	};
	for (let r = 0; r < rows.length; r++) for (let c = 0; c < 6; c++) {
		const ref = import_xlsx_min.default.utils.encode_cell({
			r,
			c
		});
		if (!ws[ref]) ws[ref] = {
			t: "s",
			v: ""
		};
		if (r === 0) ws[ref].s = {
			font: {
				bold: true,
				sz: 12,
				color: { rgb: EXCEL_PALETTE.navy }
			},
			fill: { fgColor: { rgb: EXCEL_PALETTE.sky } },
			alignment: {
				vertical: "center",
				horizontal: "left"
			},
			border: {
				top: {
					style: "medium",
					color: { rgb: EXCEL_PALETTE.navy }
				},
				bottom: {
					style: "medium",
					color: { rgb: EXCEL_PALETTE.navy }
				}
			}
		};
		else if (r === 1 && (c === 0 || c === 3)) ws[ref].s = {
			font: {
				bold: true,
				sz: 10,
				color: { rgb: EXCEL_PALETTE.navy }
			},
			fill: { fgColor: { rgb: EXCEL_PALETTE.skySoft } },
			border: THIN_BORDER
		};
		else if (r === 1 && (c === 1 || c === 4)) ws[ref].s = {
			font: {
				bold: true,
				sz: 10,
				color: { rgb: EXCEL_PALETTE.textMain }
			},
			border: THIN_BORDER
		};
		else if (r === 3) ws[ref].s = {
			font: {
				bold: true,
				sz: 11,
				color: { rgb: EXCEL_PALETTE.white }
			},
			fill: { fgColor: { rgb: EXCEL_PALETTE.navy } },
			alignment: {
				horizontal: c === 2 ? "left" : "center",
				vertical: "center"
			},
			border: HEADER_BORDER
		};
		else if (r > 3) {
			let bgRgb = r % 2 === 0 ? EXCEL_PALETTE.zebra : EXCEL_PALETTE.white;
			let textRgb = EXCEL_PALETTE.textMain;
			let isBold = c === 0 || c === 3;
			if (c === 5) {
				const stockVal = Number(rows[r][5] || 0);
				isBold = true;
				if (stockVal <= 0) {
					bgRgb = EXCEL_PALETTE.redSoft;
					textRgb = EXCEL_PALETTE.redText;
				} else if (stockVal <= 3) {
					bgRgb = EXCEL_PALETTE.amber;
					textRgb = EXCEL_PALETTE.amberText;
				} else {
					bgRgb = EXCEL_PALETTE.greenSoft;
					textRgb = EXCEL_PALETTE.greenText;
				}
			}
			ws[ref].s = {
				font: {
					sz: 10,
					bold: isBold,
					color: { rgb: textRgb }
				},
				fill: { fgColor: { rgb: bgRgb } },
				alignment: {
					horizontal: c === 0 || c >= 4 ? "center" : c === 3 ? "right" : "left",
					vertical: "center"
				},
				border: THIN_BORDER
			};
			if (c === 3) ws[ref].z = "0.00";
		}
	}
	ws["!cols"] = [
		{ wch: 16 },
		{ wch: 26 },
		{ wch: 46 },
		{ wch: 18 },
		{ wch: 18 },
		{ wch: 16 }
	];
	ws["!rows"] = rows.map((_, idx) => ({ hpt: idx === 0 || idx === 3 ? 28 : 21 }));
	const wb = import_xlsx_min.default.utils.book_new();
	import_xlsx_min.default.utils.book_append_sheet(wb, ws, "Оптовый прайс");
	const dateStr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	return {
		blob: workbookToBlob(wb),
		filename: `SandrinTime_Opt_Price_${dateStr}.xlsx`
	};
}
/**
* Собирает смету по конкретному заказу (для юрлиц в личном кабинете) и сохраняет её в .xlsx.
*/
async function exportAccountOrderToExcel(order, user) {
	if (!user || user.role !== "wholesale") return;
	const sheetRows = [
		[
			"ЗАЯВКА ПОКУПАТЕЛЯ №",
			order.number,
			"",
			"Дата оформления:",
			order.createdAt,
			""
		],
		[
			"Статус заявки:",
			getOrderStatusMeta(order.status).label,
			"",
			"Трек-номер:",
			order.trackCode || "—",
			""
		],
		[],
		[
			"ПОСТАВЩИК:",
			"ООО «Сандринтайм»",
			"",
			"ПОКУПАТЕЛЬ:",
			user.name,
			""
		],
		[
			"УНП поставщика:",
			"690876665",
			"",
			"УНП покупателя:",
			user.unp || "—",
			""
		],
		[
			"Юридический адрес:",
			"223053, Минский р-н, Боровлянский с/с, д. Боровая, д. 7, ком. 1",
			"",
			"Контактное лицо:",
			order.recipient?.full_name || user.contactName || "—",
			""
		],
		[
			"Фактический адрес:",
			" - ",
			"",
			"Телефон покупателя:",
			order.recipient?.phone || "—",
			""
		],
		[
			"Телефоны:",
			"+375 29 989 1024, +375 (29) 000-00-00",
			"",
			"",
			"",
			"",
			""
		],
		[]
	];
	const tableHeaderRowIdx = sheetRows.length;
	sheetRows.push([
		"№",
		"Артикул",
		"Наименование товара",
		"Кол-во (шт.)",
		"Цена за шт. (BYN)",
		"Сумма (BYN)"
	]);
	let totalQty = 0;
	order.items.forEach((item, index) => {
		const qty = Number(item.quantity || 0);
		const price = Number(item.unit_price || 0);
		totalQty += qty;
		sheetRows.push([
			index + 1,
			item.sku || "",
			item.name || "",
			qty,
			Number(price.toFixed(2)),
			Number((qty * price).toFixed(2))
		]);
	});
	const totalRowIdx = sheetRows.length;
	sheetRows.push([
		"",
		"",
		"ИТОГО ПО ЗАЯВКЕ:",
		totalQty,
		"",
		Number(Number(order.products_total_byn || 0).toFixed(2))
	]);
	const worksheet = import_xlsx_min.default.utils.aoa_to_sheet(sheetRows);
	styleDocumentHeaderBlock(worksheet, sheetRows, tableHeaderRowIdx, 6, {
		statusKey: order.status,
		statusRowIdx: 1
	});
	styleOrderItemsTable(worksheet, tableHeaderRowIdx, totalRowIdx);
	worksheet["!cols"] = [
		{ wch: 20 },
		{ wch: 26 },
		{ wch: 44 },
		{ wch: 18 },
		{ wch: 24 },
		{ wch: 18 }
	];
	worksheet["!rows"] = sheetRows.map((_, idx) => ({ hpt: idx === 0 || idx === tableHeaderRowIdx ? 28 : 22 }));
	const workbook = import_xlsx_min.default.utils.book_new();
	import_xlsx_min.default.utils.book_append_sheet(workbook, worksheet, `Заявка ${order.number}`);
	await saveWorkbookCrossPlatform(workbook, `Order_${order.number}_SandrinTime.xlsx`);
}
/**
* Формирует стилизованную книгу Excel актуального оптового прайс-листа для каталога
* (включает цвет, характеристики, оптовую цену, мин. партию, остаток и РРЦ).
*/
function buildCatalogPriceWorkbook(products = []) {
	if (!products || products.length === 0) return null;
	const visibleProducts = products.filter((p) => !p.isHidden);
	const rows = [
		[
			"АКТУАЛЬНЫЙ ОПТОВЫЙ ПРАЙС-ЛИСТ — ООО «Сандринтайм»",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			""
		],
		[],
		[
			"Артикул",
			"Категория",
			"Наименование",
			"Цвет",
			"Характеристики",
			"Оптовая цена (BYN)",
			"Мин. партия (шт.)",
			"Остаток на складе (шт.)",
			"РРЦ / Розница (BYN)"
		]
	];
	visibleProducts.forEach((p) => {
		rows.push([
			p.sku || "",
			p.category || "",
			p.name || "",
			p.colorName || "—",
			p.specs || "",
			Number(Number(p.wholesalePrice || 0).toFixed(2)),
			Number(p.minWholesaleQty || 1),
			Number(p.stock ?? 0),
			Number(Number(p.retailPrice || 0).toFixed(2))
		]);
	});
	const ws = import_xlsx_min.default.utils.aoa_to_sheet(rows);
	ws["!merges"] = [{
		s: {
			r: 0,
			c: 0
		},
		e: {
			r: 0,
			c: 8
		}
	}];
	ws["!autofilter"] = { ref: `A3:I${rows.length}` };
	ws["!freeze"] = {
		xSplit: 0,
		ySplit: 3
	};
	for (let r = 0; r < rows.length; r++) for (let c = 0; c < 9; c++) {
		const ref = import_xlsx_min.default.utils.encode_cell({
			r,
			c
		});
		if (!ws[ref]) ws[ref] = {
			t: "s",
			v: ""
		};
		if (r === 0) ws[ref].s = {
			font: {
				bold: true,
				sz: 12,
				color: { rgb: EXCEL_PALETTE.navy }
			},
			fill: { fgColor: { rgb: EXCEL_PALETTE.sky } },
			alignment: {
				vertical: "center",
				horizontal: "left"
			},
			border: {
				top: {
					style: "medium",
					color: { rgb: EXCEL_PALETTE.navy }
				},
				bottom: {
					style: "medium",
					color: { rgb: EXCEL_PALETTE.navy }
				}
			}
		};
		else if (r === 2) ws[ref].s = {
			font: {
				bold: true,
				sz: 10.5,
				color: { rgb: EXCEL_PALETTE.white }
			},
			fill: { fgColor: { rgb: EXCEL_PALETTE.navy } },
			alignment: {
				horizontal: c === 2 || c === 4 ? "left" : "center",
				vertical: "center",
				wrapText: true
			},
			border: HEADER_BORDER
		};
		else if (r > 2) {
			let bgRgb = r % 2 === 0 ? EXCEL_PALETTE.zebra : EXCEL_PALETTE.white;
			let textRgb = EXCEL_PALETTE.textMain;
			let isBold = c === 0 || c === 5;
			if (c === 5) bgRgb = EXCEL_PALETTE.skyTint;
			if (c === 7) {
				const stockVal = Number(rows[r][7] || 0);
				isBold = true;
				if (stockVal <= 0) {
					bgRgb = EXCEL_PALETTE.redSoft;
					textRgb = EXCEL_PALETTE.redText;
				} else if (stockVal <= 3) {
					bgRgb = EXCEL_PALETTE.amber;
					textRgb = EXCEL_PALETTE.amberText;
				} else {
					bgRgb = EXCEL_PALETTE.greenSoft;
					textRgb = EXCEL_PALETTE.greenText;
				}
			}
			ws[ref].s = {
				font: {
					sz: 10,
					bold: isBold,
					color: { rgb: textRgb }
				},
				fill: { fgColor: { rgb: bgRgb } },
				alignment: {
					horizontal: c === 0 || c === 3 || c === 6 || c === 7 ? "center" : c === 5 || c === 8 ? "right" : "left",
					vertical: "center",
					wrapText: true
				},
				border: THIN_BORDER
			};
			if (c === 5 || c === 8) ws[ref].z = "0.00";
		}
	}
	ws["!cols"] = [
		{ wch: 15 },
		{ wch: 22 },
		{ wch: 36 },
		{ wch: 16 },
		{ wch: 34 },
		{ wch: 20 },
		{ wch: 19 },
		{ wch: 23 },
		{ wch: 20 }
	];
	ws["!rows"] = rows.map((_, idx) => ({ hpt: idx === 0 ? 28 : idx === 1 ? 10 : idx === 2 ? 30 : 22 }));
	const wb = import_xlsx_min.default.utils.book_new();
	import_xlsx_min.default.utils.book_append_sheet(wb, ws, "Прайс-лист Сандринтайм");
	return wb;
}
// src/composables/usePagination.js
/**
* Пагинация с синхронизацией номера страницы в URL (?page=N).
* URL-synced pagination with ?page=N.
*
* @param {import('vue').Ref<Array>|import('vue').ComputedRef<Array>} sourceList
*   Отфильтрованный список (computed). / Filtered list (computed).
* @param {Object} opts
* @param {number} [opts.itemsPerPage=24] — размер страницы / page size
* @param {Array} [opts.resetDeps=[]] — источники, при изменении которых сбрасываем на 1-ю страницу
*                                       sources that reset pagination to page 1
*/
function usePagination(sourceList, opts = {}) {
	const { itemsPerPage = 24, resetDeps = [] } = opts;
	const route = useRoute();
	const router = useRouter();
	const currentPage = computed(() => {
		const raw = Number(route.query.page);
		return Number.isInteger(raw) && raw > 0 ? raw : 1;
	});
	const totalPages = computed(() => Math.max(1, Math.ceil(sourceList.value.length / itemsPerPage)));
	const safePage = computed(() => Math.min(currentPage.value, totalPages.value));
	const paginatedItems = computed(() => {
		const start = (safePage.value - 1) * itemsPerPage;
		return sourceList.value.slice(start, start + itemsPerPage);
	});
	const visiblePages = computed(() => {
		const total = totalPages.value;
		const current = safePage.value;
		if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
		const pages = [1];
		if (current > 3) pages.push("...");
		const start = Math.max(2, current - 1);
		const end = Math.min(total - 1, current + 1);
		for (let i = start; i <= end; i++) pages.push(i);
		if (current < total - 2) pages.push("...");
		pages.push(total);
		return pages;
	});
	const goToPage = (page, shouldScroll = true) => {
		const target = Math.min(Math.max(1, Number(page) || 1), totalPages.value);
		const nextQuery = { ...route.query };
		if (target === 1) delete nextQuery.page;
		else nextQuery.page = String(target);
		router.push({ query: nextQuery });
		if (shouldScroll) {
			const el = document.getElementById("catalog");
			if (el) el.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
			else window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		}
	};
	if (resetDeps.length > 0) watch(resetDeps, () => {
		if (route.query.page) {
			const nextQuery = { ...route.query };
			delete nextQuery.page;
			router.replace({ query: nextQuery });
		}
	});
	watch([totalPages, currentPage], ([total, curr]) => {
		if (curr > total && route.query.page) {
			const nextQuery = { ...route.query };
			if (total <= 1) delete nextQuery.page;
			else nextQuery.page = String(total);
			router.replace({ query: nextQuery });
		}
	});
	return {
		itemsPerPage,
		currentPage,
		safePage,
		totalPages,
		paginatedItems,
		visiblePages,
		goToPage
	};
}
// src/utils/format.js
/**
* Форматирует число как цену в белорусском формате (запятая, 2 знака).
* Formats a number as BYN price (comma, 2 decimals).
*
* @param {number|string} value
* @returns {string}
*/
function formatPrice(value) {
	return Number(value || 0).toFixed(2).replace(".", ",");
}
// src/components/catalog/ProductCard.vue
var _hoisted_1$38 = { class: "sku-badge" };
var _hoisted_2$38 = {
	key: 0,
	class: "promo-badge"
};
var _hoisted_3$38 = { class: "category-tag" };
var _hoisted_4$38 = ["src", "alt"];
var _hoisted_5$37 = {
	key: 2,
	class: "placeholder-center"
};
var _hoisted_6$33 = { class: "placeholder-icon" };
var _hoisted_7$32 = { class: "card-body" };
var _hoisted_8$31 = { class: "product-specs" };
var _hoisted_9$29 = { class: "price-box" };
var _hoisted_10$28 = { class: "price-line-row" };
var _hoisted_11$27 = { class: "price-wholesale" };
var _hoisted_12$23 = {
	key: 0,
	class: "old-price-strike"
};
var _hoisted_13$21 = { class: "price-retail-sub" };
var _hoisted_14$18 = {
	key: 1,
	class: "price-line-row"
};
var _hoisted_15$14 = { class: "price-retail" };
var _hoisted_16$14 = {
	key: 0,
	class: "old-price-strike"
};
var _hoisted_17$13 = {
	key: 0,
	class: "catalog-qty-control"
};
var _hoisted_18$13 = ["value"];
var _hoisted_19$12 = ["disabled"];
var _hoisted_20$11 = { key: 0 };
var ProductCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "ProductCard",
	props: {
		product: {
			type: Object,
			required: true
		},
		userRole: {
			type: String,
			default: "retail"
		},
		cartQuantity: {
			type: Number,
			default: 0
		}
	},
	emits: [
		"select",
		"add-to-cart",
		"update-qty",
		"set-qty"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const handleDirectQtyInput = (event) => {
			const parsed = parseInt(event.target.value, 10);
			if (isNaN(parsed) || parsed <= 0) emit("set-qty", {
				id: props.product.id,
				quantity: 0
			});
			else emit("set-qty", {
				id: props.product.id,
				quantity: parsed
			});
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("article", { class: normalizeClass(["product-card", { "out-of-stock": (__props.product.stock ?? 0) <= 0 }]) }, [createBaseVNode("div", {
				class: "image-placeholder",
				onClick: _cache[0] || (_cache[0] = ($event) => emit("select", __props.product))
			}, [
				createBaseVNode("span", _hoisted_1$38, "Арт. " + toDisplayString(__props.product.sku), 1),
				__props.product.discountPercent > 0 || __props.product.promoLabel ? (openBlock(), createElementBlock("span", _hoisted_2$38, toDisplayString(__props.product.promoLabel || `-${__props.product.discountPercent}%`), 1)) : createCommentVNode("", true),
				createBaseVNode("span", _hoisted_3$38, toDisplayString(__props.product.category), 1),
				__props.product.image ? (openBlock(), createElementBlock("img", {
					key: 1,
					src: unref(resolveImageUrl)(__props.product.image),
					alt: __props.product.name,
					class: "product-photo"
				}, null, 8, _hoisted_4$38)) : (openBlock(), createElementBlock("div", _hoisted_5$37, [
					createBaseVNode("span", _hoisted_6$33, [createVNode(unref(Watch), {
						size: 40,
						"stroke-width": 1.6,
						color: "#94a3b8"
					})]),
					_cache[5] || (_cache[5] = createBaseVNode("span", { class: "placeholder-text" }, "Фото товара", -1)),
					_cache[6] || (_cache[6] = createBaseVNode("span", { class: "placeholder-hint" }, "400 × 400 px", -1))
				]))
			]), createBaseVNode("div", _hoisted_7$32, [
				createBaseVNode("h2", {
					class: "product-title",
					onClick: _cache[1] || (_cache[1] = ($event) => emit("select", __props.product))
				}, toDisplayString(__props.product.name), 1),
				createBaseVNode("p", _hoisted_8$31, toDisplayString(__props.product.specs), 1),
				createBaseVNode("div", _hoisted_9$29, [__props.userRole === "wholesale" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("div", _hoisted_10$28, [createBaseVNode("div", _hoisted_11$27, toDisplayString(unref(formatPrice)(__props.product.wholesalePrice)) + " BYN", 1), __props.product.oldWholesalePrice && __props.product.oldWholesalePrice > __props.product.wholesalePrice ? (openBlock(), createElementBlock("span", _hoisted_12$23, toDisplayString(unref(formatPrice)(__props.product.oldWholesalePrice)) + " BYN ", 1)) : createCommentVNode("", true)]), createBaseVNode("div", _hoisted_13$21, "Розница: " + toDisplayString(unref(formatPrice)(__props.product.retailPrice)) + " BYN", 1)], 64)) : (openBlock(), createElementBlock("div", _hoisted_14$18, [createBaseVNode("div", _hoisted_15$14, toDisplayString(unref(formatPrice)(__props.product.retailPrice)) + " BYN", 1), __props.product.oldRetailPrice && __props.product.oldRetailPrice > __props.product.retailPrice ? (openBlock(), createElementBlock("span", _hoisted_16$14, toDisplayString(unref(formatPrice)(__props.product.oldRetailPrice)) + " BYN ", 1)) : createCommentVNode("", true)]))]),
				__props.cartQuantity > 0 ? (openBlock(), createElementBlock("div", _hoisted_17$13, [
					createBaseVNode("button", {
						type: "button",
						class: "cat-qty-btn",
						"aria-label": "Уменьшить количество",
						onClick: _cache[2] || (_cache[2] = ($event) => emit("update-qty", {
							id: __props.product.id,
							delta: -1
						}))
					}, " − "),
					createBaseVNode("input", {
						type: "number",
						min: "1",
						class: "cat-qty-input",
						value: __props.cartQuantity,
						"aria-label": "Количество в корзине",
						onChange: handleDirectQtyInput
					}, null, 40, _hoisted_18$13),
					createBaseVNode("button", {
						type: "button",
						class: "cat-qty-btn",
						"aria-label": "Увеличить количество",
						onClick: _cache[3] || (_cache[3] = ($event) => emit("update-qty", {
							id: __props.product.id,
							delta: 1
						}))
					}, " + ")
				])) : (openBlock(), createElementBlock("button", {
					key: 1,
					type: "button",
					class: "btn-add-cart",
					disabled: (__props.product.stock ?? 0) <= 0,
					onClick: _cache[4] || (_cache[4] = ($event) => emit("add-to-cart", __props.product))
				}, [(__props.product.stock ?? 0) <= 0 ? (openBlock(), createElementBlock("span", _hoisted_20$11, "Нет в наличии")) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(unref(ShoppingCart), {
					size: 17,
					"stroke-width": 2.2
				}), _cache[7] || (_cache[7] = createBaseVNode("span", null, "В корзину", -1))], 64))], 8, _hoisted_19$12))
			])], 2);
		};
	}
}, [["__scopeId", "data-v-f25e914f"]]);
// src/components/catalog/CatalogPagination.vue
var _hoisted_1$37 = {
	class: "pagination-bar",
	"aria-label": "Навигация по страницам каталога"
};
var _hoisted_2$37 = { class: "pagination-info" };
var _hoisted_3$37 = { class: "pagination-controls" };
var _hoisted_4$37 = ["disabled"];
var _hoisted_5$36 = {
	key: 0,
	class: "page-ellipsis"
};
var _hoisted_6$32 = ["onClick"];
var _hoisted_7$31 = ["disabled"];
var CatalogPagination_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "CatalogPagination",
	props: {
		safePage: {
			type: Number,
			required: true
		},
		totalPages: {
			type: Number,
			required: true
		},
		visiblePages: {
			type: Array,
			required: true
		},
		itemsPerPage: {
			type: Number,
			required: true
		},
		totalItems: {
			type: Number,
			required: true
		}
	},
	emits: ["go-to-page"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("nav", _hoisted_1$37, [createBaseVNode("div", _hoisted_2$37, [
				_cache[2] || (_cache[2] = createTextVNode(" Показано ", -1)),
				createBaseVNode("strong", null, toDisplayString((__props.safePage - 1) * __props.itemsPerPage + 1) + "–" + toDisplayString(Math.min(__props.safePage * __props.itemsPerPage, __props.totalItems)), 1),
				_cache[3] || (_cache[3] = createTextVNode(" из ", -1)),
				createBaseVNode("strong", null, toDisplayString(__props.totalItems), 1)
			]), createBaseVNode("div", _hoisted_3$37, [
				createBaseVNode("button", {
					type: "button",
					class: "page-btn page-nav-btn",
					disabled: __props.safePage <= 1,
					"aria-label": "Предыдущая страница",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("go-to-page", __props.safePage - 1))
				}, [createVNode(unref(ChevronLeft), { size: 18 }), _cache[4] || (_cache[4] = createBaseVNode("span", { class: "nav-btn-label" }, "Назад", -1))], 8, _hoisted_4$37),
				(openBlock(true), createElementBlock(Fragment, null, renderList(__props.visiblePages, (item, idx) => {
					return openBlock(), createElementBlock(Fragment, { key: idx }, [item === "..." ? (openBlock(), createElementBlock("span", _hoisted_5$36, "…")) : (openBlock(), createElementBlock("button", {
						key: 1,
						type: "button",
						class: normalizeClass(["page-btn", { active: item === __props.safePage }]),
						onClick: ($event) => emit("go-to-page", item)
					}, toDisplayString(item), 11, _hoisted_6$32))], 64);
				}), 128)),
				createBaseVNode("button", {
					type: "button",
					class: "page-btn page-nav-btn",
					disabled: __props.safePage >= __props.totalPages,
					"aria-label": "Следующая страница",
					onClick: _cache[1] || (_cache[1] = ($event) => emit("go-to-page", __props.safePage + 1))
				}, [_cache[5] || (_cache[5] = createBaseVNode("span", { class: "nav-btn-label" }, "Вперёд", -1)), createVNode(unref(ChevronRight), { size: 18 })], 8, _hoisted_7$31)
			])]);
		};
	}
}, [["__scopeId", "data-v-cd889df7"]]);
// src/components/ProductCatalog.vue
var _hoisted_1$36 = {
	id: "catalog",
	class: "catalog-section"
};
var _hoisted_2$36 = { class: "catalog-container" };
var _hoisted_3$36 = { class: "catalog-header" };
var _hoisted_4$36 = { class: "catalog-header-top" };
var _hoisted_5$35 = { class: "catalog-title" };
var _hoisted_6$31 = { class: "catalog-subtitle" };
var _hoisted_7$30 = {
	key: 0,
	class: "wholesale-header-actions"
};
var _hoisted_8$30 = { class: "wholesale-badge" };
var _hoisted_9$28 = ["disabled", "title"];
var _hoisted_10$27 = { class: "catalog-search-wrapper" };
var _hoisted_11$26 = { class: "catalog-search-bar" };
var _hoisted_12$22 = ["value"];
var _hoisted_13$20 = {
	key: 0,
	class: "active-filters-bar"
};
var _hoisted_14$17 = { class: "filter-chips" };
var _hoisted_15$13 = {
	key: 0,
	class: "filter-chip"
};
var _hoisted_16$13 = {
	key: 1,
	class: "filter-chip"
};
var _hoisted_17$12 = {
	key: 2,
	class: "filter-chip"
};
var _hoisted_18$12 = {
	key: 1,
	class: "empty-search-state"
};
var _hoisted_19$11 = { class: "empty-search-icon" };
var _hoisted_20$10 = {
	key: 2,
	class: "products-grid"
};
var _hoisted_21$9 = {
	key: 4,
	class: "catalog-seo-text"
};
var ProductCatalog_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "ProductCatalog",
	props: {
		products: {
			type: Array,
			default: () => []
		},
		userRole: {
			type: String,
			default: "retail"
		},
		currentUser: {
			type: Object,
			default: null
		},
		cartItems: {
			type: Array,
			default: () => []
		},
		searchQuery: {
			type: String,
			default: ""
		},
		selectedCategory: {
			type: String,
			default: ""
		},
		selectedSubcategory: {
			type: String,
			default: ""
		}
	},
	emits: [
		"add-to-cart",
		"update-qty",
		"set-qty",
		"reset-filters",
		"select-product",
		"update-search"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const filteredProducts = computed(() => {
			const query = props.searchQuery.trim().toLowerCase();
			return (props.products || []).filter((product) => {
				const matchesCategory = !props.selectedCategory || product.category === props.selectedCategory;
				const matchesSubcategory = !props.selectedSubcategory || product.subcategory === props.selectedSubcategory;
				const matchesSearch = !query || product.name.toLowerCase().includes(query) || product.sku.toLowerCase().includes(query) || (product.specs || "").toLowerCase().includes(query);
				return matchesCategory && matchesSubcategory && matchesSearch;
			});
		});
		const hasActiveFilters = computed(() => Boolean(props.selectedCategory || props.selectedSubcategory || props.searchQuery.trim()));
		const { itemsPerPage, safePage, totalPages, paginatedItems, visiblePages, goToPage } = usePagination(filteredProducts, {
			itemsPerPage: 24,
			resetDeps: [
				() => props.selectedCategory,
				() => props.selectedSubcategory,
				() => props.searchQuery
			]
		});
		const getItemQtyInCart = (productId) => {
			const found = props.cartItems.find((item) => item.id === productId);
			return found ? found.quantity : 0;
		};
		const onSelect = (product) => emit("select-product", product);
		const onAddToCart = (product) => emit("add-to-cart", product);
		const onUpdateQty = (payload) => emit("update-qty", payload);
		const onSetQty = (payload) => emit("set-qty", payload);
		const showScrollTop = /* @__PURE__ */ ref(false);
		const handleWindowScroll = () => {
			showScrollTop.value = window.scrollY > 450;
		};
		const scrollToTop = () => {
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		};
		onMounted(() => {
			window.addEventListener("scroll", handleWindowScroll, { passive: true });
		});
		onUnmounted(() => {
			window.removeEventListener("scroll", handleWindowScroll);
		});
		const buildPriceListWorkbook = () => buildCatalogPriceWorkbook(props.products);
		const exportPriceListToExcel = async () => {
			const workbook = buildPriceListWorkbook();
			if (!workbook) return;
			await saveWorkbookCrossPlatform(workbook, `Price_SandrinTime_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.xlsx`);
		};
		const emailSendState = /* @__PURE__ */ ref("idle");
		const emailSendMessage = /* @__PURE__ */ ref("");
		const emailPriceListToUser = async () => {
			if (emailSendState.value === "sending") return;
			const workbook = buildPriceListWorkbook();
			if (!workbook) return;
			const filename = `Price_SandrinTime_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.xlsx`;
			const blob = workbookToBlob(workbook);
			emailSendState.value = "sending";
			emailSendMessage.value = "";
			try {
				const res = await api.sendExcelToEmail(blob, filename, "pricelist");
				emailSendState.value = "sent";
				emailSendMessage.value = `Отправлено на ${res.email}`;
				setTimeout(() => {
					emailSendState.value = "idle";
					emailSendMessage.value = "";
				}, 5e3);
			} catch (err) {
				emailSendState.value = "error";
				emailSendMessage.value = err.message;
				setTimeout(() => {
					emailSendState.value = "idle";
					emailSendMessage.value = "";
				}, 5e3);
			}
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", _hoisted_1$36, [createBaseVNode("div", _hoisted_2$36, [
				createBaseVNode("div", _hoisted_3$36, [createBaseVNode("div", _hoisted_4$36, [createBaseVNode("div", null, [createBaseVNode("h1", _hoisted_5$35, toDisplayString(__props.selectedSubcategory || __props.selectedCategory || "Часы оптом и в розницу в Беларуси — каталог"), 1), createBaseVNode("p", _hoisted_6$31, " Найдено моделей: " + toDisplayString(filteredProducts.value.length) + " • Оптово-розничные поставки по Беларуси ", 1)]), __props.userRole === "wholesale" ? (openBlock(), createElementBlock("div", _hoisted_7$30, [
					createBaseVNode("div", _hoisted_8$30, [
						createVNode(unref(Building2), {
							size: 16,
							style: {
								"vertical-align": "-3px",
								"margin-right": "4px"
							}
						}),
						_cache[4] || (_cache[4] = createTextVNode(" Вы вошли как юрлицо — активны ", -1)),
						_cache[5] || (_cache[5] = createBaseVNode("strong", null, "оптовые цены", -1))
					]),
					createBaseVNode("button", {
						type: "button",
						class: "btn-download-price",
						onClick: exportPriceListToExcel,
						title: "Скачать актуальный оптовый прайс-лист в формате Excel (.xlsx)"
					}, [createVNode(unref(FileSpreadsheet), { size: 16 }), _cache[6] || (_cache[6] = createBaseVNode("span", null, "Скачать прайс (Excel)", -1))]),
					__props.currentUser?.email ? (openBlock(), createElementBlock("button", {
						key: 0,
						type: "button",
						class: normalizeClass(["btn-email-price", {
							sent: emailSendState.value === "sent",
							error: emailSendState.value === "error"
						}]),
						disabled: emailSendState.value === "sending",
						onClick: emailPriceListToUser,
						title: `Отправить прайс-лист на ${__props.currentUser.email}`
					}, [emailSendState.value === "sending" ? (openBlock(), createBlock(unref(LoaderCircle), {
						key: 0,
						size: 16,
						class: "spin-icon"
					})) : emailSendState.value === "sent" ? (openBlock(), createBlock(unref(Check), {
						key: 1,
						size: 16
					})) : (openBlock(), createBlock(unref(Mail), {
						key: 2,
						size: 16
					})), createBaseVNode("span", null, toDisplayString(emailSendState.value === "sending" ? "Отправка..." : emailSendMessage.value || "На Email"), 1)], 10, _hoisted_9$28)) : createCommentVNode("", true)
				])) : createCommentVNode("", true)]), createBaseVNode("div", _hoisted_10$27, [createBaseVNode("div", _hoisted_11$26, [
					createVNode(unref(Search), {
						size: 19,
						"stroke-width": 2.2,
						class: "search-lead-icon"
					}),
					createBaseVNode("input", {
						value: __props.searchQuery,
						type: "text",
						class: "catalog-search-input",
						placeholder: "Найти часы по названию, бренду, характеристикам или артикулу...",
						onInput: _cache[0] || (_cache[0] = ($event) => emit("update-search", $event.target.value))
					}, null, 40, _hoisted_12$22),
					__props.searchQuery ? (openBlock(), createElementBlock("button", {
						key: 0,
						type: "button",
						class: "catalog-search-clear",
						"aria-label": "Очистить поиск",
						onClick: _cache[1] || (_cache[1] = ($event) => emit("update-search", ""))
					}, [createVNode(unref(X), { size: 15 })])) : createCommentVNode("", true)
				])])]),
				hasActiveFilters.value ? (openBlock(), createElementBlock("div", _hoisted_13$20, [createBaseVNode("div", _hoisted_14$17, [
					__props.selectedCategory ? (openBlock(), createElementBlock("span", _hoisted_15$13, [_cache[7] || (_cache[7] = createTextVNode(" Категория: ", -1)), createBaseVNode("strong", null, toDisplayString(__props.selectedCategory), 1)])) : createCommentVNode("", true),
					__props.selectedSubcategory ? (openBlock(), createElementBlock("span", _hoisted_16$13, [_cache[8] || (_cache[8] = createTextVNode(" Подкатегория: ", -1)), createBaseVNode("strong", null, toDisplayString(__props.selectedSubcategory), 1)])) : createCommentVNode("", true),
					__props.searchQuery.trim() ? (openBlock(), createElementBlock("span", _hoisted_17$12, [_cache[9] || (_cache[9] = createTextVNode(" Поиск: ", -1)), createBaseVNode("strong", null, "«" + toDisplayString(__props.searchQuery.trim()) + "»", 1)])) : createCommentVNode("", true)
				]), createBaseVNode("button", {
					type: "button",
					class: "btn-reset-filters",
					onClick: _cache[2] || (_cache[2] = ($event) => emit("reset-filters"))
				}, " ✕ Сбросить фильтры ")])) : createCommentVNode("", true),
				filteredProducts.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_18$12, [
					createBaseVNode("div", _hoisted_19$11, [createVNode(unref(Search), {
						size: 44,
						"stroke-width": 1.6,
						color: "#64748b"
					})]),
					_cache[10] || (_cache[10] = createBaseVNode("h2", null, "По вашему запросу ничего не найдено", -1)),
					_cache[11] || (_cache[11] = createBaseVNode("p", null, "Попробуйте изменить поисковый запрос или сбросить выбранную категорию.", -1)),
					createBaseVNode("button", {
						type: "button",
						class: "btn-reset-main",
						onClick: _cache[3] || (_cache[3] = ($event) => emit("reset-filters"))
					}, " Показать все часы ")
				])) : (openBlock(), createElementBlock("div", _hoisted_20$10, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(paginatedItems), (product) => {
					return openBlock(), createBlock(ProductCard_default, {
						key: product.id,
						product,
						"user-role": __props.userRole,
						"cart-quantity": getItemQtyInCart(product.id),
						onSelect,
						onAddToCart,
						onUpdateQty,
						onSetQty
					}, null, 8, [
						"product",
						"user-role",
						"cart-quantity"
					]);
				}), 128))])),
				unref(totalPages) > 1 ? (openBlock(), createBlock(CatalogPagination_default, {
					key: 3,
					"safe-page": unref(safePage),
					"total-pages": unref(totalPages),
					"visible-pages": unref(visiblePages),
					"items-per-page": unref(itemsPerPage),
					"total-items": filteredProducts.value.length,
					onGoToPage: unref(goToPage)
				}, null, 8, [
					"safe-page",
					"total-pages",
					"visible-pages",
					"items-per-page",
					"total-items",
					"onGoToPage"
				])) : createCommentVNode("", true),
				!hasActiveFilters.value ? (openBlock(), createElementBlock("div", _hoisted_21$9, [..._cache[12] || (_cache[12] = [
					createBaseVNode("h2", null, "Часы оптом в Беларуси — наручные, настенные, настольные и будильники", -1),
					createBaseVNode("p", null, " В каталоге «СандринТайм» представлены наручные, настенные, настольные часы и будильники с оптовыми и розничными ценами в BYN. Для юридических лиц и индивидуальных предпринимателей по УНП доступны специальные оптовые цены в личном кабинете. ", -1),
					createBaseVNode("p", null, " Оптовые партии комплектуются под заказ, доступна выгрузка актуального прайс-листа в Excel (.xlsx) и отправка на email. Доставка осуществляется по всей Республике Беларусь через Европочту и транспортные компании, условия отгрузки согласовываются с менеджером. ", -1)
				])])) : createCommentVNode("", true)
			]), (openBlock(), createBlock(Teleport, { to: "body" }, [createVNode(Transition, { name: "fade-up" }, {
				default: withCtx(() => [showScrollTop.value ? (openBlock(), createElementBlock("button", {
					key: 0,
					type: "button",
					class: "sandrin-scroll-top-btn",
					"aria-label": "Прокрутить наверх",
					title: "Наверх",
					onClick: scrollToTop
				}, [createVNode(unref(ArrowUp), {
					size: 20,
					"stroke-width": 2.4
				}), _cache[13] || (_cache[13] = createBaseVNode("span", { class: "scroll-top-text" }, "Наверх", -1))])) : createCommentVNode("", true)]),
				_: 1
			})]))]);
		};
	}
}, [["__scopeId", "data-v-2c334c57"]]);
// src/composables/useBackdropClose.js
/**
* Защищает модальное окно от случайного закрытия при выделении текста мышью
* (когда mousedown был внутри окна, а mouseup — на фоне).
*/
function useBackdropClose(onClose) {
	const isMouseDownOnBackdrop = /* @__PURE__ */ ref(false);
	const onBackdropMouseDown = (event) => {
		isMouseDownOnBackdrop.value = event.target === event.currentTarget;
	};
	const onBackdropMouseUp = (event) => {
		if (isMouseDownOnBackdrop.value && event.target === event.currentTarget) onClose();
		isMouseDownOnBackdrop.value = false;
	};
	return {
		onBackdropMouseDown,
		onBackdropMouseUp
	};
}
// src/components/ProductModal.vue
var _hoisted_1$35 = ["aria-label"];
var _hoisted_2$35 = { class: "modal-top-bar" };
var _hoisted_3$35 = { class: "top-badges" };
var _hoisted_4$35 = { class: "sku-pill" };
var _hoisted_5$34 = { class: "cat-pill" };
var _hoisted_6$30 = {
	key: 0,
	class: "modal-promo-pill"
};
var _hoisted_7$29 = { class: "modal-content" };
var _hoisted_8$29 = { class: "media-column" };
var _hoisted_9$27 = ["src", "alt"];
var _hoisted_10$26 = {
	key: 1,
	class: "large-placeholder"
};
var _hoisted_11$25 = { class: "large-icon" };
var _hoisted_12$21 = { key: 0 };
var _hoisted_13$19 = { key: 1 };
var _hoisted_14$16 = { class: "info-column" };
var _hoisted_15$12 = { class: "product-title" };
var _hoisted_16$12 = {
	key: 0,
	class: "color-variants-block"
};
var _hoisted_17$11 = { class: "color-label-row" };
var _hoisted_18$11 = { class: "color-current-name" };
var _hoisted_19$10 = { class: "color-swatches-grid" };
var _hoisted_20$9 = ["title", "onClick"];
var _hoisted_21$8 = ["src", "alt"];
var _hoisted_22$8 = {
	key: 1,
	class: "swatch-placeholder"
};
var _hoisted_23$8 = { class: "swatch-fallback-text" };
var _hoisted_24$8 = { class: "product-description" };
var _hoisted_25$8 = { class: "specs-block" };
var _hoisted_26$8 = { class: "specs-list" };
var _hoisted_27$8 = {
	key: 0,
	class: "spec-row"
};
var _hoisted_28$8 = { class: "price-panel" };
var _hoisted_29$8 = { class: "price-main-line" };
var _hoisted_30$7 = { class: "price-values-wrap" };
var _hoisted_31$7 = { class: "current-price wholesale" };
var _hoisted_32$7 = {
	key: 0,
	class: "modal-old-price"
};
var _hoisted_33$6 = { class: "price-sub-line" };
var _hoisted_34$6 = { class: "crossed" };
var _hoisted_35$6 = {
	key: 1,
	class: "price-main-line"
};
var _hoisted_36$6 = { class: "price-values-wrap" };
var _hoisted_37$6 = { class: "current-price" };
var _hoisted_38$5 = {
	key: 0,
	class: "modal-old-price"
};
var _hoisted_39$5 = { class: "purchase-controls" };
var _hoisted_40$5 = { class: "qty-row" };
var _hoisted_41$5 = { class: "qty-selector" };
var _hoisted_42$4 = ["max"];
var _hoisted_43$4 = ["disabled"];
var _hoisted_44$4 = { key: 0 };
var _hoisted_45$4 = { key: 1 };
var _hoisted_46$4 = {
	key: 0,
	class: "already-in-cart"
};
var ProductModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "ProductModal",
	props: {
		product: {
			type: Object,
			default: null
		},
		userRole: {
			type: String,
			default: "retail"
		},
		cartItems: {
			type: Array,
			default: () => []
		},
		fieldLabels: {
			type: Object,
			default: () => ({
				specs: "Кратко",
				mechanism: "Механизм",
				caseMaterial: "Материал",
				warranty: "Гарантия",
				minWholesaleQty: "Мин. оптовая партия"
			})
		}
	},
	emits: [
		"close",
		"add-to-cart",
		"select-variant"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { onBackdropMouseDown, onBackdropMouseUp } = useBackdropClose(() => emit("close"));
		const quantity = /* @__PURE__ */ ref(1);
		watch(() => props.product, (newProduct) => {
			if (newProduct) quantity.value = 1;
		});
		const isWholesale = computed(() => props.userRole === "wholesale");
		const unitPrice = computed(() => {
			if (!props.product) return 0;
			return isWholesale.value ? props.product.wholesalePrice : props.product.retailPrice;
		});
		const totalPrice = computed(() => {
			return unitPrice.value * quantity.value;
		});
		const qtyInCart = computed(() => {
			if (!props.product) return 0;
			const found = props.cartItems.find((item) => item.id === props.product.id);
			return found ? found.quantity : 0;
		});
		const hasColorVariants = computed(() => {
			return Array.isArray(props.product?.variants) && props.product.variants.length > 1;
		});
		const displayAttributes = computed(() => {
			if (!props.product) return [];
			if (Array.isArray(props.product.attributes) && props.product.attributes.length > 0) return props.product.attributes.filter((attr) => attr.label && attr.value);
			const list = [];
			if (props.product.specs) list.push({
				label: props.fieldLabels.specs,
				value: props.product.specs
			});
			if (props.product.mechanism) list.push({
				label: props.fieldLabels.mechanism,
				value: props.product.mechanism
			});
			if (props.product.caseMaterial) list.push({
				label: props.fieldLabels.caseMaterial,
				value: props.product.caseMaterial
			});
			if (props.product.warranty) list.push({
				label: props.fieldLabels.warranty,
				value: props.product.warranty
			});
			return list;
		});
		const decreaseQty = () => {
			if (quantity.value >= 2) quantity.value -= 1;
		};
		const setWholesaleMinQty = () => {
			if (props.product?.minWholesaleQty) quantity.value = props.product.minWholesaleQty;
		};
		const handleVariantClick = (variantId) => {
			if (variantId === props.product?.id) return;
			emit("select-variant", variantId);
		};
		const handleAdd = () => {
			if (!props.product) return;
			emit("add-to-cart", {
				product: props.product,
				quantity: quantity.value
			});
			emit("close");
		};
		const formatPrice = (value) => {
			return Number(value).toFixed(2).replace(".", ",");
		};
		const linkCopied = /* @__PURE__ */ ref(false);
		const shareProduct = async () => {
			if (!props.product) return;
			const encodedSku = encodeURIComponent(String(props.product.sku || "").trim());
			const shareUrl = encodedSku ? `${window.location.origin}/product/${encodedSku}` : window.location.href;
			const activePrice = isWholesale.value ? props.product.wholesalePrice : props.product.retailPrice;
			const shareTitle = `${props.product.name} — СандринТайм`;
			const shareText = `${props.product.name} (Арт. ${props.product.sku}) — ${formatPrice(activePrice)} BYN`;
			if (navigator.share) try {
				await navigator.share({
					title: shareTitle,
					text: shareText,
					url: shareUrl
				});
				return;
			} catch (err) {
				if (err?.name === "AbortError") return;
			}
			try {
				await navigator.clipboard.writeText(shareUrl);
				linkCopied.value = true;
			} catch {
				const tempInput = document.createElement("input");
				tempInput.value = shareUrl;
				document.body.appendChild(tempInput);
				tempInput.select();
				document.execCommand("copy");
				document.body.removeChild(tempInput);
				linkCopied.value = true;
			}
			setTimeout(() => {
				linkCopied.value = false;
			}, 2200);
		};
		const availableStock = computed(() => {
			return Number(props.product?.stock ?? 0);
		});
		const isOutOfStock = computed(() => {
			return availableStock.value <= 0;
		});
		const increaseQty = () => {
			if (quantity.value < availableStock.value) quantity.value += 1;
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(Transition, { name: "modal-fade" }, {
				default: withCtx(() => [__props.product ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: "modal-backdrop",
					onMousedown: _cache[5] || (_cache[5] = withModifiers((...args) => unref(onBackdropMouseDown) && unref(onBackdropMouseDown)(...args), ["self"])),
					onMouseup: _cache[6] || (_cache[6] = withModifiers((...args) => unref(onBackdropMouseUp) && unref(onBackdropMouseUp)(...args), ["self"]))
				}, [createBaseVNode("div", {
					class: "modal-card",
					role: "dialog",
					"aria-modal": "true",
					"aria-label": __props.product.name
				}, [createBaseVNode("div", _hoisted_2$35, [createBaseVNode("div", _hoisted_3$35, [
					createBaseVNode("span", _hoisted_4$35, "Арт. " + toDisplayString(__props.product.sku), 1),
					createBaseVNode("span", _hoisted_5$34, toDisplayString(__props.product.category), 1),
					__props.product.discountPercent > 0 || __props.product.promoLabel ? (openBlock(), createElementBlock("span", _hoisted_6$30, toDisplayString(__props.product.promoLabel || `Скидка -${__props.product.discountPercent}%`), 1)) : createCommentVNode("", true),
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["copy-link-btn", { copied: linkCopied.value }]),
						onClick: shareProduct,
						title: "Поделиться ссылкой на этот товар"
					}, [linkCopied.value ? (openBlock(), createBlock(unref(Check), {
						key: 0,
						size: 13
					})) : (openBlock(), createBlock(unref(Share2), {
						key: 1,
						size: 13
					})), createBaseVNode("span", null, toDisplayString(linkCopied.value ? "Ссылка скопирована" : "Поделиться"), 1)], 2)
				]), createBaseVNode("button", {
					type: "button",
					class: "close-btn",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("close")),
					"aria-label": "Закрыть окно"
				}, [createVNode(unref(X), { size: 18 })])]), createBaseVNode("div", _hoisted_7$29, [createBaseVNode("div", _hoisted_8$29, [createBaseVNode("div", {
					class: "large-image-box",
					onContextmenu: _cache[3] || (_cache[3] = withModifiers(() => {}, ["prevent"]))
				}, [__props.product.image ? (openBlock(), createElementBlock("img", {
					key: 0,
					src: unref(resolveImageUrl)(__props.product.image),
					alt: __props.product.name,
					class: "large-photo",
					draggable: "false",
					onContextmenu: _cache[1] || (_cache[1] = withModifiers(() => {}, ["prevent"])),
					onDragstart: _cache[2] || (_cache[2] = withModifiers(() => {}, ["prevent"]))
				}, null, 40, _hoisted_9$27)) : (openBlock(), createElementBlock("div", _hoisted_10$26, [
					createBaseVNode("span", _hoisted_11$25, [createVNode(unref(Watch), {
						size: 58,
						"stroke-width": 1.5,
						color: "#94a3b8"
					})]),
					_cache[7] || (_cache[7] = createBaseVNode("span", { class: "large-text" }, "Фото товара", -1)),
					_cache[8] || (_cache[8] = createBaseVNode("span", { class: "large-hint" }, "Рекомендуемый размер: 800 × 800 px", -1))
				]))], 32), createBaseVNode("div", { class: normalizeClass(["stock-status", {
					"out-of-stock": isOutOfStock.value,
					"low-stock": availableStock.value > 0 && availableStock.value < 10
				}]) }, [_cache[11] || (_cache[11] = createBaseVNode("span", { class: "status-dot" }, null, -1)), isOutOfStock.value ? (openBlock(), createElementBlock("span", _hoisted_12$21, "Нет в наличии (под заказ)")) : (openBlock(), createElementBlock("span", _hoisted_13$19, [
					_cache[9] || (_cache[9] = createTextVNode("В наличии на складе: ", -1)),
					createBaseVNode("strong", null, toDisplayString(availableStock.value) + " шт.", 1),
					_cache[10] || (_cache[10] = createTextVNode(" • Доставка по РБ", -1))
				]))], 2)]), createBaseVNode("div", _hoisted_14$16, [
					createBaseVNode("h2", _hoisted_15$12, toDisplayString(__props.product.name), 1),
					hasColorVariants.value ? (openBlock(), createElementBlock("div", _hoisted_16$12, [createBaseVNode("div", _hoisted_17$11, [_cache[12] || (_cache[12] = createBaseVNode("span", { class: "color-label" }, "Цвет:", -1)), createBaseVNode("strong", _hoisted_18$11, toDisplayString(__props.product.colorName || "Выбранный вариант"), 1)]), createBaseVNode("div", _hoisted_19$10, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.product.variants, (variant) => {
						return openBlock(), createElementBlock("button", {
							key: variant.id,
							type: "button",
							class: normalizeClass(["color-swatch-card", {
								active: variant.id === __props.product.id,
								"out-of-stock": variant.stock !== void 0 && variant.stock <= 0
							}]),
							title: variant.stock !== void 0 && variant.stock <= 0 ? `${variant.colorName} (нет в наличии)` : variant.colorName,
							onClick: ($event) => handleVariantClick(variant.id)
						}, [variant.image ? (openBlock(), createElementBlock("img", {
							key: 0,
							src: unref(resolveImageUrl)(variant.image),
							alt: variant.colorName,
							class: "swatch-img"
						}, null, 8, _hoisted_21$8)) : (openBlock(), createElementBlock("div", _hoisted_22$8, [createVNode(unref(Watch), {
							size: 18,
							"stroke-width": 1.8,
							color: "#64748b"
						}), createBaseVNode("span", _hoisted_23$8, toDisplayString(variant.colorName), 1)]))], 10, _hoisted_20$9);
					}), 128))])])) : createCommentVNode("", true),
					createBaseVNode("p", _hoisted_24$8, toDisplayString(__props.product.description || "Надёжная модель из каталога «СандринТайм». Поставляется в фирменной упаковке с официальной гарантией и полным комплектом документов для розничных и оптовых покупателей."), 1),
					createBaseVNode("div", _hoisted_25$8, [_cache[13] || (_cache[13] = createBaseVNode("h3", { class: "specs-heading" }, "Характеристики", -1)), createBaseVNode("dl", _hoisted_26$8, [(openBlock(true), createElementBlock(Fragment, null, renderList(displayAttributes.value, (attr, index) => {
						return openBlock(), createElementBlock("div", {
							key: index,
							class: "spec-row"
						}, [createBaseVNode("dt", null, toDisplayString(attr.label) + ":", 1), createBaseVNode("dd", null, toDisplayString(attr.value), 1)]);
					}), 128)), isWholesale.value ? (openBlock(), createElementBlock("div", _hoisted_27$8, [createBaseVNode("dt", null, toDisplayString(__props.fieldLabels.minWholesaleQty) + ":", 1), createBaseVNode("dd", null, "от " + toDisplayString(__props.product.minWholesaleQty) + " шт.", 1)])) : createCommentVNode("", true)])]),
					createBaseVNode("div", _hoisted_28$8, [isWholesale.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("div", _hoisted_29$8, [createBaseVNode("div", _hoisted_30$7, [createBaseVNode("span", _hoisted_31$7, toDisplayString(formatPrice(__props.product.wholesalePrice)) + " BYN", 1), __props.product.oldWholesalePrice && __props.product.oldWholesalePrice > __props.product.wholesalePrice ? (openBlock(), createElementBlock("span", _hoisted_32$7, toDisplayString(formatPrice(__props.product.oldWholesalePrice)) + " BYN ", 1)) : createCommentVNode("", true)]), _cache[14] || (_cache[14] = createBaseVNode("span", { class: "role-tag wholesale" }, "Оптовая цена / шт.", -1))]), createBaseVNode("div", _hoisted_33$6, [_cache[15] || (_cache[15] = createTextVNode(" Розничная цена: ", -1)), createBaseVNode("span", _hoisted_34$6, toDisplayString(formatPrice(__props.product.retailPrice)) + " BYN", 1)])], 64)) : (openBlock(), createElementBlock("div", _hoisted_35$6, [createBaseVNode("div", _hoisted_36$6, [createBaseVNode("span", _hoisted_37$6, toDisplayString(formatPrice(__props.product.retailPrice)) + " BYN", 1), __props.product.oldRetailPrice && __props.product.oldRetailPrice > __props.product.retailPrice ? (openBlock(), createElementBlock("span", _hoisted_38$5, toDisplayString(formatPrice(__props.product.oldRetailPrice)) + " BYN ", 1)) : createCommentVNode("", true)]), _cache[16] || (_cache[16] = createBaseVNode("span", { class: "role-tag" }, "Розничная цена / шт.", -1))]))]),
					createBaseVNode("div", _hoisted_39$5, [
						createBaseVNode("div", _hoisted_40$5, [createBaseVNode("div", _hoisted_41$5, [
							createBaseVNode("button", {
								type: "button",
								class: "qty-btn",
								onClick: decreaseQty,
								"aria-label": "Уменьшить"
							}, "−"),
							withDirectives(createBaseVNode("input", {
								"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => quantity.value = $event),
								type: "number",
								min: "1",
								max: availableStock.value || 1,
								class: "qty-input",
								"aria-label": "Количество"
							}, null, 8, _hoisted_42$4), [[
								vModelText,
								quantity.value,
								void 0,
								{ number: true }
							]]),
							createBaseVNode("button", {
								type: "button",
								class: "qty-btn",
								onClick: increaseQty,
								"aria-label": "Увеличить"
							}, "+")
						]), isWholesale.value ? (openBlock(), createElementBlock("button", {
							key: 0,
							type: "button",
							class: "btn-min-lot",
							onClick: setWholesaleMinQty,
							title: "Выбрать минимальную оптовую партию"
						}, " Опт-лот (" + toDisplayString(__props.product.minWholesaleQty) + " шт.) ", 1)) : createCommentVNode("", true)]),
						createBaseVNode("button", {
							type: "button",
							class: "btn-add-confirm",
							disabled: isOutOfStock.value,
							onClick: handleAdd
						}, [createVNode(unref(ShoppingCart), {
							size: 19,
							"stroke-width": 2.2
						}), isOutOfStock.value ? (openBlock(), createElementBlock("span", _hoisted_44$4, "Нет в наличии")) : (openBlock(), createElementBlock("span", _hoisted_45$4, "Добавить в корзину • " + toDisplayString(formatPrice(totalPrice.value)) + " BYN", 1))], 8, _hoisted_43$4),
						qtyInCart.value > 0 ? (openBlock(), createElementBlock("p", _hoisted_46$4, " Сейчас в вашей корзине уже есть " + toDisplayString(qtyInCart.value) + " шт. этой модели. ", 1)) : createCommentVNode("", true)
					])
				])])], 8, _hoisted_1$35)], 32)) : createCommentVNode("", true)]),
				_: 1
			});
		};
	}
}, [["__scopeId", "data-v-8dbd04a7"]]);
// src/composables/useAuthForm.js
var form = /* @__PURE__ */ reactive({
	email: "",
	password: "",
	confirmPassword: "",
	fullName: "",
	phone: "",
	unp: "",
	companyName: "",
	legalAddress: "",
	resetCode: "",
	newPassword: "",
	confirmNewPassword: ""
});
var accountType = /* @__PURE__ */ ref("retail");
var personalDataConsent = /* @__PURE__ */ ref(false);
var isLoading = /* @__PURE__ */ ref(false);
var errorMessage = /* @__PURE__ */ ref("");
var infoMessage = /* @__PURE__ */ ref("");
function clearAuthMessages() {
	errorMessage.value = "";
	infoMessage.value = "";
}
var onUnpInput = (event) => {
	const digitsOnly = event.target.value.replace(/[^0-9]/g, "").slice(0, 9);
	form.unp = digitsOnly;
	event.target.value = digitsOnly;
};
var onResetCodeInput = (event) => {
	const digitsOnly = event.target.value.replace(/[^0-9]/g, "").slice(0, 6);
	form.resetCode = digitsOnly;
	event.target.value = digitsOnly;
};
var submitLogin = async () => {
	clearAuthMessages();
	isLoading.value = true;
	try {
		const userData = await api.login({
			email: form.email.trim(),
			password: form.password
		});
		return {
			ok: true,
			user: userData.user,
			token: userData.access_token
		};
	} catch (err) {
		errorMessage.value = err.message || "Ошибка соединения с сервером";
		return { ok: false };
	} finally {
		isLoading.value = false;
	}
};
var submitRegister = async () => {
	clearAuthMessages();
	if (form.password.length < 8) {
		errorMessage.value = "Пароль должен содержать минимум 8 символов";
		return { ok: false };
	}
	if (form.password !== form.confirmPassword) {
		errorMessage.value = "Введённые пароли не совпадают";
		return { ok: false };
	}
	if (!personalDataConsent.value) {
		errorMessage.value = "Подтвердите согласие на обработку персональных данных";
		return { ok: false };
	}
	if (accountType.value === "wholesale") {
		if (form.unp.replace(/[^0-9]/g, "").length !== 9) {
			errorMessage.value = "УНП для Республики Беларусь должен состоять ровно из 9 цифр";
			return { ok: false };
		}
		if (!form.companyName.trim()) {
			errorMessage.value = "Укажите наименование организации или ИП";
			return { ok: false };
		}
	}
	isLoading.value = true;
	try {
		const userData = await api.register({
			role: accountType.value,
			email: form.email.trim(),
			password: form.password,
			full_name: form.fullName.trim(),
			phone: form.phone.trim(),
			personal_data_consent: personalDataConsent.value,
			...accountType.value === "wholesale" && {
				unp: form.unp.replace(/[^0-9]/g, ""),
				company_name: form.companyName.trim(),
				legal_address: form.legalAddress.trim()
			}
		});
		return {
			ok: true,
			user: userData.user,
			token: userData.access_token
		};
	} catch (err) {
		errorMessage.value = err.message || "Ошибка соединения с сервером";
		return { ok: false };
	} finally {
		isLoading.value = false;
	}
};
var submitForgot = async () => {
	clearAuthMessages();
	if (!form.email.trim()) {
		errorMessage.value = "Укажите email, привязанный к вашему аккаунту";
		return { ok: false };
	}
	isLoading.value = true;
	try {
		const res = await api.forgotPassword({ email: form.email.trim() });
		form.resetCode = "";
		form.newPassword = "";
		form.confirmNewPassword = "";
		infoMessage.value = res?.message || "Если аккаунт с таким email зарегистрирован, мы отправили на него 6-значный код.";
		return { ok: true };
	} catch (err) {
		errorMessage.value = err.message || "Не удалось отправить код восстановления";
		return { ok: false };
	} finally {
		isLoading.value = false;
	}
};
var submitReset = async () => {
	clearAuthMessages();
	const cleanCode = form.resetCode.replace(/[^0-9]/g, "");
	if (cleanCode.length !== 6) {
		errorMessage.value = "Введите 6-значный код из письма";
		return { ok: false };
	}
	if (form.newPassword.length < 8) {
		errorMessage.value = "Новый пароль должен содержать минимум 8 символов";
		return { ok: false };
	}
	if (form.newPassword !== form.confirmNewPassword) {
		errorMessage.value = "Новые пароли не совпадают";
		return { ok: false };
	}
	isLoading.value = true;
	try {
		const res = await api.resetPassword({
			email: form.email.trim(),
			code: cleanCode,
			new_password: form.newPassword
		});
		form.password = "";
		infoMessage.value = res?.message || "Пароль успешно изменён! Войдите с новым паролем.";
		return { ok: true };
	} catch (err) {
		errorMessage.value = err.message || "Не удалось сбросить пароль";
		return { ok: false };
	} finally {
		isLoading.value = false;
	}
};
function useAuthForm() {
	return {
		form,
		accountType,
		personalDataConsent,
		isLoading,
		errorMessage,
		infoMessage,
		onUnpInput,
		onResetCodeInput,
		submitLogin,
		submitRegister,
		submitForgot,
		submitReset
	};
}
// src/components/auth/LoginForm.vue
var _hoisted_1$34 = { class: "field-group" };
var _hoisted_2$34 = { class: "field-group" };
var _hoisted_3$34 = { class: "password-label-row" };
var _hoisted_4$34 = {
	key: 0,
	class: "info-banner"
};
var _hoisted_5$33 = {
	key: 1,
	class: "error-banner"
};
var _hoisted_6$29 = ["disabled"];
var _hoisted_7$28 = { key: 0 };
var _hoisted_8$28 = { key: 1 };
var _sfc_main$34 = {
	__name: "LoginForm",
	emits: ["success", "switch-mode"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { form, isLoading, errorMessage, infoMessage, submitLogin } = useAuthForm();
		const onSubmit = async () => {
			const result = await submitLogin();
			if (result?.ok) emit("success", {
				mode: "login",
				user: result.user,
				token: result.token
			});
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("form", {
				class: "auth-form",
				onSubmit: withModifiers(onSubmit, ["prevent"])
			}, [
				createBaseVNode("div", _hoisted_1$34, [_cache[3] || (_cache[3] = createBaseVNode("label", null, "Электронная почта (Email) *", -1)), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(form).email = $event),
					type: "email",
					placeholder: "name@example.by",
					required: ""
				}, null, 512), [[vModelText, unref(form).email]])]),
				createBaseVNode("div", _hoisted_2$34, [createBaseVNode("div", _hoisted_3$34, [_cache[4] || (_cache[4] = createBaseVNode("label", null, "Пароль *", -1)), createBaseVNode("button", {
					type: "button",
					class: "forgot-link-btn",
					onClick: _cache[1] || (_cache[1] = ($event) => emit("switch-mode", "forgot"))
				}, " Забыли пароль? ")]), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(form).password = $event),
					type: "password",
					placeholder: "Введите пароль",
					required: ""
				}, null, 512), [[vModelText, unref(form).password]])]),
				unref(infoMessage) ? (openBlock(), createElementBlock("div", _hoisted_4$34, toDisplayString(unref(infoMessage)), 1)) : createCommentVNode("", true),
				unref(errorMessage) ? (openBlock(), createElementBlock("div", _hoisted_5$33, toDisplayString(unref(errorMessage)), 1)) : createCommentVNode("", true),
				createBaseVNode("button", {
					type: "submit",
					class: "submit-btn",
					disabled: unref(isLoading)
				}, [unref(isLoading) ? (openBlock(), createElementBlock("span", _hoisted_7$28, "Подождите...")) : (openBlock(), createElementBlock("span", _hoisted_8$28, "Войти"))], 8, _hoisted_6$29)
			], 32);
		};
	}
};
// src/components/ConsentCheckbox.vue
var _hoisted_1$33 = { class: "consent-wrapper" };
var _hoisted_2$33 = { class: "consent-label" };
var _hoisted_3$33 = ["checked"];
var _hoisted_4$33 = { class: "consent-text" };
var _hoisted_5$32 = ["aria-label"];
var _hoisted_6$28 = { class: "policy-header" };
var _hoisted_7$27 = { class: "policy-title-wrap" };
var _hoisted_8$27 = { class: "policy-body" };
var _hoisted_9$26 = {
	key: 0,
	class: "policy-status"
};
var _hoisted_10$25 = ["innerHTML"];
var _hoisted_11$24 = {
	key: 2,
	class: "policy-status"
};
var _hoisted_12$20 = { class: "policy-footer" };
var _hoisted_13$18 = {
	href: "/privacy",
	target: "_blank",
	rel: "noopener",
	class: "btn-full-page"
};
var ConsentCheckbox_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "ConsentCheckbox",
	props: { modelValue: {
		type: Boolean,
		default: false
	} },
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		api.getDocument("privacy");
		const isPolicyOpen = /* @__PURE__ */ ref(false);
		const isLoading = /* @__PURE__ */ ref(false);
		const policyTitle = /* @__PURE__ */ ref("Политика в отношении обработки персональных данных");
		const policyHtml = /* @__PURE__ */ ref("");
		const { onBackdropMouseDown, onBackdropMouseUp } = useBackdropClose(() => {
			isPolicyOpen.value = false;
		});
		watch(isPolicyOpen, async (opened) => {
			if (!opened || policyHtml.value) return;
			isLoading.value = true;
			try {
				const data = await api.getDocument("privacy");
				if (data?.title) policyTitle.value = data.title;
				policyHtml.value = data?.contentHtml || "";
			} catch {} finally {
				isLoading.value = false;
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$33, [createBaseVNode("label", _hoisted_2$33, [createBaseVNode("input", {
				type: "checkbox",
				checked: __props.modelValue,
				class: "consent-input",
				onChange: _cache[0] || (_cache[0] = ($event) => emit("update:modelValue", $event.target.checked))
			}, null, 40, _hoisted_3$33), createBaseVNode("span", _hoisted_4$33, [
				_cache[6] || (_cache[6] = createTextVNode(" Я даю согласие на ", -1)),
				createBaseVNode("button", {
					type: "button",
					class: "policy-link-btn",
					onClick: _cache[1] || (_cache[1] = withModifiers(($event) => isPolicyOpen.value = true, ["stop", "prevent"]))
				}, " обработку персональных данных "),
				_cache[7] || (_cache[7] = createTextVNode(" в соответствии с Законом Республики Беларусь № 99-З. ", -1))
			])]), (openBlock(), createBlock(Teleport, { to: "body" }, [isPolicyOpen.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: "policy-backdrop",
				onMousedown: _cache[4] || (_cache[4] = withModifiers((...args) => unref(onBackdropMouseDown) && unref(onBackdropMouseDown)(...args), ["self"])),
				onMouseup: _cache[5] || (_cache[5] = withModifiers((...args) => unref(onBackdropMouseUp) && unref(onBackdropMouseUp)(...args), ["self"]))
			}, [createBaseVNode("div", {
				class: "policy-modal",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": policyTitle.value
			}, [
				createBaseVNode("div", _hoisted_6$28, [createBaseVNode("div", _hoisted_7$27, [createVNode(unref(ShieldCheck), {
					size: 20,
					color: "#A3D2F9"
				}), createBaseVNode("h3", null, toDisplayString(policyTitle.value), 1)]), createBaseVNode("button", {
					type: "button",
					class: "policy-close",
					onClick: _cache[2] || (_cache[2] = ($event) => isPolicyOpen.value = false),
					"aria-label": "Закрыть"
				}, [createVNode(unref(X), { size: 18 })])]),
				createBaseVNode("div", _hoisted_8$27, [isLoading.value ? (openBlock(), createElementBlock("p", _hoisted_9$26, "Загрузка текста политики...")) : policyHtml.value ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: "policy-dynamic-html",
					innerHTML: policyHtml.value
				}, null, 8, _hoisted_10$25)) : (openBlock(), createElementBlock("p", _hoisted_11$24, " Полный текст Политики в отношении обработки персональных данных ООО «Сандринтайм» (УНП 690876665) доступен на отдельной странице сайта. "))]),
				createBaseVNode("div", _hoisted_12$20, [createBaseVNode("a", _hoisted_13$18, [_cache[8] || (_cache[8] = createBaseVNode("span", null, "Открыть на отдельной странице", -1)), createVNode(unref(ExternalLink), { size: 14 })]), createBaseVNode("button", {
					type: "button",
					class: "btn-accept-policy",
					onClick: _cache[3] || (_cache[3] = ($event) => {
						emit("update:modelValue", true);
						isPolicyOpen.value = false;
					})
				}, " Принять и закрыть ")])
			], 8, _hoisted_5$32)], 32)) : createCommentVNode("", true)]))]);
		};
	}
}, [["__scopeId", "data-v-186cd990"]]);
// src/components/auth/RegisterForm.vue
var _hoisted_1$32 = { class: "account-type-block" };
var _hoisted_2$32 = { class: "type-cards" };
var _hoisted_3$32 = { class: "type-icon" };
var _hoisted_4$32 = { class: "type-icon" };
var _hoisted_5$31 = {
	key: 0,
	class: "wholesale-fields"
};
var _hoisted_6$27 = { class: "field-group" };
var _hoisted_7$26 = ["value"];
var _hoisted_8$26 = { class: "field-group" };
var _hoisted_9$25 = { class: "field-group" };
var _hoisted_10$24 = { class: "field-group" };
var _hoisted_11$23 = { class: "field-group" };
var _hoisted_12$19 = { class: "field-group" };
var _hoisted_13$17 = { class: "field-group" };
var _hoisted_14$15 = {
	key: 1,
	class: "info-banner"
};
var _hoisted_15$11 = {
	key: 2,
	class: "error-banner"
};
var _hoisted_16$11 = ["disabled"];
var _hoisted_17$10 = { key: 0 };
var _hoisted_18$10 = { key: 1 };
var _hoisted_19$9 = {
	key: 3,
	class: "bottom-hint"
};
var _sfc_main$32 = {
	__name: "RegisterForm",
	emits: ["success", "switch-mode"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { form, accountType, personalDataConsent, isLoading, errorMessage, infoMessage, onUnpInput, submitRegister } = useAuthForm();
		const onSubmit = async () => {
			const result = await submitRegister();
			if (result?.ok) emit("success", {
				mode: "register",
				user: result.user,
				token: result.token
			});
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("form", {
				class: "auth-form",
				onSubmit: withModifiers(onSubmit, ["prevent"])
			}, [
				createBaseVNode("div", _hoisted_1$32, [_cache[12] || (_cache[12] = createBaseVNode("label", { class: "block-label" }, "Тип покупателя:", -1)), createBaseVNode("div", _hoisted_2$32, [createBaseVNode("button", {
					type: "button",
					class: normalizeClass(["type-card", { selected: unref(accountType) === "retail" }]),
					onClick: _cache[0] || (_cache[0] = ($event) => accountType.value = "retail")
				}, [createBaseVNode("span", _hoisted_3$32, [createVNode(unref(ShoppingBag), {
					size: 20,
					color: "#0284c7"
				})]), _cache[10] || (_cache[10] = createBaseVNode("div", { class: "type-info" }, [createBaseVNode("strong", null, "Физлицо"), createBaseVNode("span", null, "Розничные покупки")], -1))], 2), createBaseVNode("button", {
					type: "button",
					class: normalizeClass(["type-card", { selected: unref(accountType) === "wholesale" }]),
					onClick: _cache[1] || (_cache[1] = ($event) => accountType.value = "wholesale")
				}, [createBaseVNode("span", _hoisted_4$32, [createVNode(unref(Building2), {
					size: 20,
					color: "#0f172a"
				})]), _cache[11] || (_cache[11] = createBaseVNode("div", { class: "type-info" }, [createBaseVNode("strong", null, "Юрлицо / ИП"), createBaseVNode("span", null, "Оптовые цены по УНП")], -1))], 2)])]),
				unref(accountType) === "wholesale" ? (openBlock(), createElementBlock("div", _hoisted_5$31, [createBaseVNode("div", _hoisted_6$27, [
					_cache[13] || (_cache[13] = createBaseVNode("label", null, "УНП организации или ИП *", -1)),
					createBaseVNode("input", {
						value: unref(form).unp,
						onInput: _cache[2] || (_cache[2] = (...args) => unref(onUnpInput) && unref(onUnpInput)(...args)),
						type: "text",
						inputmode: "numeric",
						maxlength: "9",
						placeholder: "690876665",
						required: ""
					}, null, 40, _hoisted_7$26),
					createBaseVNode("span", { class: normalizeClass(["unp-counter", { valid: unref(form).unp.length === 9 }]) }, " Введено цифр: " + toDisplayString(unref(form).unp.length) + " из 9 ", 3)
				]), createBaseVNode("div", _hoisted_8$26, [_cache[14] || (_cache[14] = createBaseVNode("label", null, "Наименование организации / ИП *", -1)), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(form).companyName = $event),
					type: "text",
					placeholder: "ООО «Сандринтайм»",
					required: ""
				}, null, 512), [[vModelText, unref(form).companyName]])])])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_9$25, [_cache[15] || (_cache[15] = createBaseVNode("label", null, "Контактное лицо (ФИО) *", -1)), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(form).fullName = $event),
					type: "text",
					placeholder: "Иванов Иван Иванович",
					required: ""
				}, null, 512), [[vModelText, unref(form).fullName]])]),
				createBaseVNode("div", _hoisted_10$24, [_cache[16] || (_cache[16] = createBaseVNode("label", null, "Телефон *", -1)), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(form).phone = $event),
					type: "tel",
					placeholder: "+375 (29) 123-45-67",
					required: ""
				}, null, 512), [[vModelText, unref(form).phone]])]),
				createBaseVNode("div", _hoisted_11$23, [_cache[17] || (_cache[17] = createBaseVNode("label", null, "Электронная почта (Email) *", -1)), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(form).email = $event),
					type: "email",
					placeholder: "name@example.by",
					required: ""
				}, null, 512), [[vModelText, unref(form).email]])]),
				createBaseVNode("div", _hoisted_12$19, [_cache[18] || (_cache[18] = createBaseVNode("label", null, "Пароль *", -1)), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(form).password = $event),
					type: "password",
					placeholder: "Минимум 8 символов",
					required: ""
				}, null, 512), [[vModelText, unref(form).password]])]),
				createBaseVNode("div", _hoisted_13$17, [_cache[19] || (_cache[19] = createBaseVNode("label", null, "Повторите пароль *", -1)), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => unref(form).confirmPassword = $event),
					type: "password",
					placeholder: "Введите пароль ещё раз",
					required: ""
				}, null, 512), [[vModelText, unref(form).confirmPassword]])]),
				createVNode(ConsentCheckbox_default, {
					modelValue: unref(personalDataConsent),
					"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => /* @__PURE__ */ isRef(personalDataConsent) ? personalDataConsent.value = $event : null)
				}, null, 8, ["modelValue"]),
				unref(infoMessage) ? (openBlock(), createElementBlock("div", _hoisted_14$15, toDisplayString(unref(infoMessage)), 1)) : createCommentVNode("", true),
				unref(errorMessage) ? (openBlock(), createElementBlock("div", _hoisted_15$11, toDisplayString(unref(errorMessage)), 1)) : createCommentVNode("", true),
				createBaseVNode("button", {
					type: "submit",
					class: "submit-btn",
					disabled: unref(isLoading)
				}, [unref(isLoading) ? (openBlock(), createElementBlock("span", _hoisted_17$10, "Подождите...")) : (openBlock(), createElementBlock("span", _hoisted_18$10, toDisplayString(unref(accountType) === "wholesale" ? "Отправить заявку на опт" : "Зарегистрироваться"), 1))], 8, _hoisted_16$11),
				unref(accountType) === "wholesale" ? (openBlock(), createElementBlock("p", _hoisted_19$9, " Заявка с реквизитами будет проверена менеджером, после чего для аккаунта откроются оптовые цены. ")) : createCommentVNode("", true)
			], 32);
		};
	}
};
// src/components/auth/ForgotPasswordForm.vue
var _hoisted_1$31 = { class: "field-group" };
var _hoisted_2$31 = {
	key: 0,
	class: "info-banner"
};
var _hoisted_3$31 = {
	key: 1,
	class: "error-banner"
};
var _hoisted_4$31 = ["disabled"];
var _hoisted_5$30 = { key: 0 };
var _hoisted_6$26 = { key: 1 };
var _sfc_main$31 = {
	__name: "ForgotPasswordForm",
	emits: ["success", "switch-mode"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { form, isLoading, errorMessage, infoMessage, submitForgot } = useAuthForm();
		const onSubmit = async () => {
			if ((await submitForgot())?.ok) emit("switch-mode", "reset");
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("form", {
				class: "auth-form",
				onSubmit: withModifiers(onSubmit, ["prevent"])
			}, [
				_cache[2] || (_cache[2] = createBaseVNode("p", { class: "recovery-desc" }, " Укажите электронную почту, которую вы использовали при регистрации. Мы отправим на неё 6-значный код для сброса пароля. ", -1)),
				createBaseVNode("div", _hoisted_1$31, [_cache[1] || (_cache[1] = createBaseVNode("label", null, "Электронная почта (Email) *", -1)), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(form).email = $event),
					type: "email",
					placeholder: "name@example.by",
					required: ""
				}, null, 512), [[vModelText, unref(form).email]])]),
				unref(infoMessage) ? (openBlock(), createElementBlock("div", _hoisted_2$31, toDisplayString(unref(infoMessage)), 1)) : createCommentVNode("", true),
				unref(errorMessage) ? (openBlock(), createElementBlock("div", _hoisted_3$31, toDisplayString(unref(errorMessage)), 1)) : createCommentVNode("", true),
				createBaseVNode("button", {
					type: "submit",
					class: "submit-btn",
					disabled: unref(isLoading)
				}, [unref(isLoading) ? (openBlock(), createElementBlock("span", _hoisted_5$30, "Подождите...")) : (openBlock(), createElementBlock("span", _hoisted_6$26, "Отправить код на Email"))], 8, _hoisted_4$31)
			], 32);
		};
	}
};
// src/components/auth/ResetPasswordForm.vue
var _hoisted_1$30 = { class: "field-group" };
var _hoisted_2$30 = { class: "field-group" };
var _hoisted_3$30 = ["value"];
var _hoisted_4$30 = { class: "field-group" };
var _hoisted_5$29 = { class: "field-group" };
var _hoisted_6$25 = ["disabled"];
var _hoisted_7$25 = {
	key: 0,
	class: "info-banner"
};
var _hoisted_8$25 = {
	key: 1,
	class: "error-banner"
};
var _hoisted_9$24 = ["disabled"];
var _hoisted_10$23 = { key: 0 };
var _hoisted_11$22 = { key: 1 };
var _sfc_main$30 = {
	__name: "ResetPasswordForm",
	emits: ["success", "switch-mode"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { form, isLoading, errorMessage, infoMessage, onResetCodeInput, submitReset } = useAuthForm();
		const onSubmit = async () => {
			if ((await submitReset())?.ok) emit("switch-mode", "login");
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("form", {
				class: "auth-form",
				onSubmit: withModifiers(onSubmit, ["prevent"])
			}, [
				createBaseVNode("div", _hoisted_1$30, [_cache[5] || (_cache[5] = createBaseVNode("label", null, "Электронная почта", -1)), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(form).email = $event),
					type: "email",
					required: ""
				}, null, 512), [[vModelText, unref(form).email]])]),
				createBaseVNode("div", _hoisted_2$30, [_cache[6] || (_cache[6] = createBaseVNode("label", null, "Одноразовый код из письма (6 цифр) *", -1)), createBaseVNode("input", {
					value: unref(form).resetCode,
					onInput: _cache[1] || (_cache[1] = (...args) => unref(onResetCodeInput) && unref(onResetCodeInput)(...args)),
					type: "text",
					inputmode: "numeric",
					maxlength: "6",
					placeholder: "000000",
					class: "code-input",
					required: ""
				}, null, 40, _hoisted_3$30)]),
				createBaseVNode("div", _hoisted_4$30, [_cache[7] || (_cache[7] = createBaseVNode("label", null, "Новый пароль *", -1)), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(form).newPassword = $event),
					type: "password",
					placeholder: "Минимум 8 символов",
					required: ""
				}, null, 512), [[vModelText, unref(form).newPassword]])]),
				createBaseVNode("div", _hoisted_5$29, [_cache[8] || (_cache[8] = createBaseVNode("label", null, "Повторите новый пароль *", -1)), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(form).confirmNewPassword = $event),
					type: "password",
					placeholder: "Введите новый пароль ещё раз",
					required: ""
				}, null, 512), [[vModelText, unref(form).confirmNewPassword]])]),
				createBaseVNode("button", {
					type: "button",
					class: "resend-code-btn",
					disabled: unref(isLoading),
					onClick: _cache[4] || (_cache[4] = ($event) => emit("switch-mode", "forgot"))
				}, " Отправить код повторно ", 8, _hoisted_6$25),
				unref(infoMessage) ? (openBlock(), createElementBlock("div", _hoisted_7$25, toDisplayString(unref(infoMessage)), 1)) : createCommentVNode("", true),
				unref(errorMessage) ? (openBlock(), createElementBlock("div", _hoisted_8$25, toDisplayString(unref(errorMessage)), 1)) : createCommentVNode("", true),
				createBaseVNode("button", {
					type: "submit",
					class: "submit-btn",
					disabled: unref(isLoading)
				}, [unref(isLoading) ? (openBlock(), createElementBlock("span", _hoisted_10$23, "Подождите...")) : (openBlock(), createElementBlock("span", _hoisted_11$22, "Сохранить новый пароль"))], 8, _hoisted_9$24)
			], 32);
		};
	}
};
// src/components/AuthModal.vue
var _hoisted_1$29 = {
	class: "modal-card",
	role: "dialog",
	"aria-modal": "true",
	"aria-label": "Вход и регистрация"
};
var _hoisted_2$29 = { class: "modal-header" };
var _hoisted_3$29 = {
	key: 0,
	class: "auth-tabs"
};
var _hoisted_4$29 = {
	key: 1,
	class: "recovery-header"
};
var _hoisted_5$28 = { class: "recovery-title" };
var AuthModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AuthModal",
	props: {
		isOpen: {
			type: Boolean,
			default: false
		},
		initialMode: {
			type: String,
			default: "login"
		}
	},
	emits: ["close", "success"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { onBackdropMouseDown, onBackdropMouseUp } = useBackdropClose(() => emit("close"));
		const mode = /* @__PURE__ */ ref(props.initialMode);
		const { personalDataConsent } = useAuthForm();
		watch(() => props.initialMode, (newVal) => {
			mode.value = newVal;
			clearAuthMessages();
		});
		watch(() => props.isOpen, (opened) => {
			if (opened) {
				clearAuthMessages();
				personalDataConsent.value = false;
				if (mode.value === "forgot" || mode.value === "reset") mode.value = props.initialMode || "login";
			}
		});
		const switchMode = (newMode) => {
			mode.value = newMode;
			clearAuthMessages();
		};
		const handleSuccess = (payload) => {
			emit("success", payload);
			emit("close");
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(Transition, { name: "fade" }, {
				default: withCtx(() => [__props.isOpen ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: "modal-backdrop",
					onMousedown: _cache[4] || (_cache[4] = withModifiers((...args) => unref(onBackdropMouseDown) && unref(onBackdropMouseDown)(...args), ["self"])),
					onMouseup: _cache[5] || (_cache[5] = withModifiers((...args) => unref(onBackdropMouseUp) && unref(onBackdropMouseUp)(...args), ["self"]))
				}, [createBaseVNode("div", _hoisted_1$29, [
					createBaseVNode("div", _hoisted_2$29, [_cache[6] || (_cache[6] = createBaseVNode("div", { class: "modal-brand" }, [createBaseVNode("span", { class: "brand-title" }, [createTextVNode("Сандрин"), createBaseVNode("span", { class: "brand-accent" }, "Тайм")])], -1)), createBaseVNode("button", {
						type: "button",
						class: "close-btn",
						"aria-label": "Закрыть окно",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
					}, [createVNode(unref(X), { size: 18 })])]),
					mode.value === "login" || mode.value === "register" ? (openBlock(), createElementBlock("div", _hoisted_3$29, [createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["tab-btn", { active: mode.value === "login" }]),
						onClick: _cache[1] || (_cache[1] = ($event) => switchMode("login"))
					}, " Вход в аккаунт ", 2), createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["tab-btn", { active: mode.value === "register" }]),
						onClick: _cache[2] || (_cache[2] = ($event) => switchMode("register"))
					}, " Регистрация ", 2)])) : (openBlock(), createElementBlock("div", _hoisted_4$29, [createBaseVNode("button", {
						type: "button",
						class: "back-login-link",
						onClick: _cache[3] || (_cache[3] = ($event) => switchMode("login"))
					}, [createVNode(unref(ArrowLeft), { size: 15 }), _cache[7] || (_cache[7] = createBaseVNode("span", null, "Вернуться ко входу", -1))]), createBaseVNode("div", _hoisted_5$28, [createVNode(unref(KeyRound), {
						size: 18,
						color: "#0284c7"
					}), createBaseVNode("span", null, toDisplayString(mode.value === "forgot" ? "Восстановление пароля" : "Ввод кода и нового пароля"), 1)])])),
					mode.value === "login" ? (openBlock(), createBlock(_sfc_main$34, {
						key: 2,
						onSuccess: handleSuccess,
						onSwitchMode: switchMode
					})) : mode.value === "register" ? (openBlock(), createBlock(_sfc_main$32, {
						key: 3,
						onSuccess: handleSuccess,
						onSwitchMode: switchMode
					})) : mode.value === "forgot" ? (openBlock(), createBlock(_sfc_main$31, {
						key: 4,
						onSuccess: handleSuccess,
						onSwitchMode: switchMode
					})) : mode.value === "reset" ? (openBlock(), createBlock(_sfc_main$30, {
						key: 5,
						onSuccess: handleSuccess,
						onSwitchMode: switchMode
					})) : createCommentVNode("", true)
				])], 32)) : createCommentVNode("", true)]),
				_: 1
			});
		};
	}
}, [["__scopeId", "data-v-b4d711bc"]]);
// src/components/cart/CartItemRow.vue
var _hoisted_1$28 = { class: "cart-item" };
var _hoisted_2$28 = { class: "item-thumb" };
var _hoisted_3$28 = ["src", "alt"];
var _hoisted_4$28 = { key: 1 };
var _hoisted_5$27 = { class: "item-details" };
var _hoisted_6$24 = { class: "item-top" };
var _hoisted_7$24 = { class: "item-sku" };
var _hoisted_8$24 = { class: "item-name" };
var _hoisted_9$23 = { class: "item-bottom" };
var _hoisted_10$22 = {
	key: 0,
	class: "wholesale-min-alert"
};
var _hoisted_11$21 = { class: "qty-control" };
var _hoisted_12$18 = { class: "qty-value" };
var _hoisted_13$16 = { class: "item-price-block" };
var _hoisted_14$14 = {
	key: 0,
	class: "item-old-price"
};
var _hoisted_15$10 = { class: "item-current-price" };
var _hoisted_16$10 = { class: "item-unit-note" };
var CartItemRow_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "CartItemRow",
	props: {
		item: {
			type: Object,
			required: true
		},
		isWholesale: {
			type: Boolean,
			default: false
		},
		unitPrice: {
			type: Number,
			required: true
		},
		lineTotal: {
			type: Number,
			required: true
		},
		retailLineTotal: {
			type: Number,
			required: true
		},
		missingQty: {
			type: Number,
			default: 0
		},
		minQty: {
			type: Number,
			default: 1
		}
	},
	emits: [
		"remove",
		"update-qty",
		"set-qty"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("li", _hoisted_1$28, [createBaseVNode("div", _hoisted_2$28, [__props.item.image ? (openBlock(), createElementBlock("img", {
				key: 0,
				src: unref(resolveImageUrl)(__props.item.image),
				alt: __props.item.name,
				class: "item-thumb-img"
			}, null, 8, _hoisted_3$28)) : (openBlock(), createElementBlock("span", _hoisted_4$28, [createVNode(unref(Watch), {
				size: 24,
				color: "#0f172a"
			})]))]), createBaseVNode("div", _hoisted_5$27, [createBaseVNode("div", _hoisted_6$24, [createBaseVNode("div", null, [createBaseVNode("span", _hoisted_7$24, "Арт. " + toDisplayString(__props.item.sku), 1), createBaseVNode("h4", _hoisted_8$24, toDisplayString(__props.item.name), 1)]), createBaseVNode("button", {
				type: "button",
				class: "item-remove",
				"aria-label": "Удалить",
				onClick: _cache[0] || (_cache[0] = ($event) => emit("remove", __props.item.id))
			}, [createVNode(unref(Trash2), { size: 16 })])]), createBaseVNode("div", _hoisted_9$23, [
				__props.missingQty > 0 ? (openBlock(), createElementBlock("div", _hoisted_10$22, [createBaseVNode("span", null, [_cache[4] || (_cache[4] = createTextVNode("Для опта добавьте ещё ", -1)), createBaseVNode("strong", null, toDisplayString(__props.missingQty) + " шт.", 1)]), createBaseVNode("button", {
					type: "button",
					class: "btn-fill-min",
					onClick: _cache[1] || (_cache[1] = ($event) => emit("set-qty", {
						id: __props.item.id,
						quantity: __props.minQty
					}))
				}, " Добить до " + toDisplayString(__props.minQty) + " шт. ", 1)])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_11$21, [
					createBaseVNode("button", {
						type: "button",
						class: "qty-btn",
						onClick: _cache[2] || (_cache[2] = ($event) => emit("update-qty", {
							id: __props.item.id,
							delta: -1
						}))
					}, " − "),
					createBaseVNode("span", _hoisted_12$18, toDisplayString(__props.item.quantity), 1),
					createBaseVNode("button", {
						type: "button",
						class: "qty-btn",
						onClick: _cache[3] || (_cache[3] = ($event) => emit("update-qty", {
							id: __props.item.id,
							delta: 1
						}))
					}, " + ")
				]),
				createBaseVNode("div", _hoisted_13$16, [
					__props.isWholesale ? (openBlock(), createElementBlock("span", _hoisted_14$14, toDisplayString(unref(formatPrice)(__props.retailLineTotal)) + " BYN ", 1)) : createCommentVNode("", true),
					createBaseVNode("span", _hoisted_15$10, toDisplayString(unref(formatPrice)(__props.lineTotal)) + " BYN", 1),
					createBaseVNode("span", _hoisted_16$10, toDisplayString(unref(formatPrice)(__props.unitPrice)) + " BYN / шт.", 1)
				])
			])])]);
		};
	}
}, [["__scopeId", "data-v-3529b606"]]);
// src/components/cart/EuropostWarningModal.vue
var _hoisted_1$27 = { class: "warning-overlay" };
var _hoisted_2$27 = { class: "warning-dialog" };
var _hoisted_3$27 = { class: "warning-badge" };
var _hoisted_4$27 = { class: "warning-checklist" };
var _hoisted_5$26 = { class: "warning-actions" };
var EuropostWarningModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "EuropostWarningModal",
	props: {
		orderForm: {
			type: Object,
			required: true
		},
		productsTotal: {
			type: Number,
			required: true
		}
	},
	emits: ["cancel", "confirm"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$27, [createBaseVNode("div", _hoisted_2$27, [
				createBaseVNode("div", _hoisted_3$27, [createVNode(unref(Package), {
					size: 14,
					style: {
						"vertical-align": "-2px",
						"margin-right": "4px"
					}
				}), _cache[2] || (_cache[2] = createTextVNode(" Условия оплаты Европочтой ", -1))]),
				_cache[7] || (_cache[7] = createBaseVNode("h3", { class: "warning-title" }, "Подтверждение способа оплаты", -1)),
				_cache[8] || (_cache[8] = createBaseVNode("p", { class: "warning-body" }, [
					createTextVNode(" Обратите внимание: "),
					createBaseVNode("strong", null, "оплата заказа осуществляется через Европочту"),
					createTextVNode(" при получении посылки в выбранном отделении. ")
				], -1)),
				createBaseVNode("ul", _hoisted_4$27, [
					createBaseVNode("li", null, [_cache[3] || (_cache[3] = createBaseVNode("strong", null, "Получатель:", -1)), createTextVNode(" " + toDisplayString(__props.orderForm.fullName), 1)]),
					createBaseVNode("li", null, [_cache[4] || (_cache[4] = createBaseVNode("strong", null, "SMS-уведомления на:", -1)), createTextVNode(" " + toDisplayString(__props.orderForm.phone), 1)]),
					createBaseVNode("li", null, [_cache[5] || (_cache[5] = createBaseVNode("strong", null, "Отделение:", -1)), createTextVNode(" г. " + toDisplayString(__props.orderForm.city) + ", " + toDisplayString(__props.orderForm.europostOffice), 1)]),
					createBaseVNode("li", null, [_cache[6] || (_cache[6] = createBaseVNode("strong", null, "Сумма товаров:", -1)), createTextVNode(" " + toDisplayString(unref(formatPrice)(__props.productsTotal)) + " BYN (+ доставка) ", 1)])
				]),
				_cache[9] || (_cache[9] = createBaseVNode("p", { class: "warning-passport-note" }, " Для получения посылки на Европочте обязательно предъявление паспорта (или иного документа, удостоверяющего личность). ", -1)),
				createBaseVNode("div", _hoisted_5$26, [createBaseVNode("button", {
					type: "button",
					class: "btn-warn-cancel",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("cancel"))
				}, " Проверить данные "), createBaseVNode("button", {
					type: "button",
					class: "btn-warn-confirm",
					onClick: _cache[1] || (_cache[1] = ($event) => emit("confirm"))
				}, " Понятно, подтвердить ")])
			])]);
		};
	}
}, [["__scopeId", "data-v-e2a23d66"]]);
// src/composables/useCartTotals.js
/**
* Расчёты сумм корзины с учётом роли пользователя.
* Cart totals computed based on the user role.
*
* @param {import('vue').Ref<Array>|import('vue').ComputedRef<Array>} items
* @param {import('vue').Ref<boolean>|import('vue').ComputedRef<boolean>} isWholesale
*/
function useCartTotals(items, isWholesale) {
	const getUnitPrice = (item) => {
		return isWholesale.value ? item.wholesalePrice : item.retailPrice;
	};
	const totalCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0));
	const retailTotal = computed(() => items.value.reduce((sum, item) => sum + item.retailPrice * item.quantity, 0));
	const productsTotal = computed(() => items.value.reduce((sum, item) => sum + getUnitPrice(item) * item.quantity, 0));
	const wholesaleSavings = computed(() => isWholesale.value ? retailTotal.value - productsTotal.value : 0);
	const deliveryCost = computed(() => 0);
	return {
		getUnitPrice,
		totalCount,
		retailTotal,
		productsTotal,
		wholesaleSavings,
		grandTotal: computed(() => productsTotal.value + deliveryCost.value)
	};
}
// src/composables/useWholesaleMin.js
/**
* Минимальные оптовые партии по позициям корзины.
* Minimum wholesale quantities per cart item.
*
* @param {import('vue').Ref<Array>|import('vue').ComputedRef<Array>} items
* @param {import('vue').Ref<boolean>|import('vue').ComputedRef<boolean>} isWholesale
*/
function useWholesaleMin(items, isWholesale) {
	const getMinWholesaleQty = (item) => Number(item.minWholesaleQty || 1);
	const getMissingWholesaleQty = (item) => {
		if (!isWholesale.value) return 0;
		const minQty = getMinWholesaleQty(item);
		return item.quantity < minQty ? minQty - item.quantity : 0;
	};
	return {
		getMinWholesaleQty,
		getMissingWholesaleQty,
		hasUnmetWholesaleMin: computed(() => {
			if (!isWholesale.value) return false;
			return items.value.some((item) => getMissingWholesaleQty(item) > 0);
		})
	};
}
// src/composables/useCartSmeta.js
/**
* Excel-смета корзины для оптовиков: сборка, скачивание, отправка на email.
* Wholesale cart Excel estimate: build, download, email.
*
* @param {Object} deps
* @param {import('vue').Ref<Array>} deps.items
* @param {import('vue').Ref<boolean>} deps.isWholesale
* @param {import('vue').Ref<Object|null>} deps.currentUser
* @param {import('vue').ComputedRef<number>} deps.productsTotal
* @param {(item: object) => number} deps.getUnitPrice
*/
function useCartSmeta({ items, isWholesale, currentUser, productsTotal, getUnitPrice }) {
	const emailState = /* @__PURE__ */ ref("idle");
	const emailMessage = /* @__PURE__ */ ref("");
	const buildWorkbook = () => {
		if (!isWholesale.value || items.value.length === 0) return null;
		const sheetRows = [
			[
				"ПРЕДВАРИТЕЛЬНАЯ СМЕТА ЗАКАЗА",
				"",
				"",
				"Дата формирования:",
				(/* @__PURE__ */ new Date()).toLocaleDateString("ru-RU"),
				""
			],
			[],
			[
				"ПОСТАВЩИК:",
				"ООО «Сандринтайм»",
				"",
				"ПОКУПАТЕЛЬ:",
				currentUser.value?.name || "—",
				""
			],
			[
				"УНП поставщика:",
				"690876665",
				"",
				"УНП покупателя:",
				currentUser.value?.unp || "—",
				""
			],
			[
				"Юридический адрес:",
				"223053, Минский р-н, Боровлянский с/с, д. Боровая, д. 7, ком. 1",
				"",
				"Контактное лицо:",
				currentUser.value?.contactName || "—",
				""
			],
			[
				"Фактический адрес:",
				"-",
				"",
				"Email:",
				currentUser.value?.email || "—",
				""
			],
			[
				"Телефоны:",
				"+375 29 989 1024, +375 (29) 000-00-00",
				"",
				"",
				"",
				"",
				""
			],
			[]
		];
		const tableHeaderRowIdx = sheetRows.length;
		sheetRows.push([
			"№",
			"Артикул",
			"Наименование товара",
			"Кол-во (шт.)",
			"Оптовая цена (BYN)",
			"Сумма (BYN)"
		]);
		let totalQty = 0;
		items.value.forEach((item, index) => {
			const qty = Number(item.quantity || 0);
			const price = Number(getUnitPrice(item) || 0);
			totalQty += qty;
			sheetRows.push([
				index + 1,
				item.sku || "",
				item.name || "",
				qty,
				Number(price.toFixed(2)),
				Number((qty * price).toFixed(2))
			]);
		});
		const totalRowIdx = sheetRows.length;
		sheetRows.push([
			"",
			"",
			"ИТОГО ПО СМЕТЕ:",
			totalQty,
			"",
			Number(productsTotal.value.toFixed(2))
		]);
		const worksheet = import_xlsx_min.default.utils.aoa_to_sheet(sheetRows);
		styleDocumentHeaderBlock(worksheet, sheetRows, tableHeaderRowIdx, 6);
		styleOrderItemsTable(worksheet, tableHeaderRowIdx, totalRowIdx);
		worksheet["!cols"] = [
			{ wch: 20 },
			{ wch: 26 },
			{ wch: 44 },
			{ wch: 18 },
			{ wch: 24 },
			{ wch: 18 }
		];
		worksheet["!rows"] = sheetRows.map((_, idx) => ({ hpt: idx === 0 || idx === tableHeaderRowIdx ? 28 : 22 }));
		const workbook = import_xlsx_min.default.utils.book_new();
		import_xlsx_min.default.utils.book_append_sheet(workbook, worksheet, "Смета заказа");
		return workbook;
	};
	const exportToExcel = async () => {
		const workbook = buildWorkbook();
		if (!workbook) return;
		await saveWorkbookCrossPlatform(workbook, `Smeta_SandrinTime_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.xlsx`);
	};
	const emailToUser = async () => {
		if (emailState.value === "sending") return;
		const workbook = buildWorkbook();
		if (!workbook) return;
		const filename = `Smeta_SandrinTime_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.xlsx`;
		const blob = workbookToBlob(workbook);
		emailState.value = "sending";
		emailMessage.value = "";
		try {
			const res = await api.sendExcelToEmail(blob, filename, "smeta");
			emailState.value = "sent";
			emailMessage.value = `Смета отправлена на ${res.email}`;
			setTimeout(() => {
				emailState.value = "idle";
				emailMessage.value = "";
			}, 5e3);
		} catch (err) {
			emailState.value = "error";
			emailMessage.value = err.message;
			setTimeout(() => {
				emailState.value = "idle";
				emailMessage.value = "";
			}, 5e3);
		}
	};
	return {
		emailState,
		emailMessage,
		exportToExcel,
		emailToUser
	};
}
// src/components/CartDrawer.vue
var _hoisted_1$26 = {
	key: 0,
	class: "cart-drawer"
};
var _hoisted_2$26 = { class: "cart-header" };
var _hoisted_3$26 = { class: "cart-header-left" };
var _hoisted_4$26 = { class: "cart-title" };
var _hoisted_5$25 = {
	key: 1,
	class: "cart-count-pill"
};
var _hoisted_6$23 = { class: "cart-header-actions" };
var _hoisted_7$23 = {
	key: 0,
	style: {
		"display": "inline-flex",
		"align-items": "center",
		"gap": "6px"
	}
};
var _hoisted_8$23 = {
	key: 1,
	style: {
		"display": "inline-flex",
		"align-items": "center",
		"gap": "6px"
	}
};
var _hoisted_9$22 = {
	key: 0,
	class: "cart-empty"
};
var _hoisted_10$21 = { class: "empty-icon" };
var _hoisted_11$20 = {
	key: 1,
	class: "checkout-wrapper"
};
var _hoisted_12$17 = { class: "cart-body" };
var _hoisted_13$15 = { class: "cart-list" };
var _hoisted_14$13 = { class: "cart-footer" };
var _hoisted_15$9 = {
	key: 0,
	class: "footer-min-warning",
	style: {
		"display": "flex",
		"align-items": "center",
		"gap": "6px"
	}
};
var _hoisted_16$9 = { class: "summary-row total" };
var _hoisted_17$9 = { class: "total-amount" };
var _hoisted_18$9 = {
	key: 1,
	class: "smeta-actions-row"
};
var _hoisted_19$8 = ["disabled", "title"];
var _hoisted_20$8 = ["disabled"];
var _hoisted_21$7 = { key: 0 };
var _hoisted_22$7 = { class: "cart-body checkout-scroll" };
var _hoisted_23$7 = {
	key: 0,
	class: "wholesale-delivery-notice"
};
var _hoisted_24$7 = { class: "notice-icon" };
var _hoisted_25$7 = {
	key: 1,
	class: "form-section"
};
var _hoisted_26$7 = { class: "radio-info" };
var _hoisted_27$7 = { class: "radio-title" };
var _hoisted_28$7 = {
	key: 0,
	class: "radio-badge-disabled"
};
var _hoisted_29$7 = { class: "radio-check" };
var _hoisted_30$6 = {
	key: 2,
	class: "europost-alert"
};
var _hoisted_31$6 = { class: "alert-icon" };
var _hoisted_32$6 = { class: "form-section" };
var _hoisted_33$5 = { class: "section-heading" };
var _hoisted_34$5 = { class: "field-group" };
var _hoisted_35$5 = ["placeholder"];
var _hoisted_36$5 = {
	key: 0,
	class: "field-note"
};
var _hoisted_37$5 = { class: "field-group" };
var _hoisted_38$4 = {
	key: 0,
	class: "field-note"
};
var _hoisted_39$4 = {
	key: 3,
	class: "form-section"
};
var _hoisted_40$4 = { class: "field-group" };
var _hoisted_41$4 = { class: "field-group" };
var _hoisted_42$3 = { class: "form-section" };
var _hoisted_43$3 = { class: "field-group" };
var _hoisted_44$3 = {
	key: 4,
	class: "checkout-error"
};
var _hoisted_45$3 = { class: "cart-footer" };
var _hoisted_46$3 = { class: "summary-row small" };
var _hoisted_47$1 = { class: "summary-row small" };
var _hoisted_48$1 = { class: "summary-row total" };
var _hoisted_49$1 = { class: "total-amount" };
var IS_PICKUP_DISABLED = true;
var CartDrawer_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "CartDrawer",
	props: {
		isOpen: {
			type: Boolean,
			default: false
		},
		items: {
			type: Array,
			default: () => []
		},
		userRole: {
			type: String,
			default: "retail"
		},
		currentUser: {
			type: Object,
			default: null
		}
	},
	emits: [
		"close",
		"update-qty",
		"set-qty",
		"remove-item",
		"clear-cart",
		"checkout"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const step = /* @__PURE__ */ ref("cart");
		const personalDataConsent = /* @__PURE__ */ ref(false);
		const isWarningModalOpen = /* @__PURE__ */ ref(false);
		const pendingOrderPayload = /* @__PURE__ */ ref(null);
		const orderForm = /* @__PURE__ */ reactive({
			deliveryMethod: "europost",
			fullName: "",
			phone: "",
			city: "",
			europostOffice: "",
			companyName: "",
			unp: "",
			comment: ""
		});
		const formError = /* @__PURE__ */ ref("");
		const isWholesale = computed(() => props.userRole === "wholesale");
		const isEuropost = computed(() => !isWholesale.value && orderForm.deliveryMethod === "europost");
		const itemsRef = computed(() => props.items);
		const { getUnitPrice, totalCount, retailTotal, productsTotal, wholesaleSavings, grandTotal } = useCartTotals(itemsRef, isWholesale);
		const { getMinWholesaleQty, getMissingWholesaleQty, hasUnmetWholesaleMin } = useWholesaleMin(itemsRef, isWholesale);
		const syncUserData = () => {
			if (props.currentUser) {
				orderForm.fullName = props.currentUser.contactName || props.currentUser.name || "";
				if (props.currentUser.role === "wholesale") {
					orderForm.companyName = props.currentUser.name || "";
					orderForm.unp = props.currentUser.unp || "";
				}
			}
		};
		watch(() => props.isOpen, (opened) => {
			if (opened) {
				step.value = "cart";
				formError.value = "";
				isWarningModalOpen.value = false;
				personalDataConsent.value = false;
				orderForm.deliveryMethod = "europost";
				syncUserData();
			}
		});
		const goToCheckout = () => {
			if (hasUnmetWholesaleMin.value) return;
			formError.value = "";
			syncUserData();
			step.value = "checkout";
		};
		const prepareOrder = () => {
			formError.value = "";
			if (!isWholesale.value && orderForm.deliveryMethod === "pickup") {
				orderForm.deliveryMethod = "europost";
				formError.value = "Самовывоз временно недоступен. Выбрана доставка Европочтой.";
				return;
			}
			if (isEuropost.value) {
				if (!(orderForm.fullName.trim().split(/\s+/).length >= 3)) {
					formError.value = "Для Европочты укажите Фамилию, Имя и Отчество полностью (как в паспорте)";
					return;
				}
				if (!orderForm.city.trim() || !orderForm.europostOffice.trim()) {
					formError.value = "Укажите город и номер/адрес отделения Европочты";
					return;
				}
			}
			if (!orderForm.phone.trim()) {
				formError.value = "Укажите актуальный номер телефона";
				return;
			}
			if (!personalDataConsent.value) {
				formError.value = "Подтвердите согласие на обработку персональных данных";
				return;
			}
			const payload = {
				personal_data_consent: personalDataConsent.value,
				role: props.userRole,
				recipient: {
					full_name: orderForm.fullName.trim(),
					phone: orderForm.phone.trim()
				},
				...isWholesale.value && { legal_entity: {
					company_name: orderForm.companyName.trim(),
					unp: orderForm.unp.replace(/\D/g, "")
				} },
				delivery: isWholesale.value ? {
					method: "manager",
					address: "Обсуждается с менеджером",
					cost_byn: 0
				} : isEuropost.value ? {
					method: "europost",
					city: orderForm.city.trim(),
					office: orderForm.europostOffice.trim(),
					cost_byn: 0
				} : {
					method: "pickup",
					address: " - ",
					cost_byn: 0
				},
				payment_method: isWholesale.value ? "manager" : isEuropost.value ? "europost_cod" : "pickup_cod",
				comment: orderForm.comment.trim() || null,
				products_total_byn: Number(productsTotal.value.toFixed(2)),
				total_byn: Number(grandTotal.value.toFixed(2)),
				items: props.items.map((item) => ({
					product_id: item.id,
					sku: item.sku,
					name: item.name,
					quantity: item.quantity,
					unit_price: getUnitPrice(item)
				}))
			};
			if (isEuropost.value) {
				pendingOrderPayload.value = payload;
				isWarningModalOpen.value = true;
				return;
			}
			console.log("Отправка заявки (Самовывоз) на Python API (/api/orders):", payload);
			emit("checkout", payload);
		};
		const confirmFinalOrder = () => {
			if (!pendingOrderPayload.value) return;
			console.log("Отправка заявки (Европочта) на Python API (/api/orders):", pendingOrderPayload.value);
			const submittedPayload = pendingOrderPayload.value;
			isWarningModalOpen.value = false;
			pendingOrderPayload.value = null;
			emit("checkout", submittedPayload);
		};
		const { emailState: smetaEmailState, emailMessage: smetaEmailMessage, exportToExcel: exportCartToExcel, emailToUser: emailCartSmetaToUser } = useCartSmeta({
			items: itemsRef,
			isWholesale,
			currentUser: computed(() => props.currentUser),
			productsTotal,
			getUnitPrice
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createVNode(Transition, { name: "fade" }, {
				default: withCtx(() => [__props.isOpen ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: "cart-backdrop",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
				})) : createCommentVNode("", true)]),
				_: 1
			}), createVNode(Transition, { name: "slide-right" }, {
				default: withCtx(() => [__props.isOpen ? (openBlock(), createElementBlock("aside", _hoisted_1$26, [
					createBaseVNode("div", _hoisted_2$26, [createBaseVNode("div", _hoisted_3$26, [
						step.value === "checkout" ? (openBlock(), createElementBlock("button", {
							key: 0,
							type: "button",
							class: "btn-back-step",
							onClick: _cache[1] || (_cache[1] = ($event) => step.value = "cart")
						}, [createVNode(unref(ArrowLeft), { size: 16 })])) : createCommentVNode("", true),
						createBaseVNode("h2", _hoisted_4$26, toDisplayString(step.value === "cart" ? "Корзина" : "Оформление заявки"), 1),
						step.value === "cart" ? (openBlock(), createElementBlock("span", _hoisted_5$25, toDisplayString(unref(totalCount)) + " шт.", 1)) : createCommentVNode("", true)
					]), createBaseVNode("div", _hoisted_6$23, [step.value === "cart" && __props.items.length > 0 ? (openBlock(), createElementBlock("button", {
						key: 0,
						type: "button",
						class: "btn-clear-cart",
						onClick: _cache[2] || (_cache[2] = ($event) => emit("clear-cart")),
						title: "Удалить все товары из корзины"
					}, " Очистить ")) : createCommentVNode("", true), createBaseVNode("button", {
						type: "button",
						class: "cart-close",
						onClick: _cache[3] || (_cache[3] = ($event) => emit("close")),
						"aria-label": "Закрыть"
					}, [createVNode(unref(X), { size: 18 })])])]),
					createBaseVNode("div", { class: normalizeClass(["price-mode-banner", { wholesale: isWholesale.value }]) }, [isWholesale.value ? (openBlock(), createElementBlock("span", _hoisted_7$23, [
						createVNode(unref(Building2), { size: 15 }),
						_cache[18] || (_cache[18] = createTextVNode(" Активен ", -1)),
						_cache[19] || (_cache[19] = createBaseVNode("strong", null, "оптовый прайс", -1)),
						_cache[20] || (_cache[20] = createTextVNode(" (УНП) • Оплата при получении ", -1))
					])) : (openBlock(), createElementBlock("span", _hoisted_8$23, [
						createVNode(unref(Package), { size: 15 }),
						_cache[21] || (_cache[21] = createTextVNode(" Доставка ", -1)),
						_cache[22] || (_cache[22] = createBaseVNode("strong", null, "Европочтой", -1)),
						_cache[23] || (_cache[23] = createTextVNode(" или ", -1)),
						_cache[24] || (_cache[24] = createBaseVNode("strong", null, "Самовывоз", -1)),
						_cache[25] || (_cache[25] = createTextVNode(" • Оплата при получении ", -1))
					]))], 2),
					__props.items.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_9$22, [
						createBaseVNode("div", _hoisted_10$21, [createVNode(unref(Watch), {
							size: 48,
							"stroke-width": 1.5,
							color: "#94a3b8"
						})]),
						_cache[26] || (_cache[26] = createBaseVNode("h3", null, "В корзине пока пусто", -1)),
						_cache[27] || (_cache[27] = createBaseVNode("p", null, "Выберите наручные, настенные или умные часы в каталоге.", -1)),
						createBaseVNode("button", {
							type: "button",
							class: "btn-back-catalog",
							onClick: _cache[4] || (_cache[4] = ($event) => emit("close"))
						}, "Перейти в каталог")
					])) : step.value === "cart" ? (openBlock(), createElementBlock("div", _hoisted_11$20, [createBaseVNode("div", _hoisted_12$17, [createBaseVNode("ul", _hoisted_13$15, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (item) => {
						return openBlock(), createBlock(CartItemRow_default, {
							key: item.id,
							item,
							"is-wholesale": isWholesale.value,
							"unit-price": unref(getUnitPrice)(item),
							"line-total": unref(getUnitPrice)(item) * item.quantity,
							"retail-line-total": item.retailPrice * item.quantity,
							"missing-qty": unref(getMissingWholesaleQty)(item),
							"min-qty": unref(getMinWholesaleQty)(item),
							onRemove: _cache[5] || (_cache[5] = ($event) => emit("remove-item", $event)),
							onUpdateQty: _cache[6] || (_cache[6] = ($event) => emit("update-qty", $event)),
							onSetQty: _cache[7] || (_cache[7] = ($event) => emit("set-qty", $event))
						}, null, 8, [
							"item",
							"is-wholesale",
							"unit-price",
							"line-total",
							"retail-line-total",
							"missing-qty",
							"min-qty"
						]);
					}), 128))])]), createBaseVNode("div", _hoisted_14$13, [
						unref(hasUnmetWholesaleMin) ? (openBlock(), createElementBlock("div", _hoisted_15$9, [createVNode(unref(TriangleAlert), {
							size: 16,
							style: { "flex-shrink": "0" }
						}), _cache[28] || (_cache[28] = createBaseVNode("span", null, "Чтобы оформить оптовую заявку, наберите минимальную партию по всем позициям.", -1))])) : createCommentVNode("", true),
						createBaseVNode("div", _hoisted_16$9, [_cache[29] || (_cache[29] = createBaseVNode("span", null, "Сумма товаров:", -1)), createBaseVNode("span", _hoisted_17$9, toDisplayString(unref(formatPrice)(unref(productsTotal))) + " BYN", 1)]),
						isWholesale.value ? (openBlock(), createElementBlock("div", _hoisted_18$9, [createBaseVNode("button", {
							type: "button",
							class: "btn-export-smeta",
							onClick: _cache[8] || (_cache[8] = (...args) => unref(exportCartToExcel) && unref(exportCartToExcel)(...args))
						}, [createVNode(unref(FileSpreadsheet), { size: 16 }), _cache[30] || (_cache[30] = createBaseVNode("span", null, "Скачать смету", -1))]), __props.currentUser?.email ? (openBlock(), createElementBlock("button", {
							key: 0,
							type: "button",
							class: normalizeClass(["btn-email-smeta", {
								sent: unref(smetaEmailState) === "sent",
								error: unref(smetaEmailState) === "error"
							}]),
							disabled: unref(smetaEmailState) === "sending",
							onClick: _cache[9] || (_cache[9] = (...args) => unref(emailCartSmetaToUser) && unref(emailCartSmetaToUser)(...args)),
							title: `Отправить смету на ${__props.currentUser.email}`
						}, [unref(smetaEmailState) === "sending" ? (openBlock(), createBlock(unref(LoaderCircle), {
							key: 0,
							size: 16,
							class: "spin-icon"
						})) : unref(smetaEmailState) === "sent" ? (openBlock(), createBlock(unref(Check), {
							key: 1,
							size: 16
						})) : (openBlock(), createBlock(unref(Mail), {
							key: 2,
							size: 16
						})), createBaseVNode("span", null, toDisplayString(unref(smetaEmailState) === "sending" ? "Отправка..." : unref(smetaEmailMessage) || "На Email"), 1)], 10, _hoisted_19$8)) : createCommentVNode("", true)])) : createCommentVNode("", true),
						createBaseVNode("button", {
							type: "button",
							class: "btn-checkout",
							style: {
								"display": "inline-flex",
								"align-items": "center",
								"justify-content": "center",
								"gap": "6px"
							},
							disabled: unref(hasUnmetWholesaleMin),
							onClick: goToCheckout
						}, [unref(hasUnmetWholesaleMin) ? (openBlock(), createElementBlock("span", _hoisted_21$7, "Не набрана мин. оптовая партия")) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [_cache[31] || (_cache[31] = createBaseVNode("span", null, "Перейти к оформлению", -1)), createVNode(unref(ArrowRight), { size: 17 })], 64))], 8, _hoisted_20$8)
					])])) : (openBlock(), createElementBlock("form", {
						key: 2,
						class: "checkout-wrapper",
						onSubmit: withModifiers(prepareOrder, ["prevent"])
					}, [createBaseVNode("div", _hoisted_22$7, [
						isWholesale.value ? (openBlock(), createElementBlock("div", _hoisted_23$7, [createBaseVNode("div", _hoisted_24$7, [createVNode(unref(Handshake), {
							size: 22,
							color: "#0284c7"
						})]), _cache[32] || (_cache[32] = createBaseVNode("div", { class: "notice-content" }, [createBaseVNode("strong", null, "Условия доставки и оплаты для юрлиц и ИП"), createBaseVNode("p", null, "Способы получения, сроки отгрузки и условия оплаты оптового заказа обсуждаются индивидуально с менеджером после получения заявки.")], -1))])) : (openBlock(), createElementBlock("div", _hoisted_25$7, [_cache[35] || (_cache[35] = createBaseVNode("h3", { class: "section-heading" }, "1. Способ получения заказа", -1)), createBaseVNode("label", { class: normalizeClass(["radio-card", {
							selected: orderForm.deliveryMethod === "pickup" && false,
							disabled: IS_PICKUP_DISABLED
						}]) }, [
							withDirectives(createBaseVNode("input", {
								type: "radio",
								"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => orderForm.deliveryMethod = $event),
								value: "pickup",
								class: "hidden-radio",
								disabled: IS_PICKUP_DISABLED
							}, null, 512), [[vModelRadio, orderForm.deliveryMethod]]),
							createBaseVNode("div", _hoisted_26$7, [createBaseVNode("span", _hoisted_27$7, [
								createVNode(unref(Store), {
									size: 15,
									style: {
										"vertical-align": "-2px",
										"margin-right": "4px"
									}
								}),
								_cache[33] || (_cache[33] = createTextVNode(" Самовывоз ", -1)),
								(openBlock(), createElementBlock("span", _hoisted_28$7, "Временно недоступно"))
							]), _cache[34] || (_cache[34] = createBaseVNode("span", { class: "radio-desc" }, " - ", -1))]),
							createBaseVNode("span", _hoisted_29$7, toDisplayString((orderForm.deliveryMethod, "○")), 1)
						], 2)])),
						isEuropost.value ? (openBlock(), createElementBlock("div", _hoisted_30$6, [createBaseVNode("div", _hoisted_31$6, [createVNode(unref(TriangleAlert), {
							size: 20,
							color: "#d97706"
						})]), _cache[36] || (_cache[36] = createBaseVNode("div", { class: "alert-text" }, [createBaseVNode("strong", null, "Оплата и выдача через Европочту:"), createBaseVNode("p", null, "Оплата производится при получении посылки в отделении Европочты. Выдача строго по паспорту.")], -1))])) : createCommentVNode("", true),
						createBaseVNode("div", _hoisted_32$6, [
							createBaseVNode("h3", _hoisted_33$5, toDisplayString(isWholesale.value ? "Контактная информация представителя" : isEuropost.value ? "2. Данные получателя (как в паспорте)" : "2. Контактные данные"), 1),
							createBaseVNode("div", _hoisted_34$5, [
								createBaseVNode("label", null, toDisplayString(isEuropost.value ? "Фамилия, Имя и Отчество полностью *" : "Контактное лицо (Имя или ФИО) *"), 1),
								withDirectives(createBaseVNode("input", {
									"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => orderForm.fullName = $event),
									type: "text",
									placeholder: isEuropost.value ? "Иванов Иван Иванович" : "Иван Иванов",
									required: ""
								}, null, 8, _hoisted_35$5), [[vModelText, orderForm.fullName]]),
								isEuropost.value ? (openBlock(), createElementBlock("span", _hoisted_36$5, " Указывайте строго как в паспорте — выдача в отделении по документу. ")) : createCommentVNode("", true)
							]),
							createBaseVNode("div", _hoisted_37$5, [
								_cache[37] || (_cache[37] = createBaseVNode("label", null, "Актуальный номер телефона *", -1)),
								withDirectives(createBaseVNode("input", {
									"onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => orderForm.phone = $event),
									type: "tel",
									placeholder: "+375 (29) 123-45-67",
									required: ""
								}, null, 512), [[vModelText, orderForm.phone]]),
								isEuropost.value ? (openBlock(), createElementBlock("span", _hoisted_38$4, " На этот номер придут SMS-уведомления о прибытии посылки. ")) : createCommentVNode("", true)
							])
						]),
						isEuropost.value ? (openBlock(), createElementBlock("div", _hoisted_39$4, [
							_cache[40] || (_cache[40] = createBaseVNode("h3", { class: "section-heading" }, "3. Отделение Европочты", -1)),
							createBaseVNode("div", _hoisted_40$4, [_cache[38] || (_cache[38] = createBaseVNode("label", null, "Город / населённый пункт *", -1)), withDirectives(createBaseVNode("input", {
								"onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => orderForm.city = $event),
								type: "text",
								placeholder: "Например: Минск, Логойск, Брест...",
								required: ""
							}, null, 512), [[vModelText, orderForm.city]])]),
							createBaseVNode("div", _hoisted_41$4, [_cache[39] || (_cache[39] = createBaseVNode("label", null, "Номер и адрес отделения Европочты *", -1)), withDirectives(createBaseVNode("input", {
								"onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => orderForm.europostOffice = $event),
								type: "text",
								placeholder: "Например: ОПС №124, ул. Притыцкого, 29",
								required: ""
							}, null, 512), [[vModelText, orderForm.europostOffice]])])
						])) : createCommentVNode("", true),
						createBaseVNode("div", _hoisted_42$3, [createBaseVNode("div", _hoisted_43$3, [_cache[41] || (_cache[41] = createBaseVNode("label", null, "Комментарий к заявке", -1)), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => orderForm.comment = $event),
							type: "text",
							placeholder: "Удобное время звонка или пожелания..."
						}, null, 512), [[vModelText, orderForm.comment]])])]),
						createVNode(ConsentCheckbox_default, {
							modelValue: personalDataConsent.value,
							"onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => personalDataConsent.value = $event)
						}, null, 8, ["modelValue"]),
						formError.value ? (openBlock(), createElementBlock("div", _hoisted_44$3, toDisplayString(formError.value), 1)) : createCommentVNode("", true)
					]), createBaseVNode("div", _hoisted_45$3, [
						createBaseVNode("div", _hoisted_46$3, [createBaseVNode("span", null, "Товары (" + toDisplayString(unref(totalCount)) + " шт.):", 1), createBaseVNode("span", null, toDisplayString(unref(formatPrice)(unref(productsTotal))) + " BYN", 1)]),
						createBaseVNode("div", _hoisted_47$1, [createBaseVNode("span", null, toDisplayString(isWholesale.value ? "Способ получения:" : isEuropost.value ? "Пересылка Европочтой:" : "Самовывоз:"), 1), createBaseVNode("span", null, toDisplayString(isWholesale.value ? "Обсуждается с менеджером" : isEuropost.value ? "Уточняется менеджером" : "Бесплатно"), 1)]),
						createBaseVNode("div", _hoisted_48$1, [createBaseVNode("span", null, toDisplayString(isWholesale.value || isEuropost.value ? "Сумма товаров:" : "Итого при получении:"), 1), createBaseVNode("span", _hoisted_49$1, toDisplayString(unref(formatPrice)(unref(productsTotal))) + " BYN", 1)]),
						_cache[42] || (_cache[42] = createBaseVNode("button", {
							type: "submit",
							class: "btn-checkout"
						}, "Оформить заявку", -1))
					])], 32)),
					isWarningModalOpen.value ? (openBlock(), createBlock(EuropostWarningModal_default, {
						key: 3,
						"order-form": orderForm,
						"products-total": unref(productsTotal),
						onCancel: _cache[17] || (_cache[17] = ($event) => isWarningModalOpen.value = false),
						onConfirm: confirmFinalOrder
					}, null, 8, ["order-form", "products-total"])) : createCommentVNode("", true)
				])) : createCommentVNode("", true)]),
				_: 1
			})], 64);
		};
	}
}, [["__scopeId", "data-v-3f0ae0f5"]]);
// src/composables/useAccountProfile.js
/**
* Управление профилем в личном кабинете: обновление getMe, переключение роли.
* Account profile management: getMe refresh, role switching.
*/
function useAccountProfile(props, emit) {
	const localUser = /* @__PURE__ */ ref(props.currentUser ? { ...props.currentUser } : null);
	watch(() => props.currentUser, (newVal) => {
		localUser.value = newVal ? { ...newVal } : null;
	}, {
		deep: true,
		immediate: true
	});
	watch(() => props.isOpen, async (opened) => {
		if (!opened || !localUser.value) return;
		try {
			const freshData = await api.getMe();
			if (freshData?.user) {
				const prevRole = localUser.value.role;
				const prevStatus = localUser.value.wholesaleStatus;
				localUser.value = { ...freshData.user };
				if (prevRole !== freshData.user.role || prevStatus !== freshData.user.wholesaleStatus) emit("user-updated", freshData);
			}
		} catch {}
	});
	const isUpgradeFormOpen = /* @__PURE__ */ ref(false);
	const isSwitching = /* @__PURE__ */ ref(false);
	const switchError = /* @__PURE__ */ ref("");
	const upgradeForm = /* @__PURE__ */ reactive({
		unp: "",
		companyName: ""
	});
	const openUpgradeForm = () => {
		switchError.value = "";
		upgradeForm.unp = localUser.value?.unp || "";
		upgradeForm.companyName = localUser.value?.companyName || (localUser.value?.role === "wholesale" ? localUser.value.name : "");
		isUpgradeFormOpen.value = true;
	};
	const onUnpInput = (event) => {
		const digitsOnly = event.target.value.replace(/[^0-9]/g, "").slice(0, 9);
		upgradeForm.unp = digitsOnly;
		event.target.value = digitsOnly;
	};
	const submitUpgradeToWholesale = async () => {
		switchError.value = "";
		if (upgradeForm.unp.length !== 9) {
			switchError.value = "УНП должен состоять ровно из 9 цифр";
			return;
		}
		if (!upgradeForm.companyName.trim()) {
			switchError.value = "Укажите наименование организации или ИП";
			return;
		}
		isSwitching.value = true;
		try {
			const result = await api.switchRole({
				role: "wholesale",
				unp: upgradeForm.unp,
				company_name: upgradeForm.companyName.trim()
			});
			const updatedUser = result?.user ? result.user : {
				...localUser.value,
				wholesaleStatus: "pending",
				unp: upgradeForm.unp,
				companyName: upgradeForm.companyName.trim()
			};
			localUser.value = { ...updatedUser };
			emit("user-updated", {
				...result,
				user: updatedUser
			});
			isUpgradeFormOpen.value = false;
		} catch (err) {
			switchError.value = err.message || "Не удалось отправить заявку";
		} finally {
			isSwitching.value = false;
		}
	};
	const switchToRetail = async () => {
		switchError.value = "";
		isSwitching.value = true;
		try {
			const result = await api.switchRole({ role: "retail" });
			const updatedUser = result?.user ? result.user : {
				...localUser.value,
				role: "retail",
				name: localUser.value?.contactName || localUser.value?.name
			};
			localUser.value = { ...updatedUser };
			emit("user-updated", {
				...result,
				user: updatedUser
			});
			isUpgradeFormOpen.value = false;
		} catch (err) {
			switchError.value = err.message || "Не удалось переключить на физлицо";
		} finally {
			isSwitching.value = false;
		}
	};
	return {
		localUser,
		isUpgradeFormOpen,
		isSwitching,
		switchError,
		upgradeForm,
		openUpgradeForm,
		onUnpInput,
		submitUpgradeToWholesale,
		switchToRetail
	};
}
// src/components/account/AccountOrderItem.vue
var _hoisted_1$25 = { class: "order-item" };
var _hoisted_2$25 = { class: "order-head" };
var _hoisted_3$25 = { class: "order-id-block" };
var _hoisted_4$25 = { class: "order-number" };
var _hoisted_5$24 = { class: "order-date" };
var _hoisted_6$22 = { class: "order-delivery-info" };
var _hoisted_7$22 = { class: "delivery-line" };
var _hoisted_8$22 = { class: "delivery-line" };
var _hoisted_9$21 = {
	key: 0,
	class: "delivery-line track-box"
};
var _hoisted_10$20 = { class: "track-code-val" };
var _hoisted_11$19 = { class: "delivery-line" };
var _hoisted_12$16 = { class: "delivery-line" };
var _hoisted_13$14 = { class: "order-products" };
var _hoisted_14$12 = { class: "prod-name" };
var _hoisted_15$8 = { class: "prod-sku" };
var _hoisted_16$8 = { class: "prod-qty-price" };
var _hoisted_17$8 = { class: "order-foot" };
var _hoisted_18$8 = { class: "order-total" };
var _hoisted_19$7 = {
	key: 0,
	class: "delivery-note"
};
var _hoisted_20$7 = { class: "order-foot-actions" };
var AccountOrderItem_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AccountOrderItem",
	props: {
		order: {
			type: Object,
			required: true
		},
		localUser: {
			type: Object,
			default: null
		},
		copiedTrackId: {
			type: [Number, String],
			default: null
		}
	},
	emits: [
		"copy-track",
		"repeat-order",
		"export-excel"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const badge = computed(() => getOrderStatusMeta(props.order.status));
		const trackCode = computed(() => props.order.trackCode || props.order.delivery?.track_code);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("article", _hoisted_1$25, [
				createBaseVNode("div", _hoisted_2$25, [createBaseVNode("div", _hoisted_3$25, [createBaseVNode("span", _hoisted_4$25, "Заявка №" + toDisplayString(__props.order.number), 1), createBaseVNode("span", _hoisted_5$24, "от " + toDisplayString(__props.order.createdAt), 1)]), createBaseVNode("span", {
					class: "status-badge",
					style: normalizeStyle({
						backgroundColor: badge.value.bg,
						color: badge.value.color,
						display: "inline-flex",
						alignItems: "center",
						gap: "5px"
					})
				}, [(openBlock(), createBlock(resolveDynamicComponent(badge.value.icon), { size: 13 })), createBaseVNode("span", null, toDisplayString(badge.value.label), 1)], 4)]),
				createBaseVNode("div", _hoisted_6$22, [__props.order.delivery.method === "manager" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("div", _hoisted_7$22, [createBaseVNode("strong", null, [createVNode(unref(Handshake), { size: 14 }), _cache[3] || (_cache[3] = createTextVNode(" Доставка и оплата:", -1))]), _cache[4] || (_cache[4] = createTextVNode(" Согласование с менеджером (оптовый заказ) ", -1))]), createBaseVNode("div", _hoisted_8$22, [_cache[5] || (_cache[5] = createBaseVNode("strong", null, "Контактное лицо:", -1)), createTextVNode(" " + toDisplayString(__props.order.recipient.full_name) + " (" + toDisplayString(__props.order.recipient.phone) + ") ", 1)])], 64)) : __props.order.delivery.method === "europost" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [trackCode.value ? (openBlock(), createElementBlock("div", _hoisted_9$21, [createBaseVNode("span", null, [_cache[6] || (_cache[6] = createBaseVNode("strong", null, "Трек-номер Европочты:", -1)), createBaseVNode("code", _hoisted_10$20, toDisplayString(trackCode.value), 1)]), createBaseVNode("button", {
					type: "button",
					class: "btn-copy-track",
					title: "Скопировать трек-номер",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("copy-track", __props.order.id, trackCode.value))
				}, [__props.copiedTrackId === __props.order.id ? (openBlock(), createBlock(unref(Check), {
					key: 0,
					size: 13
				})) : (openBlock(), createBlock(unref(Copy), {
					key: 1,
					size: 13
				})), createBaseVNode("span", null, toDisplayString(__props.copiedTrackId === __props.order.id ? "Скопировано" : "Копировать"), 1)])])) : createCommentVNode("", true)], 64)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [createBaseVNode("div", _hoisted_11$19, [createBaseVNode("strong", null, [createVNode(unref(Store), { size: 14 }), _cache[7] || (_cache[7] = createTextVNode(" Самовывоз:", -1))]), _cache[8] || (_cache[8] = createTextVNode(" - ", -1))]), createBaseVNode("div", _hoisted_12$16, [_cache[9] || (_cache[9] = createBaseVNode("strong", null, "Получатель:", -1)), createTextVNode(" " + toDisplayString(__props.order.recipient.full_name) + " (" + toDisplayString(__props.order.recipient.phone) + ") ", 1)])], 64))]),
				createBaseVNode("ul", _hoisted_13$14, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.order.items, (item) => {
					return openBlock(), createElementBlock("li", {
						key: item.product_id,
						class: "order-product-row"
					}, [createBaseVNode("span", _hoisted_14$12, [createBaseVNode("span", _hoisted_15$8, "[" + toDisplayString(item.sku) + "]", 1), createTextVNode(" " + toDisplayString(item.name), 1)]), createBaseVNode("span", _hoisted_16$8, toDisplayString(item.quantity) + " шт. × " + toDisplayString(unref(formatPrice)(item.unit_price)) + " BYN ", 1)]);
				}), 128))]),
				createBaseVNode("div", _hoisted_17$8, [createBaseVNode("div", _hoisted_18$8, [
					_cache[10] || (_cache[10] = createTextVNode(" Сумма товаров: ", -1)),
					createBaseVNode("strong", null, toDisplayString(unref(formatPrice)(__props.order.products_total_byn)) + " BYN", 1),
					__props.order.delivery.method === "europost" ? (openBlock(), createElementBlock("span", _hoisted_19$7, " (+ доставка Европочтой) ")) : createCommentVNode("", true)
				]), createBaseVNode("div", _hoisted_20$7, [__props.localUser?.role === "wholesale" ? (openBlock(), createElementBlock("button", {
					key: 0,
					type: "button",
					class: "btn-excel-order",
					title: "Выгрузить состав заявки в файл Excel (.xlsx)",
					onClick: _cache[1] || (_cache[1] = ($event) => emit("export-excel", __props.order))
				}, [createVNode(unref(FileSpreadsheet), { size: 14 }), _cache[11] || (_cache[11] = createTextVNode(" В Excel ", -1))])) : createCommentVNode("", true), createBaseVNode("button", {
					type: "button",
					class: "btn-repeat",
					onClick: _cache[2] || (_cache[2] = ($event) => emit("repeat-order", __props.order.items))
				}, [createVNode(unref(RotateCw), { size: 13 }), _cache[12] || (_cache[12] = createTextVNode(" Повторить заявку ", -1))])])])
			]);
		};
	}
}, [["__scopeId", "data-v-832e563d"]]);
// src/components/AccountModal.vue
var _hoisted_1$24 = {
	class: "account-card",
	role: "dialog",
	"aria-modal": "true",
	"aria-label": "Личный кабинет"
};
var _hoisted_2$24 = { class: "account-header" };
var _hoisted_3$24 = { class: "header-left" };
var _hoisted_4$24 = { class: "header-icon" };
var _hoisted_5$23 = {
	key: 0,
	class: "profile-summary-wrapper"
};
var _hoisted_6$21 = { class: "profile-summary" };
var _hoisted_7$21 = { class: "profile-details" };
var _hoisted_8$21 = { class: "profile-name-row" };
var _hoisted_9$20 = { class: "profile-name" };
var _hoisted_10$19 = {
	key: 0,
	class: "role-pill wholesale"
};
var _hoisted_11$18 = {
	key: 1,
	class: "role-pill pending"
};
var _hoisted_12$15 = {
	key: 2,
	class: "role-pill rejected"
};
var _hoisted_13$13 = {
	key: 3,
	class: "role-pill"
};
var _hoisted_14$11 = { class: "profile-email" };
var _hoisted_15$7 = { class: "profile-actions" };
var _hoisted_16$7 = ["disabled"];
var _hoisted_17$7 = { class: "upgrade-header" };
var _hoisted_18$7 = { class: "upgrade-fields" };
var _hoisted_19$6 = { class: "upgrade-field" };
var _hoisted_20$6 = ["value"];
var _hoisted_21$6 = { class: "upgrade-field" };
var _hoisted_22$6 = {
	key: 0,
	class: "switch-error"
};
var _hoisted_23$6 = ["disabled"];
var _hoisted_24$6 = { class: "orders-section" };
var _hoisted_25$6 = { class: "orders-top-row" };
var _hoisted_26$6 = { class: "orders-heading" };
var _hoisted_27$6 = {
	key: 0,
	class: "empty-orders"
};
var _hoisted_28$6 = { class: "empty-icon" };
var _hoisted_29$6 = {
	key: 1,
	class: "orders-list"
};
var AccountModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AccountModal",
	props: {
		isOpen: {
			type: Boolean,
			default: false
		},
		currentUser: {
			type: Object,
			default: null
		},
		orders: {
			type: Array,
			default: () => []
		}
	},
	emits: [
		"close",
		"logout",
		"repeat-order",
		"user-updated"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { onBackdropMouseDown, onBackdropMouseUp } = useBackdropClose(() => emit("close"));
		const { localUser, isUpgradeFormOpen, isSwitching, switchError, upgradeForm, openUpgradeForm, onUnpInput, submitUpgradeToWholesale, switchToRetail } = useAccountProfile(props, emit);
		const copiedTrackId = /* @__PURE__ */ ref(null);
		const copyTrackCode = async (orderId, code) => {
			if (!code) return;
			try {
				await navigator.clipboard.writeText(code);
				copiedTrackId.value = orderId;
				setTimeout(() => {
					if (copiedTrackId.value === orderId) copiedTrackId.value = null;
				}, 2e3);
			} catch {}
		};
		const handleRepeatOrder = (items) => {
			emit("repeat-order", items);
			emit("close");
		};
		const handleExportOrder = async (order) => {
			await exportAccountOrderToExcel(order, localUser.value);
		};
		const handleLogoutClick = () => {
			isUpgradeFormOpen.value = false;
			emit("logout");
			emit("close");
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(Transition, { name: "modal-fade" }, {
				default: withCtx(() => [__props.isOpen ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: "modal-backdrop",
					onMousedown: _cache[8] || (_cache[8] = withModifiers((...args) => unref(onBackdropMouseDown) && unref(onBackdropMouseDown)(...args), ["self"])),
					onMouseup: _cache[9] || (_cache[9] = withModifiers((...args) => unref(onBackdropMouseUp) && unref(onBackdropMouseUp)(...args), ["self"]))
				}, [createBaseVNode("div", _hoisted_1$24, [
					createBaseVNode("div", _hoisted_2$24, [createBaseVNode("div", _hoisted_3$24, [createBaseVNode("span", _hoisted_4$24, toDisplayString(unref(localUser)?.role === "wholesale" ? "🏢" : "👤"), 1), _cache[10] || (_cache[10] = createBaseVNode("div", null, [createBaseVNode("h2", { class: "account-title" }, "Личный кабинет"), createBaseVNode("p", { class: "account-subtitle" }, "История заявок и отслеживание статусов")], -1))]), createBaseVNode("button", {
						type: "button",
						class: "close-btn",
						"aria-label": "Закрыть",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
					}, [createVNode(unref(X), { size: 18 })])]),
					unref(localUser) ? (openBlock(), createElementBlock("div", _hoisted_5$23, [createBaseVNode("div", _hoisted_6$21, [createBaseVNode("div", _hoisted_7$21, [createBaseVNode("div", _hoisted_8$21, [createBaseVNode("strong", _hoisted_9$20, toDisplayString(unref(localUser).name), 1), unref(localUser).role === "wholesale" ? (openBlock(), createElementBlock("span", _hoisted_10$19, " Опт • УНП " + toDisplayString(unref(localUser).unp), 1)) : unref(localUser).wholesaleStatus === "pending" ? (openBlock(), createElementBlock("span", _hoisted_11$18, " ⏳ Заявка на опт на проверке (" + toDisplayString(unref(localUser).companyName) + ", УНП " + toDisplayString(unref(localUser).unp) + ") ", 1)) : unref(localUser).wholesaleStatus === "rejected" ? (openBlock(), createElementBlock("span", _hoisted_12$15, " ❌ Заявка на опт отклонена ")) : (openBlock(), createElementBlock("span", _hoisted_13$13, "Розничный покупатель"))]), createBaseVNode("span", _hoisted_14$11, toDisplayString(unref(localUser).email), 1)]), createBaseVNode("div", _hoisted_15$7, [unref(localUser).role === "retail" && unref(localUser).wholesaleStatus !== "pending" ? (openBlock(), createElementBlock("button", {
						key: 0,
						type: "button",
						class: "btn-switch-role wholesale",
						onClick: _cache[1] || (_cache[1] = (...args) => unref(openUpgradeForm) && unref(openUpgradeForm)(...args))
					}, " 🏢 " + toDisplayString(unref(localUser).wholesaleStatus === "rejected" ? "Подать заявку повторно" : "Перейти на юрлицо (опт)"), 1)) : unref(localUser).role === "wholesale" ? (openBlock(), createElementBlock("button", {
						key: 1,
						type: "button",
						class: "btn-switch-role",
						disabled: unref(isSwitching),
						onClick: _cache[2] || (_cache[2] = (...args) => unref(switchToRetail) && unref(switchToRetail)(...args))
					}, " 🛍️ Вернуться на физлицо ", 8, _hoisted_16$7)) : createCommentVNode("", true), createBaseVNode("button", {
						type: "button",
						class: "btn-account-logout",
						onClick: handleLogoutClick
					}, " Выйти ")])]), unref(isUpgradeFormOpen) ? (openBlock(), createElementBlock("form", {
						key: 0,
						class: "upgrade-form",
						onSubmit: _cache[6] || (_cache[6] = withModifiers((...args) => unref(submitUpgradeToWholesale) && unref(submitUpgradeToWholesale)(...args), ["prevent"]))
					}, [
						createBaseVNode("div", _hoisted_17$7, [_cache[11] || (_cache[11] = createBaseVNode("strong", null, "Подключение оптового аккаунта (Юрлицо / ИП)", -1)), createBaseVNode("button", {
							type: "button",
							class: "btn-close-upgrade",
							onClick: _cache[3] || (_cache[3] = ($event) => isUpgradeFormOpen.value = false)
						}, " ✕ ")]),
						createBaseVNode("div", _hoisted_18$7, [createBaseVNode("div", _hoisted_19$6, [_cache[12] || (_cache[12] = createBaseVNode("label", null, "УНП (9 цифр) *", -1)), createBaseVNode("input", {
							value: unref(upgradeForm).unp,
							type: "text",
							inputmode: "numeric",
							maxlength: "9",
							placeholder: "690876665",
							required: "",
							onInput: _cache[4] || (_cache[4] = (...args) => unref(onUnpInput) && unref(onUnpInput)(...args))
						}, null, 40, _hoisted_20$6)]), createBaseVNode("div", _hoisted_21$6, [_cache[13] || (_cache[13] = createBaseVNode("label", null, "Наименование организации / ИП *", -1)), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(upgradeForm).companyName = $event),
							type: "text",
							placeholder: "ООО «Сандринтайм»",
							required: ""
						}, null, 512), [[vModelText, unref(upgradeForm).companyName]])])]),
						unref(switchError) ? (openBlock(), createElementBlock("div", _hoisted_22$6, toDisplayString(unref(switchError)), 1)) : createCommentVNode("", true),
						createBaseVNode("button", {
							type: "submit",
							class: "btn-confirm-upgrade",
							disabled: unref(isSwitching)
						}, toDisplayString(unref(isSwitching) ? "Отправка..." : "Отправить заявку менеджеру"), 9, _hoisted_23$6)
					], 32)) : createCommentVNode("", true)])) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_24$6, [createBaseVNode("div", _hoisted_25$6, [createBaseVNode("h3", _hoisted_26$6, "Мои заявки (" + toDisplayString(__props.orders.length) + ")", 1), _cache[14] || (_cache[14] = createBaseVNode("span", { class: "orders-hint" }, "Статус обновляется после проверки менеджером", -1))]), __props.orders.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_27$6, [
						createBaseVNode("div", _hoisted_28$6, [createVNode(unref(ClipboardList), {
							size: 40,
							color: "#94a3b8"
						})]),
						_cache[15] || (_cache[15] = createBaseVNode("h4", null, "У вас пока нет оформленных заявок", -1)),
						_cache[16] || (_cache[16] = createBaseVNode("p", null, " Добавьте интересующие модели часов в корзину и оформите заявку — она сразу появится здесь. ", -1)),
						createBaseVNode("button", {
							type: "button",
							class: "btn-go-shop",
							onClick: _cache[7] || (_cache[7] = ($event) => emit("close"))
						}, " Перейти в каталог ")
					])) : (openBlock(), createElementBlock("div", _hoisted_29$6, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.orders, (order) => {
						return openBlock(), createBlock(AccountOrderItem_default, {
							key: order.id,
							order,
							"local-user": unref(localUser),
							"copied-track-id": copiedTrackId.value,
							onCopyTrack: copyTrackCode,
							onRepeatOrder: handleRepeatOrder,
							onExportExcel: handleExportOrder
						}, null, 8, [
							"order",
							"local-user",
							"copied-track-id"
						]);
					}), 128))]))])
				])], 32)) : createCommentVNode("", true)]),
				_: 1
			});
		};
	}
}, [["__scopeId", "data-v-c175bd7e"]]);
// src/components/Footer.vue
var _hoisted_1$23 = { class: "site-footer" };
var _hoisted_2$23 = { class: "footer-container" };
var _hoisted_3$23 = { class: "footer-grid" };
var _hoisted_4$23 = { class: "footer-col" };
var _hoisted_5$22 = { class: "footer-links" };
var _hoisted_6$20 = ["onClick"];
var _hoisted_7$20 = { class: "footer-col" };
var _hoisted_8$20 = { class: "footer-links" };
var _hoisted_9$19 = { class: "footer-bottom" };
var _hoisted_10$18 = { class: "copyright" };
var Footer_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "Footer",
	props: { categories: {
		type: Array,
		default: () => []
	} },
	emits: [
		"select-category",
		"open-auth",
		"open-cart",
		"go-about",
		"go-cooperation",
		"go-privacy"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
		const catalogLinks = computed(() => {
			if (Array.isArray(props.categories) && props.categories.length > 0) return props.categories.slice(0, 5).map((cat) => cat?.name).filter(Boolean);
			return [
				"Наручные часы",
				"Настенные часы",
				"Настольные часы",
				"Будильники"
			];
		});
		const scrollToCatalog = (category = "") => {
			emit("select-category", category);
			const el = document.getElementById("catalog");
			if (el) el.scrollIntoView({ behavior: "smooth" });
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("footer", _hoisted_1$23, [createBaseVNode("div", _hoisted_2$23, [createBaseVNode("div", _hoisted_3$23, [
				_cache[11] || (_cache[11] = createStaticVNode("<div class=\"footer-col\" data-v-2e675a06><div class=\"footer-brand\" data-v-2e675a06><div class=\"footer-logo\" data-v-2e675a06>LOGO</div><span class=\"brand-title\" data-v-2e675a06>Сандрин<span class=\"brand-accent\" data-v-2e675a06>Тайм</span></span></div><p class=\"footer-about\" data-v-2e675a06> Оптово-розничная продажа наручных, настенных, настольных часов и будильников с доставкой по всей Республике Беларусь. </p><div class=\"delivery-badge\" data-v-2e675a06><span data-v-2e675a06>📦 Доставка по РБ: <strong data-v-2e675a06>Европочта</strong> и транспортные компании</span><span data-v-2e675a06>🤝 Опт: <strong data-v-2e675a06>юрлица и ИП по УНП</strong></span></div></div>", 1)),
				createBaseVNode("div", _hoisted_4$23, [_cache[8] || (_cache[8] = createBaseVNode("h3", { class: "footer-heading" }, "Каталог", -1)), createBaseVNode("ul", _hoisted_5$22, [
					createBaseVNode("li", null, [createBaseVNode("a", {
						href: "/catalog",
						onClick: _cache[0] || (_cache[0] = withModifiers(($event) => scrollToCatalog(""), ["prevent"]))
					}, "Все модели часов")]),
					(openBlock(true), createElementBlock(Fragment, null, renderList(catalogLinks.value, (catName) => {
						return openBlock(), createElementBlock("li", { key: catName }, [createBaseVNode("a", {
							href: "/catalog",
							onClick: withModifiers(($event) => scrollToCatalog(catName), ["prevent"])
						}, toDisplayString(catName), 9, _hoisted_6$20)]);
					}), 128)),
					createBaseVNode("li", null, [createBaseVNode("a", {
						href: "/cooperation",
						onClick: _cache[1] || (_cache[1] = withModifiers(($event) => emit("go-cooperation"), ["prevent"]))
					}, " Часы оптом в Беларуси — цены и условия ")])
				])]),
				createBaseVNode("div", _hoisted_7$20, [_cache[10] || (_cache[10] = createBaseVNode("h3", { class: "footer-heading" }, "Покупателям", -1)), createBaseVNode("ul", _hoisted_8$20, [
					createBaseVNode("li", null, [createBaseVNode("a", {
						href: "/about",
						onClick: _cache[2] || (_cache[2] = withModifiers(($event) => emit("go-about"), ["prevent"]))
					}, "О компании ООО «Сандринтайм»")]),
					createBaseVNode("li", null, [createBaseVNode("a", {
						href: "/cooperation",
						onClick: _cache[3] || (_cache[3] = withModifiers(($event) => emit("go-cooperation"), ["prevent"]))
					}, " Часы оптом в Беларуси — условия сотрудничества ")]),
					createBaseVNode("li", null, [createBaseVNode("a", {
						href: "/privacy",
						onClick: _cache[4] || (_cache[4] = withModifiers(($event) => emit("go-privacy"), ["prevent"]))
					}, "Политика обработки персональных данных")]),
					createBaseVNode("li", null, [createBaseVNode("button", {
						type: "button",
						class: "footer-link-btn",
						onClick: _cache[5] || (_cache[5] = ($event) => emit("open-auth", "register"))
					}, "Регистрация юрлица / ИП (по УНП)")]),
					createBaseVNode("li", null, [createBaseVNode("button", {
						type: "button",
						class: "footer-link-btn",
						onClick: _cache[6] || (_cache[6] = ($event) => emit("open-auth", "login"))
					}, "Вход в личный кабинет")]),
					createBaseVNode("li", null, [createBaseVNode("button", {
						type: "button",
						class: "footer-link-btn",
						onClick: _cache[7] || (_cache[7] = ($event) => emit("open-cart"))
					}, "Корзина и оформление заявки")]),
					_cache[9] || (_cache[9] = createBaseVNode("li", { class: "info-note" }, "Оплата при получении в отделении Европочты (по паспорту) или по согласованию с менеджером.", -1))
				])]),
				_cache[12] || (_cache[12] = createStaticVNode("<div class=\"footer-col\" data-v-2e675a06><h3 class=\"footer-heading\" data-v-2e675a06>Контакты и доставка</h3><ul class=\"contact-list\" data-v-2e675a06><li data-v-2e675a06><span class=\"contact-label\" data-v-2e675a06>Доставка:</span><span class=\"contact-value\" data-v-2e675a06>по всей Республике Беларусь</span></li><li data-v-2e675a06><span class=\"contact-label\" data-v-2e675a06>Телефоны менеджеров:</span><a href=\"tel:+375299891024\" class=\"contact-link\" data-v-2e675a06>+375 (29) 989-10-24 — Александра</a><a href=\"tel:+375292560961\" class=\"contact-link\" data-v-2e675a06>+375 (29) 256-09-61 — Светлана</a></li><li data-v-2e675a06><span class=\"contact-label\" data-v-2e675a06>Электронная почта:</span><a href=\"mailto:manager@sandrintime.by\" class=\"contact-link\" data-v-2e675a06>manager@sandrintime.by</a></li></ul></div>", 1))
			]), createBaseVNode("div", _hoisted_9$19, [_cache[13] || (_cache[13] = createBaseVNode("div", { class: "legal-info" }, [
				createBaseVNode("p", null, [
					createBaseVNode("strong", null, "Общество с ограниченной ответственностью «Сандринтайм»"),
					createTextVNode(" (ООО «Сандринтайм») • УНП "),
					createBaseVNode("strong", null, "690876665")
				]),
				createBaseVNode("p", null, " Юридический адрес: Республика Беларусь, Минская область, Логойский район, г. Логойск, ул. Победы, дом 21, пом. 53. Зарегистрировано 03.11.2025 (ИМНС по Логойскому району). "),
				createBaseVNode("p", null, " Доставка: по всей Республике Беларусь (Европочта, транспортные компании). Условия получения партии согласовываются с менеджером. ")
			], -1)), createBaseVNode("div", _hoisted_10$18, " © " + toDisplayString(unref(currentYear)) + " ООО «Сандринтайм». Все права защищены. ", 1)])])]);
		};
	}
}, [["__scopeId", "data-v-2e675a06"]]);
// src/composables/useAnimatedClock.js
/**
* Анимированные стрелочные часы с плавным ходом секундной стрелки (60 FPS).
* Animated analog clock with a smooth 60 FPS second hand.
*
* Возвращает реактивные углы стрелок и цифровое время HH:MM.
* Returns reactive hand angles and HH:MM digital time.
*/
function useAnimatedClock() {
	const hourDeg = /* @__PURE__ */ ref(0);
	const minuteDeg = /* @__PURE__ */ ref(0);
	const secondDeg = /* @__PURE__ */ ref(0);
	const digitalTime = /* @__PURE__ */ ref("");
	let rafId = null;
	const updateClock = () => {
		const now = /* @__PURE__ */ new Date();
		const ms = now.getMilliseconds();
		const sec = now.getSeconds() + ms / 1e3;
		const min = now.getMinutes() + sec / 60;
		const hr = now.getHours() % 12 + min / 60;
		secondDeg.value = sec * 6;
		minuteDeg.value = min * 6;
		hourDeg.value = hr * 30;
		const hh = String(now.getHours()).padStart(2, "0");
		const mm = String(now.getMinutes()).padStart(2, "0");
		digitalTime.value = `${hh}:${mm}`;
		rafId = requestAnimationFrame(updateClock);
	};
	onMounted(() => {
		updateClock();
	});
	onUnmounted(() => {
		if (rafId !== null) {
			cancelAnimationFrame(rafId);
			rafId = null;
		}
	});
	return {
		hourDeg,
		minuteDeg,
		secondDeg,
		digitalTime
	};
}
/**
* 60 рисок циферблата: 12 часовых (каждые 5) и 4 четвертных (каждые 15).
* 60 dial ticks: 12 hour (every 5) and 4 quarter (every 15).
* Константа — не зависит от состояния компонента.
* Constant — independent of component state.
*/
var dialTicks = Array.from({ length: 60 }, (_, i) => ({
	angle: i * 6,
	isHour: i % 5 === 0,
	isQuarter: i % 15 === 0
}));
// src/views/HomeView.vue
var _hoisted_1$22 = { class: "home-page" };
var _hoisted_2$22 = { class: "home-container" };
var _hoisted_3$22 = { class: "hero-card" };
var _hoisted_4$22 = { class: "hero-content" };
var _hoisted_5$21 = { class: "hero-actions" };
var _hoisted_6$19 = { class: "hero-metrics" };
var _hoisted_7$19 = { class: "metric-item" };
var _hoisted_8$19 = { class: "metric-value" };
var _hoisted_9$18 = { class: "hero-visual" };
var _hoisted_10$17 = { class: "clock-showcase" };
var _hoisted_11$17 = { class: "analog-clock-frame" };
var _hoisted_12$14 = {
	viewBox: "0 0 260 260",
	class: "analog-clock-svg",
	role: "img",
	"aria-label": "Стрелочные часы СандринТайм"
};
var _hoisted_13$12 = ["transform"];
var _hoisted_14$10 = [
	"y1",
	"y2",
	"stroke",
	"stroke-width"
];
var _hoisted_15$6 = {
	x: "130",
	y: "180",
	"text-anchor": "middle",
	class: "svg-digital-readout"
};
var _hoisted_16$6 = ["transform"];
var _hoisted_17$6 = ["transform"];
var _hoisted_18$6 = ["transform"];
var _hoisted_19$5 = {
	key: 0,
	class: "section-block"
};
var _hoisted_20$5 = { class: "section-header" };
var _hoisted_21$5 = { class: "categories-grid" };
var _hoisted_22$5 = ["onClick"];
var _hoisted_23$5 = { class: "cat-card-top" };
var _hoisted_24$5 = { class: "cat-card-icon" };
var _hoisted_25$5 = { class: "cat-card-title" };
var _hoisted_26$5 = {
	key: 0,
	class: "cat-card-subs"
};
var _hoisted_27$5 = {
	key: 1,
	class: "cat-card-subs"
};
var _hoisted_28$5 = { class: "about-grid" };
var _hoisted_29$5 = { class: "about-card" };
var _hoisted_30$5 = { class: "about-checklist" };
var _hoisted_31$5 = { class: "check-badge" };
var _hoisted_32$5 = { class: "check-badge" };
var _hoisted_33$4 = { class: "check-badge" };
var _hoisted_34$4 = { style: {
	"display": "flex",
	"flex-wrap": "wrap",
	"gap": "10px",
	"margin-top": "6px"
} };
var _hoisted_35$4 = { class: "features-stack" };
var _hoisted_36$4 = { class: "feature-item" };
var _hoisted_37$4 = { class: "feature-icon blue" };
var _hoisted_38$3 = { class: "feature-info" };
var _hoisted_39$3 = { class: "feature-item" };
var _hoisted_40$3 = { class: "feature-icon gold" };
var _hoisted_41$3 = { class: "feature-info" };
var _hoisted_42$2 = { class: "feature-item" };
var _hoisted_43$2 = { class: "feature-icon slate" };
var _hoisted_44$2 = {
	key: 1,
	class: "section-block"
};
var _hoisted_45$2 = { class: "section-header" };
var _hoisted_46$2 = { class: "showcase-grid" };
var _hoisted_47 = ["onClick"];
var _hoisted_48 = { class: "showcase-img-wrap" };
var _hoisted_49 = { class: "showcase-sku" };
var _hoisted_50 = {
	key: 0,
	class: "showcase-promo-badge"
};
var _hoisted_51 = ["src", "alt"];
var _hoisted_52 = {
	key: 2,
	class: "showcase-emoji"
};
var _hoisted_53 = { class: "showcase-body" };
var _hoisted_54 = { class: "showcase-cat" };
var _hoisted_55 = { class: "showcase-name" };
var _hoisted_56 = { class: "showcase-footer" };
var _hoisted_57 = { style: {
	"display": "flex",
	"align-items": "baseline",
	"gap": "6px",
	"flex-wrap": "wrap"
} };
var _hoisted_58 = { class: "showcase-price" };
var _hoisted_59 = {
	key: 0,
	class: "showcase-old-price"
};
var _hoisted_60 = { class: "cta-banner" };
var HomeView_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "HomeView",
	props: {
		categories: {
			type: Array,
			default: () => []
		},
		products: {
			type: Array,
			default: () => []
		},
		currentUser: {
			type: Object,
			default: null
		}
	},
	emits: [
		"go-catalog",
		"go-about",
		"go-cooperation",
		"select-category",
		"open-auth",
		"open-account",
		"select-product"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const userRole = computed(() => props.currentUser?.role || "retail");
		const featuredProducts = computed(() => {
			const inStock = props.products.filter((p) => (p.stock ?? 0) > 0);
			return (inStock.length > 0 ? inStock : props.products).slice(0, 4);
		});
		const { hourDeg, minuteDeg, secondDeg, digitalTime } = useAnimatedClock();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$22, [createBaseVNode("div", _hoisted_2$22, [
				createBaseVNode("section", _hoisted_3$22, [createBaseVNode("div", _hoisted_4$22, [
					_cache[15] || (_cache[15] = createStaticVNode("<div class=\"hero-badge\" data-v-54bd7857><span class=\"pulse-dot\" data-v-54bd7857></span><span data-v-54bd7857>Официальный поставщик в Республике Беларусь</span></div><h1 class=\"hero-title\" data-v-54bd7857> Точность времени и стиль вашего интерьера с <span class=\"text-accent\" data-v-54bd7857>СандринТайм</span></h1><p class=\"hero-description\" data-v-54bd7857> Наручные, настенные и настольные часы, метеостанции и интерьерная электроника для розничных покупателей и бизнеса. Прямые поставки, честная гарантия и удобный онлайн-заказ по всей Беларуси. </p>", 3)),
					createBaseVNode("div", _hoisted_5$21, [createBaseVNode("button", {
						type: "button",
						class: "btn-primary-hero",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("go-catalog"))
					}, [_cache[10] || (_cache[10] = createBaseVNode("span", null, "Перейти в каталог", -1)), createVNode(unref(ArrowRight), {
						size: 20,
						"stroke-width": 2.4
					})]), !__props.currentUser ? (openBlock(), createElementBlock("button", {
						key: 0,
						type: "button",
						class: "btn-secondary-hero",
						onClick: _cache[1] || (_cache[1] = ($event) => emit("open-auth", "register"))
					}, [createVNode(unref(Building2), {
						size: 18,
						"stroke-width": 2.1
					}), _cache[11] || (_cache[11] = createBaseVNode("span", null, "Оптовым клиентам (по УНП)", -1))])) : (openBlock(), createElementBlock("button", {
						key: 1,
						type: "button",
						class: "btn-secondary-hero",
						onClick: _cache[2] || (_cache[2] = ($event) => emit("open-account"))
					}, [createVNode(unref(User), {
						size: 18,
						"stroke-width": 2.1
					}), _cache[12] || (_cache[12] = createBaseVNode("span", null, "Личный кабинет и заявки", -1))]))]),
					createBaseVNode("div", _hoisted_6$19, [createBaseVNode("div", _hoisted_7$19, [createBaseVNode("span", _hoisted_8$19, toDisplayString(__props.products.length || "100+"), 1), _cache[13] || (_cache[13] = createBaseVNode("span", { class: "metric-label" }, "моделей в ассортименте", -1))]), _cache[14] || (_cache[14] = createStaticVNode("<div class=\"metric-divider\" data-v-54bd7857></div><div class=\"metric-item\" data-v-54bd7857><span class=\"metric-value\" data-v-54bd7857>100%</span><span class=\"metric-label\" data-v-54bd7857>официальная работа (ООО)</span></div><div class=\"metric-divider\" data-v-54bd7857></div><div class=\"metric-item\" data-v-54bd7857><span class=\"metric-value\" data-v-54bd7857>РБ</span><span class=\"metric-label\" data-v-54bd7857>доставка Европочтой и самовывоз</span></div>", 4))])
				]), createBaseVNode("div", _hoisted_9$18, [createBaseVNode("div", _hoisted_10$17, [
					_cache[25] || (_cache[25] = createBaseVNode("div", { class: "clock-ring outer" }, null, -1)),
					_cache[26] || (_cache[26] = createBaseVNode("div", { class: "clock-ring inner" }, null, -1)),
					createBaseVNode("div", _hoisted_11$17, [(openBlock(), createElementBlock("svg", _hoisted_12$14, [
						_cache[19] || (_cache[19] = createStaticVNode("<defs data-v-54bd7857><radialGradient id=\"dialGrad\" cx=\"50%\" cy=\"35%\" r=\"65%\" data-v-54bd7857><stop offset=\"0%\" stop-color=\"#1e293b\" data-v-54bd7857></stop><stop offset=\"100%\" stop-color=\"#0f172a\" data-v-54bd7857></stop></radialGradient></defs><circle cx=\"130\" cy=\"130\" r=\"122\" fill=\"url(#dialGrad)\" stroke=\"#A3D2F9\" stroke-width=\"2.5\" stroke-opacity=\"0.65\" data-v-54bd7857></circle><circle cx=\"130\" cy=\"130\" r=\"114\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1\" stroke-opacity=\"0.35\" data-v-54bd7857></circle>", 3)),
						(openBlock(true), createElementBlock(Fragment, null, renderList(unref(dialTicks), (tick, idx) => {
							return openBlock(), createElementBlock("g", {
								key: idx,
								transform: `rotate(${tick.angle} 130 130)`
							}, [createBaseVNode("line", {
								x1: "130",
								y1: tick.isQuarter ? 16 : tick.isHour ? 18 : 20,
								x2: "130",
								y2: tick.isQuarter ? 30 : tick.isHour ? 27 : 24,
								stroke: tick.isQuarter ? "#f59e0b" : tick.isHour ? "#A3D2F9" : "#64748b",
								"stroke-width": tick.isQuarter ? 2.6 : tick.isHour ? 1.8 : 1,
								"stroke-linecap": "round"
							}, null, 8, _hoisted_14$10)], 8, _hoisted_13$12);
						}), 128)),
						_cache[20] || (_cache[20] = createBaseVNode("text", {
							x: "130",
							y: "76",
							"text-anchor": "middle",
							class: "svg-brand-top"
						}, [createTextVNode(" SANDRIN"), createBaseVNode("tspan", { fill: "#f59e0b" }, "TIME")], -1)),
						_cache[21] || (_cache[21] = createBaseVNode("text", {
							x: "130",
							y: "90",
							"text-anchor": "middle",
							class: "svg-brand-sub"
						}, " MINSK • BELARUS ", -1)),
						_cache[22] || (_cache[22] = createBaseVNode("rect", {
							x: "103",
							y: "166",
							width: "54",
							height: "20",
							rx: "5",
							fill: "#0b1220",
							stroke: "#A3D2F9",
							"stroke-opacity": "0.35",
							"stroke-width": "1"
						}, null, -1)),
						createBaseVNode("text", _hoisted_15$6, toDisplayString(unref(digitalTime)), 1),
						createBaseVNode("g", { transform: `rotate(${unref(hourDeg)} 130 130)` }, [..._cache[16] || (_cache[16] = [createBaseVNode("line", {
							x1: "130",
							y1: "130",
							x2: "130",
							y2: "74",
							stroke: "#f8fafc",
							"stroke-width": "5",
							"stroke-linecap": "round"
						}, null, -1), createBaseVNode("line", {
							x1: "130",
							y1: "122",
							x2: "130",
							y2: "80",
							stroke: "#A3D2F9",
							"stroke-width": "1.6",
							"stroke-linecap": "round"
						}, null, -1)])], 8, _hoisted_16$6),
						createBaseVNode("g", { transform: `rotate(${unref(minuteDeg)} 130 130)` }, [..._cache[17] || (_cache[17] = [createBaseVNode("line", {
							x1: "130",
							y1: "130",
							x2: "130",
							y2: "46",
							stroke: "#A3D2F9",
							"stroke-width": "3.4",
							"stroke-linecap": "round"
						}, null, -1)])], 8, _hoisted_17$6),
						createBaseVNode("g", { transform: `rotate(${unref(secondDeg)} 130 130)` }, [..._cache[18] || (_cache[18] = [createBaseVNode("line", {
							x1: "130",
							y1: "130",
							x2: "130",
							y2: "34",
							stroke: "#f59e0b",
							"stroke-width": "1.8",
							"stroke-linecap": "round"
						}, null, -1)])], 8, _hoisted_18$6),
						_cache[23] || (_cache[23] = createBaseVNode("circle", {
							cx: "130",
							cy: "130",
							r: "6",
							fill: "#0f172a",
							stroke: "#f59e0b",
							"stroke-width": "2.4"
						}, null, -1)),
						_cache[24] || (_cache[24] = createBaseVNode("circle", {
							cx: "130",
							cy: "130",
							r: "2",
							fill: "#A3D2F9"
						}, null, -1))
					]))])
				])])]),
				__props.categories.length > 0 ? (openBlock(), createElementBlock("section", _hoisted_19$5, [createBaseVNode("div", _hoisted_20$5, [_cache[27] || (_cache[27] = createBaseVNode("div", null, [createBaseVNode("span", { class: "section-eyebrow" }, "Ассортимент"), createBaseVNode("h2", { class: "section-title" }, "Категории товаров")], -1)), createBaseVNode("button", {
					type: "button",
					class: "link-all-btn",
					onClick: _cache[3] || (_cache[3] = ($event) => emit("go-catalog"))
				}, " Весь каталог → ")]), createBaseVNode("div", _hoisted_21$5, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.categories, (cat) => {
					return openBlock(), createElementBlock("button", {
						key: cat.id,
						type: "button",
						class: "category-card",
						onClick: ($event) => emit("select-category", {
							category: cat.name,
							subcategory: ""
						})
					}, [
						createBaseVNode("div", _hoisted_23$5, [createBaseVNode("span", _hoisted_24$5, [createVNode(CategoryIcon_default, {
							icon: cat.icon,
							size: 22
						}, null, 8, ["icon"])]), createVNode(unref(ArrowUpRight), {
							size: 18,
							class: "cat-card-arrow"
						})]),
						createBaseVNode("h3", _hoisted_25$5, toDisplayString(cat.name), 1),
						cat.subcategories && cat.subcategories.length ? (openBlock(), createElementBlock("p", _hoisted_26$5, toDisplayString(cat.subcategories.slice(0, 3).join(" • ")), 1)) : (openBlock(), createElementBlock("p", _hoisted_27$5, "Смотреть все модели раздела"))
					], 8, _hoisted_22$5);
				}), 128))])])) : createCommentVNode("", true),
				createBaseVNode("section", _hoisted_28$5, [createBaseVNode("div", _hoisted_29$5, [
					_cache[31] || (_cache[31] = createBaseVNode("span", { class: "section-eyebrow dark" }, "О компании", -1)),
					_cache[32] || (_cache[32] = createBaseVNode("h2", { class: "about-title" }, "ООО «Сандринтайм» — большой выбор часов по доступным ценам", -1)),
					_cache[33] || (_cache[33] = createBaseVNode("p", { class: "about-text" }, " Мы занимаемся оптовыми и розничными продажами наручных, настенных, настольных и электронных часов, будильников, калькуляторов и фоторамок в Беларуси. Предлагаем популярные и востребованные модели от проверенных поставщиков со всеми требуемыми законодательством документами. ", -1)),
					createBaseVNode("ul", _hoisted_30$5, [
						createBaseVNode("li", null, [createBaseVNode("span", _hoisted_31$5, [createVNode(unref(Check), {
							size: 14,
							"stroke-width": 3
						})]), _cache[28] || (_cache[28] = createBaseVNode("span", null, " - ", -1))]),
						createBaseVNode("li", null, [createBaseVNode("span", _hoisted_32$5, [createVNode(unref(Check), {
							size: 14,
							"stroke-width": 3
						})]), _cache[29] || (_cache[29] = createBaseVNode("span", null, "Доставка по всей РБ (условия для оптовых заказов оговариваются с менеджером) и самовывоз", -1))]),
						createBaseVNode("li", null, [createBaseVNode("span", _hoisted_33$4, [createVNode(unref(Check), {
							size: 14,
							"stroke-width": 3
						})]), _cache[30] || (_cache[30] = createBaseVNode("span", null, "Внимательный подход к розничным покупателям, ИП и юридическим лицам", -1))])
					]),
					createBaseVNode("div", _hoisted_34$4, [createBaseVNode("button", {
						type: "button",
						class: "btn-secondary-hero",
						style: {
							"height": "42px",
							"padding": "0 18px",
							"font-size": "13.5px"
						},
						onClick: _cache[4] || (_cache[4] = ($event) => emit("go-about"))
					}, " Подробнее о компании → "), createBaseVNode("button", {
						type: "button",
						class: "btn-secondary-hero",
						style: {
							"height": "42px",
							"padding": "0 18px",
							"font-size": "13.5px"
						},
						onClick: _cache[5] || (_cache[5] = ($event) => emit("go-cooperation"))
					}, " Условия сотрудничества ")])
				]), createBaseVNode("div", _hoisted_35$4, [
					createBaseVNode("div", _hoisted_36$4, [createBaseVNode("div", _hoisted_37$4, [createVNode(unref(ShoppingBag), {
						size: 22,
						color: "#0284c7",
						"stroke-width": 2.1
					})]), createBaseVNode("div", _hoisted_38$3, [
						_cache[34] || (_cache[34] = createBaseVNode("h3", null, "Розничным покупателям", -1)),
						_cache[35] || (_cache[35] = createBaseVNode("p", null, [
							createTextVNode(" Оформляйте заказ онлайн за пару минут: доставка "),
							createBaseVNode("strong", null, "Европочтой"),
							createTextVNode(" с отслеживанием трек-кода в личном кабинете или самовывоз. ")
						], -1)),
						createBaseVNode("button", {
							type: "button",
							class: "feature-action-link",
							onClick: _cache[6] || (_cache[6] = ($event) => emit("go-catalog"))
						}, " Выбрать часы в каталоге → ")
					])]),
					createBaseVNode("div", _hoisted_39$3, [createBaseVNode("div", _hoisted_40$3, [createVNode(unref(Building2), {
						size: 22,
						color: "#d97706",
						"stroke-width": 2.1
					})]), createBaseVNode("div", _hoisted_41$3, [
						_cache[36] || (_cache[36] = createBaseVNode("h3", null, "Оптовый кабинет для юрлиц и ИП", -1)),
						_cache[37] || (_cache[37] = createBaseVNode("p", null, [
							createTextVNode(" Зарегистрируйтесь с указанием "),
							createBaseVNode("strong", null, "УНП"),
							createTextVNode(", получите доступ к оптовым ценам прямо на сайте и выгружайте актуальный прайс-лист в "),
							createBaseVNode("strong", null, "Excel (.xlsx)"),
							createTextVNode(". ")
						], -1)),
						createBaseVNode("button", {
							type: "button",
							class: "feature-action-link",
							onClick: _cache[7] || (_cache[7] = ($event) => __props.currentUser ? emit("open-account") : emit("open-auth", "register"))
						}, toDisplayString(__props.currentUser ? "Перейти в профиль →" : "Зарегистрировать юрлицо →"), 1)
					])]),
					createBaseVNode("div", _hoisted_42$2, [createBaseVNode("div", _hoisted_43$2, [createVNode(unref(FileSpreadsheet), {
						size: 22,
						color: "#0f172a",
						"stroke-width": 2.1
					})]), _cache[38] || (_cache[38] = createBaseVNode("div", { class: "feature-info" }, [createBaseVNode("h3", null, "Умная корзина и сметы"), createBaseVNode("p", null, " Автоматический контроль минимальной оптовой партии, расчёт итоговой суммы и мгновенная выгрузка вашей корзины или заказа в таблицу Excel. ")], -1))])
				])]),
				featuredProducts.value.length > 0 ? (openBlock(), createElementBlock("section", _hoisted_44$2, [createBaseVNode("div", _hoisted_45$2, [_cache[39] || (_cache[39] = createBaseVNode("div", null, [createBaseVNode("span", { class: "section-eyebrow" }, "Витрина"), createBaseVNode("h2", { class: "section-title" }, "Популярные модели в наличии")], -1)), createBaseVNode("button", {
					type: "button",
					class: "link-all-btn",
					onClick: _cache[8] || (_cache[8] = ($event) => emit("go-catalog"))
				}, " Смотреть все модели → ")]), createBaseVNode("div", _hoisted_46$2, [(openBlock(true), createElementBlock(Fragment, null, renderList(featuredProducts.value, (item) => {
					return openBlock(), createElementBlock("article", {
						key: item.id,
						class: "showcase-card",
						onClick: ($event) => emit("select-product", item)
					}, [createBaseVNode("div", _hoisted_48, [
						createBaseVNode("span", _hoisted_49, "Арт. " + toDisplayString(item.sku), 1),
						item.discountPercent > 0 || item.promoLabel ? (openBlock(), createElementBlock("span", _hoisted_50, toDisplayString(item.promoLabel || `-${item.discountPercent}%`), 1)) : createCommentVNode("", true),
						item.image ? (openBlock(), createElementBlock("img", {
							key: 1,
							src: unref(resolveImageUrl)(item.image),
							alt: item.name,
							class: "showcase-img"
						}, null, 8, _hoisted_51)) : (openBlock(), createElementBlock("span", _hoisted_52, [createVNode(unref(Watch), {
							size: 42,
							"stroke-width": 1.6,
							color: "#94a3b8"
						})]))
					]), createBaseVNode("div", _hoisted_53, [
						createBaseVNode("span", _hoisted_54, toDisplayString(item.category), 1),
						createBaseVNode("h3", _hoisted_55, toDisplayString(item.name), 1),
						createBaseVNode("div", _hoisted_56, [createBaseVNode("div", _hoisted_57, [createBaseVNode("span", _hoisted_58, toDisplayString(unref(formatPrice)(userRole.value === "wholesale" ? item.wholesalePrice : item.retailPrice)) + " BYN ", 1), userRole.value !== "wholesale" && item.oldRetailPrice && item.oldRetailPrice > item.retailPrice ? (openBlock(), createElementBlock("span", _hoisted_59, toDisplayString(unref(formatPrice)(item.oldRetailPrice)), 1)) : createCommentVNode("", true)]), _cache[40] || (_cache[40] = createBaseVNode("span", { class: "showcase-more" }, "Подробнее →", -1))])
					])], 8, _hoisted_47);
				}), 128))])])) : createCommentVNode("", true),
				createBaseVNode("section", _hoisted_60, [_cache[41] || (_cache[41] = createBaseVNode("div", { class: "cta-text" }, [createBaseVNode("h2", null, "Готовы подобрать идеальные часы?"), createBaseVNode("p", null, "Перейдите в полный каталог с удобным поиском по артикулу, бренду и категориям.")], -1)), createBaseVNode("button", {
					type: "button",
					class: "btn-cta-catalog",
					onClick: _cache[9] || (_cache[9] = ($event) => emit("go-catalog"))
				}, " Открыть полный каталог ")])
			])]);
		};
	}
}, [["__scopeId", "data-v-54bd7857"]]);
// src/components/CategorySidebar.vue
var _hoisted_1$21 = {
	class: "desktop-sidebar",
	"aria-label": "Категории товаров"
};
var _hoisted_2$21 = { class: "sidebar-card" };
var _hoisted_3$21 = { class: "sidebar-header" };
var _hoisted_4$21 = { class: "sidebar-list" };
var _hoisted_5$20 = { class: "item-icon" };
var _hoisted_6$18 = ["onMouseenter"];
var _hoisted_7$18 = ["onClick"];
var _hoisted_8$18 = { class: "item-icon" };
var _hoisted_9$17 = { class: "item-name" };
var _hoisted_10$16 = {
	key: 0,
	class: "flyout-panel"
};
var _hoisted_11$16 = { class: "flyout-title" };
var _hoisted_12$13 = { class: "flyout-list" };
var _hoisted_13$11 = ["onClick"];
var _hoisted_14$9 = ["onClick"];
var CategorySidebar_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "CategorySidebar",
	props: {
		categories: {
			type: Array,
			default: () => []
		},
		selectedCategory: {
			type: String,
			default: ""
		},
		selectedSubcategory: {
			type: String,
			default: ""
		}
	},
	emits: ["select-category"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const hoveredCategoryId = /* @__PURE__ */ ref(null);
		const handleSelect = (categoryName, subcategoryName = "") => {
			emit("select-category", {
				category: categoryName,
				subcategory: subcategoryName
			});
			hoveredCategoryId.value = null;
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("aside", _hoisted_1$21, [createBaseVNode("div", _hoisted_2$21, [createBaseVNode("div", _hoisted_3$21, [createVNode(unref(ListFilter), {
				size: 18,
				"stroke-width": 2.3,
				class: "sidebar-header-icon"
			}), _cache[2] || (_cache[2] = createBaseVNode("span", { class: "sidebar-header-title" }, "Каталог товаров", -1))]), createBaseVNode("ul", _hoisted_4$21, [
				createBaseVNode("li", null, [createBaseVNode("button", {
					type: "button",
					class: normalizeClass(["sidebar-item", { active: !__props.selectedCategory }]),
					onClick: _cache[0] || (_cache[0] = ($event) => handleSelect("", ""))
				}, [createBaseVNode("span", _hoisted_5$20, [createVNode(unref(LayoutGrid), { size: 18 })]), _cache[3] || (_cache[3] = createBaseVNode("span", { class: "item-name" }, "Все товары каталога", -1))], 2)]),
				_cache[4] || (_cache[4] = createBaseVNode("li", { class: "sidebar-divider" }, null, -1)),
				(openBlock(true), createElementBlock(Fragment, null, renderList(__props.categories, (cat) => {
					return openBlock(), createElementBlock("li", {
						key: cat.id,
						class: "sidebar-cat-wrapper",
						onMouseenter: ($event) => hoveredCategoryId.value = cat.id,
						onMouseleave: _cache[1] || (_cache[1] = ($event) => hoveredCategoryId.value = null)
					}, [createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["sidebar-item", { active: __props.selectedCategory === cat.name }]),
						onClick: ($event) => handleSelect(cat.name, "")
					}, [
						createBaseVNode("span", _hoisted_8$18, [createVNode(CategoryIcon_default, {
							icon: cat.icon,
							size: 18
						}, null, 8, ["icon"])]),
						createBaseVNode("span", _hoisted_9$17, toDisplayString(cat.name), 1),
						cat.subcategories && cat.subcategories.length > 0 ? (openBlock(), createBlock(unref(ChevronRight), {
							key: 0,
							size: 16,
							class: "item-arrow"
						})) : createCommentVNode("", true)
					], 10, _hoisted_7$18), hoveredCategoryId.value === cat.id && cat.subcategories && cat.subcategories.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_10$16, [createBaseVNode("div", _hoisted_11$16, toDisplayString(cat.name), 1), createBaseVNode("ul", _hoisted_12$13, [createBaseVNode("li", null, [createBaseVNode("button", {
						type: "button",
						class: "flyout-link all-link",
						onClick: ($event) => handleSelect(cat.name, "")
					}, " Все модели раздела → ", 8, _hoisted_13$11)]), (openBlock(true), createElementBlock(Fragment, null, renderList(cat.subcategories, (sub) => {
						return openBlock(), createElementBlock("li", { key: sub }, [createBaseVNode("button", {
							type: "button",
							class: normalizeClass(["flyout-link", { "sub-active": __props.selectedCategory === cat.name && __props.selectedSubcategory === sub }]),
							onClick: ($event) => handleSelect(cat.name, sub)
						}, toDisplayString(sub), 11, _hoisted_14$9)]);
					}), 128))])])) : createCommentVNode("", true)], 40, _hoisted_6$18);
				}), 128))
			])])]);
		};
	}
}, [["__scopeId", "data-v-001ec4db"]]);
// src/components/MobileBottomNav.vue
var _hoisted_1$20 = {
	class: "mobile-bottom-nav",
	"aria-label": "Нижняя мобильная навигация"
};
var _hoisted_2$20 = { class: "icon-badge-wrap" };
var _hoisted_3$20 = {
	key: 0,
	class: "bottom-cart-badge"
};
var _hoisted_4$20 = { class: "icon-badge-wrap" };
var _hoisted_5$19 = {
	key: 0,
	class: "user-online-dot"
};
var MobileBottomNav_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "MobileBottomNav",
	props: {
		cartCount: {
			type: Number,
			default: 0
		},
		currentUser: {
			type: Object,
			default: null
		},
		isCartOpen: {
			type: Boolean,
			default: false
		},
		isAccountOpen: {
			type: Boolean,
			default: false
		},
		isAuthOpen: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"go-home",
		"go-catalog",
		"open-cart",
		"open-account",
		"open-auth"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const route = useRoute();
		const handleAccountTap = () => {
			if (props.currentUser) emit("open-account");
			else emit("open-auth", "login");
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("nav", _hoisted_1$20, [
				createBaseVNode("button", {
					type: "button",
					class: normalizeClass(["bottom-nav-item", { active: !__props.isCartOpen && !__props.isAccountOpen && !__props.isAuthOpen && unref(route).name === "home" }]),
					onClick: _cache[0] || (_cache[0] = ($event) => emit("go-home"))
				}, [createVNode(unref(House), {
					size: 20,
					"stroke-width": 2.1
				}), _cache[3] || (_cache[3] = createBaseVNode("span", null, "Главная", -1))], 2),
				createBaseVNode("button", {
					type: "button",
					class: normalizeClass(["bottom-nav-item", { active: !__props.isCartOpen && !__props.isAccountOpen && !__props.isAuthOpen && (unref(route).name === "catalog" || unref(route).name === "product") }]),
					onClick: _cache[1] || (_cache[1] = ($event) => emit("go-catalog"))
				}, [createVNode(unref(Watch), {
					size: 20,
					"stroke-width": 2.1
				}), _cache[4] || (_cache[4] = createBaseVNode("span", null, "Каталог", -1))], 2),
				createBaseVNode("button", {
					type: "button",
					class: normalizeClass(["bottom-nav-item", { active: __props.isCartOpen }]),
					onClick: _cache[2] || (_cache[2] = ($event) => emit("open-cart"))
				}, [createBaseVNode("span", _hoisted_2$20, [createVNode(unref(ShoppingCart), {
					size: 20,
					"stroke-width": 2.1
				}), __props.cartCount > 0 ? (openBlock(), createElementBlock("span", _hoisted_3$20, toDisplayString(__props.cartCount > 99 ? "99+" : __props.cartCount), 1)) : createCommentVNode("", true)]), _cache[5] || (_cache[5] = createBaseVNode("span", null, "Корзина", -1))], 2),
				createBaseVNode("button", {
					type: "button",
					class: normalizeClass(["bottom-nav-item", { active: __props.isAccountOpen || __props.isAuthOpen }]),
					onClick: handleAccountTap
				}, [createBaseVNode("span", _hoisted_4$20, [createVNode(unref(User), {
					size: 20,
					"stroke-width": 2.1
				}), __props.currentUser ? (openBlock(), createElementBlock("span", _hoisted_5$19)) : createCommentVNode("", true)]), createBaseVNode("span", null, toDisplayString(__props.currentUser ? "Кабинет" : "Войти"), 1)], 2)
			]);
		};
	}
}, [["__scopeId", "data-v-7b08f2e4"]]);
// src/components/OrderSuccessModal.vue
var _hoisted_1$19 = {
	class: "success-modal",
	role: "dialog",
	"aria-modal": "true"
};
var _hoisted_2$19 = { class: "success-icon" };
var _hoisted_3$19 = { class: "success-title" };
var _hoisted_4$19 = { class: "success-main-msg" };
var _hoisted_5$18 = { class: "success-sub-msg" };
var OrderSuccessModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "OrderSuccessModal",
	props: { info: {
		type: Object,
		default: null
	} },
	emits: ["close"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const backdrop = useBackdropClose(() => emit("close"));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(Transition, { name: "fade" }, {
				default: withCtx(() => [__props.info ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: "success-backdrop",
					onMousedown: _cache[1] || (_cache[1] = withModifiers((...args) => unref(backdrop).onBackdropMouseDown && unref(backdrop).onBackdropMouseDown(...args), ["self"])),
					onMouseup: _cache[2] || (_cache[2] = withModifiers((...args) => unref(backdrop).onBackdropMouseUp && unref(backdrop).onBackdropMouseUp(...args), ["self"]))
				}, [createBaseVNode("div", _hoisted_1$19, [
					createBaseVNode("div", _hoisted_2$19, [createVNode(unref(CircleCheck), {
						size: 48,
						color: "#16a34a",
						"stroke-width": 2
					})]),
					createBaseVNode("h3", _hoisted_3$19, toDisplayString(__props.info.title), 1),
					createBaseVNode("p", _hoisted_4$19, toDisplayString(__props.info.message), 1),
					createBaseVNode("p", _hoisted_5$18, toDisplayString(__props.info.subtext), 1),
					createBaseVNode("button", {
						type: "button",
						class: "btn-success-ok",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
					}, " Понятно ")
				])], 32)) : createCommentVNode("", true)]),
				_: 1
			});
		};
	}
}, [["__scopeId", "data-v-4395324d"]]);
// src/views/AboutView.vue
var _hoisted_1$18 = { class: "info-page" };
var _hoisted_2$18 = { class: "info-container" };
var _hoisted_3$18 = { class: "page-hero" };
var _hoisted_4$18 = { class: "hero-badge" };
var _hoisted_5$17 = { class: "hero-btns" };
var _hoisted_6$17 = { class: "tips-banner" };
var _hoisted_7$17 = { class: "tips-icon" };
var _hoisted_8$17 = { class: "details-split" };
var _hoisted_9$16 = { class: "detail-box dark" };
var _hoisted_10$15 = { class: "detail-list" };
var _hoisted_11$15 = { class: "detail-row" };
var _hoisted_12$12 = { class: "detail-row" };
var _hoisted_13$10 = { class: "detail-row" };
var AboutView_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AboutView",
	emits: [
		"go-catalog",
		"go-cooperation",
		"open-auth"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$18, [createBaseVNode("div", _hoisted_2$18, [
				createBaseVNode("section", _hoisted_3$18, [
					createBaseVNode("div", _hoisted_4$18, [createVNode(unref(Building2), { size: 15 }), _cache[2] || (_cache[2] = createBaseVNode("span", null, "О компании ООО «Сандринтайм»", -1))]),
					_cache[5] || (_cache[5] = createBaseVNode("h1", { class: "page-title" }, " Большой выбор часов, калькуляторов и фоторамок по доступным ценам ", -1)),
					_cache[6] || (_cache[6] = createBaseVNode("div", { class: "hero-story" }, [createBaseVNode("p", null, [
						createTextVNode(" Команда "),
						createBaseVNode("strong", null, "«СандринТайм» (ООО «Сандринтайм»)"),
						createTextVNode(" много лет занимается оптовыми и розничными продажами всех видов часов (наручных, настенных, настольных, электронных и будильников), а также калькуляторов, фоторамок и интерьерной электроники в Беларуси. За это время мы хорошо изучили рынок и пожелания покупателей, поэтому предлагаем только самые популярные и востребованные модели по доступным ценам. ")
					]), createBaseVNode("p", null, " Часы — предмет многофункциональный и практичный: в ритме современной жизни настенные и настольные модели экономят пространство и украшают интерьер — от кухни и гостиной до офиса и торгового зала. Мы внимательно следим за качеством продукции, работаем только с проверенными поставщиками и прилагаем ко всему товару все требуемые законодательством Республики Беларусь документы. ")], -1)),
					createBaseVNode("div", _hoisted_5$17, [createBaseVNode("button", {
						type: "button",
						class: "btn-primary",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("go-catalog"))
					}, [_cache[3] || (_cache[3] = createBaseVNode("span", null, "Перейти в каталог", -1)), createVNode(unref(ArrowRight), { size: 18 })]), createBaseVNode("button", {
						type: "button",
						class: "btn-secondary",
						onClick: _cache[1] || (_cache[1] = ($event) => emit("go-cooperation"))
					}, [createVNode(unref(Handshake), { size: 18 }), _cache[4] || (_cache[4] = createBaseVNode("span", null, "Условия сотрудничества", -1))])])
				]),
				_cache[14] || (_cache[14] = createStaticVNode("<section class=\"section-white\" data-v-b00a5302><div class=\"section-head\" data-v-b00a5302><span class=\"eyebrow\" data-v-b00a5302>Почему выбирают нас</span><h2 data-v-b00a5302>Преимущества работы с компанией «СандринТайм»</h2><p class=\"section-sub\" data-v-b00a5302> Мы одинаково внимательно работаем как с розничными покупателями, так и с юридическими лицами и индивидуальными предпринимателями: </p></div><div class=\"advantages-grid\" data-v-b00a5302><article class=\"adv-card\" data-v-b00a5302><span class=\"adv-num\" data-v-b00a5302>01</span><div data-v-b00a5302><h3 data-v-b00a5302>Собственная торговая точка</h3><p data-v-b00a5302> - </p></div></article><article class=\"adv-card\" data-v-b00a5302><span class=\"adv-num\" data-v-b00a5302>02</span><div data-v-b00a5302><h3 data-v-b00a5302>Удобное оформление заказа</h3><p data-v-b00a5302>Оформить заказ на сайте можно в любое удобное время, а также сформировать заявку по телефону или непосредственно на торговой точке.</p></div></article><article class=\"adv-card\" data-v-b00a5302><span class=\"adv-num\" data-v-b00a5302>03</span><div data-v-b00a5302><h3 data-v-b00a5302>Широкий ассортимент и резерв</h3><p data-v-b00a5302>Постоянное наличие популярных моделей на складе и возможность оперативного резервирования товара под ваш заказ.</p></div></article><article class=\"adv-card\" data-v-b00a5302><span class=\"adv-num\" data-v-b00a5302>04</span><div data-v-b00a5302><h3 data-v-b00a5302>Доставка розничных заказов по РБ</h3><p data-v-b00a5302>Отправка почтой (наложенным платежом при заказе от 30 руб.), транспортной компанией по тарифам перевозчика или самовывоз в г. Минске.</p></div></article><article class=\"adv-card\" data-v-b00a5302><span class=\"adv-num\" data-v-b00a5302>05</span><div data-v-b00a5302><h3 data-v-b00a5302>Индивидуальная логистика для опта</h3><p data-v-b00a5302>Условия, сроки и способ доставки оптовых заказов по регионам Республики Беларусь индивидуально оговариваются с менеджером; также доступен самовывоз в г. Минске.</p></div></article><article class=\"adv-card\" data-v-b00a5302><span class=\"adv-num\" data-v-b00a5302>06</span><div data-v-b00a5302><h3 data-v-b00a5302>Прозрачная оплата</h3><p data-v-b00a5302>Оплата производится наличным или безналичным путём по 100% предоплате с оформлением всех отгрузочных документов.</p></div></article><article class=\"adv-card adv-card-wide\" data-v-b00a5302><span class=\"adv-num\" data-v-b00a5302>07</span><div data-v-b00a5302><h3 data-v-b00a5302>Работа с юрлицами, ИП и индивидуальный подход</h3><p data-v-b00a5302> Помогаем сформировать оптимальную товарную матрицу под запросы ваших покупателей. Отличительная особенность нашей компании — внимательный подход к каждому клиенту, чтобы вы остались довольны приобретённым товаром и качеством обслуживания. </p></div></article></div></section>", 1)),
				createBaseVNode("section", _hoisted_6$17, [createBaseVNode("div", _hoisted_7$17, [createVNode(unref(Info), {
					size: 24,
					color: "#0284c7"
				})]), _cache[7] || (_cache[7] = createBaseVNode("div", { class: "tips-body" }, [createBaseVNode("h3", null, "Полезная информация при выборе товаров на сайте"), createBaseVNode("p", null, " На сайте в открытом доступе указана актуальная розничная цена каждой модели. Для удобного подбора используйте переключатель наличия в каталоге («Все товары» или «В наличии»). Оптовые цены становятся доступны в каталоге автоматически после регистрации и подтверждения УНП или по запросу у менеджера. Стоимость доставки не включена в цену товара и рассчитывается отдельно в зависимости от выбранного способа получения. ")], -1))]),
				createBaseVNode("section", _hoisted_8$17, [createBaseVNode("div", _hoisted_9$16, [
					_cache[11] || (_cache[11] = createBaseVNode("span", { class: "eyebrow light" }, "Контакты и шоурум", -1)),
					_cache[12] || (_cache[12] = createBaseVNode("h2", null, "Торговая точка (самовывоз) и отдел продаж", -1)),
					createBaseVNode("div", _hoisted_10$15, [
						createBaseVNode("div", _hoisted_11$15, [createVNode(unref(MapPin), {
							size: 18,
							class: "row-ico"
						}), _cache[8] || (_cache[8] = createBaseVNode("div", null, [createBaseVNode("strong", null, "Торговый павильон (самовывоз):"), createBaseVNode("p", null, " - ")], -1))]),
						createBaseVNode("div", _hoisted_12$12, [createVNode(unref(Phone), {
							size: 18,
							class: "row-ico"
						}), _cache[9] || (_cache[9] = createBaseVNode("div", null, [createBaseVNode("strong", null, "Телефоны менеджеров:"), createBaseVNode("p", null, [
							createBaseVNode("a", { href: "tel:+375299891024" }, "+375 (29) 989-10-24"),
							createTextVNode(" — Александра"),
							createBaseVNode("br"),
							createBaseVNode("a", { href: "tel:+375292560961" }, "+375 (29) 256-09-61"),
							createTextVNode(" — Светлана ")
						])], -1))]),
						createBaseVNode("div", _hoisted_13$10, [createVNode(unref(Mail), {
							size: 18,
							class: "row-ico"
						}), _cache[10] || (_cache[10] = createBaseVNode("div", null, [createBaseVNode("strong", null, "Электронная почта:"), createBaseVNode("p", null, [createBaseVNode("a", { href: "mailto:sandrintime@mail.ru" }, "sandrintime@mail.ru")])], -1))])
					])
				]), _cache[13] || (_cache[13] = createStaticVNode("<div class=\"detail-box light\" data-v-b00a5302><span class=\"eyebrow\" data-v-b00a5302>Реквизиты организации</span><h2 data-v-b00a5302>Юридическая информация</h2><ul class=\"requisites-list\" data-v-b00a5302><li data-v-b00a5302><span data-v-b00a5302>Полное наименование:</span><strong data-v-b00a5302>Общество с ограниченной ответственностью «Сандринтайм»</strong></li><li data-v-b00a5302><span data-v-b00a5302>Сокращённое наименование:</span><strong data-v-b00a5302>ООО «Сандринтайм»</strong></li><li data-v-b00a5302><span data-v-b00a5302>УНП:</span><strong data-v-b00a5302>690876665</strong></li><li data-v-b00a5302><span data-v-b00a5302>Дата и орган регистрации:</span><strong data-v-b00a5302>03.11.2025, ИМНС по Логойскому району</strong></li><li data-v-b00a5302><span data-v-b00a5302>Юридический адрес:</span><strong data-v-b00a5302>223141, Республика Беларусь, Минская обл., Логойский р-н, г. Логойск, ул. Победы, д. 21, пом. 53</strong></li></ul></div>", 1))])
			])]);
		};
	}
}, [["__scopeId", "data-v-b00a5302"]]);
// src/views/CooperationView.vue
var _hoisted_1$17 = { class: "info-page" };
var _hoisted_2$17 = { class: "info-container" };
var _hoisted_3$17 = { class: "page-hero" };
var _hoisted_4$17 = { class: "hero-badge" };
var _hoisted_5$16 = { class: "hero-btns" };
var _hoisted_6$16 = { class: "section-white" };
var _hoisted_7$16 = { class: "offers-grid" };
var _hoisted_8$16 = { class: "offer-card" };
var _hoisted_9$15 = { class: "offer-icon blue" };
var _hoisted_10$14 = { class: "offer-card" };
var _hoisted_11$14 = { class: "offer-icon gold" };
var _hoisted_12$11 = { class: "offer-card" };
var _hoisted_13$9 = { class: "offer-icon blue" };
var _hoisted_14$8 = { class: "offer-card" };
var _hoisted_15$5 = { class: "offer-icon gold" };
var _hoisted_16$5 = { class: "conditions-grid" };
var _hoisted_17$5 = { class: "cond-card" };
var _hoisted_18$5 = { class: "cond-head" };
var _hoisted_19$4 = { class: "cond-icon blue" };
var _hoisted_20$4 = { class: "cond-list" };
var _hoisted_21$4 = { class: "cond-card" };
var _hoisted_22$4 = { class: "cond-head" };
var _hoisted_23$4 = { class: "cond-icon gold" };
var _hoisted_24$4 = { class: "cond-list" };
var _hoisted_25$4 = { class: "qc-section" };
var _hoisted_26$4 = { class: "qc-header" };
var _hoisted_27$4 = { class: "qc-badge" };
var _hoisted_28$4 = { class: "qc-alert-title" };
var _hoisted_29$4 = { class: "b2b-cta" };
var _hoisted_30$4 = { class: "b2b-phones" };
var _hoisted_31$4 = {
	href: "tel:+375299891024",
	class: "phone-pill"
};
var _hoisted_32$4 = {
	href: "tel:+375292560961",
	class: "phone-pill"
};
var CooperationView_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "CooperationView",
	props: { currentUser: {
		type: Object,
		default: null
	} },
	emits: [
		"open-auth",
		"open-account",
		"go-catalog"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$17, [createBaseVNode("div", _hoisted_2$17, [
				createBaseVNode("section", _hoisted_3$17, [
					createBaseVNode("div", _hoisted_4$17, [createVNode(unref(Building2), { size: 15 }), _cache[3] || (_cache[3] = createBaseVNode("span", null, "Опт и розница • Часы оптом в Беларуси • ООО «Сандринтайм»", -1))]),
					_cache[7] || (_cache[7] = createBaseVNode("h1", { class: "page-title" }, " Часы оптом в Беларуси — условия сотрудничества для юрлиц, ИП и розницы ", -1)),
					_cache[8] || (_cache[8] = createBaseVNode("p", { class: "page-lead" }, " ООО «Сандринтайм» — поставщик наручных, настенных, настольных часов и будильников оптом и в розницу в Республике Беларусь. Оптовые цены в BYN, работа с юридическими лицами и ИП по УНП, прайс-лист в Excel, доставка по всей РБ. ", -1)),
					createBaseVNode("div", _hoisted_5$16, [!__props.currentUser ? (openBlock(), createElementBlock("button", {
						key: 0,
						type: "button",
						class: "btn-primary",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("open-auth", "register"))
					}, [createVNode(unref(Building2), { size: 18 }), _cache[4] || (_cache[4] = createBaseVNode("span", null, "Регистрация юрлица / ИП по УНП", -1))])) : (openBlock(), createElementBlock("button", {
						key: 1,
						type: "button",
						class: "btn-primary",
						onClick: _cache[1] || (_cache[1] = ($event) => emit("open-account"))
					}, [createVNode(unref(User), { size: 18 }), _cache[5] || (_cache[5] = createBaseVNode("span", null, "Перейти в личный кабинет", -1))])), createBaseVNode("a", {
						href: "/catalog",
						class: "btn-secondary",
						onClick: _cache[2] || (_cache[2] = withModifiers(($event) => emit("go-catalog"), ["prevent"]))
					}, [_cache[6] || (_cache[6] = createBaseVNode("span", null, "Открыть каталог часов", -1)), createVNode(unref(ArrowRight), { size: 18 })])])
				]),
				createBaseVNode("section", _hoisted_6$16, [_cache[17] || (_cache[17] = createBaseVNode("div", { class: "section-head" }, [createBaseVNode("span", { class: "eyebrow" }, "Преимущества для бизнеса"), createBaseVNode("h2", null, "Что мы предлагаем оптовым покупателям часов")], -1)), createBaseVNode("div", _hoisted_7$16, [
					createBaseVNode("div", _hoisted_8$16, [
						createBaseVNode("div", _hoisted_9$15, [createVNode(unref(Sparkles), {
							size: 20,
							color: "#0284c7"
						})]),
						_cache[9] || (_cache[9] = createBaseVNode("h3", null, "Широкий ассортимент", -1)),
						_cache[10] || (_cache[10] = createBaseVNode("p", null, "Постоянное наличие популярных моделей наручных, настенных и настольных часов, а также будильников на складе в Беларуси.", -1))
					]),
					createBaseVNode("div", _hoisted_10$14, [
						createBaseVNode("div", _hoisted_11$14, [createVNode(unref(Building2), {
							size: 20,
							color: "#d97706"
						})]),
						_cache[11] || (_cache[11] = createBaseVNode("h3", null, "Гибкие условия и резерв", -1)),
						_cache[12] || (_cache[12] = createBaseVNode("p", null, "Специальные оптовые цены в личном кабинете, выгрузка актуального прайса в Excel (.xlsx) и возможность резервирования товара на складе.", -1))
					]),
					createBaseVNode("div", _hoisted_12$11, [
						createBaseVNode("div", _hoisted_13$9, [createVNode(unref(Truck), {
							size: 20,
							color: "#0284c7"
						})]),
						_cache[13] || (_cache[13] = createBaseVNode("h3", null, "Логистика по Беларуси", -1)),
						_cache[14] || (_cache[14] = createBaseVNode("p", null, "Способ, сроки и условия доставки оптовых партий в любой регион Беларуси согласовываются с менеджером. Доставка через Европочту и транспортные компании.", -1))
					]),
					createBaseVNode("div", _hoisted_14$8, [
						createBaseVNode("div", _hoisted_15$5, [createVNode(unref(CreditCard), {
							size: 20,
							color: "#d97706"
						})]),
						_cache[15] || (_cache[15] = createBaseVNode("h3", null, "Надёжность и документы", -1)),
						_cache[16] || (_cache[16] = createBaseVNode("p", null, "Работаем по договору с юрлицами и ИП по УНП, предоставляем требуемые законодательством РБ документы. Оплата наличным или безналичным путём по 100% предоплате.", -1))
					])
				])]),
				_cache[35] || (_cache[35] = createStaticVNode("<section class=\"section-white\" data-v-2cc400c8><div class=\"section-head\" data-v-2cc400c8><span class=\"eyebrow\" data-v-2cc400c8>Пошаговый старт</span><h2 data-v-2cc400c8>Как купить часы оптом в Беларуси</h2></div><div class=\"steps-grid\" data-v-2cc400c8><div class=\"step-card\" data-v-2cc400c8><span class=\"step-num\" data-v-2cc400c8>01</span><h3 data-v-2cc400c8>Заявка или регистрация</h3><p data-v-2cc400c8>Зарегистрируйтесь на сайте с указанием УНП или свяжитесь с нашими менеджерами по телефону.</p></div><div class=\"step-card\" data-v-2cc400c8><span class=\"step-num\" data-v-2cc400c8>02</span><h3 data-v-2cc400c8>Подтверждение статуса</h3><p data-v-2cc400c8>Менеджер проверит реквизиты, обсудит с вами условия работы и откроет доступ к оптовому прайсу.</p></div><div class=\"step-card\" data-v-2cc400c8><span class=\"step-num\" data-v-2cc400c8>03</span><h3 data-v-2cc400c8>Формирование заказа</h3><p data-v-2cc400c8>Соберите заказ через корзину на сайте с учётом минимальных оптовых партий или передайте заявку менеджеру.</p></div><div class=\"step-card\" data-v-2cc400c8><span class=\"step-num\" data-v-2cc400c8>04</span><h3 data-v-2cc400c8>Оплата и отгрузка</h3><p data-v-2cc400c8>После 100% предоплаты (наличный или безналичный расчёт) комплектуем партию и передаём в доставку.</p></div></div></section>", 1)),
				createBaseVNode("section", _hoisted_16$5, [createBaseVNode("article", _hoisted_17$5, [createBaseVNode("div", _hoisted_18$5, [createBaseVNode("div", _hoisted_19$4, [createVNode(unref(Truck), {
					size: 22,
					color: "#0284c7"
				})]), _cache[18] || (_cache[18] = createBaseVNode("h3", null, "Условия доставки по Беларуси", -1))]), createBaseVNode("ul", _hoisted_20$4, [
					createBaseVNode("li", null, [createVNode(unref(CircleCheck), {
						size: 16,
						class: "chk"
					}), _cache[19] || (_cache[19] = createBaseVNode("span", null, [createBaseVNode("strong", null, "Оптовым клиентам по РБ:"), createTextVNode(" способ, стоимость и сроки доставки оптовых заказов в регионы согласовываются с менеджером при подтверждении заявки.")], -1))]),
					createBaseVNode("li", null, [createVNode(unref(CircleCheck), {
						size: 16,
						class: "chk"
					}), _cache[20] || (_cache[20] = createBaseVNode("span", null, [
						createBaseVNode("strong", null, "Почтовая отправка (Европочта / Белпочта):"),
						createTextVNode(" отправка наложенным платежом по РБ при сумме заказа от "),
						createBaseVNode("strong", null, "30 руб.")
					], -1))]),
					createBaseVNode("li", null, [createVNode(unref(CircleCheck), {
						size: 16,
						class: "chk"
					}), _cache[21] || (_cache[21] = createBaseVNode("span", null, [createBaseVNode("strong", null, "Транспортные компании:"), createTextVNode(" отправка по тарифам выбранного перевозчика.")], -1))]),
					createBaseVNode("li", null, [createVNode(unref(CircleCheck), {
						size: 16,
						class: "chk"
					}), _cache[22] || (_cache[22] = createBaseVNode("span", null, [createBaseVNode("strong", null, "Получение партии:"), createTextVNode(" способ и адрес отгрузки согласовываются с менеджером при подтверждении заказа.")], -1))])
				])]), createBaseVNode("article", _hoisted_21$4, [createBaseVNode("div", _hoisted_22$4, [createBaseVNode("div", _hoisted_23$4, [createVNode(unref(CreditCard), {
					size: 22,
					color: "#d97706"
				})]), _cache[23] || (_cache[23] = createBaseVNode("h3", null, "Оплата и оформление", -1))]), createBaseVNode("ul", _hoisted_24$4, [
					createBaseVNode("li", null, [createVNode(unref(CircleCheck), {
						size: 16,
						class: "chk"
					}), _cache[24] || (_cache[24] = createBaseVNode("span", null, [
						createBaseVNode("strong", null, "Порядок оплаты:"),
						createTextVNode(" оплата производится наличным или безналичным путём по "),
						createBaseVNode("strong", null, "100% предоплате"),
						createTextVNode(".")
					], -1))]),
					createBaseVNode("li", null, [createVNode(unref(CircleCheck), {
						size: 16,
						class: "chk"
					}), _cache[25] || (_cache[25] = createBaseVNode("span", null, [createBaseVNode("strong", null, "Документы для бизнеса:"), createTextVNode(" работаем по договору и предоставляем полный пакет сопроводительных документов (ТН / ТТН, сертификаты/декларации при необходимости).")], -1))]),
					createBaseVNode("li", null, [createVNode(unref(CircleCheck), {
						size: 16,
						class: "chk"
					}), _cache[26] || (_cache[26] = createBaseVNode("span", null, [createBaseVNode("strong", null, "Удобный контроль сметы:"), createTextVNode(" корзину или оформленный заказ можно в один клик выгрузить в таблицу Excel (.xlsx).")], -1))])
				])])]),
				createBaseVNode("section", _hoisted_25$4, [
					createBaseVNode("div", _hoisted_26$4, [
						createBaseVNode("div", _hoisted_27$4, [createVNode(unref(PackageCheck), { size: 18 }), _cache[27] || (_cache[27] = createBaseVNode("span", null, "Регламент качества и приёмки", -1))]),
						_cache[28] || (_cache[28] = createBaseVNode("h2", null, "Проверка товара для оптовых покупателей", -1)),
						_cache[29] || (_cache[29] = createBaseVNode("p", null, " Мы заботимся о качестве каждой партии, поэтому весь товар проходит обязательную проверку на наличие брака перед отправкой. Вы получаете продукцию, соответствующую заявленному ассортименту и надлежащего качества. ", -1))
					]),
					createBaseVNode("div", _hoisted_28$4, [createVNode(unref(ShieldAlert), {
						size: 18,
						color: "#f59e0b"
					}), _cache[30] || (_cache[30] = createBaseVNode("span", null, "Важно: порядок приёмки и ответственность", -1))]),
					_cache[31] || (_cache[31] = createStaticVNode("<div class=\"qc-rules-grid\" data-v-2cc400c8><div class=\"qc-rule-card\" data-v-2cc400c8><span class=\"qc-rule-num\" data-v-2cc400c8>1</span><h3 data-v-2cc400c8>Срок проверки — 3 календарных дня</h3><p data-v-2cc400c8> После получения заказа у вас есть <strong data-v-2cc400c8>3 (три) календарных дня</strong>, чтобы проверить количество, целостность упаковки и внешний вид товара, а также убедиться в отсутствии брака. </p></div><div class=\"qc-rule-card\" data-v-2cc400c8><span class=\"qc-rule-num\" data-v-2cc400c8>2</span><h3 data-v-2cc400c8>Переход ответственности</h3><p data-v-2cc400c8> По истечении этого срока (или после продажи товара конечному потребителю) дальнейшие обязательства по качеству, комплектности и претензиям переходят к вам как к оптовому покупателю. </p></div><div class=\"qc-rule-card\" data-v-2cc400c8><span class=\"qc-rule-num\" data-v-2cc400c8>3</span><h3 data-v-2cc400c8>Ограниченный тираж партий</h3><p data-v-2cc400c8> Количество товара в партиях ограничено, поэтому мы рекомендуем проводить проверку своевременно, чтобы иметь возможность оперативно заменить выявленный брак из имеющегося резерва. </p></div></div>", 1))
				]),
				_cache[36] || (_cache[36] = createStaticVNode("<section class=\"section-white faq-section\" data-v-2cc400c8><div class=\"section-head\" data-v-2cc400c8><span class=\"eyebrow\" data-v-2cc400c8>Частые вопросы об опте</span><h2 data-v-2cc400c8>Часы оптом в Беларуси: частые вопросы</h2></div><div class=\"faq-list\" data-v-2cc400c8><details class=\"faq-item\" data-v-2cc400c8><summary data-v-2cc400c8>Как купить часы оптом в Беларуси?</summary><p data-v-2cc400c8> Зарегистрируйтесь на сайте с указанием УНП или свяжитесь с менеджером по телефону, подтвердите оптовый статус и получите доступ к оптовым ценам в личном кабинете. После этого сформируйте заказ и согласуйте отгрузку. </p></details><details class=\"faq-item\" data-v-2cc400c8><summary data-v-2cc400c8>Какая минимальная оптовая партия часов?</summary><p data-v-2cc400c8> Минимальная оптовая партия указана в карточке каждой модели (параметр «Мин. оптовая партия»). Для оптовых покупателей действуют отдельные оптовые цены в BYN. </p></details><details class=\"faq-item\" data-v-2cc400c8><summary data-v-2cc400c8>Работаете ли вы с юрлицами и ИП по договору?</summary><p data-v-2cc400c8> Да, ООО «Сандринтайм» работает с юридическими лицами и индивидуальными предпринимателями по УНП. Предоставляем договор и сопроводительные документы (ТН/ТТН), оплата по 100% предоплате наличным или безналичным путём. </p></details><details class=\"faq-item\" data-v-2cc400c8><summary data-v-2cc400c8>Как получить оптовый прайс-лист на часы?</summary><p data-v-2cc400c8> В личном кабинете оптового покупателя доступны оптовые цены и выгрузка актуального прайс-листа в Excel (.xlsx). Также прайс можно запросить у менеджера по телефону или email. </p></details></div></section>", 1)),
				createBaseVNode("section", _hoisted_29$4, [_cache[34] || (_cache[34] = createBaseVNode("div", { class: "b2b-cta-info" }, [createBaseVNode("h2", null, "Готовы обсудить оптовую закупку часов или сформировать первый заказ?"), createBaseVNode("p", null, " Свяжитесь с нашими менеджерами по телефону или оставьте заявку на сайте — поможем подобрать ассортимент и оформить отгрузку по Беларуси. ")], -1)), createBaseVNode("div", _hoisted_30$4, [createBaseVNode("a", _hoisted_31$4, [createVNode(unref(PhoneCall), { size: 16 }), _cache[32] || (_cache[32] = createBaseVNode("span", null, "+375 (29) 989-10-24 (Александра)", -1))]), createBaseVNode("a", _hoisted_32$4, [createVNode(unref(PhoneCall), { size: 16 }), _cache[33] || (_cache[33] = createBaseVNode("span", null, "+375 (29) 256-09-61 (Светлана)", -1))])])])
			])]);
		};
	}
}, [["__scopeId", "data-v-2cc400c8"]]);
// src/views/PrivacyPolicyView.vue
var _hoisted_1$16 = { class: "info-page privacy-page" };
var _hoisted_2$16 = { class: "privacy-card" };
var _hoisted_3$16 = { class: "privacy-top-nav" };
var _hoisted_4$16 = {
	key: 0,
	class: "updated-badge"
};
var _hoisted_5$15 = { class: "privacy-header" };
var _hoisted_6$15 = { class: "header-icon" };
var _hoisted_7$15 = { class: "privacy-title" };
var _hoisted_8$15 = {
	key: 0,
	class: "privacy-state"
};
var _hoisted_9$14 = {
	key: 1,
	class: "privacy-state error"
};
var _hoisted_10$13 = {
	key: 2,
	class: "privacy-state empty"
};
var _hoisted_11$13 = ["innerHTML"];
var PrivacyPolicyView_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "PrivacyPolicyView",
	emits: ["go-catalog", "go-home"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		api.getDocument("privacy");
		const isLoading = /* @__PURE__ */ ref(true);
		const title = /* @__PURE__ */ ref("Политика в отношении обработки персональных данных");
		const contentHtml = /* @__PURE__ */ ref("");
		const updatedAt = /* @__PURE__ */ ref(null);
		const loadError = /* @__PURE__ */ ref("");
		const formatUpdatedDate = (isoStr) => {
			if (!isoStr) return "";
			const d = new Date(isoStr);
			if (Number.isNaN(d.getTime())) return "";
			return d.toLocaleDateString("ru-RU", {
				day: "2-digit",
				month: "2-digit",
				year: "numeric"
			});
		};
		const fetchPrivacyPolicy = async () => {
			isLoading.value = true;
			loadError.value = "";
			try {
				const data = await api.getDocument("privacy");
				if (data?.title) title.value = data.title;
				contentHtml.value = data?.contentHtml || "";
				updatedAt.value = data?.updatedAt || null;
			} catch (err) {
				loadError.value = err.message || "Ошибка при загрузке документа";
			} finally {
				isLoading.value = false;
			}
		};
		onMounted(() => {
			fetchPrivacyPolicy();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", _hoisted_1$16, [createBaseVNode("div", _hoisted_2$16, [
				createBaseVNode("div", _hoisted_3$16, [createBaseVNode("button", {
					type: "button",
					class: "btn-back",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("go-catalog"))
				}, [createVNode(unref(ArrowLeft), { size: 16 }), _cache[1] || (_cache[1] = createBaseVNode("span", null, "Вернуться в каталог", -1))]), updatedAt.value ? (openBlock(), createElementBlock("div", _hoisted_4$16, [createVNode(unref(Calendar), { size: 14 }), createBaseVNode("span", null, "Редакция от " + toDisplayString(formatUpdatedDate(updatedAt.value)), 1)])) : createCommentVNode("", true)]),
				createBaseVNode("header", _hoisted_5$15, [createBaseVNode("div", _hoisted_6$15, [createVNode(unref(ShieldCheck), {
					size: 28,
					color: "#0284c7"
				})]), createBaseVNode("div", null, [_cache[2] || (_cache[2] = createBaseVNode("span", { class: "legal-tag" }, "Закон Республики Беларусь № 99-З", -1)), createBaseVNode("h1", _hoisted_7$15, toDisplayString(title.value), 1)])]),
				isLoading.value ? (openBlock(), createElementBlock("div", _hoisted_8$15, " Загрузка документа... ")) : loadError.value ? (openBlock(), createElementBlock("div", _hoisted_9$14, toDisplayString(loadError.value), 1)) : !contentHtml.value ? (openBlock(), createElementBlock("div", _hoisted_10$13, [createVNode(unref(FileText), {
					size: 36,
					color: "#94a3b8"
				}), _cache[3] || (_cache[3] = createBaseVNode("p", null, "Текст политики в отношении обработки персональных данных находится на этапе публикации.", -1))])) : (openBlock(), createElementBlock("article", {
					key: 3,
					class: "privacy-content",
					innerHTML: contentHtml.value
				}, null, 8, _hoisted_11$13))
			])]);
		};
	}
}, [["__scopeId", "data-v-6e969f85"]]);
// src/components/admin/AdminHub.vue
var _hoisted_1$15 = { class: "admin-hub" };
var _hoisted_2$15 = { class: "hub-kpi-row" };
var _hoisted_3$15 = { class: "kpi-val" };
var _hoisted_4$15 = { class: "kpi-val" };
var _hoisted_5$14 = { class: "hub-sections-grid" };
var _hoisted_6$14 = ["onClick"];
var _hoisted_7$14 = { class: "hub-card-top" };
var _hoisted_8$14 = { class: "hub-card-group" };
var _hoisted_9$13 = { class: "hub-card-title" };
var _hoisted_10$12 = { class: "hub-card-desc" };
var _hoisted_11$12 = { class: "hub-card-foot" };
var _hoisted_12$10 = { class: "hub-meta" };
var _hoisted_13$8 = { class: "hub-future-card" };
var _hoisted_14$7 = { class: "future-icon" };
var AdminHub_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AdminHub",
	props: {
		wholesaleRequests: {
			type: Array,
			default: () => []
		},
		allOrders: {
			type: Array,
			default: () => []
		},
		allProducts: {
			type: Array,
			default: () => []
		},
		allCategories: {
			type: Array,
			default: () => []
		},
		ordersTotalCount: {
			type: Number,
			default: 0
		},
		archiveTotalCount: {
			type: Number,
			default: 0
		}
	},
	emits: ["navigate"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const pendingWholesaleCount = computed(() => {
			return props.wholesaleRequests.filter((u) => u.wholesaleStatus === "pending").length;
		});
		const outOfStockCount = computed(() => {
			return props.allProducts.filter((p) => (p.stock ?? 0) <= 0).length;
		});
		const adminSections = computed(() => [
			{
				id: "wholesale",
				group: "Продажи и клиенты",
				icon: markRaw(Building2),
				accent: "gold",
				title: "Заявки юрлиц (УНП)",
				description: "Проверка реквизитов компаний и ИП, одобрение и отключение оптового доступа.",
				badge: pendingWholesaleCount.value > 0 ? `${pendingWholesaleCount.value} новых` : "",
				badgeType: "urgent",
				meta: `Всего заявок: ${props.wholesaleRequests.length}`
			},
			{
				id: "orders",
				group: "Продажи и клиенты",
				icon: markRaw(Package),
				accent: "blue",
				title: "Управление заказами",
				description: "Обработка розничных и оптовых заказов, смена статусов, трек-коды Европочты и архив.",
				badge: props.allOrders.length > 0 ? `${props.allOrders.length} в работе` : "",
				badgeType: "info",
				meta: `Всего в выборке: ${props.ordersTotalCount || props.allOrders.length}`
			},
			{
				id: "products",
				group: "Каталог и склад",
				icon: markRaw(Watch),
				accent: "emerald",
				title: "Товары и остатки",
				description: "Добавление моделей, загрузка фото, быстрое редактирование розничных/оптовых цен и остатков.",
				badge: outOfStockCount.value > 0 ? `Нет на складе: ${outOfStockCount.value}` : "",
				badgeType: "warn",
				meta: `Позиций в базе: ${props.allProducts.length}`
			},
			{
				id: "categories",
				group: "Каталог и склад",
				icon: markRaw(FolderTree),
				accent: "purple",
				title: "Категории и подкатегории",
				description: "Настройка структуры меню каталога, иконок разделов, порядка сортировки и подразделов.",
				badge: "",
				badgeType: "neutral",
				meta: `Разделов: ${props.allCategories.length}`
			},
			{
				id: "archive",
				group: "Продажи и клиенты",
				icon: markRaw(Archive),
				accent: "slate",
				title: "Архив выполненных заявок",
				description: "История завершённых и отменённых заказов с возможностью просмотра и восстановления.",
				badge: "",
				badgeType: "neutral",
				meta: `В архиве: ${props.archiveTotalCount}`
			},
			{
				id: "backup",
				group: "Система и данные",
				icon: markRaw(FileArchive),
				accent: "indigo",
				title: "Резервное копирование",
				description: "Экспорт всего каталога, категорий и фотографий в единый .zip-архив и восстановление.",
				badge: "",
				badgeType: "neutral",
				meta: "Формат: .ZIP (БД + uploads)"
			},
			{
				id: "bulk",
				group: "Каталог и склад",
				icon: markRaw(FileSpreadsheet),
				accent: "emerald",
				title: "Массовые операции (Excel)",
				description: "Пакетное обновление цен, пополнение или замена остатков и создание новых карточек по шаблону.",
				badge: "Excel",
				badgeType: "info",
				meta: "Импорт / шаблон .XLSX"
			},
			{
				id: "privacy",
				group: "Система и данные",
				icon: markRaw(ShieldCheck),
				accent: "blue",
				title: "Политика конфиденциальности",
				description: "Загрузка .docx документа и редактирование текста политики обработки персональных данных (Закон № 99-З).",
				badge: ".DOCX",
				badgeType: "info",
				meta: "Страница: /privacy"
			}
		]);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$15, [createBaseVNode("div", _hoisted_2$15, [
				createBaseVNode("div", {
					class: "kpi-card",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("navigate", "wholesale"))
				}, [_cache[4] || (_cache[4] = createBaseVNode("span", { class: "kpi-label" }, "Ожидают проверки УНП", -1)), createBaseVNode("strong", { class: normalizeClass(["kpi-val", { alert: pendingWholesaleCount.value > 0 }]) }, toDisplayString(pendingWholesaleCount.value), 3)]),
				createBaseVNode("div", {
					class: "kpi-card",
					onClick: _cache[1] || (_cache[1] = ($event) => emit("navigate", "orders"))
				}, [_cache[5] || (_cache[5] = createBaseVNode("span", { class: "kpi-label" }, "Активных заказов", -1)), createBaseVNode("strong", _hoisted_3$15, toDisplayString(__props.allOrders.length), 1)]),
				createBaseVNode("div", {
					class: "kpi-card",
					onClick: _cache[2] || (_cache[2] = ($event) => emit("navigate", "products"))
				}, [_cache[6] || (_cache[6] = createBaseVNode("span", { class: "kpi-label" }, "Товаров в каталоге", -1)), createBaseVNode("strong", _hoisted_4$15, toDisplayString(__props.allProducts.length), 1)]),
				createBaseVNode("div", {
					class: "kpi-card",
					onClick: _cache[3] || (_cache[3] = ($event) => emit("navigate", "products"))
				}, [_cache[7] || (_cache[7] = createBaseVNode("span", { class: "kpi-label" }, "Закончились на складе", -1)), createBaseVNode("strong", { class: normalizeClass(["kpi-val", { warn: outOfStockCount.value > 0 }]) }, toDisplayString(outOfStockCount.value), 3)])
			]), createBaseVNode("div", _hoisted_5$14, [(openBlock(true), createElementBlock(Fragment, null, renderList(adminSections.value, (sec) => {
				return openBlock(), createElementBlock("button", {
					key: sec.id,
					type: "button",
					class: "hub-module-card",
					onClick: ($event) => emit("navigate", sec.id)
				}, [
					createBaseVNode("div", _hoisted_7$14, [createBaseVNode("div", { class: normalizeClass(["hub-icon-box", sec.accent]) }, [(openBlock(), createBlock(resolveDynamicComponent(sec.icon), {
						size: 24,
						"stroke-width": 2.1
					}))], 2), sec.badge ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: normalizeClass(["hub-badge", sec.badgeType])
					}, toDisplayString(sec.badge), 3)) : createCommentVNode("", true)]),
					createBaseVNode("div", _hoisted_8$14, toDisplayString(sec.group), 1),
					createBaseVNode("h2", _hoisted_9$13, toDisplayString(sec.title), 1),
					createBaseVNode("p", _hoisted_10$12, toDisplayString(sec.description), 1),
					createBaseVNode("div", _hoisted_11$12, [createBaseVNode("span", _hoisted_12$10, toDisplayString(sec.meta), 1), _cache[8] || (_cache[8] = createBaseVNode("span", { class: "hub-open-link" }, "Открыть раздел →", -1))])
				], 8, _hoisted_6$14);
			}), 128)), createBaseVNode("div", _hoisted_13$8, [
				createBaseVNode("div", _hoisted_14$7, [createVNode(unref(Rocket), {
					size: 28,
					color: "#475569"
				})]),
				_cache[9] || (_cache[9] = createBaseVNode("h3", null, "Новые модули в разработке", -1)),
				_cache[10] || (_cache[10] = createBaseVNode("p", null, " Сюда легко подключатся аналитика продаж, промокоды, выгрузка отчётов, управление пользователями и интеграция со складом. ", -1))
			])])]);
		};
	}
}, [["__scopeId", "data-v-593291c8"]]);
// src/components/admin/AdminWholesaleTab.vue
var _hoisted_1$14 = { class: "tab-content" };
var _hoisted_2$14 = {
	key: 0,
	class: "empty-box"
};
var _hoisted_3$14 = {
	class: "order-top-filters",
	style: { "margin-bottom": "14px" }
};
var _hoisted_4$14 = { class: "role-segment-group" };
var _hoisted_5$13 = {
	key: 0,
	class: "filter-pill-count",
	style: { "margin-left": "4px" }
};
var _hoisted_6$13 = {
	key: 0,
	class: "empty-box"
};
var _hoisted_7$13 = {
	key: 1,
	class: "cards-grid"
};
var _hoisted_8$13 = { class: "card-header" };
var _hoisted_9$12 = { class: "company-title" };
var _hoisted_10$11 = { class: "unp-tag" };
var _hoisted_11$11 = {
	key: 0,
	class: "status-pill pending"
};
var _hoisted_12$9 = {
	key: 1,
	class: "status-pill rejected"
};
var _hoisted_13$7 = { class: "card-details" };
var _hoisted_14$6 = { key: 0 };
var _hoisted_15$4 = { class: "card-actions" };
var _hoisted_16$4 = ["onClick"];
var _hoisted_17$4 = ["onClick"];
var _hoisted_18$4 = {
	key: 0,
	class: "newsletter-panel"
};
var _hoisted_19$3 = { class: "newsletter-head" };
var _hoisted_20$3 = { class: "newsletter-sub" };
var _hoisted_21$3 = { class: "newsletter-fields" };
var _hoisted_22$3 = {
	class: "control-group",
	style: { "width": "100%" }
};
var _hoisted_23$3 = {
	class: "control-group",
	style: { "width": "100%" }
};
var _hoisted_24$3 = { class: "attachment-selector" };
var _hoisted_25$3 = { class: "attachment-modes" };
var _hoisted_26$3 = {
	key: 0,
	class: "custom-file-box"
};
var _hoisted_27$3 = {
	key: 0,
	class: "selected-file-chip"
};
var _hoisted_28$3 = { class: "file-size-hint" };
var _hoisted_29$3 = { style: {
	"display": "flex",
	"justify-content": "flex-end",
	"gap": "10px"
} };
var _hoisted_30$3 = ["disabled"];
var _hoisted_31$3 = {
	class: "order-top-filters",
	style: { "margin-bottom": "12px" }
};
var _hoisted_32$3 = { class: "order-search-wrap" };
var _hoisted_33$3 = {
	key: 0,
	class: "order-date"
};
var _hoisted_34$3 = {
	key: 1,
	class: "empty-box"
};
var _hoisted_35$3 = {
	key: 2,
	class: "table-responsive"
};
var _hoisted_36$3 = { class: "wholesale-table" };
var _hoisted_37$3 = { style: {
	"width": "36px",
	"text-align": "center"
} };
var _hoisted_38$2 = ["checked"];
var _hoisted_39$2 = { style: { "text-align": "center" } };
var _hoisted_40$2 = ["checked", "onChange"];
var _hoisted_41$2 = { class: "unp-code" };
var _hoisted_42$1 = { style: { "white-space": "nowrap" } };
var _hoisted_43$1 = ["href"];
var _hoisted_44$1 = { class: "addr-cell" };
var _hoisted_45$1 = { style: {
	"text-align": "right",
	"white-space": "nowrap"
} };
var _hoisted_46$1 = ["onClick"];
var AdminWholesaleTab_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AdminWholesaleTab",
	props: { requests: {
		type: Array,
		default: () => []
	} },
	emits: ["decision"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const activeSubtab = /* @__PURE__ */ ref("pending");
		const approvedSearch = /* @__PURE__ */ ref("");
		const pendingAndRejectedUsers = computed(() => props.requests.filter((u) => u.wholesaleStatus !== "approved"));
		const pendingCount = computed(() => props.requests.filter((u) => u.wholesaleStatus === "pending").length);
		const approvedUsers = computed(() => props.requests.filter((u) => u.wholesaleStatus === "approved"));
		const filteredApprovedUsers = computed(() => {
			const q = approvedSearch.value.trim().toLowerCase();
			if (!q) return approvedUsers.value;
			return approvedUsers.value.filter((u) => (u.companyName || "").toLowerCase().includes(q) || (u.unp || "").toLowerCase().includes(q) || (u.fullName || "").toLowerCase().includes(q) || (u.email || "").toLowerCase().includes(q) || (u.phone || "").toLowerCase().includes(q));
		});
		watch(() => props.requests, (list) => {
			if (!list.some((u) => u.wholesaleStatus === "pending") && list.some((u) => u.wholesaleStatus === "approved")) activeSubtab.value = "approved";
		}, { immediate: true });
		const selectedUserIds = /* @__PURE__ */ ref(/* @__PURE__ */ new Set());
		const isUserSelected = (id) => selectedUserIds.value.has(id);
		const toggleUserSelect = (id) => {
			const next = new Set(selectedUserIds.value);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			selectedUserIds.value = next;
		};
		const allVisibleSelected = computed(() => {
			if (filteredApprovedUsers.value.length === 0) return false;
			return filteredApprovedUsers.value.every((u) => selectedUserIds.value.has(u.id));
		});
		const toggleSelectAllVisible = () => {
			const next = new Set(selectedUserIds.value);
			if (allVisibleSelected.value) filteredApprovedUsers.value.forEach((u) => next.delete(u.id));
			else filteredApprovedUsers.value.forEach((u) => next.add(u.id));
			selectedUserIds.value = next;
		};
		const isNewsletterOpen = /* @__PURE__ */ ref(false);
		const mailSubject = /* @__PURE__ */ ref("Новое поступление и актуальный прайс-лист — ООО «Сандринтайм»");
		const mailMessage = /* @__PURE__ */ ref("");
		const isSendingMail = /* @__PURE__ */ ref(false);
		const mailFeedback = /* @__PURE__ */ ref({
			type: "",
			text: ""
		});
		const attachmentMode = /* @__PURE__ */ ref("auto");
		const customExcelFile = /* @__PURE__ */ ref(null);
		const customFileInputRef = /* @__PURE__ */ ref(null);
		const onCustomFileChange = (event) => {
			const file = event.target.files?.[0] || null;
			if (!file) return;
			const lower = file.name.toLowerCase();
			if (!lower.endsWith(".xlsx") && !lower.endsWith(".xls")) {
				mailFeedback.value = {
					type: "error",
					text: "Выберите файл Excel в формате .xlsx или .xls"
				};
				event.target.value = "";
				return;
			}
			if (file.size > 10485760) {
				mailFeedback.value = {
					type: "error",
					text: "Размер файла не должен превышать 10 МБ"
				};
				event.target.value = "";
				return;
			}
			mailFeedback.value = {
				type: "",
				text: ""
			};
			customExcelFile.value = file;
		};
		const clearCustomFile = () => {
			customExcelFile.value = null;
			if (customFileInputRef.value) customFileInputRef.value.value = "";
		};
		const handleSendNewsletter = async () => {
			mailFeedback.value = {
				type: "",
				text: ""
			};
			if (!mailSubject.value.trim()) {
				mailFeedback.value = {
					type: "error",
					text: "Укажите тему письма"
				};
				return;
			}
			if (!mailMessage.value.trim()) {
				mailFeedback.value = {
					type: "error",
					text: "Введите текст рассылки"
				};
				return;
			}
			if (attachmentMode.value === "custom" && !customExcelFile.value) {
				mailFeedback.value = {
					type: "error",
					text: "Прикрепите свой файл Excel или выберите другой режим"
				};
				return;
			}
			const targetIds = selectedUserIds.value.size > 0 ? Array.from(selectedUserIds.value) : approvedUsers.value.map((u) => u.id);
			if (targetIds.length === 0) {
				mailFeedback.value = {
					type: "error",
					text: "Нет одобренных юрлиц для отправки"
				};
				return;
			}
			isSendingMail.value = true;
			try {
				let priceBlob = null;
				let priceFilename = "";
				if (attachmentMode.value === "auto") {
					const built = buildWholesalePriceBlob(await api.getProducts());
					priceBlob = built.blob;
					priceFilename = built.filename;
				} else if (attachmentMode.value === "custom" && customExcelFile.value) {
					priceBlob = customExcelFile.value;
					priceFilename = customExcelFile.value.name;
				}
				const res = await api.adminSendWholesaleNewsletter({
					subject: mailSubject.value.trim(),
					message: mailMessage.value.trim(),
					userIds: targetIds,
					priceBlob,
					priceFilename
				});
				mailFeedback.value = {
					type: "success",
					text: `Рассылка успешно запущена! Получателей: ${res.sentCount} чел.`
				};
				mailMessage.value = "";
				clearCustomFile();
			} catch (err) {
				mailFeedback.value = {
					type: "error",
					text: err.message || "Ошибка при отправке рассылки"
				};
			} finally {
				isSendingMail.value = false;
			}
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$14, [__props.requests.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_2$14, " Заявок на подключение оптового аккаунта пока нет. ")) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createBaseVNode("div", _hoisted_3$14, [createBaseVNode("div", _hoisted_4$14, [createBaseVNode("button", {
				type: "button",
				class: normalizeClass(["role-seg-btn", { active: activeSubtab.value === "pending" }]),
				onClick: _cache[0] || (_cache[0] = ($event) => activeSubtab.value = "pending")
			}, [
				createVNode(unref(Clock), { size: 14 }),
				createBaseVNode("span", null, "Заявки на проверку (" + toDisplayString(pendingAndRejectedUsers.value.length) + ")", 1),
				pendingCount.value > 0 ? (openBlock(), createElementBlock("span", _hoisted_5$13, " +" + toDisplayString(pendingCount.value), 1)) : createCommentVNode("", true)
			], 2), createBaseVNode("button", {
				type: "button",
				class: normalizeClass(["role-seg-btn", { active: activeSubtab.value === "approved" }]),
				onClick: _cache[1] || (_cache[1] = ($event) => activeSubtab.value = "approved")
			}, [createVNode(unref(Building2), { size: 14 }), createBaseVNode("span", null, "Одобренные юрлица (" + toDisplayString(approvedUsers.value.length) + ")", 1)], 2)]), activeSubtab.value === "approved" && approvedUsers.value.length > 0 ? (openBlock(), createElementBlock("button", {
				key: 0,
				type: "button",
				class: "btn-save-order",
				style: {
					"display": "inline-flex",
					"align-items": "center",
					"gap": "6px"
				},
				onClick: _cache[2] || (_cache[2] = ($event) => isNewsletterOpen.value = !isNewsletterOpen.value)
			}, [createVNode(unref(Mail), { size: 15 }), createBaseVNode("span", null, toDisplayString(isNewsletterOpen.value ? "Скрыть рассылку" : "Email-рассылка партнёрам"), 1)])) : createCommentVNode("", true)]), activeSubtab.value === "pending" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [pendingAndRejectedUsers.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_6$13, " Новых заявок на проверку сейчас нет. Все активные партнёры находятся во вкладке «Одобренные юрлица». ")) : (openBlock(), createElementBlock("div", _hoisted_7$13, [(openBlock(true), createElementBlock(Fragment, null, renderList(pendingAndRejectedUsers.value, (user) => {
				return openBlock(), createElementBlock("article", {
					key: user.id,
					class: normalizeClass(["admin-card", { "is-pending": user.wholesaleStatus === "pending" }])
				}, [
					createBaseVNode("div", _hoisted_8$13, [createBaseVNode("div", null, [createBaseVNode("strong", _hoisted_9$12, toDisplayString(user.companyName || "Без названия"), 1), createBaseVNode("span", _hoisted_10$11, "УНП: " + toDisplayString(user.unp), 1)]), user.wholesaleStatus === "pending" ? (openBlock(), createElementBlock("span", _hoisted_11$11, [createVNode(unref(Clock), { size: 13 }), _cache[12] || (_cache[12] = createTextVNode(" Ожидает проверки ", -1))])) : (openBlock(), createElementBlock("span", _hoisted_12$9, [createVNode(unref(CircleX), { size: 13 }), _cache[13] || (_cache[13] = createTextVNode(" Отклонено ", -1))]))]),
					createBaseVNode("div", _hoisted_13$7, [
						createBaseVNode("div", null, [_cache[14] || (_cache[14] = createBaseVNode("strong", null, "Контактное лицо:", -1)), createTextVNode(" " + toDisplayString(user.fullName), 1)]),
						createBaseVNode("div", null, [_cache[15] || (_cache[15] = createBaseVNode("strong", null, "Телефон:", -1)), createTextVNode(" " + toDisplayString(user.phone), 1)]),
						createBaseVNode("div", null, [_cache[16] || (_cache[16] = createBaseVNode("strong", null, "Email:", -1)), createTextVNode(" " + toDisplayString(user.email), 1)]),
						user.legalAddress ? (openBlock(), createElementBlock("div", _hoisted_14$6, [_cache[17] || (_cache[17] = createBaseVNode("strong", null, "Юр. адрес:", -1)), createTextVNode(" " + toDisplayString(user.legalAddress), 1)])) : createCommentVNode("", true)
					]),
					createBaseVNode("div", _hoisted_15$4, [createBaseVNode("button", {
						type: "button",
						class: "btn-approve",
						onClick: ($event) => emit("decision", {
							userId: user.id,
							decision: "approved"
						})
					}, [createVNode(unref(CircleCheck), { size: 15 }), _cache[18] || (_cache[18] = createTextVNode(" Одобрить опт ", -1))], 8, _hoisted_16$4), user.wholesaleStatus !== "rejected" ? (openBlock(), createElementBlock("button", {
						key: 0,
						type: "button",
						class: "btn-reject",
						onClick: ($event) => emit("decision", {
							userId: user.id,
							decision: "rejected"
						})
					}, [createVNode(unref(CircleX), { size: 15 }), _cache[19] || (_cache[19] = createTextVNode(" Отклонить ", -1))], 8, _hoisted_17$4)) : createCommentVNode("", true)])
				], 2);
			}), 128))]))], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
				isNewsletterOpen.value ? (openBlock(), createElementBlock("div", _hoisted_18$4, [createBaseVNode("div", _hoisted_19$3, [createBaseVNode("div", null, [_cache[21] || (_cache[21] = createBaseVNode("strong", null, "Массовая Email-рассылка оптовым клиентам", -1)), createBaseVNode("p", _hoisted_20$3, [_cache[20] || (_cache[20] = createTextVNode(" Получатели: ", -1)), createBaseVNode("strong", null, toDisplayString(selectedUserIds.value.size > 0 ? `выбрано ${selectedUserIds.value.size} из ${approvedUsers.value.length}` : `все одобренные (${approvedUsers.value.length} чел.)`), 1)])]), createBaseVNode("button", {
					type: "button",
					class: "btn-icon",
					onClick: _cache[3] || (_cache[3] = ($event) => isNewsletterOpen.value = false)
				}, [createVNode(unref(X), { size: 16 })])]), createBaseVNode("div", _hoisted_21$3, [
					createBaseVNode("div", _hoisted_22$3, [_cache[22] || (_cache[22] = createBaseVNode("label", null, "Тема письма *", -1)), withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => mailSubject.value = $event),
						type: "text",
						class: "admin-input",
						style: { "width": "100%" },
						placeholder: "Например: Новое поступление настенных часов — СандринТайм"
					}, null, 512), [[vModelText, mailSubject.value]])]),
					createBaseVNode("div", _hoisted_23$3, [_cache[23] || (_cache[23] = createBaseVNode("label", null, "Текст сообщения *", -1)), withDirectives(createBaseVNode("textarea", {
						"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => mailMessage.value = $event),
						rows: "4",
						class: "admin-textarea",
						placeholder: "Введите текст письма для партнёров (обращение «Здравствуйте, [Название компании]!» добавится автоматически)..."
					}, null, 512), [[vModelText, mailMessage.value]])]),
					createBaseVNode("div", _hoisted_24$3, [
						_cache[27] || (_cache[27] = createBaseVNode("span", { class: "attachment-label" }, "Вложение к письму:", -1)),
						createBaseVNode("div", _hoisted_25$3, [
							createBaseVNode("label", { class: normalizeClass(["radio-pill", { active: attachmentMode.value === "auto" }]) }, [
								withDirectives(createBaseVNode("input", {
									"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => attachmentMode.value = $event),
									type: "radio",
									value: "auto"
								}, null, 512), [[vModelRadio, attachmentMode.value]]),
								createVNode(unref(FileSpreadsheet), { size: 15 }),
								_cache[24] || (_cache[24] = createBaseVNode("span", null, "Авто-прайс с сайта (.xlsx)", -1))
							], 2),
							createBaseVNode("label", { class: normalizeClass(["radio-pill", { active: attachmentMode.value === "custom" }]) }, [
								withDirectives(createBaseVNode("input", {
									"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => attachmentMode.value = $event),
									type: "radio",
									value: "custom"
								}, null, 512), [[vModelRadio, attachmentMode.value]]),
								createVNode(unref(Paperclip), { size: 15 }),
								_cache[25] || (_cache[25] = createBaseVNode("span", null, "Свой файл Excel", -1))
							], 2),
							createBaseVNode("label", { class: normalizeClass(["radio-pill", { active: attachmentMode.value === "none" }]) }, [withDirectives(createBaseVNode("input", {
								"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => attachmentMode.value = $event),
								type: "radio",
								value: "none"
							}, null, 512), [[vModelRadio, attachmentMode.value]]), _cache[26] || (_cache[26] = createBaseVNode("span", null, "Без вложения", -1))], 2)
						]),
						attachmentMode.value === "custom" ? (openBlock(), createElementBlock("div", _hoisted_26$3, [createBaseVNode("input", {
							ref_key: "customFileInputRef",
							ref: customFileInputRef,
							type: "file",
							accept: ".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel",
							onChange: onCustomFileChange
						}, null, 544), customExcelFile.value ? (openBlock(), createElementBlock("div", _hoisted_27$3, [
							createVNode(unref(FileSpreadsheet), {
								size: 15,
								style: { "color": "#16a34a" }
							}),
							createBaseVNode("span", null, toDisplayString(customExcelFile.value.name), 1),
							createBaseVNode("span", _hoisted_28$3, "(" + toDisplayString((customExcelFile.value.size / 1024).toFixed(1)) + " КБ)", 1),
							createBaseVNode("button", {
								type: "button",
								class: "btn-remove-file",
								onClick: clearCustomFile,
								title: "Убрать файл"
							}, [createVNode(unref(X), { size: 14 })])
						])) : createCommentVNode("", true)])) : createCommentVNode("", true)
					]),
					mailFeedback.value.text ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(["mail-feedback", mailFeedback.value.type])
					}, toDisplayString(mailFeedback.value.text), 3)) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_29$3, [createBaseVNode("button", {
						type: "button",
						class: "btn-save-order",
						disabled: isSendingMail.value,
						style: {
							"display": "inline-flex",
							"align-items": "center",
							"gap": "6px"
						},
						onClick: handleSendNewsletter
					}, [createVNode(unref(Send), { size: 14 }), createBaseVNode("span", null, toDisplayString(isSendingMail.value ? "Отправка..." : selectedUserIds.value.size > 0 ? `Отправить выбранным (${selectedUserIds.value.size})` : `Отправить всем (${approvedUsers.value.length})`), 1)], 8, _hoisted_30$3)])
				])])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_31$3, [createBaseVNode("div", _hoisted_32$3, [withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => approvedSearch.value = $event),
					type: "text",
					class: "admin-search-input",
					placeholder: "Поиск по названию организации, УНП, ФИО, телефону или Email..."
				}, null, 512), [[vModelText, approvedSearch.value]]), approvedSearch.value ? (openBlock(), createElementBlock("button", {
					key: 0,
					type: "button",
					class: "btn-clear-order-search",
					onClick: _cache[10] || (_cache[10] = ($event) => approvedSearch.value = "")
				}, [createVNode(unref(X), { size: 14 })])) : createCommentVNode("", true)]), selectedUserIds.value.size > 0 ? (openBlock(), createElementBlock("span", _hoisted_33$3, [
					_cache[28] || (_cache[28] = createTextVNode(" Выбрано для рассылки: ", -1)),
					createBaseVNode("strong", null, toDisplayString(selectedUserIds.value.size), 1),
					createBaseVNode("button", {
						type: "button",
						class: "btn-link-clear",
						onClick: _cache[11] || (_cache[11] = ($event) => selectedUserIds.value = /* @__PURE__ */ new Set())
					}, " Сбросить ")
				])) : createCommentVNode("", true)]),
				filteredApprovedUsers.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_34$3, " По вашему запросу одобренных юрлиц не найдено. ")) : (openBlock(), createElementBlock("div", _hoisted_35$3, [createBaseVNode("table", _hoisted_36$3, [createBaseVNode("thead", null, [createBaseVNode("tr", null, [
					createBaseVNode("th", _hoisted_37$3, [createBaseVNode("input", {
						type: "checkbox",
						checked: allVisibleSelected.value,
						title: "Выбрать всех в списке",
						onChange: toggleSelectAllVisible
					}, null, 40, _hoisted_38$2)]),
					_cache[29] || (_cache[29] = createBaseVNode("th", null, "Организация / ИП", -1)),
					_cache[30] || (_cache[30] = createBaseVNode("th", null, "УНП", -1)),
					_cache[31] || (_cache[31] = createBaseVNode("th", null, "Контактное лицо", -1)),
					_cache[32] || (_cache[32] = createBaseVNode("th", null, "Телефон", -1)),
					_cache[33] || (_cache[33] = createBaseVNode("th", null, "Email", -1)),
					_cache[34] || (_cache[34] = createBaseVNode("th", null, "Юр. адрес", -1)),
					_cache[35] || (_cache[35] = createBaseVNode("th", { style: { "text-align": "right" } }, "Действия", -1))
				])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredApprovedUsers.value, (user) => {
					return openBlock(), createElementBlock("tr", {
						key: user.id,
						class: normalizeClass({ "row-selected": isUserSelected(user.id) })
					}, [
						createBaseVNode("td", _hoisted_39$2, [createBaseVNode("input", {
							type: "checkbox",
							checked: isUserSelected(user.id),
							onChange: ($event) => toggleUserSelect(user.id)
						}, null, 40, _hoisted_40$2)]),
						createBaseVNode("td", null, [createBaseVNode("strong", null, toDisplayString(user.companyName || "Без названия"), 1)]),
						createBaseVNode("td", null, [createBaseVNode("code", _hoisted_41$2, toDisplayString(user.unp), 1)]),
						createBaseVNode("td", null, toDisplayString(user.fullName), 1),
						createBaseVNode("td", _hoisted_42$1, toDisplayString(user.phone || "—"), 1),
						createBaseVNode("td", null, [createBaseVNode("a", {
							href: `mailto:${user.email}`,
							class: "email-link"
						}, toDisplayString(user.email), 9, _hoisted_43$1)]),
						createBaseVNode("td", _hoisted_44$1, toDisplayString(user.legalAddress || "—"), 1),
						createBaseVNode("td", _hoisted_45$1, [createBaseVNode("button", {
							type: "button",
							class: "btn-revoke-mini",
							title: "Отозвать оптовый статус",
							onClick: ($event) => emit("decision", {
								userId: user.id,
								decision: "rejected"
							})
						}, " Отозвать опт ", 8, _hoisted_46$1)])
					], 2);
				}), 128))])])]))
			], 64))], 64))]);
		};
	}
}, [["__scopeId", "data-v-097e567d"]]);
// src/composables/useAdminOrdersFilter.js
/**
* Фильтрация и управление сворачиванием карточек заказов в админке.
* Filtering and collapse logic for admin order cards.
*
* @param {import('vue').Ref<Array>|import('vue').ComputedRef<Array>} orders — список заказов
*/
function useAdminOrdersFilter(orders) {
	const selectedOrderStatus = /* @__PURE__ */ ref("all");
	const selectedOrderRole = /* @__PURE__ */ ref("all");
	const orderSearchQuery = /* @__PURE__ */ ref("");
	const collapsedOrderIds = /* @__PURE__ */ ref(/* @__PURE__ */ new Set());
	const isOrderCollapsed = (id) => collapsedOrderIds.value.has(id);
	const toggleOrderCollapse = (id) => {
		const next = new Set(collapsedOrderIds.value);
		if (next.has(id)) next.delete(id);
		else next.add(id);
		collapsedOrderIds.value = next;
	};
	const baseFilteredOrders = computed(() => {
		const q = orderSearchQuery.value.trim().toLowerCase();
		return orders.value.filter((order) => {
			if (!(selectedOrderRole.value === "all" || order.role === selectedOrderRole.value)) return false;
			if (!q) return true;
			const numberMatch = (order.number || "").toLowerCase().includes(q);
			const nameMatch = (order.recipient?.full_name || "").toLowerCase().includes(q);
			const phoneMatch = (order.recipient?.phone || "").toLowerCase().includes(q);
			const companyMatch = (order.companyName || "").toLowerCase().includes(q);
			const unpMatch = (order.unp || "").toLowerCase().includes(q);
			const trackMatch = (order.trackCode || "").toLowerCase().includes(q);
			const itemsMatch = (order.items || []).some((i) => (i.sku || "").toLowerCase().includes(q) || (i.name || "").toLowerCase().includes(q));
			return numberMatch || nameMatch || phoneMatch || companyMatch || unpMatch || trackMatch || itemsMatch;
		});
	});
	const orderCountsByStatus = computed(() => {
		const counts = { all: baseFilteredOrders.value.length };
		for (const order of baseFilteredOrders.value) {
			const normStatus = normalizeOrderStatus(order.status);
			counts[normStatus] = (counts[normStatus] || 0) + 1;
		}
		return counts;
	});
	const filteredAdminOrders = computed(() => {
		if (selectedOrderStatus.value === "all") return baseFilteredOrders.value;
		return baseFilteredOrders.value.filter((o) => normalizeOrderStatus(o.status) === selectedOrderStatus.value);
	});
	const allFilteredCollapsed = computed(() => {
		if (filteredAdminOrders.value.length === 0) return false;
		return filteredAdminOrders.value.every((o) => collapsedOrderIds.value.has(o.id));
	});
	const collapseAllOrders = () => {
		collapsedOrderIds.value = new Set(filteredAdminOrders.value.map((o) => o.id));
	};
	const expandAllOrders = () => {
		collapsedOrderIds.value = /* @__PURE__ */ new Set();
	};
	const resetOrderFilters = () => {
		orderSearchQuery.value = "";
		selectedOrderRole.value = "all";
		selectedOrderStatus.value = "all";
	};
	return {
		selectedOrderStatus,
		selectedOrderRole,
		orderSearchQuery,
		isOrderCollapsed,
		toggleOrderCollapse,
		orderCountsByStatus,
		filteredAdminOrders,
		allFilteredCollapsed,
		collapseAllOrders,
		expandAllOrders,
		resetOrderFilters
	};
}
// src/components/admin/AdminOrderCard.vue
var _hoisted_1$13 = { class: "order-admin-card" };
var _hoisted_2$13 = { class: "head-left" };
var _hoisted_3$13 = { class: "order-num" };
var _hoisted_4$13 = { class: "order-date" };
var _hoisted_5$12 = { class: "order-sum" };
var _hoisted_6$12 = { class: "order-client-info" };
var _hoisted_7$12 = { key: 0 };
var _hoisted_8$12 = { key: 1 };
var _hoisted_9$11 = { class: "order-items-mini" };
var _hoisted_10$10 = {
	key: 0,
	class: "order-controls"
};
var _hoisted_11$10 = { class: "control-group" };
var _hoisted_12$8 = ["value"];
var _hoisted_13$6 = {
	key: 0,
	class: "control-group"
};
var AdminOrderCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AdminOrderCard",
	props: {
		order: {
			type: Object,
			required: true
		},
		draft: {
			type: Object,
			default: null
		},
		isCollapsed: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"toggle",
		"save",
		"delete",
		"export"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		watchEffect(() => {
			if (props.draft && props.draft.status === "europost_pending") props.draft.status = normalizeOrderStatus(props.draft.status);
		});
		const formatPrice = (value) => {
			return Number(value || 0).toFixed(2).replace(".", ",");
		};
		const handleExport = () => {
			exportAdminOrderToExcel(props.order);
			emit("export");
		};
		const statusMeta = computed(() => getOrderStatusMeta(props.order.status));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("article", _hoisted_1$13, [createBaseVNode("div", {
				class: "order-admin-head",
				onClick: _cache[2] || (_cache[2] = ($event) => emit("toggle"))
			}, [createBaseVNode("div", _hoisted_2$13, [
				createBaseVNode("strong", _hoisted_3$13, "Заказ №" + toDisplayString(__props.order.number), 1),
				createBaseVNode("span", _hoisted_4$13, "от " + toDisplayString(__props.order.createdAt), 1),
				createBaseVNode("span", { class: normalizeClass(["role-badge", __props.order.role]) }, toDisplayString(__props.order.role === "wholesale" ? `🏢 Опт (${__props.order.companyName || "УНП " + __props.order.unp})` : "🛍️ Розница"), 3),
				createBaseVNode("span", {
					class: "status-badge",
					style: normalizeStyle({
						backgroundColor: statusMeta.value.bg,
						color: statusMeta.value.color
					})
				}, [(openBlock(), createBlock(resolveDynamicComponent(statusMeta.value.icon), { size: 12 })), createBaseVNode("span", null, toDisplayString(statusMeta.value.label), 1)], 4)
			]), createBaseVNode("div", {
				class: "head-right",
				onClick: _cache[1] || (_cache[1] = withModifiers(() => {}, ["stop"]))
			}, [
				createBaseVNode("button", {
					type: "button",
					class: "btn-excel",
					title: "Скачать в Excel",
					onClick: handleExport
				}, [
					createVNode(unref(FileSpreadsheet), { size: 14 }),
					_cache[7] || (_cache[7] = createTextVNode()),
					_cache[8] || (_cache[8] = createBaseVNode("span", null, "Excel", -1))
				]),
				createBaseVNode("div", _hoisted_5$12, toDisplayString(formatPrice(__props.order.products_total_byn)) + " BYN", 1),
				createBaseVNode("button", {
					type: "button",
					class: "btn-toggle",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("toggle"))
				}, [__props.isCollapsed ? (openBlock(), createBlock(unref(ChevronDown), {
					key: 0,
					size: 16
				})) : (openBlock(), createBlock(unref(ChevronUp), {
					key: 1,
					size: 16
				}))])
			])]), !__props.isCollapsed ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
				createBaseVNode("div", _hoisted_6$12, [
					createBaseVNode("div", null, [_cache[9] || (_cache[9] = createBaseVNode("strong", null, "Получатель:", -1)), createTextVNode(" " + toDisplayString(__props.order.recipient.full_name) + " • " + toDisplayString(__props.order.recipient.phone), 1)]),
					createBaseVNode("div", null, [_cache[10] || (_cache[10] = createBaseVNode("strong", null, "Доставка:", -1)), __props.order.delivery.method === "europost" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(" Европочта (г. " + toDisplayString(__props.order.delivery.city) + ", " + toDisplayString(__props.order.delivery.office) + ") ", 1)], 64)) : __props.order.delivery.method === "manager" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(" Опт (обсуждается с менеджером) ")], 64)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [createTextVNode("Самовывоз - ")], 64))]),
					__props.order.trackCode ? (openBlock(), createElementBlock("div", _hoisted_7$12, [_cache[11] || (_cache[11] = createBaseVNode("strong", null, "Трек-код:", -1)), createTextVNode(" " + toDisplayString(__props.order.trackCode), 1)])) : createCommentVNode("", true),
					__props.order.comment ? (openBlock(), createElementBlock("div", _hoisted_8$12, [_cache[12] || (_cache[12] = createBaseVNode("strong", null, "Комментарий:", -1)), createTextVNode(" " + toDisplayString(__props.order.comment), 1)])) : createCommentVNode("", true)
				]),
				createBaseVNode("ul", _hoisted_9$11, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.order.items, (item) => {
					return openBlock(), createElementBlock("li", { key: item.product_id }, [
						createTextVNode(" [" + toDisplayString(item.sku) + "] " + toDisplayString(item.name) + " — ", 1),
						createBaseVNode("strong", null, toDisplayString(item.quantity) + " шт.", 1),
						createTextVNode(" × " + toDisplayString(formatPrice(item.unit_price)) + " BYN ", 1)
					]);
				}), 128))]),
				__props.draft ? (openBlock(), createElementBlock("div", _hoisted_10$10, [
					createBaseVNode("div", _hoisted_11$10, [_cache[13] || (_cache[13] = createBaseVNode("label", null, "Изменить статус:", -1)), withDirectives(createBaseVNode("select", {
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => __props.draft.status = $event),
						class: "admin-select"
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(ORDER_STATUS_LIST), (st) => {
						return openBlock(), createElementBlock("option", {
							key: st.value,
							value: st.value
						}, toDisplayString(st.label) + toDisplayString(st.isArchive ? " (в архив)" : ""), 9, _hoisted_12$8);
					}), 128))], 512), [[vModelSelect, __props.draft.status]])]),
					__props.order.status !== "cancelled" ? (openBlock(), createElementBlock("div", _hoisted_13$6, [_cache[14] || (_cache[14] = createBaseVNode("label", null, "Трек-код доставки:", -1)), withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => __props.draft.trackCode = $event),
						type: "text",
						class: "admin-input",
						placeholder: "BY123456789"
					}, null, 512), [[vModelText, __props.draft.trackCode]])])) : createCommentVNode("", true),
					createBaseVNode("button", {
						type: "button",
						class: "btn-save-order",
						onClick: _cache[5] || (_cache[5] = ($event) => emit("save"))
					}, "Сохранить"),
					createBaseVNode("button", {
						type: "button",
						class: "btn-del",
						title: "Удалить заказ",
						onClick: _cache[6] || (_cache[6] = ($event) => emit("delete"))
					}, [createVNode(unref(Trash2), { size: 16 })])
				])) : createCommentVNode("", true)
			], 64)) : createCommentVNode("", true)]);
		};
	}
}, [["__scopeId", "data-v-d728ef68"]]);
// src/components/admin/AdminOrdersTab.vue
var _hoisted_1$12 = { class: "tab-content" };
var _hoisted_2$12 = {
	key: 0,
	class: "empty-box"
};
var _hoisted_3$12 = { class: "order-top-filters" };
var _hoisted_4$12 = { class: "order-search-wrap" };
var _hoisted_5$11 = { class: "role-segment-group" };
var _hoisted_6$11 = {
	class: "order-filters-bar",
	style: { "justify-content": "space-between" }
};
var _hoisted_7$11 = { style: {
	"display": "flex",
	"flex-wrap": "wrap",
	"gap": "8px"
} };
var _hoisted_8$11 = ["onClick"];
var _hoisted_9$10 = { class: "filter-pill-count" };
var _hoisted_10$9 = {
	key: 0,
	style: {
		"display": "flex",
		"gap": "6px"
	}
};
var _hoisted_11$9 = {
	key: 0,
	class: "empty-box"
};
var _hoisted_12$7 = {
	key: 1,
	class: "orders-admin-list"
};
var _hoisted_13$5 = {
	key: 2,
	style: {
		"text-align": "center",
		"margin-top": "16px"
	}
};
var _hoisted_14$5 = ["disabled"];
var _sfc_main$12 = {
	__name: "AdminOrdersTab",
	props: {
		orders: {
			type: Array,
			default: () => []
		},
		orderDrafts: {
			type: Object,
			default: () => ({})
		},
		hasMore: {
			type: Boolean,
			default: false
		},
		isLoadingMore: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"save-order",
		"delete-order",
		"load-more"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { selectedOrderStatus, selectedOrderRole, orderSearchQuery, isOrderCollapsed, toggleOrderCollapse, orderCountsByStatus, filteredAdminOrders, allFilteredCollapsed, collapseAllOrders, expandAllOrders, resetOrderFilters } = useAdminOrdersFilter(computed(() => props.orders));
		const orderStatusFilters = [{
			value: "all",
			label: "Все активные",
			icon: LayoutGrid
		}, ...ACTIVE_ORDER_STATUS_LIST.map((s) => ({
			value: s.value,
			label: s.shortLabel,
			icon: s.icon
		}))];
		const handleSaveOrder = (orderId) => {
			emit("save-order", orderId);
		};
		const handleDeleteOrder = (order) => {
			emit("delete-order", {
				order,
				fromArchive: false
			});
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$12, [__props.orders.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_2$12, " Оформленных заказов пока нет. ")) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
				createBaseVNode("div", _hoisted_3$12, [createBaseVNode("div", _hoisted_4$12, [withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => /* @__PURE__ */ isRef(orderSearchQuery) ? orderSearchQuery.value = $event : null),
					type: "text",
					class: "admin-search-input",
					placeholder: "Поиск по № заказа (СТ-0001), фамилии, телефону, компании или УНП..."
				}, null, 512), [[vModelText, unref(orderSearchQuery)]]), unref(orderSearchQuery) ? (openBlock(), createElementBlock("button", {
					key: 0,
					type: "button",
					class: "btn-clear-order-search",
					title: "Очистить поиск",
					onClick: _cache[1] || (_cache[1] = ($event) => orderSearchQuery.value = "")
				}, [createVNode(unref(X), { size: 14 })])) : createCommentVNode("", true)]), createBaseVNode("div", _hoisted_5$11, [
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["role-seg-btn", { active: unref(selectedOrderRole) === "all" }]),
						onClick: _cache[2] || (_cache[2] = ($event) => selectedOrderRole.value = "all")
					}, " Все клиенты ", 2),
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["role-seg-btn", { active: unref(selectedOrderRole) === "wholesale" }]),
						onClick: _cache[3] || (_cache[3] = ($event) => selectedOrderRole.value = "wholesale")
					}, [createVNode(unref(Building2), { size: 14 }), _cache[9] || (_cache[9] = createTextVNode(" Опт (Юрлица) ", -1))], 2),
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["role-seg-btn", { active: unref(selectedOrderRole) === "retail" }]),
						onClick: _cache[4] || (_cache[4] = ($event) => selectedOrderRole.value = "retail")
					}, [createVNode(unref(ShoppingBag), { size: 14 }), _cache[10] || (_cache[10] = createTextVNode(" Розница ", -1))], 2)
				])]),
				createBaseVNode("div", _hoisted_6$11, [createBaseVNode("div", _hoisted_7$11, [(openBlock(), createElementBlock(Fragment, null, renderList(orderStatusFilters, (filter) => {
					return createBaseVNode("button", {
						key: filter.value,
						type: "button",
						class: normalizeClass(["filter-pill-btn", { active: unref(selectedOrderStatus) === filter.value }]),
						onClick: ($event) => selectedOrderStatus.value = filter.value
					}, [
						(openBlock(), createBlock(resolveDynamicComponent(filter.icon), { size: 14 })),
						createBaseVNode("span", null, toDisplayString(filter.label), 1),
						createBaseVNode("span", _hoisted_9$10, toDisplayString(unref(orderCountsByStatus)[filter.value] || 0), 1)
					], 10, _hoisted_8$11);
				}), 64))]), unref(filteredAdminOrders).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_10$9, [!unref(allFilteredCollapsed) ? (openBlock(), createElementBlock("button", {
					key: 0,
					type: "button",
					class: "filter-pill-btn",
					onClick: _cache[5] || (_cache[5] = (...args) => unref(collapseAllOrders) && unref(collapseAllOrders)(...args)),
					title: "Свернуть все карточки заказов"
				}, [createVNode(unref(ChevronsDownUp), { size: 14 }), _cache[11] || (_cache[11] = createBaseVNode("span", null, "Свернуть все", -1))])) : (openBlock(), createElementBlock("button", {
					key: 1,
					type: "button",
					class: "filter-pill-btn",
					onClick: _cache[6] || (_cache[6] = (...args) => unref(expandAllOrders) && unref(expandAllOrders)(...args)),
					title: "Развернуть все карточки заказов"
				}, [createVNode(unref(ChevronsUpDown), { size: 14 }), _cache[12] || (_cache[12] = createBaseVNode("span", null, "Развернуть все", -1))]))])) : createCommentVNode("", true)]),
				unref(filteredAdminOrders).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_11$9, [_cache[13] || (_cache[13] = createBaseVNode("p", null, "По выбранным параметрам заказов не найдено.", -1)), createBaseVNode("button", {
					type: "button",
					class: "btn-reset-orders",
					onClick: _cache[7] || (_cache[7] = (...args) => unref(resetOrderFilters) && unref(resetOrderFilters)(...args))
				}, " Сбросить фильтры ")])) : (openBlock(), createElementBlock("div", _hoisted_12$7, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(filteredAdminOrders), (order) => {
					return openBlock(), createBlock(AdminOrderCard_default, {
						key: order.id,
						order,
						draft: __props.orderDrafts[order.id],
						"is-collapsed": unref(isOrderCollapsed)(order.id),
						onToggle: ($event) => unref(toggleOrderCollapse)(order.id),
						onSave: ($event) => handleSaveOrder(order.id),
						onDelete: ($event) => handleDeleteOrder(order)
					}, null, 8, [
						"order",
						"draft",
						"is-collapsed",
						"onToggle",
						"onSave",
						"onDelete"
					]);
				}), 128))])),
				__props.hasMore ? (openBlock(), createElementBlock("div", _hoisted_13$5, [createBaseVNode("button", {
					type: "button",
					class: "btn-save-order",
					disabled: __props.isLoadingMore,
					onClick: _cache[8] || (_cache[8] = ($event) => emit("load-more"))
				}, toDisplayString(__props.isLoadingMore ? "Загрузка..." : "Загрузить ещё заказы"), 9, _hoisted_14$5)])) : createCommentVNode("", true)
			], 64))]);
		};
	}
};
// src/components/admin/AdminArchiveTab.vue
var _hoisted_1$11 = { class: "tab-content" };
var _hoisted_2$11 = { class: "order-top-filters" };
var _hoisted_3$11 = { class: "order-search-wrap" };
var _hoisted_4$11 = { class: "role-segment-group" };
var _hoisted_5$10 = {
	key: 0,
	class: "empty-box"
};
var _hoisted_6$10 = {
	key: 1,
	class: "orders-admin-list"
};
var _hoisted_7$10 = {
	key: 2,
	style: {
		"text-align": "center",
		"margin-top": "16px"
	}
};
var _hoisted_8$10 = ["disabled"];
var _sfc_main$11 = {
	__name: "AdminArchiveTab",
	props: {
		orders: {
			type: Array,
			default: () => []
		},
		orderDrafts: {
			type: Object,
			default: () => ({})
		},
		hasMore: {
			type: Boolean,
			default: false
		},
		isLoadingMore: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"save-order",
		"delete-order",
		"load-more"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const archiveSearchQuery = /* @__PURE__ */ ref("");
		const archiveStatusFilter = /* @__PURE__ */ ref("all");
		const collapsedOrderIds = /* @__PURE__ */ ref(/* @__PURE__ */ new Set());
		const isOrderCollapsed = (id) => collapsedOrderIds.value.has(id);
		const toggleOrderCollapse = (id) => {
			const next = new Set(collapsedOrderIds.value);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			collapsedOrderIds.value = next;
		};
		const filteredArchiveOrders = computed(() => {
			const q = archiveSearchQuery.value.trim().toLowerCase();
			return props.orders.filter((order) => {
				if (!(archiveStatusFilter.value === "all" || order.status === archiveStatusFilter.value)) return false;
				if (!q) return true;
				return (order.number || "").toLowerCase().includes(q) || (order.recipient?.full_name || "").toLowerCase().includes(q) || (order.recipient?.phone || "").toLowerCase().includes(q) || (order.companyName || "").toLowerCase().includes(q) || (order.unp || "").toLowerCase().includes(q);
			});
		});
		const handleDeleteArchiveOrder = (order) => {
			emit("delete-order", {
				order,
				fromArchive: true
			});
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$11, [
				createBaseVNode("div", _hoisted_2$11, [createBaseVNode("div", _hoisted_3$11, [withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => archiveSearchQuery.value = $event),
					type: "text",
					class: "admin-search-input",
					placeholder: "Поиск в архиве по № заказа, ФИО, телефону, компании или УНП..."
				}, null, 512), [[vModelText, archiveSearchQuery.value]]), archiveSearchQuery.value ? (openBlock(), createElementBlock("button", {
					key: 0,
					type: "button",
					class: "btn-clear-order-search",
					onClick: _cache[1] || (_cache[1] = ($event) => archiveSearchQuery.value = "")
				}, [createVNode(unref(X), { size: 14 })])) : createCommentVNode("", true)]), createBaseVNode("div", _hoisted_4$11, [
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["role-seg-btn", { active: archiveStatusFilter.value === "all" }]),
						onClick: _cache[2] || (_cache[2] = ($event) => archiveStatusFilter.value = "all")
					}, " Весь архив (" + toDisplayString(__props.orders.length) + ") ", 3),
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["role-seg-btn", { active: archiveStatusFilter.value === "completed" }]),
						onClick: _cache[3] || (_cache[3] = ($event) => archiveStatusFilter.value = "completed")
					}, " Выполненные ", 2),
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["role-seg-btn", { active: archiveStatusFilter.value === "cancelled" }]),
						onClick: _cache[4] || (_cache[4] = ($event) => archiveStatusFilter.value = "cancelled")
					}, " Отменённые ", 2)
				])]),
				filteredArchiveOrders.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_5$10, " В архиве пока нет заявок по выбранным условиям. ")) : (openBlock(), createElementBlock("div", _hoisted_6$10, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredArchiveOrders.value, (order) => {
					return openBlock(), createBlock(AdminOrderCard_default, {
						key: order.id,
						order,
						draft: __props.orderDrafts[order.id],
						"is-collapsed": isOrderCollapsed(order.id),
						onToggle: ($event) => toggleOrderCollapse(order.id),
						onSave: ($event) => emit("save-order", order.id),
						onDelete: ($event) => handleDeleteArchiveOrder(order)
					}, null, 8, [
						"order",
						"draft",
						"is-collapsed",
						"onToggle",
						"onSave",
						"onDelete"
					]);
				}), 128))])),
				__props.hasMore ? (openBlock(), createElementBlock("div", _hoisted_7$10, [createBaseVNode("button", {
					type: "button",
					class: "btn-save-order",
					disabled: __props.isLoadingMore,
					onClick: _cache[5] || (_cache[5] = ($event) => emit("load-more"))
				}, toDisplayString(__props.isLoadingMore ? "Загрузка..." : "Загрузить ещё из архива"), 9, _hoisted_8$10)])) : createCommentVNode("", true)
			]);
		};
	}
};
// src/composables/useProductAttributes.js
function useProductAttributes(attributesRef, emit) {
	const draggedAttrIndex = /* @__PURE__ */ ref(null);
	const dragOverAttrIndex = /* @__PURE__ */ ref(null);
	const ATTR_CLIPBOARD_KEY = "sandrintime_copied_attributes";
	const copiedAttributes = /* @__PURE__ */ ref([]);
	try {
		const savedAttrs = localStorage.getItem(ATTR_CLIPBOARD_KEY);
		if (savedAttrs) {
			const parsed = JSON.parse(savedAttrs);
			if (Array.isArray(parsed)) copiedAttributes.value = parsed;
		}
	} catch {}
	const addAttributeRow = () => attributesRef.value.push({
		label: "",
		value: ""
	});
	const removeAttributeRow = (index) => attributesRef.value.splice(index, 1);
	const onAttrDragStart = (index, event) => {
		draggedAttrIndex.value = index;
		if (event.dataTransfer) {
			event.dataTransfer.effectAllowed = "move";
			event.dataTransfer.setData("text/plain", String(index));
		}
	};
	const onAttrDragOver = (index, event) => {
		event.preventDefault();
		if (draggedAttrIndex.value === null || draggedAttrIndex.value === index) return;
		dragOverAttrIndex.value = index;
	};
	const onAttrDrop = (targetIndex, event) => {
		event.preventDefault();
		const fromIndex = draggedAttrIndex.value;
		if (fromIndex !== null && fromIndex !== targetIndex) {
			const movedItem = attributesRef.value.splice(fromIndex, 1)[0];
			attributesRef.value.splice(targetIndex, 0, movedItem);
		}
		draggedAttrIndex.value = null;
		dragOverAttrIndex.value = null;
	};
	const onAttrDragEnd = () => {
		draggedAttrIndex.value = null;
		dragOverAttrIndex.value = null;
	};
	const copyProductAttributes = () => {
		const validAttrs = attributesRef.value.map((a) => ({
			label: String(a.label || "").trim(),
			value: String(a.value || "").trim()
		})).filter((a) => a.label || a.value);
		if (validAttrs.length === 0) {
			emit("error", "Нет заполненных характеристик для копирования");
			return;
		}
		copiedAttributes.value = validAttrs;
		try {
			localStorage.setItem(ATTR_CLIPBOARD_KEY, JSON.stringify(validAttrs));
		} catch {}
		emit("toast", `Скопировано характеристик: ${validAttrs.length} шт.`);
	};
	const pasteProductAttributes = () => {
		if (!Array.isArray(copiedAttributes.value) || copiedAttributes.value.length === 0) {
			emit("error", "Буфер характеристик пуст — сначала нажмите «Копировать»");
			return;
		}
		attributesRef.value = copiedAttributes.value.map((a) => ({
			label: a.label,
			value: a.value
		}));
		emit("toast", `Вставлено характеристик: ${attributesRef.value.length} шт.`);
	};
	return {
		copiedAttributes,
		draggedAttrIndex,
		dragOverAttrIndex,
		addAttributeRow,
		removeAttributeRow,
		onAttrDragStart,
		onAttrDragOver,
		onAttrDrop,
		onAttrDragEnd,
		copyProductAttributes,
		pasteProductAttributes
	};
}
// src/components/admin/product/AdminProductAttributes.vue
var _hoisted_1$10 = { class: "attrs-editor" };
var _hoisted_2$10 = { class: "attrs-head" };
var _hoisted_3$10 = { class: "attrs-head-actions" };
var _hoisted_4$10 = ["disabled"];
var _hoisted_5$9 = [
	"onDragstart",
	"onDragover",
	"onDrop"
];
var _hoisted_6$9 = { class: "attr-drag-handle" };
var _hoisted_7$9 = ["onUpdate:modelValue"];
var _hoisted_8$9 = ["onUpdate:modelValue"];
var _hoisted_9$9 = ["onClick"];
var AdminProductAttributes_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AdminProductAttributes",
	props: { modelValue: {
		type: Array,
		required: true
	} },
	emits: [
		"update:modelValue",
		"toast",
		"error"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { copiedAttributes, draggedAttrIndex, dragOverAttrIndex, addAttributeRow, removeAttributeRow, onAttrDragStart, onAttrDragOver, onAttrDrop, onAttrDragEnd, copyProductAttributes, pasteProductAttributes } = useProductAttributes(computed({
			get: () => props.modelValue,
			set: (val) => emit("update:modelValue", val)
		}), emit);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$10, [createBaseVNode("div", _hoisted_2$10, [_cache[5] || (_cache[5] = createBaseVNode("label", null, "Характеристики в карточке:", -1)), createBaseVNode("div", _hoisted_3$10, [
				createBaseVNode("button", {
					type: "button",
					class: "btn-attr-tool copy",
					onClick: _cache[0] || (_cache[0] = (...args) => unref(copyProductAttributes) && unref(copyProductAttributes)(...args))
				}, [createVNode(unref(Copy), { size: 13 }), _cache[4] || (_cache[4] = createBaseVNode("span", null, "Копировать", -1))]),
				createBaseVNode("button", {
					type: "button",
					class: "btn-attr-tool paste",
					disabled: unref(copiedAttributes).length === 0,
					onClick: _cache[1] || (_cache[1] = (...args) => unref(pasteProductAttributes) && unref(pasteProductAttributes)(...args))
				}, [createVNode(unref(ClipboardPaste), { size: 13 }), createBaseVNode("span", null, "Вставить" + toDisplayString(unref(copiedAttributes).length > 0 ? ` (${unref(copiedAttributes).length})` : ""), 1)], 8, _hoisted_4$10),
				createBaseVNode("button", {
					type: "button",
					class: "btn-add-attr",
					onClick: _cache[2] || (_cache[2] = (...args) => unref(addAttributeRow) && unref(addAttributeRow)(...args))
				}, "+ Добавить поле")
			])]), (openBlock(true), createElementBlock(Fragment, null, renderList(__props.modelValue, (attr, idx) => {
				return openBlock(), createElementBlock("div", {
					key: idx,
					class: normalizeClass(["attr-row", {
						"is-dragging": unref(draggedAttrIndex) === idx,
						"is-drag-over": unref(dragOverAttrIndex) === idx
					}]),
					draggable: "true",
					onDragstart: ($event) => unref(onAttrDragStart)(idx, $event),
					onDragover: ($event) => unref(onAttrDragOver)(idx, $event),
					onDrop: ($event) => unref(onAttrDrop)(idx, $event),
					onDragend: _cache[3] || (_cache[3] = (...args) => unref(onAttrDragEnd) && unref(onAttrDragEnd)(...args))
				}, [
					createBaseVNode("span", _hoisted_6$9, [createVNode(unref(GripVertical), { size: 15 })]),
					withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": ($event) => attr.label = $event,
						type: "text",
						placeholder: "Название (напр. Механизм)"
					}, null, 8, _hoisted_7$9), [[vModelText, attr.label]]),
					withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": ($event) => attr.value = $event,
						type: "text",
						placeholder: "Значение (напр. Кварцевый)"
					}, null, 8, _hoisted_8$9), [[vModelText, attr.value]]),
					createBaseVNode("button", {
						type: "button",
						class: "btn-del-attr",
						onClick: ($event) => unref(removeAttributeRow)(idx)
					}, "✕", 8, _hoisted_9$9)
				], 42, _hoisted_5$9);
			}), 128))]);
		};
	}
}, [["__scopeId", "data-v-1db329e0"]]);
// src/components/admin/AdminProductModal.vue
var _hoisted_1$9 = { class: "editor-head" };
var _hoisted_2$9 = { class: "editor-body" };
var _hoisted_3$9 = { class: "f-group" };
var _hoisted_4$9 = { class: "form-grid-2" };
var _hoisted_5$8 = { class: "f-group" };
var _hoisted_6$8 = ["value"];
var _hoisted_7$8 = { class: "f-group" };
var _hoisted_8$8 = ["disabled"];
var _hoisted_9$8 = ["value"];
var _hoisted_10$8 = ["value"];
var _hoisted_11$8 = { class: "f-group" };
var _hoisted_12$6 = { class: "form-grid-2" };
var _hoisted_13$4 = { class: "f-group" };
var _hoisted_14$4 = { class: "f-group" };
var _hoisted_15$3 = {
	key: 0,
	class: "group-sync-box"
};
var _hoisted_16$3 = { class: "group-sync-main-check" };
var _hoisted_17$3 = {
	key: 0,
	class: "group-sync-options"
};
var _hoisted_18$3 = { class: "sync-sub-check" };
var _hoisted_19$2 = { class: "sync-sub-check" };
var _hoisted_20$2 = { class: "sync-sub-check" };
var _hoisted_21$2 = { class: "f-group" };
var _hoisted_22$2 = { class: "upload-row" };
var _hoisted_23$2 = {
	class: "btn-upload-file",
	style: { "gap": "6px" }
};
var _hoisted_24$2 = ["disabled"];
var _hoisted_25$2 = ["src"];
var _hoisted_26$2 = { class: "f-group" };
var _hoisted_27$2 = { class: "f-group" };
var _hoisted_28$2 = { class: "form-grid-4" };
var _hoisted_29$2 = { class: "f-group" };
var _hoisted_30$2 = { class: "f-group" };
var _hoisted_31$2 = { class: "f-group" };
var _hoisted_32$2 = { class: "f-group" };
var _hoisted_33$2 = { class: "visibility-check-label" };
var _hoisted_34$2 = { class: "promo-editor-box" };
var _hoisted_35$2 = { class: "form-grid-4" };
var _hoisted_36$2 = { class: "f-group" };
var _hoisted_37$2 = { class: "f-group" };
var _hoisted_38$1 = { class: "f-group" };
var _hoisted_39$1 = { class: "f-group" };
var _hoisted_40$1 = { class: "editor-foot" };
var _hoisted_41$1 = ["disabled"];
var ATTR_CLIPBOARD_KEY = "sandrintime_copied_attributes";
var AdminProductModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AdminProductModal",
	props: {
		isOpen: {
			type: Boolean,
			default: false
		},
		mode: {
			type: String,
			default: "create"
		},
		product: {
			type: Object,
			default: null
		},
		categories: {
			type: Array,
			default: () => []
		},
		allProducts: {
			type: Array,
			default: () => []
		}
	},
	emits: [
		"close",
		"saved",
		"toast",
		"error"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const backdrop = useBackdropClose(() => emit("close"));
		const isUploadingImage = /* @__PURE__ */ ref(false);
		const isSaving = /* @__PURE__ */ ref(false);
		const applyToGroup = /* @__PURE__ */ ref(false);
		const groupSyncOptions = /* @__PURE__ */ reactive({
			category: true,
			specsAndAttrs: true,
			pricesAndPromo: true
		});
		const productForm = /* @__PURE__ */ reactive({
			sku: "",
			groupId: "",
			colorName: "",
			category: "Наручные часы",
			subcategory: "",
			name: "",
			specs: "",
			description: "",
			image: "",
			icon: "⌚",
			minWholesaleQty: 5,
			stock: 10,
			isHidden: false,
			retailPrice: 0,
			wholesalePrice: 0,
			oldRetailPrice: null,
			oldWholesalePrice: null,
			promoLabel: "",
			discountPercent: 0,
			attributes: [
				{
					label: "Механизм",
					value: "Кварцевый"
				},
				{
					label: "Материал",
					value: "Пластик / Стекло"
				},
				{
					label: "Гарантия",
					value: "12 месяцев"
				}
			]
		});
		const generateUniqueCopySku = (baseSku) => {
			const cleanBase = String(baseSku || "ST-NEW").trim();
			const existingSkus = new Set(props.allProducts.map((p) => p.sku.toLowerCase()));
			let candidate = `${cleanBase}-COPY`;
			let counter = 2;
			while (existingSkus.has(candidate.toLowerCase())) {
				candidate = `${cleanBase}-COPY-${counter}`;
				counter++;
			}
			return candidate;
		};
		const initForm = () => {
			applyToGroup.value = false;
			groupSyncOptions.category = true;
			groupSyncOptions.specsAndAttrs = true;
			groupSyncOptions.pricesAndPromo = true;
			const defaultCategory = props.categories[0]?.name || "Наручные часы";
			if (!props.product || props.mode === "create") {
				Object.assign(productForm, {
					sku: "",
					groupId: "",
					colorName: "",
					category: defaultCategory,
					subcategory: "",
					name: "",
					specs: "",
					description: "",
					image: "",
					icon: "⌚",
					retailPrice: 25,
					wholesalePrice: 16,
					minWholesaleQty: 10,
					stock: 20,
					isHidden: false,
					oldRetailPrice: null,
					oldWholesalePrice: null,
					promoLabel: "",
					discountPercent: 0,
					attributes: [
						{
							label: "Механизм",
							value: "Кварцевый"
						},
						{
							label: "Материал",
							value: "Пластик"
						},
						{
							label: "Гарантия",
							value: "12 месяцев"
						}
					]
				});
				return;
			}
			const p = props.product;
			const isDuplicate = props.mode === "duplicate";
			const existingAttrs = Array.isArray(p.attributes) && p.attributes.length > 0 ? p.attributes.map((a) => ({
				label: a.label,
				value: a.value
			})) : [
				{
					label: "Механизм",
					value: p.mechanism || ""
				},
				{
					label: "Материал",
					value: p.caseMaterial || ""
				},
				{
					label: "Гарантия",
					value: p.warranty || "12 месяцев"
				}
			];
			Object.assign(productForm, {
				sku: isDuplicate ? generateUniqueCopySku(p.sku) : p.sku || "",
				groupId: p.groupId || "",
				colorName: p.colorName || "",
				category: p.category || defaultCategory,
				subcategory: p.subcategory || "",
				name: isDuplicate && p.name ? `${p.name} (копия)` : p.name || "",
				specs: p.specs || "",
				description: p.description || "",
				image: p.image || "",
				icon: p.icon || "⌚",
				retailPrice: p.retailPrice || 0,
				wholesalePrice: p.wholesalePrice || 0,
				minWholesaleQty: p.minWholesaleQty || 5,
				stock: p.stock ?? 0,
				isHidden: Boolean(p.isHidden),
				oldRetailPrice: p.oldRetailPrice || null,
				oldWholesalePrice: p.oldWholesalePrice || null,
				promoLabel: p.promoLabel || "",
				discountPercent: p.discountPercent || 0,
				attributes: existingAttrs
			});
		};
		watch(() => [
			props.isOpen,
			props.mode,
			props.product
		], ([opened]) => {
			if (opened) initForm();
		}, { immediate: true });
		const availableSubcategories = computed(() => {
			return props.categories.find((c) => c.name === productForm.category)?.subcategories || [];
		});
		const siblingGroupProducts = computed(() => {
			const gid = String(productForm.groupId || "").trim().toLowerCase();
			if (!gid) return [];
			const currentId = props.mode === "edit" ? props.product?.id : null;
			return props.allProducts.filter((item) => item.id !== currentId && String(item.groupId || "").trim().toLowerCase() === gid);
		});
		const copiedAttributes = /* @__PURE__ */ ref([]);
		try {
			const savedAttrs = localStorage.getItem(ATTR_CLIPBOARD_KEY);
			if (savedAttrs) {
				const parsed = JSON.parse(savedAttrs);
				if (Array.isArray(parsed)) copiedAttributes.value = parsed;
			}
		} catch {}
		const handleImageFileUpload = async (event) => {
			const file = event.target.files?.[0];
			if (!file) return;
			isUploadingImage.value = true;
			emit("error", "");
			try {
				const res = await api.adminUploadImage(file);
				if (res?.url) {
					productForm.image = res.url;
					emit("toast", "Фото загружено");
				}
			} catch (err) {
				emit("error", err.message || "Не удалось загрузить фото");
			} finally {
				isUploadingImage.value = false;
				event.target.value = "";
			}
		};
		const onDiscountPercentInput = () => {
			const pct = Number(productForm.discountPercent);
			if (!pct || pct <= 0) {
				if (productForm.oldRetailPrice && productForm.oldRetailPrice > productForm.retailPrice) productForm.retailPrice = Number(productForm.oldRetailPrice);
				productForm.oldRetailPrice = null;
				if (productForm.oldWholesalePrice && productForm.oldWholesalePrice > productForm.wholesalePrice) productForm.wholesalePrice = Number(productForm.oldWholesalePrice);
				productForm.oldWholesalePrice = null;
				return;
			}
			const clampedPct = Math.min(pct, 99);
			productForm.discountPercent = clampedPct;
			const multiplier = 1 - clampedPct / 100;
			const baseRetail = productForm.oldRetailPrice && productForm.oldRetailPrice > 0 ? Number(productForm.oldRetailPrice) : Number(productForm.retailPrice || 0);
			if (baseRetail > 0) {
				productForm.oldRetailPrice = baseRetail;
				productForm.retailPrice = Number((baseRetail * multiplier).toFixed(2));
			}
			if (productForm.oldWholesalePrice && productForm.oldWholesalePrice > 0) productForm.wholesalePrice = Number((Number(productForm.oldWholesalePrice) * multiplier).toFixed(2));
		};
		const submitProductForm = async () => {
			emit("error", "");
			isSaving.value = true;
			const cleanAttributes = productForm.attributes.filter((a) => a.label.trim() && a.value.trim()).map((a) => ({
				label: a.label.trim(),
				value: a.value.trim()
			}));
			const payload = {
				sku: productForm.sku,
				groupId: productForm.groupId,
				colorName: productForm.colorName,
				category: productForm.category,
				subcategory: productForm.subcategory,
				name: productForm.name,
				specs: productForm.specs,
				description: productForm.description,
				image: productForm.image,
				icon: productForm.icon,
				retailPrice: Number(productForm.retailPrice),
				wholesalePrice: Number(productForm.wholesalePrice),
				minWholesaleQty: Number(productForm.minWholesaleQty),
				stock: Number(productForm.stock),
				isHidden: Boolean(productForm.isHidden),
				attributes: cleanAttributes,
				oldRetailPrice: productForm.oldRetailPrice ? Number(productForm.oldRetailPrice) : null,
				oldWholesalePrice: productForm.oldWholesalePrice ? Number(productForm.oldWholesalePrice) : null,
				promoLabel: productForm.promoLabel || ""
			};
			try {
				if (props.mode === "edit" && props.product?.id) await api.adminUpdateProduct(props.product.id, payload);
				else await api.adminCreateProduct(payload);
				let syncedCount = 0;
				if (applyToGroup.value && siblingGroupProducts.value.length > 0) {
					const sharedPatch = {};
					if (groupSyncOptions.category) {
						sharedPatch.category = payload.category;
						sharedPatch.subcategory = payload.subcategory;
					}
					if (groupSyncOptions.specsAndAttrs) {
						sharedPatch.specs = payload.specs;
						sharedPatch.description = payload.description;
						sharedPatch.attributes = cleanAttributes;
					}
					if (groupSyncOptions.pricesAndPromo) {
						sharedPatch.retailPrice = payload.retailPrice;
						sharedPatch.wholesalePrice = payload.wholesalePrice;
						sharedPatch.minWholesaleQty = payload.minWholesaleQty;
						sharedPatch.oldRetailPrice = payload.oldRetailPrice;
						sharedPatch.oldWholesalePrice = payload.oldWholesalePrice;
						sharedPatch.promoLabel = payload.promoLabel;
					}
					if (Object.keys(sharedPatch).length > 0) {
						await Promise.all(siblingGroupProducts.value.map((sibling) => api.adminUpdateProduct(sibling.id, sharedPatch)));
						syncedCount = siblingGroupProducts.value.length;
					}
				}
				if (syncedCount > 0) emit("toast", `Товар сохранён и синхронизирован с ${syncedCount} расцветками группы`);
				else emit("toast", props.mode === "edit" ? "Товар успешно обновлён" : "Новый товар добавлен в каталог");
				emit("saved");
				emit("close");
			} catch (err) {
				emit("error", err.message || "Ошибка сохранения товара");
			} finally {
				isSaving.value = false;
			}
		};
		return (_ctx, _cache) => {
			return __props.isOpen ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: "modal-overlay",
				onMousedown: _cache[28] || (_cache[28] = withModifiers((...args) => unref(backdrop).onBackdropMouseDown && unref(backdrop).onBackdropMouseDown(...args), ["self"])),
				onMouseup: _cache[29] || (_cache[29] = withModifiers((...args) => unref(backdrop).onBackdropMouseUp && unref(backdrop).onBackdropMouseUp(...args), ["self"]))
			}, [createBaseVNode("form", {
				class: "product-editor-modal",
				onSubmit: withModifiers(submitProductForm, ["prevent"])
			}, [
				createBaseVNode("div", _hoisted_1$9, [createBaseVNode("h3", null, toDisplayString(__props.mode === "edit" ? "Редактирование товара" : __props.mode === "duplicate" ? "Создание копии товара" : "Новый товар в каталог"), 1), createBaseVNode("button", {
					type: "button",
					class: "close-editor",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
				}, "✕")]),
				createBaseVNode("div", _hoisted_2$9, [
					createBaseVNode("div", _hoisted_3$9, [_cache[30] || (_cache[30] = createBaseVNode("label", null, "Артикул (SKU) *", -1)), withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => productForm.sku = $event),
						type: "text",
						required: "",
						placeholder: "Например: ST-3306"
					}, null, 512), [[vModelText, productForm.sku]])]),
					createBaseVNode("div", _hoisted_4$9, [createBaseVNode("div", _hoisted_5$8, [_cache[31] || (_cache[31] = createBaseVNode("label", null, "Категория *", -1)), withDirectives(createBaseVNode("select", {
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => productForm.category = $event),
						required: "",
						onChange: _cache[3] || (_cache[3] = ($event) => productForm.subcategory = "")
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.categories, (c) => {
						return openBlock(), createElementBlock("option", {
							key: c.id,
							value: c.name
						}, toDisplayString(c.name), 9, _hoisted_6$8);
					}), 128))], 544), [[vModelSelect, productForm.category]])]), createBaseVNode("div", _hoisted_7$8, [_cache[33] || (_cache[33] = createBaseVNode("label", null, "Подкатегория", -1)), withDirectives(createBaseVNode("select", {
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => productForm.subcategory = $event),
						disabled: availableSubcategories.value.length === 0 && !productForm.subcategory
					}, [
						_cache[32] || (_cache[32] = createBaseVNode("option", { value: "" }, "— Без подкатегории —", -1)),
						productForm.subcategory && !availableSubcategories.value.includes(productForm.subcategory) ? (openBlock(), createElementBlock("option", {
							key: 0,
							value: productForm.subcategory
						}, toDisplayString(productForm.subcategory) + " (нет в справочнике категории) ", 9, _hoisted_9$8)) : createCommentVNode("", true),
						(openBlock(true), createElementBlock(Fragment, null, renderList(availableSubcategories.value, (sub) => {
							return openBlock(), createElementBlock("option", {
								key: sub,
								value: sub
							}, toDisplayString(sub), 9, _hoisted_10$8);
						}), 128))
					], 8, _hoisted_8$8), [[vModelSelect, productForm.subcategory]])])]),
					createBaseVNode("div", _hoisted_11$8, [_cache[34] || (_cache[34] = createBaseVNode("label", null, "Полное название товара *", -1)), withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => productForm.name = $event),
						type: "text",
						required: "",
						placeholder: "Будильник настольный «Modern Square» (Белый)"
					}, null, 512), [[vModelText, productForm.name]])]),
					createBaseVNode("div", _hoisted_12$6, [createBaseVNode("div", _hoisted_13$4, [_cache[35] || (_cache[35] = createBaseVNode("label", null, "ID группы цветов (для объединения вариантов)", -1)), withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => productForm.groupId = $event),
						type: "text",
						placeholder: "alarm-330"
					}, null, 512), [[vModelText, productForm.groupId]])]), createBaseVNode("div", _hoisted_14$4, [_cache[36] || (_cache[36] = createBaseVNode("label", null, "Название цвета (для переключателя)", -1)), withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => productForm.colorName = $event),
						type: "text",
						placeholder: "Белый"
					}, null, 512), [[vModelText, productForm.colorName]])])]),
					siblingGroupProducts.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_15$3, [createBaseVNode("label", _hoisted_16$3, [
						withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => applyToGroup.value = $event),
							type: "checkbox"
						}, null, 512), [[vModelCheckbox, applyToGroup.value]]),
						createVNode(unref(Layers), {
							size: 16,
							color: "#0284c7"
						}),
						createBaseVNode("span", null, [_cache[37] || (_cache[37] = createTextVNode(" Применить общие параметры ко всем цветам группы ", -1)), createBaseVNode("strong", null, "(ещё " + toDisplayString(siblingGroupProducts.value.length) + " шт.)", 1)])
					]), applyToGroup.value ? (openBlock(), createElementBlock("div", _hoisted_17$3, [
						createBaseVNode("label", _hoisted_18$3, [withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => groupSyncOptions.category = $event),
							type: "checkbox"
						}, null, 512), [[vModelCheckbox, groupSyncOptions.category]]), _cache[38] || (_cache[38] = createBaseVNode("span", null, "Категория и подкатегория", -1))]),
						createBaseVNode("label", _hoisted_19$2, [withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => groupSyncOptions.specsAndAttrs = $event),
							type: "checkbox"
						}, null, 512), [[vModelCheckbox, groupSyncOptions.specsAndAttrs]]), _cache[39] || (_cache[39] = createBaseVNode("span", null, "Характеристики и описание", -1))]),
						createBaseVNode("label", _hoisted_20$2, [withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => groupSyncOptions.pricesAndPromo = $event),
							type: "checkbox"
						}, null, 512), [[vModelCheckbox, groupSyncOptions.pricesAndPromo]]), _cache[40] || (_cache[40] = createBaseVNode("span", null, "Цены, скидка и мин. опт", -1))]),
						_cache[41] || (_cache[41] = createBaseVNode("p", { class: "group-sync-note" }, " Артикул (SKU), название, цвет, фото и остаток у других расцветок останутся без изменений. ", -1))
					])) : createCommentVNode("", true)])) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_21$2, [
						_cache[42] || (_cache[42] = createBaseVNode("label", null, "Фотография товара", -1)),
						createBaseVNode("div", _hoisted_22$2, [createBaseVNode("label", _hoisted_23$2, [
							createVNode(unref(Upload), { size: 14 }),
							createBaseVNode("span", null, toDisplayString(isUploadingImage.value ? "Загрузка..." : "Выбрать файл с ПК"), 1),
							createBaseVNode("input", {
								type: "file",
								accept: "image/*",
								hidden: "",
								disabled: isUploadingImage.value,
								onChange: handleImageFileUpload
							}, null, 40, _hoisted_24$2)
						]), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => productForm.image = $event),
							type: "text",
							placeholder: "Или вставьте ссылку / путь к фото..."
						}, null, 512), [[vModelText, productForm.image]])]),
						productForm.image ? (openBlock(), createElementBlock("img", {
							key: 0,
							src: unref(resolveImageUrl)(productForm.image),
							class: "editor-img-preview",
							alt: "Предпросмотр"
						}, null, 8, _hoisted_25$2)) : createCommentVNode("", true)
					]),
					createBaseVNode("div", _hoisted_26$2, [_cache[43] || (_cache[43] = createBaseVNode("label", null, "Краткие характеристики (под заголовком в каталоге) *", -1)), withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => productForm.specs = $event),
						type: "text",
						required: "",
						placeholder: "Широкий экран • Кварцевый механизм • AA"
					}, null, 512), [[vModelText, productForm.specs]])]),
					createBaseVNode("div", _hoisted_27$2, [_cache[44] || (_cache[44] = createBaseVNode("label", null, "Подробное описание", -1)), withDirectives(createBaseVNode("textarea", {
						"onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => productForm.description = $event),
						rows: "2"
					}, null, 512), [[vModelText, productForm.description]])]),
					createBaseVNode("div", _hoisted_28$2, [
						createBaseVNode("div", _hoisted_29$2, [_cache[45] || (_cache[45] = createBaseVNode("label", null, "Розница (BYN) *", -1)), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => productForm.retailPrice = $event),
							type: "number",
							step: "0.01",
							required: ""
						}, null, 512), [[
							vModelText,
							productForm.retailPrice,
							void 0,
							{ number: true }
						]])]),
						createBaseVNode("div", _hoisted_30$2, [_cache[46] || (_cache[46] = createBaseVNode("label", null, "Опт (BYN) *", -1)), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => productForm.wholesalePrice = $event),
							type: "number",
							step: "0.01",
							required: ""
						}, null, 512), [[
							vModelText,
							productForm.wholesalePrice,
							void 0,
							{ number: true }
						]])]),
						createBaseVNode("div", _hoisted_31$2, [_cache[47] || (_cache[47] = createBaseVNode("label", null, "Мин. опт (шт.)", -1)), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => productForm.minWholesaleQty = $event),
							type: "number",
							min: "1"
						}, null, 512), [[
							vModelText,
							productForm.minWholesaleQty,
							void 0,
							{ number: true }
						]])]),
						createBaseVNode("div", _hoisted_32$2, [_cache[48] || (_cache[48] = createBaseVNode("label", null, "Остаток (шт.)", -1)), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => productForm.stock = $event),
							type: "number",
							min: "0"
						}, null, 512), [[
							vModelText,
							productForm.stock,
							void 0,
							{ number: true }
						]])])
					]),
					createBaseVNode("div", { class: normalizeClass(["visibility-editor-box", { active: productForm.isHidden }]) }, [createBaseVNode("label", _hoisted_33$2, [
						withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => productForm.isHidden = $event),
							type: "checkbox"
						}, null, 512), [[vModelCheckbox, productForm.isHidden]]),
						createVNode(unref(EyeOff), { size: 16 }),
						_cache[49] || (_cache[49] = createBaseVNode("div", null, [createBaseVNode("strong", null, "Скрыть товар из каталога (витрины)"), createBaseVNode("span", null, " Карточка останется в базе данных и админке, но покупатели не увидят её на сайте и не смогут оформить заказ. ")], -1))
					])], 2),
					createBaseVNode("div", _hoisted_34$2, [_cache[54] || (_cache[54] = createBaseVNode("div", { class: "promo-editor-title" }, "Скидка и акция (необязательно)", -1)), createBaseVNode("div", _hoisted_35$2, [
						createBaseVNode("div", _hoisted_36$2, [_cache[50] || (_cache[50] = createBaseVNode("label", null, "Скидка (%)", -1)), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => productForm.discountPercent = $event),
							type: "number",
							min: "0",
							max: "99",
							step: "1",
							placeholder: "Напр. 20",
							onInput: onDiscountPercentInput
						}, null, 544), [[
							vModelText,
							productForm.discountPercent,
							void 0,
							{ number: true }
						]])]),
						createBaseVNode("div", _hoisted_37$2, [_cache[51] || (_cache[51] = createBaseVNode("label", null, "Старая розн. цена (BYN)", -1)), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => productForm.oldRetailPrice = $event),
							type: "number",
							step: "0.01",
							min: "0",
							placeholder: "Авто"
						}, null, 512), [[
							vModelText,
							productForm.oldRetailPrice,
							void 0,
							{ number: true }
						]])]),
						createBaseVNode("div", _hoisted_38$1, [_cache[52] || (_cache[52] = createBaseVNode("label", null, "Старая опт. цена (BYN)", -1)), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[22] || (_cache[22] = ($event) => productForm.oldWholesalePrice = $event),
							type: "number",
							step: "0.01",
							min: "0",
							placeholder: "Необяз."
						}, null, 512), [[
							vModelText,
							productForm.oldWholesalePrice,
							void 0,
							{ number: true }
						]])]),
						createBaseVNode("div", _hoisted_39$1, [_cache[53] || (_cache[53] = createBaseVNode("label", null, "Бейдж акции (текст)", -1)), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => productForm.promoLabel = $event),
							type: "text",
							maxlength: "24",
							placeholder: "Авто (-20%)"
						}, null, 512), [[vModelText, productForm.promoLabel]])])
					])]),
					createVNode(AdminProductAttributes_default, {
						modelValue: productForm.attributes,
						"onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => productForm.attributes = $event),
						onToast: _cache[25] || (_cache[25] = ($event) => emit("toast", $event)),
						onError: _cache[26] || (_cache[26] = ($event) => emit("error", $event))
					}, null, 8, ["modelValue"])
				]),
				createBaseVNode("div", _hoisted_40$1, [createBaseVNode("button", {
					type: "button",
					class: "btn-cancel",
					onClick: _cache[27] || (_cache[27] = ($event) => emit("close"))
				}, "Отмена"), createBaseVNode("button", {
					type: "submit",
					class: "btn-submit-prod",
					disabled: isSaving.value
				}, toDisplayString(isSaving.value ? "Сохранение..." : "Сохранить товар"), 9, _hoisted_41$1)])
			], 32)], 32)) : createCommentVNode("", true);
		};
	}
}, [["__scopeId", "data-v-d168e87c"]]);
// src/components/admin/AdminProductRow.vue
var _hoisted_1$8 = { style: { "text-align": "center" } };
var _hoisted_2$8 = [
	"checked",
	"disabled",
	"title"
];
var _hoisted_3$8 = {
	key: 0,
	class: "group-cell-box"
};
var _hoisted_4$8 = { class: "sub-text" };
var _hoisted_5$7 = { class: "prod-cell" };
var _hoisted_6$7 = ["src"];
var _hoisted_7$7 = {
	key: 0,
	class: "admin-hidden-tag"
};
var _hoisted_8$7 = {
	key: 1,
	class: "admin-color-tag"
};
var _hoisted_9$7 = {
	key: 2,
	class: "admin-promo-tag"
};
var _hoisted_10$7 = { class: "sub-text" };
var _hoisted_11$7 = { class: "row-actions" };
var _hoisted_12$5 = ["disabled", "title"];
var AdminProductRow_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AdminProductRow",
	props: {
		product: {
			type: Object,
			required: true
		},
		draft: {
			type: Object,
			default: null
		},
		activeGroupFilter: {
			type: String,
			default: ""
		},
		isSelectedForDelete: {
			type: Boolean,
			default: false
		},
		canBeBulkDeleted: {
			type: Boolean,
			default: false
		},
		isDirty: {
			type: Boolean,
			default: false
		},
		isTogglingVisibility: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"save-row",
		"toggle-visibility",
		"edit",
		"duplicate",
		"delete",
		"filter-group",
		"toggle-select"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("tr", { class: normalizeClass({
				"row-dirty": __props.isDirty,
				"row-hidden": __props.product.isHidden
			}) }, [
				createBaseVNode("td", _hoisted_1$8, [createBaseVNode("input", {
					type: "checkbox",
					checked: __props.isSelectedForDelete,
					disabled: !__props.canBeBulkDeleted,
					title: __props.canBeBulkDeleted ? "Выбрать для удаления" : "Удаление доступно только если остаток = 0 и карточка скрыта",
					onChange: _cache[0] || (_cache[0] = ($event) => emit("toggle-select", __props.product))
				}, null, 40, _hoisted_2$8)]),
				createBaseVNode("td", null, [createBaseVNode("strong", null, toDisplayString(__props.product.sku), 1), __props.product.groupId ? (openBlock(), createElementBlock("div", _hoisted_3$8, [createBaseVNode("span", _hoisted_4$8, "Группа: " + toDisplayString(__props.product.groupId), 1), __props.activeGroupFilter !== __props.product.groupId ? (openBlock(), createElementBlock("button", {
					key: 0,
					type: "button",
					class: "btn-group-filter",
					title: "Показать все расцветки этой модели",
					onClick: _cache[1] || (_cache[1] = ($event) => emit("filter-group", __props.product.groupId))
				}, " Все цвета группы ")) : createCommentVNode("", true)])) : createCommentVNode("", true)]),
				createBaseVNode("td", null, [createBaseVNode("div", _hoisted_5$7, [__props.product.image ? (openBlock(), createElementBlock("img", {
					key: 0,
					src: unref(resolveImageUrl)(__props.product.image),
					loading: "lazy",
					class: "mini-thumb",
					alt: ""
				}, null, 8, _hoisted_6$7)) : createCommentVNode("", true), createBaseVNode("div", null, [
					createBaseVNode("strong", null, toDisplayString(__props.product.name), 1),
					__props.product.isHidden ? (openBlock(), createElementBlock("span", _hoisted_7$7, " Скрыт с витрины ")) : createCommentVNode("", true),
					__props.product.colorName ? (openBlock(), createElementBlock("span", _hoisted_8$7, toDisplayString(__props.product.colorName), 1)) : createCommentVNode("", true),
					__props.product.discountPercent > 0 || __props.product.promoLabel ? (openBlock(), createElementBlock("span", _hoisted_9$7, toDisplayString(__props.product.promoLabel || `-${__props.product.discountPercent}%`), 1)) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_10$7, [createTextVNode(toDisplayString(__props.product.category), 1), __props.product.subcategory ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(" • " + toDisplayString(__props.product.subcategory), 1)], 64)) : createCommentVNode("", true)])
				])])]),
				createBaseVNode("td", null, [__props.draft ? withDirectives((openBlock(), createElementBlock("input", {
					key: 0,
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => __props.draft.retailPrice = $event),
					type: "number",
					step: "0.01",
					class: "num-input"
				}, null, 512)), [[
					vModelText,
					__props.draft.retailPrice,
					void 0,
					{ number: true }
				]]) : createCommentVNode("", true)]),
				createBaseVNode("td", null, [__props.draft ? withDirectives((openBlock(), createElementBlock("input", {
					key: 0,
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => __props.draft.wholesalePrice = $event),
					type: "number",
					step: "0.01",
					class: "num-input"
				}, null, 512)), [[
					vModelText,
					__props.draft.wholesalePrice,
					void 0,
					{ number: true }
				]]) : createCommentVNode("", true)]),
				createBaseVNode("td", null, [__props.draft ? withDirectives((openBlock(), createElementBlock("input", {
					key: 0,
					"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => __props.draft.stock = $event),
					type: "number",
					min: "0",
					class: normalizeClass(["num-input", { "zero-stock": __props.draft.stock <= 0 }])
				}, null, 2)), [[
					vModelText,
					__props.draft.stock,
					void 0,
					{ number: true }
				]]) : createCommentVNode("", true)]),
				createBaseVNode("td", null, [createBaseVNode("div", _hoisted_11$7, [
					createBaseVNode("button", {
						type: "button",
						class: "btn-icon save",
						title: "Сохранить цену и остаток",
						onClick: _cache[5] || (_cache[5] = ($event) => emit("save-row", __props.product.id))
					}, [createVNode(unref(Save), { size: 15 })]),
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["btn-icon visibility", { "is-hidden": __props.product.isHidden }]),
						disabled: __props.isTogglingVisibility,
						title: __props.product.isHidden ? "Показать товар в каталоге" : "Скрыть товар из каталога",
						onClick: _cache[6] || (_cache[6] = ($event) => emit("toggle-visibility", __props.product))
					}, [__props.product.isHidden ? (openBlock(), createBlock(unref(EyeOff), {
						key: 0,
						size: 15
					})) : (openBlock(), createBlock(unref(Eye), {
						key: 1,
						size: 15
					}))], 10, _hoisted_12$5),
					createBaseVNode("button", {
						type: "button",
						class: "btn-icon edit",
						title: "Редактировать карточку и характеристики",
						onClick: _cache[7] || (_cache[7] = ($event) => emit("edit", __props.product))
					}, [createVNode(unref(Pencil), { size: 15 })]),
					createBaseVNode("button", {
						type: "button",
						class: "btn-icon copy",
						title: "Дублировать карточку товара",
						onClick: _cache[8] || (_cache[8] = ($event) => emit("duplicate", __props.product))
					}, [createVNode(unref(Copy), { size: 15 })]),
					createBaseVNode("button", {
						type: "button",
						class: "btn-icon del",
						title: "Удалить товар",
						onClick: _cache[9] || (_cache[9] = ($event) => emit("delete", __props.product))
					}, [createVNode(unref(Trash2), { size: 15 })])
				])])
			], 2);
		};
	}
}, [["__scopeId", "data-v-b8cd8929"]]);
// src/composables/useAdminProductsFilters.js
/**
* Логика фильтрации, сортировки и пагинации для таблицы товаров.
* Filtering, sorting and pagination logic for the products table.
*
* @param {import('vue').Ref<Array>} products — все товары
* @param {import('vue').Ref<Array>} categories — категории
*/
function useAdminProductsFilters(products, categories) {
	const productSearch = /* @__PURE__ */ ref("");
	const selectedCategory = /* @__PURE__ */ ref("");
	const selectedSubcategory = /* @__PURE__ */ ref("");
	const activeStockChip = /* @__PURE__ */ ref("all");
	const activeGroupFilter = /* @__PURE__ */ ref("");
	const sortBy = /* @__PURE__ */ ref("default");
	const PAGE_SIZE = 40;
	const currentPage = /* @__PURE__ */ ref(1);
	const filterSubcategories = computed(() => {
		if (!selectedCategory.value) return [];
		return categories.value.find((c) => c.name === selectedCategory.value)?.subcategories || [];
	});
	const baseMatchedProducts = computed(() => {
		const q = productSearch.value.trim().toLowerCase();
		const grp = activeGroupFilter.value.trim().toLowerCase();
		return products.value.filter((p) => {
			if (grp && String(p.groupId || "").trim().toLowerCase() !== grp) return false;
			if (selectedCategory.value && p.category !== selectedCategory.value) return false;
			if (selectedSubcategory.value && p.subcategory !== selectedSubcategory.value) return false;
			if (!q) return true;
			return p.sku.toLowerCase().includes(q) || p.name.toLowerCase().includes(q) || p.groupId && p.groupId.toLowerCase().includes(q) || p.colorName && p.colorName.toLowerCase().includes(q);
		});
	});
	const chipCounts = computed(() => {
		const list = baseMatchedProducts.value;
		return {
			all: list.length,
			zero: list.filter((p) => (p.stock ?? 0) <= 0).length,
			low: list.filter((p) => (p.stock ?? 0) > 0 && (p.stock ?? 0) < 5).length,
			promo: list.filter((p) => (p.discountPercent ?? 0) > 0 || Boolean(p.promoLabel)).length,
			no_image: list.filter((p) => !p.image || !String(p.image).trim()).length,
			hidden: list.filter((p) => Boolean(p.isHidden)).length
		};
	});
	const filteredAndSortedProducts = computed(() => {
		let list = baseMatchedProducts.value;
		if (activeStockChip.value === "zero") list = list.filter((p) => (p.stock ?? 0) <= 0);
		else if (activeStockChip.value === "low") list = list.filter((p) => (p.stock ?? 0) > 0 && (p.stock ?? 0) < 5);
		else if (activeStockChip.value === "promo") list = list.filter((p) => (p.discountPercent ?? 0) > 0 || Boolean(p.promoLabel));
		else if (activeStockChip.value === "no_image") list = list.filter((p) => !p.image || !String(p.image).trim());
		else if (activeStockChip.value === "hidden") list = list.filter((p) => Boolean(p.isHidden));
		if (sortBy.value === "default") return list;
		const copy = [...list];
		if (sortBy.value === "stock_asc") copy.sort((a, b) => (a.stock ?? 0) - (b.stock ?? 0));
		else if (sortBy.value === "stock_desc") copy.sort((a, b) => (b.stock ?? 0) - (a.stock ?? 0));
		else if (sortBy.value === "price_asc") copy.sort((a, b) => (a.retailPrice ?? 0) - (b.retailPrice ?? 0));
		else if (sortBy.value === "price_desc") copy.sort((a, b) => (b.retailPrice ?? 0) - (a.retailPrice ?? 0));
		return copy;
	});
	const totalPages = computed(() => {
		return Math.max(1, Math.ceil(filteredAndSortedProducts.value.length / PAGE_SIZE));
	});
	const paginatedProducts = computed(() => {
		const start = (currentPage.value - 1) * PAGE_SIZE;
		return filteredAndSortedProducts.value.slice(start, start + PAGE_SIZE);
	});
	const visiblePageNumbers = computed(() => {
		const total = totalPages.value;
		const current = currentPage.value;
		const pages = [];
		for (let i = 1; i <= total; i++) if (i === 1 || i === total || i >= current - 2 && i <= current + 2) pages.push(i);
		else if (pages[pages.length - 1] !== "...") pages.push("...");
		return pages;
	});
	watch([
		productSearch,
		selectedCategory,
		selectedSubcategory,
		activeStockChip,
		activeGroupFilter,
		sortBy
	], () => {
		currentPage.value = 1;
	});
	watch(totalPages, (newTotal) => {
		if (currentPage.value > newTotal) currentPage.value = newTotal;
	});
	const filterByGroup = (groupId) => {
		activeGroupFilter.value = groupId;
		activeStockChip.value = "all";
	};
	const resetAllFilters = () => {
		productSearch.value = "";
		selectedCategory.value = "";
		selectedSubcategory.value = "";
		activeStockChip.value = "all";
		activeGroupFilter.value = "";
		sortBy.value = "default";
	};
	return {
		productSearch,
		selectedCategory,
		selectedSubcategory,
		activeStockChip,
		activeGroupFilter,
		sortBy,
		currentPage,
		PAGE_SIZE,
		filterSubcategories,
		chipCounts,
		filteredAndSortedProducts,
		paginatedProducts,
		totalPages,
		visiblePageNumbers,
		filterByGroup,
		resetAllFilters,
		hasActiveFilters: computed(() => {
			return Boolean(productSearch.value.trim() || selectedCategory.value || selectedSubcategory.value || activeStockChip.value !== "all" || activeGroupFilter.value || sortBy.value !== "default");
		})
	};
}
// src/components/admin/AdminProductsTab.vue
var _hoisted_1$7 = { class: "tab-content" };
var _hoisted_2$7 = { class: "products-toolbar" };
var _hoisted_3$7 = { class: "order-search-wrap" };
var _hoisted_4$7 = { class: "products-filter-row" };
var _hoisted_5$6 = ["value"];
var _hoisted_6$6 = ["value"];
var _hoisted_7$6 = { class: "order-filters-bar" };
var _hoisted_8$6 = { class: "filter-pill-count" };
var _hoisted_9$6 = { class: "filter-pill-count" };
var _hoisted_10$6 = { class: "filter-pill-count" };
var _hoisted_11$6 = { class: "filter-pill-count" };
var _hoisted_12$4 = { class: "filter-pill-count" };
var _hoisted_13$3 = { class: "filter-pill-count" };
var _hoisted_14$3 = {
	key: 0,
	class: "group-filter-banner"
};
var _hoisted_15$2 = { style: {
	"display": "flex",
	"align-items": "center",
	"gap": "8px"
} };
var _hoisted_16$2 = {
	key: 1,
	class: "bulk-save-bar"
};
var _hoisted_17$2 = { class: "bulk-save-info" };
var _hoisted_18$2 = { class: "bulk-save-actions" };
var _hoisted_19$1 = ["disabled"];
var _hoisted_20$1 = ["disabled"];
var _hoisted_21$1 = {
	key: 2,
	class: "bulk-delete-bar"
};
var _hoisted_22$1 = { class: "bulk-save-info" };
var _hoisted_23$1 = { class: "bulk-save-actions" };
var _hoisted_24$1 = ["disabled"];
var _hoisted_25$1 = ["disabled"];
var _hoisted_26$1 = {
	key: 3,
	class: "empty-box"
};
var _hoisted_27$1 = { class: "products-table-wrap" };
var _hoisted_28$1 = { class: "admin-table" };
var _hoisted_29$1 = { style: {
	"width": "38px",
	"text-align": "center"
} };
var _hoisted_30$1 = ["checked", "disabled"];
var _hoisted_31$1 = {
	key: 0,
	class: "admin-pagination"
};
var _hoisted_32$1 = { class: "pagination-info" };
var _hoisted_33$1 = { class: "pagination-controls" };
var _hoisted_34$1 = ["disabled"];
var _hoisted_35$1 = {
	key: 0,
	class: "page-dots"
};
var _hoisted_36$1 = ["onClick"];
var _hoisted_37$1 = ["disabled"];
var AdminProductsTab_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AdminProductsTab",
	props: {
		products: {
			type: Array,
			default: () => []
		},
		categories: {
			type: Array,
			default: () => []
		},
		quickDrafts: {
			type: Object,
			default: () => ({})
		}
	},
	emits: [
		"updated",
		"toast",
		"error"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { productSearch, selectedCategory, selectedSubcategory, activeStockChip, activeGroupFilter, sortBy, currentPage, PAGE_SIZE, filterSubcategories, chipCounts, filteredAndSortedProducts, paginatedProducts, totalPages, visiblePageNumbers, filterByGroup, resetAllFilters, hasActiveFilters } = useAdminProductsFilters(computed(() => props.products), computed(() => props.categories));
		const isModalOpen = /* @__PURE__ */ ref(false);
		const modalMode = /* @__PURE__ */ ref("create");
		const modalProduct = /* @__PURE__ */ ref(null);
		const openCreateProductModal = () => {
			modalMode.value = "create";
			modalProduct.value = null;
			isModalOpen.value = true;
		};
		const openEditProductModal = (product) => {
			modalMode.value = "edit";
			modalProduct.value = product;
			isModalOpen.value = true;
		};
		const openDuplicateProductModal = (product) => {
			modalMode.value = "duplicate";
			modalProduct.value = product;
			isModalOpen.value = true;
		};
		const isBulkSaving = /* @__PURE__ */ ref(false);
		const isRowDirty = (product) => {
			const draft = props.quickDrafts[product.id];
			if (!draft) return false;
			return Number(draft.retailPrice) !== Number(product.retailPrice) || Number(draft.wholesalePrice) !== Number(product.wholesalePrice) || Number(draft.stock) !== Number(product.stock ?? 0);
		};
		const dirtyProducts = computed(() => props.products.filter((p) => isRowDirty(p)));
		const discardQuickDrafts = () => {
			for (const p of dirtyProducts.value) if (props.quickDrafts[p.id]) {
				props.quickDrafts[p.id].retailPrice = p.retailPrice;
				props.quickDrafts[p.id].wholesalePrice = p.wholesalePrice;
				props.quickDrafts[p.id].stock = p.stock ?? 0;
			}
		};
		const saveQuickProductRow = async (productId) => {
			const draft = props.quickDrafts[productId];
			if (!draft) return;
			emit("error", "");
			try {
				await api.adminUpdateProduct(productId, {
					retailPrice: Number(draft.retailPrice),
					wholesalePrice: Number(draft.wholesalePrice),
					stock: Number(draft.stock)
				});
				const target = props.products.find((p) => p.id === productId);
				if (target) {
					target.retailPrice = Number(draft.retailPrice);
					target.wholesalePrice = Number(draft.wholesalePrice);
					target.stock = Number(draft.stock);
				}
				emit("toast", "Цена и остаток обновлены");
			} catch (err) {
				emit("error", err.message || "Ошибка обновления товара");
			}
		};
		const saveAllDirtyProducts = async () => {
			const targets = dirtyProducts.value;
			if (targets.length === 0) return;
			isBulkSaving.value = true;
			emit("error", "");
			try {
				await Promise.all(targets.map((p) => {
					const draft = props.quickDrafts[p.id];
					return api.adminUpdateProduct(p.id, {
						retailPrice: Number(draft.retailPrice),
						wholesalePrice: Number(draft.wholesalePrice),
						stock: Number(draft.stock)
					});
				}));
				for (const p of targets) {
					const draft = props.quickDrafts[p.id];
					p.retailPrice = Number(draft.retailPrice);
					p.wholesalePrice = Number(draft.wholesalePrice);
					p.stock = Number(draft.stock);
				}
				emit("toast", `Успешно сохранено изменений: ${targets.length} поз.`);
			} catch (err) {
				emit("error", err.message || "Ошибка при массовом сохранении");
			} finally {
				isBulkSaving.value = false;
			}
		};
		const togglingVisibilityIds = /* @__PURE__ */ ref({});
		const toggleProductVisibility = async (product) => {
			if (togglingVisibilityIds.value[product.id]) return;
			const nextHiddenState = !product.isHidden;
			togglingVisibilityIds.value[product.id] = true;
			emit("error", "");
			try {
				await api.adminToggleProductVisibility(product.id, nextHiddenState);
				product.isHidden = nextHiddenState;
				emit("updated");
				emit("toast", nextHiddenState ? `Товар «${product.name}» скрыт из каталога` : `Товар «${product.name}» снова отображается в каталоге`);
			} catch (err) {
				emit("error", err.message || "Не удалось изменить видимость товара");
			} finally {
				delete togglingVisibilityIds.value[product.id];
			}
		};
		const deleteProductItem = async (product) => {
			if (!confirm(`Удалить товар «${product.name}» (${product.sku})?`)) return;
			emit("error", "");
			try {
				await api.adminDeleteProduct(product.id);
				emit("updated");
				emit("toast", "Товар удалён");
			} catch (err) {
				emit("error", err.message || "Ошибка удаления товара");
			}
		};
		const selectedDeleteIds = /* @__PURE__ */ ref(/* @__PURE__ */ new Set());
		const isBulkDeleting = /* @__PURE__ */ ref(false);
		const canProductBeBulkDeleted = (product) => (product.stock ?? 0) <= 0 && Boolean(product.isHidden);
		const isSelectedForDelete = (id) => selectedDeleteIds.value.has(id);
		const toggleSelectForDelete = (product) => {
			if (!canProductBeBulkDeleted(product)) return;
			const next = new Set(selectedDeleteIds.value);
			if (next.has(product.id)) next.delete(product.id);
			else next.add(product.id);
			selectedDeleteIds.value = next;
		};
		const deletableOnCurrentPage = computed(() => paginatedProducts.value.filter((p) => canProductBeBulkDeleted(p)));
		const allDeletableOnPageSelected = computed(() => {
			if (deletableOnCurrentPage.value.length === 0) return false;
			return deletableOnCurrentPage.value.every((p) => selectedDeleteIds.value.has(p.id));
		});
		const toggleSelectAllDeletableOnPage = () => {
			const next = new Set(selectedDeleteIds.value);
			if (allDeletableOnPageSelected.value) deletableOnCurrentPage.value.forEach((p) => next.delete(p.id));
			else deletableOnCurrentPage.value.forEach((p) => next.add(p.id));
			selectedDeleteIds.value = next;
		};
		const clearDeleteSelection = () => {
			selectedDeleteIds.value = /* @__PURE__ */ new Set();
		};
		const executeBulkDelete = async () => {
			const ids = Array.from(selectedDeleteIds.value);
			if (ids.length === 0) return;
			if (!confirm(`Безвозвратно удалить выбранные скрытые товары с нулевым остатком (${ids.length} шт.)?`)) return;
			isBulkDeleting.value = true;
			emit("error", "");
			try {
				const res = await api.adminBulkDeleteProducts(ids);
				selectedDeleteIds.value = /* @__PURE__ */ new Set();
				emit("updated");
				let msg = `Удалено карточек: ${res.deletedCount} шт.`;
				if (res.skippedSkus?.length) msg += ` (пропущено с остатком > 0 или не скрытых: ${res.skippedSkus.length})`;
				emit("toast", msg);
			} catch (err) {
				emit("error", err.message || "Ошибка массового удаления товаров");
			} finally {
				isBulkDeleting.value = false;
			}
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$7, [
				createBaseVNode("div", _hoisted_2$7, [createBaseVNode("div", _hoisted_3$7, [withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => /* @__PURE__ */ isRef(productSearch) ? productSearch.value = $event : null),
					type: "text",
					class: "admin-search-input",
					placeholder: "Поиск по артикулу, названию, цвету или группе..."
				}, null, 512), [[vModelText, unref(productSearch)]]), unref(productSearch) ? (openBlock(), createElementBlock("button", {
					key: 0,
					type: "button",
					class: "btn-clear-order-search",
					title: "Очистить поиск",
					onClick: _cache[1] || (_cache[1] = ($event) => productSearch.value = "")
				}, [createVNode(unref(X), { size: 14 })])) : createCommentVNode("", true)]), createBaseVNode("button", {
					type: "button",
					class: "btn-add-product",
					onClick: openCreateProductModal
				}, " + Добавить товар ")]),
				createBaseVNode("div", _hoisted_4$7, [
					withDirectives(createBaseVNode("select", {
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => /* @__PURE__ */ isRef(selectedCategory) ? selectedCategory.value = $event : null),
						class: "admin-select",
						onChange: _cache[3] || (_cache[3] = ($event) => selectedSubcategory.value = "")
					}, [_cache[21] || (_cache[21] = createBaseVNode("option", { value: "" }, "Все категории", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(__props.categories, (c) => {
						return openBlock(), createElementBlock("option", {
							key: c.id,
							value: c.name
						}, toDisplayString(c.name), 9, _hoisted_5$6);
					}), 128))], 544), [[vModelSelect, unref(selectedCategory)]]),
					unref(filterSubcategories).length > 0 ? withDirectives((openBlock(), createElementBlock("select", {
						key: 0,
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => /* @__PURE__ */ isRef(selectedSubcategory) ? selectedSubcategory.value = $event : null),
						class: "admin-select"
					}, [_cache[22] || (_cache[22] = createBaseVNode("option", { value: "" }, "Все подкатегории", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(unref(filterSubcategories), (sub) => {
						return openBlock(), createElementBlock("option", {
							key: sub,
							value: sub
						}, toDisplayString(sub), 9, _hoisted_6$6);
					}), 128))], 512)), [[vModelSelect, unref(selectedSubcategory)]]) : createCommentVNode("", true),
					withDirectives(createBaseVNode("select", {
						"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => /* @__PURE__ */ isRef(sortBy) ? sortBy.value = $event : null),
						class: "admin-select"
					}, [..._cache[23] || (_cache[23] = [createStaticVNode("<option value=\"default\" data-v-d0f3f28d>Сортировка: по умолчанию</option><option value=\"stock_asc\" data-v-d0f3f28d>Остаток: сначала меньше</option><option value=\"stock_desc\" data-v-d0f3f28d>Остаток: сначала больше</option><option value=\"price_asc\" data-v-d0f3f28d>Розница: дешевле -&gt; дороже</option><option value=\"price_desc\" data-v-d0f3f28d>Розница: дороже -&gt; дешевле</option>", 5)])], 512), [[vModelSelect, unref(sortBy)]]),
					unref(hasActiveFilters) ? (openBlock(), createElementBlock("button", {
						key: 1,
						type: "button",
						class: "btn-reset-filters-inline",
						onClick: _cache[6] || (_cache[6] = (...args) => unref(resetAllFilters) && unref(resetAllFilters)(...args))
					}, [createVNode(unref(RotateCcw), { size: 14 }), _cache[24] || (_cache[24] = createBaseVNode("span", null, "Сбросить фильтры", -1))])) : createCommentVNode("", true)
				]),
				createBaseVNode("div", _hoisted_7$6, [
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["filter-pill-btn", { active: unref(activeStockChip) === "all" }]),
						onClick: _cache[7] || (_cache[7] = ($event) => activeStockChip.value = "all")
					}, [_cache[25] || (_cache[25] = createBaseVNode("span", null, "Все", -1)), createBaseVNode("span", _hoisted_8$6, toDisplayString(unref(chipCounts).all), 1)], 2),
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["filter-pill-btn", { active: unref(activeStockChip) === "zero" }]),
						onClick: _cache[8] || (_cache[8] = ($event) => activeStockChip.value = "zero")
					}, [_cache[26] || (_cache[26] = createBaseVNode("span", null, "Нет в наличии (0)", -1)), createBaseVNode("span", _hoisted_9$6, toDisplayString(unref(chipCounts).zero), 1)], 2),
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["filter-pill-btn", { active: unref(activeStockChip) === "low" }]),
						onClick: _cache[9] || (_cache[9] = ($event) => activeStockChip.value = "low")
					}, [_cache[27] || (_cache[27] = createBaseVNode("span", null, "Мало (< 5 шт.)", -1)), createBaseVNode("span", _hoisted_10$6, toDisplayString(unref(chipCounts).low), 1)], 2),
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["filter-pill-btn", { active: unref(activeStockChip) === "promo" }]),
						onClick: _cache[10] || (_cache[10] = ($event) => activeStockChip.value = "promo")
					}, [_cache[28] || (_cache[28] = createBaseVNode("span", null, "Со скидкой", -1)), createBaseVNode("span", _hoisted_11$6, toDisplayString(unref(chipCounts).promo), 1)], 2),
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["filter-pill-btn", { active: unref(activeStockChip) === "no_image" }]),
						onClick: _cache[11] || (_cache[11] = ($event) => activeStockChip.value = "no_image")
					}, [_cache[29] || (_cache[29] = createBaseVNode("span", null, "Без фото", -1)), createBaseVNode("span", _hoisted_12$4, toDisplayString(unref(chipCounts).no_image), 1)], 2),
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["filter-pill-btn", { active: unref(activeStockChip) === "hidden" }]),
						onClick: _cache[12] || (_cache[12] = ($event) => activeStockChip.value = "hidden")
					}, [_cache[30] || (_cache[30] = createBaseVNode("span", null, "Скрытые", -1)), createBaseVNode("span", _hoisted_13$3, toDisplayString(unref(chipCounts).hidden), 1)], 2)
				]),
				unref(activeGroupFilter) ? (openBlock(), createElementBlock("div", _hoisted_14$3, [createBaseVNode("div", _hoisted_15$2, [createVNode(unref(Palette), { size: 16 }), createBaseVNode("span", null, [
					_cache[31] || (_cache[31] = createTextVNode("Показаны все расцветки группы: ", -1)),
					createBaseVNode("strong", null, toDisplayString(unref(activeGroupFilter)), 1),
					createTextVNode(" (" + toDisplayString(unref(filteredAndSortedProducts).length) + " шт.)", 1)
				])]), createBaseVNode("button", {
					type: "button",
					class: "btn-clear-group",
					onClick: _cache[13] || (_cache[13] = ($event) => activeGroupFilter.value = "")
				}, [createVNode(unref(X), { size: 14 }), _cache[32] || (_cache[32] = createBaseVNode("span", null, "Показать весь каталог", -1))])])) : createCommentVNode("", true),
				dirtyProducts.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_16$2, [createBaseVNode("div", _hoisted_17$2, [_cache[33] || (_cache[33] = createTextVNode("Несохранённые правки в строках: ", -1)), createBaseVNode("strong", null, toDisplayString(dirtyProducts.value.length), 1)]), createBaseVNode("div", _hoisted_18$2, [createBaseVNode("button", {
					type: "button",
					class: "btn-discard-bulk",
					disabled: isBulkSaving.value,
					onClick: discardQuickDrafts
				}, "Отменить правки", 8, _hoisted_19$1), createBaseVNode("button", {
					type: "button",
					class: "btn-save-bulk",
					disabled: isBulkSaving.value,
					onClick: saveAllDirtyProducts
				}, [createVNode(unref(CheckCheck), { size: 16 }), createBaseVNode("span", null, toDisplayString(isBulkSaving.value ? "Сохранение..." : `Сохранить все изменения (${dirtyProducts.value.length})`), 1)], 8, _hoisted_20$1)])])) : createCommentVNode("", true),
				selectedDeleteIds.value.size > 0 ? (openBlock(), createElementBlock("div", _hoisted_21$1, [createBaseVNode("div", _hoisted_22$1, [_cache[34] || (_cache[34] = createTextVNode("Выбрано для удаления (скрытые, остаток 0): ", -1)), createBaseVNode("strong", null, toDisplayString(selectedDeleteIds.value.size), 1)]), createBaseVNode("div", _hoisted_23$1, [createBaseVNode("button", {
					type: "button",
					class: "btn-discard-bulk",
					disabled: isBulkDeleting.value,
					onClick: clearDeleteSelection
				}, "Снять выделение", 8, _hoisted_24$1), createBaseVNode("button", {
					type: "button",
					class: "btn-delete-bulk",
					disabled: isBulkDeleting.value,
					onClick: executeBulkDelete
				}, [createVNode(unref(Trash2), { size: 15 }), createBaseVNode("span", null, toDisplayString(isBulkDeleting.value ? "Удаление..." : `Удалить выбранные (${selectedDeleteIds.value.size})`), 1)], 8, _hoisted_25$1)])])) : createCommentVNode("", true),
				unref(filteredAndSortedProducts).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_26$1, [_cache[35] || (_cache[35] = createBaseVNode("p", null, "По заданным фильтрам товары не найдены.", -1)), unref(hasActiveFilters) ? (openBlock(), createElementBlock("button", {
					key: 0,
					type: "button",
					class: "btn-reset-orders",
					onClick: _cache[14] || (_cache[14] = (...args) => unref(resetAllFilters) && unref(resetAllFilters)(...args))
				}, "Сбросить фильтры")) : createCommentVNode("", true)])) : (openBlock(), createElementBlock(Fragment, { key: 4 }, [createBaseVNode("div", _hoisted_27$1, [createBaseVNode("table", _hoisted_28$1, [createBaseVNode("thead", null, [createBaseVNode("tr", null, [
					createBaseVNode("th", _hoisted_29$1, [createBaseVNode("input", {
						type: "checkbox",
						checked: allDeletableOnPageSelected.value,
						disabled: deletableOnCurrentPage.value.length === 0,
						title: "Выбрать все скрытые товары с остатком 0 на этой странице",
						onChange: toggleSelectAllDeletableOnPage
					}, null, 40, _hoisted_30$1)]),
					_cache[36] || (_cache[36] = createBaseVNode("th", null, "Артикул / Группа", -1)),
					_cache[37] || (_cache[37] = createBaseVNode("th", null, "Товар", -1)),
					_cache[38] || (_cache[38] = createBaseVNode("th", null, "Розница (BYN)", -1)),
					_cache[39] || (_cache[39] = createBaseVNode("th", null, "Опт (BYN)", -1)),
					_cache[40] || (_cache[40] = createBaseVNode("th", null, "Остаток (шт.)", -1)),
					_cache[41] || (_cache[41] = createBaseVNode("th", null, "Действия", -1))
				])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(paginatedProducts), (p) => {
					return openBlock(), createBlock(AdminProductRow_default, {
						key: p.id,
						product: p,
						draft: __props.quickDrafts[p.id],
						"active-group-filter": unref(activeGroupFilter),
						"is-selected-for-delete": isSelectedForDelete(p.id),
						"can-be-bulk-deleted": canProductBeBulkDeleted(p),
						"is-dirty": isRowDirty(p),
						"is-toggling-visibility": Boolean(togglingVisibilityIds.value[p.id]),
						onSaveRow: saveQuickProductRow,
						onToggleVisibility: toggleProductVisibility,
						onEdit: openEditProductModal,
						onDuplicate: openDuplicateProductModal,
						onDelete: deleteProductItem,
						onFilterGroup: unref(filterByGroup),
						onToggleSelect: toggleSelectForDelete
					}, null, 8, [
						"product",
						"draft",
						"active-group-filter",
						"is-selected-for-delete",
						"can-be-bulk-deleted",
						"is-dirty",
						"is-toggling-visibility",
						"onFilterGroup"
					]);
				}), 128))])])]), unref(totalPages) > 1 ? (openBlock(), createElementBlock("div", _hoisted_31$1, [createBaseVNode("span", _hoisted_32$1, " Показано " + toDisplayString((unref(currentPage) - 1) * unref(PAGE_SIZE) + 1) + "–" + toDisplayString(Math.min(unref(currentPage) * unref(PAGE_SIZE), unref(filteredAndSortedProducts).length)) + " из " + toDisplayString(unref(filteredAndSortedProducts).length), 1), createBaseVNode("div", _hoisted_33$1, [
					createBaseVNode("button", {
						type: "button",
						class: "page-btn",
						disabled: unref(currentPage) === 1,
						onClick: _cache[15] || (_cache[15] = ($event) => currentPage.value--)
					}, [createVNode(unref(ChevronLeft), { size: 16 })], 8, _hoisted_34$1),
					(openBlock(true), createElementBlock(Fragment, null, renderList(unref(visiblePageNumbers), (page, idx) => {
						return openBlock(), createElementBlock(Fragment, { key: idx }, [page === "..." ? (openBlock(), createElementBlock("span", _hoisted_35$1, "...")) : (openBlock(), createElementBlock("button", {
							key: 1,
							type: "button",
							class: normalizeClass(["page-btn", { active: unref(currentPage) === page }]),
							onClick: ($event) => currentPage.value = page
						}, toDisplayString(page), 11, _hoisted_36$1))], 64);
					}), 128)),
					createBaseVNode("button", {
						type: "button",
						class: "page-btn",
						disabled: unref(currentPage) === unref(totalPages),
						onClick: _cache[16] || (_cache[16] = ($event) => currentPage.value++)
					}, [createVNode(unref(ChevronRight), { size: 16 })], 8, _hoisted_37$1)
				])])) : createCommentVNode("", true)], 64)),
				createVNode(AdminProductModal_default, {
					"is-open": isModalOpen.value,
					mode: modalMode.value,
					product: modalProduct.value,
					categories: __props.categories,
					"all-products": __props.products,
					onClose: _cache[17] || (_cache[17] = ($event) => isModalOpen.value = false),
					onSaved: _cache[18] || (_cache[18] = ($event) => emit("updated")),
					onToast: _cache[19] || (_cache[19] = ($event) => emit("toast", $event)),
					onError: _cache[20] || (_cache[20] = ($event) => emit("error", $event))
				}, null, 8, [
					"is-open",
					"mode",
					"product",
					"categories",
					"all-products"
				])
			]);
		};
	}
}, [["__scopeId", "data-v-d0f3f28d"]]);
// src/components/admin/AdminCategoryModal.vue
var _hoisted_1$6 = { class: "editor-head" };
var _hoisted_2$6 = { class: "editor-body" };
var _hoisted_3$6 = { class: "form-grid-2" };
var _hoisted_4$6 = { class: "f-group" };
var _hoisted_5$5 = { class: "f-group" };
var _hoisted_6$5 = { class: "f-group" };
var _hoisted_7$5 = { class: "icon-picker-grid" };
var _hoisted_8$5 = ["onClick"];
var _hoisted_9$5 = { class: "attrs-editor" };
var _hoisted_10$5 = ["onUpdate:modelValue"];
var _hoisted_11$5 = ["onClick"];
var _hoisted_12$3 = { class: "editor-foot" };
var AdminCategoryModal_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AdminCategoryModal",
	props: {
		isOpen: {
			type: Boolean,
			default: false
		},
		category: {
			type: Object,
			default: null
		},
		totalCategories: {
			type: Number,
			default: 0
		}
	},
	emits: [
		"close",
		"saved",
		"toast",
		"error"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const backdrop = useBackdropClose(() => emit("close"));
		const categoryForm = /* @__PURE__ */ reactive({
			name: "",
			icon: "watch",
			sortOrder: 0,
			subcategories: [""]
		});
		watch(() => props.isOpen, (opened) => {
			if (!opened) return;
			if (props.category) Object.assign(categoryForm, {
				name: props.category.name,
				icon: props.category.icon || "watch",
				sortOrder: props.category.sortOrder || 0,
				subcategories: Array.isArray(props.category.subcategories) && props.category.subcategories.length > 0 ? [...props.category.subcategories] : [""]
			});
			else Object.assign(categoryForm, {
				name: "",
				icon: "watch",
				sortOrder: props.totalCategories + 1,
				subcategories: [""]
			});
		}, { immediate: true });
		const addSubcategoryRow = () => categoryForm.subcategories.push("");
		const removeSubcategoryRow = (idx) => categoryForm.subcategories.splice(idx, 1);
		const submitForm = async () => {
			emit("error", "");
			const payload = {
				name: categoryForm.name.trim(),
				icon: categoryForm.icon,
				sortOrder: Number(categoryForm.sortOrder),
				subcategories: categoryForm.subcategories.filter((s) => s.trim())
			};
			try {
				if (props.category?.id) {
					await api.adminUpdateCategory(props.category.id, payload);
					emit("toast", "Категория обновлена");
				} else {
					await api.adminCreateCategory(payload);
					emit("toast", "Категория создана");
				}
				emit("saved");
				emit("close");
			} catch (err) {
				emit("error", err.message || "Ошибка сохранения категории");
			}
		};
		return (_ctx, _cache) => {
			return __props.isOpen ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: "modal-overlay",
				onMousedown: _cache[4] || (_cache[4] = withModifiers((...args) => unref(backdrop).onBackdropMouseDown && unref(backdrop).onBackdropMouseDown(...args), ["self"])),
				onMouseup: _cache[5] || (_cache[5] = withModifiers((...args) => unref(backdrop).onBackdropMouseUp && unref(backdrop).onBackdropMouseUp(...args), ["self"]))
			}, [createBaseVNode("form", {
				class: "product-editor-modal",
				onSubmit: withModifiers(submitForm, ["prevent"])
			}, [
				createBaseVNode("div", _hoisted_1$6, [createBaseVNode("h3", null, toDisplayString(__props.category?.id ? "Редактирование категории" : "Новая категория"), 1), createBaseVNode("button", {
					type: "button",
					class: "close-editor",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
				}, "✕")]),
				createBaseVNode("div", _hoisted_2$6, [
					createBaseVNode("div", _hoisted_3$6, [createBaseVNode("div", _hoisted_4$6, [_cache[6] || (_cache[6] = createBaseVNode("label", null, "Название раздела *", -1)), withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => categoryForm.name = $event),
						type: "text",
						required: "",
						placeholder: "Например: Настенные часы"
					}, null, 512), [[vModelText, categoryForm.name]])]), createBaseVNode("div", _hoisted_5$5, [_cache[7] || (_cache[7] = createBaseVNode("label", null, "Порядок в меню", -1)), withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => categoryForm.sortOrder = $event),
						type: "number"
					}, null, 512), [[
						vModelText,
						categoryForm.sortOrder,
						void 0,
						{ number: true }
					]])])]),
					createBaseVNode("div", _hoisted_6$5, [_cache[8] || (_cache[8] = createBaseVNode("label", null, "Иконка раздела", -1)), createBaseVNode("div", _hoisted_7$5, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(CATEGORY_ICON_OPTIONS), (opt) => {
						return openBlock(), createElementBlock("button", {
							key: opt.key,
							type: "button",
							class: normalizeClass(["icon-pick-btn", { active: categoryForm.icon === opt.key }]),
							onClick: ($event) => categoryForm.icon = opt.key
						}, [createVNode(CategoryIcon_default, {
							icon: opt.key,
							size: 18
						}, null, 8, ["icon"]), createBaseVNode("span", null, toDisplayString(opt.label), 1)], 10, _hoisted_8$5);
					}), 128))])]),
					createBaseVNode("div", _hoisted_9$5, [createBaseVNode("div", { class: "attrs-head" }, [_cache[9] || (_cache[9] = createBaseVNode("label", null, "Подкатегории:", -1)), createBaseVNode("button", {
						type: "button",
						class: "btn-add-attr",
						onClick: addSubcategoryRow
					}, "+ Добавить пункт")]), (openBlock(true), createElementBlock(Fragment, null, renderList(categoryForm.subcategories, (sub, idx) => {
						return openBlock(), createElementBlock("div", {
							key: idx,
							class: "attr-row"
						}, [withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": ($event) => categoryForm.subcategories[idx] = $event,
							type: "text",
							placeholder: "Название подкатегории..."
						}, null, 8, _hoisted_10$5), [[vModelText, categoryForm.subcategories[idx]]]), createBaseVNode("button", {
							type: "button",
							class: "btn-del-attr",
							onClick: ($event) => removeSubcategoryRow(idx)
						}, "✕", 8, _hoisted_11$5)]);
					}), 128))])
				]),
				createBaseVNode("div", _hoisted_12$3, [createBaseVNode("button", {
					type: "button",
					class: "btn-cancel",
					onClick: _cache[3] || (_cache[3] = ($event) => emit("close"))
				}, "Отмена"), _cache[10] || (_cache[10] = createBaseVNode("button", {
					type: "submit",
					class: "btn-submit-prod"
				}, "Сохранить", -1))])
			], 32)], 32)) : createCommentVNode("", true);
		};
	}
}, [["__scopeId", "data-v-952d9b84"]]);
// src/components/admin/AdminCategoriesTab.vue
var _hoisted_1$5 = { class: "tab-content" };
var _hoisted_2$5 = { class: "cards-grid" };
var _hoisted_3$5 = { class: "card-header" };
var _hoisted_4$5 = {
	class: "company-title",
	style: {
		"display": "inline-flex",
		"align-items": "center",
		"gap": "8px"
	}
};
var _hoisted_5$4 = { class: "unp-tag" };
var _hoisted_6$4 = { class: "row-actions" };
var _hoisted_7$4 = ["onClick"];
var _hoisted_8$4 = ["onClick"];
var _hoisted_9$4 = { class: "card-details" };
var _hoisted_10$4 = {
	key: 0,
	style: {
		"display": "flex",
		"flex-wrap": "wrap",
		"gap": "6px",
		"margin-top": "4px"
	}
};
var _hoisted_11$4 = {
	key: 1,
	class: "sub-text"
};
var _sfc_main$5 = {
	__name: "AdminCategoriesTab",
	props: { categories: {
		type: Array,
		default: () => []
	} },
	emits: [
		"updated",
		"toast",
		"error"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const isModalOpen = /* @__PURE__ */ ref(false);
		const editingCategory = /* @__PURE__ */ ref(null);
		const openCreateModal = () => {
			editingCategory.value = null;
			isModalOpen.value = true;
		};
		const openEditModal = (cat) => {
			editingCategory.value = cat;
			isModalOpen.value = true;
		};
		const deleteCategoryItem = async (cat) => {
			if (!confirm(`Удалить категорию «${cat.name}»?`)) return;
			emit("error", "");
			try {
				await api.adminDeleteCategory(cat.id);
				emit("updated");
				emit("toast", "Категория удалена");
			} catch (err) {
				emit("error", err.message || "Ошибка удаления категории");
			}
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$5, [
				createBaseVNode("div", { class: "products-toolbar" }, [_cache[4] || (_cache[4] = createBaseVNode("div", { style: {
					"font-size": "14px",
					"color": "#334155",
					"font-weight": "600"
				} }, " Управление разделами бокового меню каталога ", -1)), createBaseVNode("button", {
					type: "button",
					class: "btn-add-product",
					onClick: openCreateModal
				}, " + Добавить категорию ")]),
				createBaseVNode("div", _hoisted_2$5, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.categories, (cat) => {
					return openBlock(), createElementBlock("article", {
						key: cat.id,
						class: "admin-card"
					}, [createBaseVNode("div", _hoisted_3$5, [createBaseVNode("div", null, [createBaseVNode("strong", _hoisted_4$5, [createVNode(CategoryIcon_default, {
						icon: cat.icon,
						size: 18
					}, null, 8, ["icon"]), createBaseVNode("span", null, toDisplayString(cat.name), 1)]), createBaseVNode("span", _hoisted_5$4, "Порядок: " + toDisplayString(cat.sortOrder), 1)]), createBaseVNode("div", _hoisted_6$4, [createBaseVNode("button", {
						type: "button",
						class: "btn-icon edit",
						title: "Редактировать",
						onClick: ($event) => openEditModal(cat)
					}, [createVNode(unref(Pencil), { size: 15 })], 8, _hoisted_7$4), createBaseVNode("button", {
						type: "button",
						class: "btn-icon del",
						title: "Удалить",
						onClick: ($event) => deleteCategoryItem(cat)
					}, [createVNode(unref(Trash2), { size: 15 })], 8, _hoisted_8$4)])]), createBaseVNode("div", _hoisted_9$4, [createBaseVNode("strong", null, "Подкатегории (" + toDisplayString(cat.subcategories?.length || 0) + "):", 1), cat.subcategories?.length ? (openBlock(), createElementBlock("div", _hoisted_10$4, [(openBlock(true), createElementBlock(Fragment, null, renderList(cat.subcategories, (sub) => {
						return openBlock(), createElementBlock("span", {
							key: sub,
							style: {
								"background": "#f1f5f9",
								"padding": "3px 8px",
								"border-radius": "6px",
								"font-size": "12px"
							}
						}, toDisplayString(sub), 1);
					}), 128))])) : (openBlock(), createElementBlock("span", _hoisted_11$4, "Подкатегории не заданы"))])]);
				}), 128))]),
				createVNode(AdminCategoryModal_default, {
					"is-open": isModalOpen.value,
					category: editingCategory.value,
					"total-categories": __props.categories.length,
					onClose: _cache[0] || (_cache[0] = ($event) => isModalOpen.value = false),
					onSaved: _cache[1] || (_cache[1] = ($event) => emit("updated")),
					onToast: _cache[2] || (_cache[2] = ($event) => emit("toast", $event)),
					onError: _cache[3] || (_cache[3] = ($event) => emit("error", $event))
				}, null, 8, [
					"is-open",
					"category",
					"total-categories"
				])
			]);
		};
	}
};
// src/components/admin/AdminBackupTab.vue
var _hoisted_1$4 = { class: "tab-content backup-layout" };
var _hoisted_2$4 = { class: "backup-grid" };
var _hoisted_3$4 = { class: "backup-card" };
var _hoisted_4$4 = { class: "backup-icon-wrap export" };
var _hoisted_5$3 = { class: "backup-stats" };
var _hoisted_6$3 = ["disabled"];
var _hoisted_7$3 = { class: "backup-card" };
var _hoisted_8$3 = { class: "backup-icon-wrap import" };
var _hoisted_9$3 = { class: "backup-alert" };
var _hoisted_10$3 = ["disabled"];
var _hoisted_11$3 = { class: "backup-card tests-card" };
var _hoisted_12$2 = { class: "tests-actions" };
var _hoisted_13$2 = ["disabled"];
var _hoisted_14$2 = ["disabled"];
var AdminBackupTab_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AdminBackupTab",
	props: {
		categoriesCount: {
			type: Number,
			default: 0
		},
		productsCount: {
			type: Number,
			default: 0
		}
	},
	emits: [
		"restored",
		"toast",
		"error"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const isExporting = /* @__PURE__ */ ref(false);
		const isImporting = /* @__PURE__ */ ref(false);
		const importFileInput = /* @__PURE__ */ ref(null);
		const isTestingEmail = /* @__PURE__ */ ref(false);
		const isTestingTelegram = /* @__PURE__ */ ref(false);
		const testFeedback = /* @__PURE__ */ ref({
			type: "",
			text: ""
		});
		const handleExportBackup = async () => {
			isExporting.value = true;
			emit("error", "");
			try {
				await api.adminExportBackup();
				emit("toast", "Резервная копия успешно скачана");
			} catch (err) {
				emit("error", err.message || "Не удалось сформировать резервную копию");
			} finally {
				isExporting.value = false;
			}
		};
		const handleImportBackup = async (event) => {
			const file = event.target.files?.[0];
			event.target.value = "";
			if (!file) return;
			if (!confirm("Вы уверены? Текущие категории, товары и фотографии будут полностью заменены данными из архива.")) return;
			isImporting.value = true;
			emit("error", "");
			try {
				const res = await api.adminImportBackup(file);
				emit("toast", `Успешно восстановлено: ${res.categoriesCount} категорий, ${res.productsCount} товаров, ${res.filesCount} фото`);
				emit("restored");
			} catch (err) {
				emit("error", err.message || "Ошибка восстановления из резервной копии");
			} finally {
				isImporting.value = false;
			}
		};
		const handleTestEmail = async () => {
			isTestingEmail.value = true;
			testFeedback.value = {
				type: "",
				text: ""
			};
			try {
				await api.adminTestEmail();
				testFeedback.value = {
					type: "success",
					text: "Тестовое письмо отправлено! Проверьте вашу почту (возможно, в папке «Спам»)."
				};
			} catch (err) {
				testFeedback.value = {
					type: "error",
					text: err.message || "Ошибка отправки Email"
				};
			} finally {
				isTestingEmail.value = false;
			}
		};
		const handleTestTelegram = async () => {
			isTestingTelegram.value = true;
			testFeedback.value = {
				type: "",
				text: ""
			};
			try {
				const res = await api.adminTestTelegram();
				testFeedback.value = {
					type: "success",
					text: res.message || "Уведомление в Telegram отправлено!"
				};
			} catch (err) {
				testFeedback.value = {
					type: "error",
					text: err.message || "Ошибка Telegram API"
				};
			} finally {
				isTestingTelegram.value = false;
			}
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$4, [createBaseVNode("div", _hoisted_2$4, [createBaseVNode("article", _hoisted_3$4, [
				createBaseVNode("div", _hoisted_4$4, [createVNode(unref(Download), {
					size: 24,
					color: "#0284c7"
				})]),
				_cache[2] || (_cache[2] = createBaseVNode("h3", { class: "backup-title" }, "Создать резервную копию", -1)),
				_cache[3] || (_cache[3] = createBaseVNode("p", { class: "backup-desc" }, [
					createTextVNode(" Скачайте единый "),
					createBaseVNode("strong", null, ".zip-архив"),
					createTextVNode(", который содержит базу данных товаров, категорий и все загруженные фотографии. ")
				], -1)),
				createBaseVNode("div", _hoisted_5$3, [
					createBaseVNode("span", null, [createVNode(unref(Database), { size: 14 }), createTextVNode(" Товаров: " + toDisplayString(__props.productsCount), 1)]),
					createBaseVNode("span", null, [createVNode(unref(Database), { size: 14 }), createTextVNode(" Категорий: " + toDisplayString(__props.categoriesCount), 1)]),
					createBaseVNode("span", null, [createVNode(unref(Image), { size: 14 }), _cache[1] || (_cache[1] = createTextVNode(" Все фото из /uploads", -1))])
				]),
				createBaseVNode("button", {
					type: "button",
					class: "btn-backup-action primary",
					disabled: isExporting.value,
					onClick: handleExportBackup
				}, [createVNode(unref(Download), { size: 16 }), createBaseVNode("span", null, toDisplayString(isExporting.value ? "Формирование архива..." : "Скачать .zip архив"), 1)], 8, _hoisted_6$3)
			]), createBaseVNode("article", _hoisted_7$3, [
				createBaseVNode("div", _hoisted_8$3, [createVNode(unref(Upload), {
					size: 24,
					color: "#dc2626"
				})]),
				_cache[5] || (_cache[5] = createBaseVNode("h3", { class: "backup-title" }, "Восстановить из архива", -1)),
				_cache[6] || (_cache[6] = createBaseVNode("p", { class: "backup-desc" }, [
					createTextVNode(" Загрузите ранее сохранённый "),
					createBaseVNode("strong", null, ".zip-файл"),
					createTextVNode(". "),
					createBaseVNode("span", { class: "text-danger" }, "Внимание: это полностью заменит текущий каталог и фотографии!")
				], -1)),
				createBaseVNode("div", _hoisted_9$3, [createVNode(unref(CircleAlert), { size: 16 }), _cache[4] || (_cache[4] = createBaseVNode("span", null, "Рекомендуется сначала сделать резервную копию текущего состояния.", -1))]),
				createBaseVNode("input", {
					ref_key: "importFileInput",
					ref: importFileInput,
					type: "file",
					accept: ".zip",
					hidden: "",
					onChange: handleImportBackup
				}, null, 544),
				createBaseVNode("button", {
					type: "button",
					class: "btn-backup-action danger",
					disabled: isImporting.value,
					onClick: _cache[0] || (_cache[0] = ($event) => importFileInput.value?.click())
				}, [createVNode(unref(Upload), { size: 16 }), createBaseVNode("span", null, toDisplayString(isImporting.value ? "Восстановление..." : "Загрузить и восстановить"), 1)], 8, _hoisted_10$3)
			])]), createBaseVNode("article", _hoisted_11$3, [
				_cache[7] || (_cache[7] = createBaseVNode("div", { class: "tests-header" }, [createBaseVNode("h3", { class: "backup-title" }, "Тестирование уведомлений"), createBaseVNode("p", { class: "backup-desc" }, "Проверьте работоспособность сервисов SMTP и Telegram-бота.")], -1)),
				testFeedback.value.text ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(["test-feedback", testFeedback.value.type])
				}, toDisplayString(testFeedback.value.text), 3)) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_12$2, [createBaseVNode("button", {
					type: "button",
					class: "btn-backup-action outline",
					disabled: isTestingEmail.value,
					onClick: handleTestEmail
				}, [createVNode(unref(Mail), { size: 16 }), createBaseVNode("span", null, toDisplayString(isTestingEmail.value ? "Проверка..." : "Проверить Email (SMTP)"), 1)], 8, _hoisted_13$2), createBaseVNode("button", {
					type: "button",
					class: "btn-backup-action outline",
					disabled: isTestingTelegram.value,
					onClick: handleTestTelegram
				}, [createVNode(unref(Send), { size: 16 }), createBaseVNode("span", null, toDisplayString(isTestingTelegram.value ? "Проверка..." : "Проверить Telegram"), 1)], 8, _hoisted_14$2)])
			])]);
		};
	}
}, [["__scopeId", "data-v-c8212ef8"]]);
// src/components/admin/AdminBulkTab.vue
var _hoisted_1$3 = { class: "tab-content" };
var _hoisted_2$3 = { class: "bulk-mode-switcher" };
var _hoisted_3$3 = {
	key: 0,
	class: "bulk-panel"
};
var _hoisted_4$3 = { class: "bulk-steps-grid" };
var _hoisted_5$2 = { class: "bulk-step-card" };
var _hoisted_6$2 = { class: "bulk-step-card" };
var _hoisted_7$2 = { class: "stock-mode-options" };
var _hoisted_8$2 = {
	key: 0,
	class: "bulk-preview-box"
};
var _hoisted_9$2 = { class: "preview-header" };
var _hoisted_10$2 = {
	key: 0,
	class: "text-danger"
};
var _hoisted_11$2 = { class: "preview-actions" };
var _hoisted_12$1 = ["disabled"];
var _hoisted_13$1 = { class: "preview-search-bar" };
var _hoisted_14$1 = { class: "preview-table-wrap" };
var _hoisted_15$1 = { class: "preview-table" };
var _hoisted_16$1 = {
	key: 0,
	class: "color-chip"
};
var _hoisted_17$1 = {
	key: 1,
	class: "muted-val"
};
var _hoisted_18$1 = { class: "old-val" };
var _hoisted_19 = { class: "new-val" };
var _hoisted_20 = {
	key: 2,
	class: "muted-val"
};
var _hoisted_21 = { class: "old-val" };
var _hoisted_22 = { class: "new-val" };
var _hoisted_23 = {
	key: 2,
	class: "muted-val"
};
var _hoisted_24 = {
	key: 0,
	class: "badge-err"
};
var _hoisted_25 = { class: "old-val" };
var _hoisted_26 = { class: "delta-pill" };
var _hoisted_27 = {
	key: 2,
	class: "muted-val"
};
var _hoisted_28 = {
	key: 1,
	class: "bulk-panel"
};
var _hoisted_29 = { class: "bulk-steps-grid" };
var _hoisted_30 = { class: "bulk-step-card" };
var _hoisted_31 = { class: "bulk-step-card" };
var _hoisted_32 = {
	key: 0,
	class: "bulk-preview-box"
};
var _hoisted_33 = { class: "preview-header" };
var _hoisted_34 = {
	key: 0,
	class: "text-danger"
};
var _hoisted_35 = { class: "preview-actions" };
var _hoisted_36 = ["disabled"];
var _hoisted_37 = { class: "preview-table-wrap" };
var _hoisted_38 = { class: "preview-table" };
var _hoisted_39 = {
	key: 0,
	class: "badge-ok"
};
var _hoisted_40 = {
	key: 1,
	class: "badge-err"
};
var _hoisted_41 = {
	class: "bulk-warning-modal",
	role: "dialog",
	"aria-modal": "true"
};
var _hoisted_42 = { class: "warn-modal-head" };
var _hoisted_43 = { class: "warn-circle" };
var _hoisted_44 = { class: "warn-modal-text" };
var _hoisted_45 = {
	key: 0,
	class: "warn-zero-alert"
};
var _hoisted_46 = { class: "warn-modal-actions" };
var AdminBulkTab_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AdminBulkTab",
	props: {
		products: {
			type: Array,
			default: () => []
		},
		categories: {
			type: Array,
			default: () => []
		}
	},
	emits: [
		"updated",
		"toast",
		"error"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const mode = /* @__PURE__ */ ref("update");
		const stockMode = /* @__PURE__ */ ref("add");
		const updateFileInput = /* @__PURE__ */ ref(null);
		const updateFileName = /* @__PURE__ */ ref("");
		const parsedUpdateRows = /* @__PURE__ */ ref([]);
		const isApplyingUpdate = /* @__PURE__ */ ref(false);
		const isReplaceConfirmOpen = /* @__PURE__ */ ref(false);
		const productsBySku = computed(() => {
			const map = /* @__PURE__ */ new Map();
			for (const p of props.products) if (p.sku) map.set(String(p.sku).trim().toLowerCase(), p);
			return map;
		});
		const parseOptionalNumber = (raw) => {
			if (raw === void 0 || raw === null) return null;
			const str = String(raw).trim().replace(",", ".");
			if (str === "") return null;
			const num = Number(str);
			return Number.isFinite(num) ? num : null;
		};
		const parseOptionalInt = (raw) => {
			if (raw === void 0 || raw === null) return null;
			const str = String(raw).trim().replace(",", ".");
			if (str === "") return null;
			const num = Number(str);
			return Number.isFinite(num) ? Math.trunc(num) : null;
		};
		const getStockStatusLabel = (stockQty) => {
			const qty = Number(stockQty ?? 0);
			if (qty <= 0) return "Нет в наличии (0)";
			if (qty <= 3) return "Мало (≤ 3 шт.)";
			return "В наличии";
		};
		const downloadUpdateTemplate = async () => {
			const rows = (props.products && props.products.length > 0 ? props.products : [{
				sku: "ST-1111",
				name: "Пример товара",
				colorName: "Чёрный",
				category: "Наручные часы",
				retailPrice: 100,
				wholesalePrice: 70,
				stock: 10
			}]).map((p, index) => ({
				"№": index + 1,
				"Артикул (SKU)*": p.sku || "",
				"Наименование (справочно)": p.name || "",
				"Цвет": p.colorName || "—",
				"Категория (справочно)": p.category || "",
				"Статус склада": getStockStatusLabel(p.stock),
				"Текущая розница (BYN)": Number(p.retailPrice || 0),
				"Новая розничная цена (BYN)": "",
				"Текущий опт (BYN)": Number(p.wholesalePrice || 0),
				"Новая оптовая цена (BYN)": "",
				"Текущий остаток (шт.)": Number(p.stock ?? 0),
				"Остаток (прибавить или заменить, шт.)": ""
			}));
			const ws = import_xlsx_min.default.utils.json_to_sheet(rows);
			const lastRow = rows.length + 1;
			ws["!autofilter"] = { ref: `A1:L${lastRow}` };
			ws["!freeze"] = {
				xSplit: 0,
				ySplit: 1
			};
			ws["!cols"] = [
				{ wch: 6 },
				{ wch: 18 },
				{ wch: 36 },
				{ wch: 16 },
				{ wch: 24 },
				{ wch: 19 },
				{ wch: 22 },
				{ wch: 26 },
				{ wch: 20 },
				{ wch: 24 },
				{ wch: 22 },
				{ wch: 34 }
			];
			for (let r = 2; r <= lastRow; r++) {
				for (const col of [
					"G",
					"H",
					"I",
					"J"
				]) if (ws[`${col}${r}`]) ws[`${col}${r}`].z = "0.00";
				for (const col of ["K", "L"]) if (ws[`${col}${r}`]) ws[`${col}${r}`].z = "0";
			}
			const borderThin = {
				top: {
					style: "thin",
					color: { rgb: "94A3B8" }
				},
				bottom: {
					style: "thin",
					color: { rgb: "94A3B8" }
				},
				left: {
					style: "thin",
					color: { rgb: "94A3B8" }
				},
				right: {
					style: "thin",
					color: { rgb: "94A3B8" }
				}
			};
			const headerBaseStyle = {
				font: {
					bold: true,
					color: { rgb: "FFFFFF" },
					sz: 11
				},
				alignment: {
					vertical: "center",
					horizontal: "center",
					wrapText: true
				},
				border: {
					top: {
						style: "medium",
						color: { rgb: "0F172A" }
					},
					bottom: {
						style: "medium",
						color: { rgb: "0F172A" }
					},
					left: {
						style: "thin",
						color: { rgb: "475569" }
					},
					right: {
						style: "thin",
						color: { rgb: "475569" }
					}
				}
			};
			const colsLetters = [
				"A",
				"B",
				"C",
				"D",
				"E",
				"F",
				"G",
				"H",
				"I",
				"J",
				"K",
				"L"
			];
			const oldValueCols = /* @__PURE__ */ new Set([
				6,
				8,
				10
			]);
			const newValueCols = /* @__PURE__ */ new Set([
				7,
				9,
				11
			]);
			ws["!rows"] = [{ hpt: 30 }, ...rows.map(() => ({ hpt: 21 }))];
			colsLetters.forEach((col, idx) => {
				const ref = `${col}1`;
				if (!ws[ref]) return;
				ws[ref].s = {
					...headerBaseStyle,
					alignment: {
						vertical: "center",
						horizontal: idx >= 1 && idx <= 4 ? "left" : "center",
						wrapText: true
					},
					fill: { fgColor: { rgb: newValueCols.has(idx) ? "14532D" : "0F172A" } }
				};
			});
			for (let r = 2; r <= lastRow; r++) {
				const isEven = r % 2 === 0;
				const rowData = rows[r - 2];
				colsLetters.forEach((col, idx) => {
					const ref = `${col}${r}`;
					if (!ws[ref]) ws[ref] = {
						t: "s",
						v: ""
					};
					let bgRgb = isEven ? "E0F2FE" : "FFFFFF";
					let fontStyle = {
						color: { rgb: "0F172A" },
						sz: 10.5
					};
					let horizontalAlign = "left";
					if (idx === 0) horizontalAlign = "center";
					else if (oldValueCols.has(idx)) {
						fontStyle = {
							color: { rgb: "0F172A" },
							bold: true,
							sz: 10.5
						};
						horizontalAlign = "center";
					} else if (newValueCols.has(idx)) {
						bgRgb = isEven ? "DCFCE7" : "F0FDF4";
						fontStyle = {
							color: { rgb: "0F172A" },
							bold: false,
							sz: 10.5
						};
						horizontalAlign = "center";
					} else if (idx === 5 && rowData) {
						horizontalAlign = "center";
						const statusText = String(rowData["Статус склада"] || "");
						if (statusText.includes("Нет в наличии")) {
							bgRgb = "FEE2E2";
							fontStyle = {
								color: { rgb: "B91C1C" },
								bold: true,
								sz: 10.5
							};
						} else if (statusText.includes("Мало")) {
							bgRgb = "FEF3C7";
							fontStyle = {
								color: { rgb: "92400E" },
								bold: true,
								sz: 10.5
							};
						} else {
							bgRgb = "DCFCE7";
							fontStyle = {
								color: { rgb: "15803D" },
								bold: true,
								sz: 10.5
							};
						}
					}
					ws[ref].s = {
						fill: { fgColor: { rgb: bgRgb } },
						font: fontStyle,
						border: borderThin,
						alignment: {
							vertical: "center",
							horizontal: horizontalAlign
						}
					};
				});
			}
			const wb = import_xlsx_min.default.utils.book_new();
			import_xlsx_min.default.utils.book_append_sheet(wb, ws, "Цены и остатки");
			await saveWorkbookCrossPlatform(wb, `Template_Update_Prices_Stock_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.xlsx`);
		};
		const handleUpdateFileChange = async (event) => {
			const file = event.target.files?.[0];
			event.target.value = "";
			if (!file) return;
			emit("error", "");
			updateFileName.value = file.name;
			parsedUpdateRows.value = [];
			try {
				const buffer = await file.arrayBuffer();
				const wb = import_xlsx_min.default.read(buffer, { type: "array" });
				const firstSheetName = wb.SheetNames[0];
				const ws = wb.Sheets[firstSheetName];
				const rawRows = import_xlsx_min.default.utils.sheet_to_json(ws, { defval: "" });
				const parsed = [];
				for (const r of rawRows) {
					const sku = String(r["Артикул (SKU)*"] ?? r["Артикул"] ?? r["SKU"] ?? "").trim();
					if (!sku) continue;
					const retailPrice = parseOptionalNumber(r["Новая розничная цена (BYN)"] ?? r["Новая розница"]);
					const wholesalePrice = parseOptionalNumber(r["Новая оптовая цена (BYN)"] ?? r["Новый опт"]);
					const stockValue = parseOptionalInt(r["Остаток (прибавить или заменить, шт.)"] ?? r["Остаток"]);
					if (retailPrice === null && wholesalePrice === null && stockValue === null) continue;
					const existing = productsBySku.value.get(sku.toLowerCase()) || null;
					parsed.push({
						sku,
						found: Boolean(existing),
						name: existing ? existing.name : String(r["Наименование (справочно)"] || "Артикул не найден в базе"),
						currentRetail: existing ? Number(existing.retailPrice || 0) : null,
						currentWholesale: existing ? Number(existing.wholesalePrice || 0) : null,
						currentStock: existing ? Number(existing.stock ?? 0) : null,
						retailPrice,
						wholesalePrice,
						stockValue
					});
				}
				if (parsed.length === 0) {
					emit("error", "В загруженном файле не найдено ни одной заполненной строки с изменениями цен или остатков.");
					return;
				}
				parsedUpdateRows.value = parsed;
			} catch (err) {
				emit("error", "Не удалось прочитать Excel-файл. Проверьте, что это корректный документ .xlsx");
			}
		};
		const validUpdateRows = computed(() => parsedUpdateRows.value.filter((r) => r.found));
		const missingUpdateRows = computed(() => parsedUpdateRows.value.filter((r) => !r.found));
		const stockAffectedCount = computed(() => validUpdateRows.value.filter((r) => r.stockValue !== null).length);
		const zeroStockReplaceCount = computed(() => validUpdateRows.value.filter((r) => r.stockValue === 0).length);
		const previewSearchQuery = /* @__PURE__ */ ref("");
		const filteredUpdatePreview = computed(() => {
			const q = previewSearchQuery.value.trim().toLowerCase();
			if (!q) return parsedUpdateRows.value;
			return parsedUpdateRows.value.filter((r) => r.sku.toLowerCase().includes(q) || r.name.toLowerCase().includes(q) || r.colorName && r.colorName.toLowerCase().includes(q));
		});
		const calcPreviewStock = (row) => {
			if (!row.found || row.stockValue === null) return null;
			if (stockMode.value === "add") return Math.max(0, (row.currentStock ?? 0) + row.stockValue);
			return Math.max(0, row.stockValue);
		};
		const triggerApplyUpdate = () => {
			if (validUpdateRows.value.length === 0) return;
			if (stockMode.value === "replace" && stockAffectedCount.value > 0) {
				isReplaceConfirmOpen.value = true;
				return;
			}
			executeBulkUpdate();
		};
		const executeBulkUpdate = async () => {
			isReplaceConfirmOpen.value = false;
			isApplyingUpdate.value = true;
			emit("error", "");
			try {
				const payload = {
					stockMode: stockMode.value,
					items: validUpdateRows.value.map((r) => ({
						sku: r.sku,
						retailPrice: r.retailPrice,
						wholesalePrice: r.wholesalePrice,
						stockValue: r.stockValue
					}))
				};
				const res = await api.adminBulkUpdateProducts(payload);
				emit("updated");
				let msg = `Массовое обновление завершено: обновлено позиций — ${res.updatedCount}`;
				if (res.notFoundSkus?.length) msg += ` (не найдено SKU: ${res.notFoundSkus.length})`;
				emit("toast", msg);
				parsedUpdateRows.value = [];
				updateFileName.value = "";
			} catch (err) {
				emit("error", err.message || "Ошибка при массовом обновлении товаров");
			} finally {
				isApplyingUpdate.value = false;
			}
		};
		const createFileInput = /* @__PURE__ */ ref(null);
		const createFileName = /* @__PURE__ */ ref("");
		const parsedCreateRows = /* @__PURE__ */ ref([]);
		const isApplyingCreate = /* @__PURE__ */ ref(false);
		const createAsHidden = /* @__PURE__ */ ref(true);
		const categorySubcategoriesMap = computed(() => {
			const map = /* @__PURE__ */ new Map();
			for (const c of props.categories || []) {
				const catName = String(c.name || "").trim();
				if (!catName) continue;
				const subs = Array.isArray(c.subcategories) ? c.subcategories.map((s) => String(s).trim()).filter(Boolean) : [];
				map.set(catName, new Set(subs));
			}
			return map;
		});
		const downloadCreateTemplate = async () => {
			const sampleRows = [{
				"Артикул (SKU)*": "ПРИМЕР-001",
				"Группа цвета (groupId)*": "watch-classic",
				"Цвет*": "Чёрный",
				"Категория*": props.categories?.[0]?.name || "Будильники",
				"Подкатегория*": props.categories?.[0]?.subcategories?.[0] || "Стрелочные",
				"Наименование*": "Пример карточки (удалите или замените эту строку)",
				"Краткие характеристики": "Кварцевый • Сталь • 5 ATM",
				"Описание": "Подробное описание модели для карточки товара.",
				"Розничная цена (BYN)": 120,
				"Оптовая цена (BYN)": 85,
				"Мин. партия опт (шт.)": 5,
				"Начальный остаток (шт.)": 20,
				"Старая розница (BYN)": "",
				"Старый опт (BYN)": "",
				"Акционный бейдж": ""
			}];
			const borderThin = {
				top: {
					style: "thin",
					color: { rgb: "94A3B8" }
				},
				bottom: {
					style: "thin",
					color: { rgb: "94A3B8" }
				},
				left: {
					style: "thin",
					color: { rgb: "94A3B8" }
				},
				right: {
					style: "thin",
					color: { rgb: "94A3B8" }
				}
			};
			const headerBorder = {
				top: {
					style: "medium",
					color: { rgb: "0F172A" }
				},
				bottom: {
					style: "medium",
					color: { rgb: "0F172A" }
				},
				left: {
					style: "thin",
					color: { rgb: "475569" }
				},
				right: {
					style: "thin",
					color: { rgb: "475569" }
				}
			};
			const wsProducts = import_xlsx_min.default.utils.json_to_sheet(sampleRows);
			const totalTemplateRows = 50;
			wsProducts["!autofilter"] = { ref: `A1:O${totalTemplateRows}` };
			wsProducts["!freeze"] = {
				xSplit: 0,
				ySplit: 1
			};
			wsProducts["!cols"] = [
				{ wch: 19 },
				{ wch: 24 },
				{ wch: 16 },
				{ wch: 26 },
				{ wch: 24 },
				{ wch: 38 },
				{ wch: 28 },
				{ wch: 34 },
				{ wch: 22 },
				{ wch: 20 },
				{ wch: 22 },
				{ wch: 22 },
				{ wch: 20 },
				{ wch: 18 },
				{ wch: 18 }
			];
			wsProducts["!rows"] = [{ hpt: 30 }, ...Array.from({ length: 49 }, () => ({ hpt: 21 }))];
			const prodCols = [
				"A",
				"B",
				"C",
				"D",
				"E",
				"F",
				"G",
				"H",
				"I",
				"J",
				"K",
				"L",
				"M",
				"N",
				"O"
			];
			prodCols.forEach((col, idx) => {
				const ref = `${col}1`;
				if (!wsProducts[ref]) return;
				const isRequiredCol = idx <= 5;
				wsProducts[ref].s = {
					fill: { fgColor: { rgb: isRequiredCol ? "1E3A8A" : "0F172A" } },
					font: {
						bold: true,
						color: { rgb: isRequiredCol ? "FDE047" : "FFFFFF" },
						sz: 11
					},
					alignment: {
						vertical: "center",
						horizontal: "left",
						wrapText: true
					},
					border: headerBorder
				};
			});
			prodCols.forEach((col) => {
				const ref = `${col}2`;
				if (!wsProducts[ref]) wsProducts[ref] = {
					t: "s",
					v: ""
				};
				wsProducts[ref].s = {
					fill: { fgColor: { rgb: "FEF9C3" } },
					font: {
						color: { rgb: "713F12" },
						italic: true,
						sz: 10.5
					},
					border: borderThin,
					alignment: {
						vertical: "center",
						horizontal: "left"
					}
				};
			});
			for (let r = 3; r <= totalTemplateRows; r++) {
				const isEven = r % 2 === 0;
				prodCols.forEach((col, idx) => {
					const ref = `${col}${r}`;
					if (!wsProducts[ref]) wsProducts[ref] = {
						t: "s",
						v: ""
					};
					const isRequiredCol = idx <= 5;
					let bgRgb = isEven ? "EFF6FF" : "FFFFFF";
					if (isRequiredCol) bgRgb = isEven ? "DBEAFE" : "F8FAFC";
					wsProducts[ref].s = {
						fill: { fgColor: { rgb: bgRgb } },
						font: {
							color: { rgb: "0F172A" },
							sz: 10.5
						},
						border: borderThin,
						alignment: {
							vertical: "center",
							horizontal: "left"
						}
					};
				});
			}
			const catReferenceRows = (props.categories || []).map((c, idx) => ({
				"№": idx + 1,
				"Допустимая категория (копируйте точное название)": c.name,
				"Допустимые подкатегории": Array.isArray(c.subcategories) ? c.subcategories.join(", ") : ""
			}));
			const finalCatRows = catReferenceRows.length > 0 ? catReferenceRows : [{
				"№": 1,
				"Допустимая категория (копируйте точное название)": "Будильники",
				"Допустимые подкатегории": "Стрелочные"
			}];
			const lastCatRow = finalCatRows.length + 1;
			const wsCats = import_xlsx_min.default.utils.json_to_sheet(finalCatRows);
			wsCats["!autofilter"] = { ref: `A1:C${lastCatRow}` };
			wsCats["!freeze"] = {
				xSplit: 0,
				ySplit: 1
			};
			wsCats["!cols"] = [
				{ wch: 6 },
				{ wch: 44 },
				{ wch: 52 }
			];
			wsCats["!rows"] = [{ hpt: 28 }, ...finalCatRows.map(() => ({ hpt: 21 }))];
			[
				"A",
				"B",
				"C"
			].forEach((col) => {
				const ref = `${col}1`;
				if (wsCats[ref]) wsCats[ref].s = {
					fill: { fgColor: { rgb: "0F172A" } },
					font: {
						bold: true,
						color: { rgb: "FFFFFF" },
						sz: 11
					},
					alignment: {
						vertical: "center",
						horizontal: "left"
					},
					border: headerBorder
				};
			});
			for (let r = 2; r <= lastCatRow; r++) {
				const isEven = r % 2 === 0;
				[
					"A",
					"B",
					"C"
				].forEach((col, idx) => {
					const ref = `${col}${r}`;
					if (!wsCats[ref]) wsCats[ref] = {
						t: "s",
						v: ""
					};
					wsCats[ref].s = {
						fill: { fgColor: { rgb: isEven ? "E0F2FE" : "FFFFFF" } },
						font: {
							color: { rgb: "0F172A" },
							sz: 10.5
						},
						border: borderThin,
						alignment: {
							vertical: "center",
							horizontal: idx === 0 ? "center" : "left"
						}
					};
				});
			}
			const wb = import_xlsx_min.default.utils.book_new();
			import_xlsx_min.default.utils.book_append_sheet(wb, wsProducts, "Новые товары");
			import_xlsx_min.default.utils.book_append_sheet(wb, wsCats, "Справочник категорий");
			await saveWorkbookCrossPlatform(wb, `Template_New_Products_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.xlsx`);
		};
		const handleCreateFileChange = async (event) => {
			const file = event.target.files?.[0];
			event.target.value = "";
			if (!file) return;
			emit("error", "");
			createFileName.value = file.name;
			parsedCreateRows.value = [];
			try {
				const buffer = await file.arrayBuffer();
				const wb = import_xlsx_min.default.read(buffer, { type: "array" });
				const firstSheetName = wb.SheetNames[0];
				const ws = wb.Sheets[firstSheetName];
				const rawRows = import_xlsx_min.default.utils.sheet_to_json(ws, { defval: "" });
				const seenInFile = /* @__PURE__ */ new Set();
				const parsed = [];
				for (const r of rawRows) {
					const sku = String(r["Артикул (SKU)*"] ?? r["Артикул"] ?? "").trim();
					const name = String(r["Наименование*"] ?? r["Наименование"] ?? "").trim();
					const groupId = String(r["Группа цвета (groupId)*"] ?? r["Группа цвета (groupId)"] ?? r["Группа цвета"] ?? "").trim();
					const colorName = String(r["Цвет*"] ?? r["Цвет"] ?? "").trim();
					const category = String(r["Категория*"] ?? r["Категория"] ?? "").trim();
					const subcategory = String(r["Подкатегория*"] ?? r["Подкатегория"] ?? "").trim();
					if (!sku && !name && !groupId && !colorName && !category && !subcategory) continue;
					if (sku.toUpperCase() === "ПРИМЕР-001") continue;
					const specs = String(r["Краткие характеристики"] ?? r["Характеристики"] ?? "").trim();
					const description = String(r["Описание"] ?? "").trim();
					const promoLabel = String(r["Акционный бейдж"] ?? "").trim();
					const retailPrice = parseOptionalNumber(r["Розничная цена (BYN)"] ?? r["Розничная цена (BYN)*"] ?? r["Розничная цена"]) ?? 0;
					const wholesalePrice = parseOptionalNumber(r["Оптовая цена (BYN)"] ?? r["Оптовая цена (BYN)*"] ?? r["Оптовая цена"]) ?? 0;
					const minWholesaleQty = Math.max(1, parseOptionalInt(r["Мин. партия опт (шт.)"]) ?? 5);
					const stock = Math.max(0, parseOptionalInt(r["Начальный остаток (шт.)"]) ?? 0);
					const oldRetailPrice = parseOptionalNumber(r["Старая розница (BYN)"]);
					const oldWholesalePrice = parseOptionalNumber(r["Старый опт (BYN)"]);
					const allowedSubs = categorySubcategoriesMap.value.get(category);
					let errorReason = "";
					if (!sku) errorReason = "Не указан артикул";
					else if (!groupId) errorReason = "Не указана группа цвета";
					else if (!colorName) errorReason = "Не указан цвет";
					else if (!category) errorReason = "Не указана категория";
					else if (categorySubcategoriesMap.value.size > 0 && !allowedSubs) errorReason = `Категория «${category}» не найдена`;
					else if (!subcategory) errorReason = "Не указана подкатегория";
					else if (allowedSubs && allowedSubs.size > 0 && !allowedSubs.has(subcategory)) errorReason = `Подкатегория «${subcategory}» не входит в «${category}»`;
					else if (!name) errorReason = "Не указано наименование";
					else if (productsBySku.value.has(sku.toLowerCase())) errorReason = "Артикул уже есть в каталоге";
					else if (seenInFile.has(sku.toLowerCase())) errorReason = "Дубликат артикула внутри файла";
					if (sku) seenInFile.add(sku.toLowerCase());
					parsed.push({
						sku,
						groupId,
						colorName,
						category,
						subcategory,
						name,
						specs,
						description,
						retailPrice,
						wholesalePrice,
						minWholesaleQty,
						stock,
						oldRetailPrice,
						oldWholesalePrice,
						promoLabel,
						isValid: !errorReason,
						errorReason
					});
				}
				if (parsed.length === 0) {
					emit("error", "В файле не найдено новых строк для добавления (строка ПРИМЕР-001 автоматически пропускается).");
					return;
				}
				parsedCreateRows.value = parsed;
			} catch (err) {
				emit("error", "Не удалось прочитать Excel-файл. Проверьте формат .xlsx");
			}
		};
		const validCreateRows = computed(() => parsedCreateRows.value.filter((r) => r.isValid));
		const invalidCreateRows = computed(() => parsedCreateRows.value.filter((r) => !r.isValid));
		const executeBulkCreate = async () => {
			if (validCreateRows.value.length === 0) return;
			isApplyingCreate.value = true;
			emit("error", "");
			try {
				const res = await api.adminBulkCreateProducts({ items: validCreateRows.value.map((r) => ({
					...r,
					isHidden: createAsHidden.value
				})) });
				emit("updated");
				let msg = `Успешно создано карточек товаров: ${res.createdCount} шт.`;
				if (createAsHidden.value) msg += " (скрыты с витрины до добавления фото)";
				if (res.skipped?.length) msg += ` • пропущено: ${res.skipped.length}`;
				emit("toast", msg);
				parsedCreateRows.value = [];
				createFileName.value = "";
			} catch (err) {
				emit("error", err.message || "Ошибка при массовом добавлении карточек");
			} finally {
				isApplyingCreate.value = false;
			}
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$3, [
				createBaseVNode("div", _hoisted_2$3, [createBaseVNode("button", {
					type: "button",
					class: normalizeClass(["bulk-mode-btn", { active: mode.value === "update" }]),
					onClick: _cache[0] || (_cache[0] = ($event) => mode.value = "update")
				}, [createVNode(unref(RefreshCw), { size: 17 }), _cache[12] || (_cache[12] = createBaseVNode("span", null, "1. Обновление цен и остатков", -1))], 2), createBaseVNode("button", {
					type: "button",
					class: normalizeClass(["bulk-mode-btn", { active: mode.value === "create" }]),
					onClick: _cache[1] || (_cache[1] = ($event) => mode.value = "create")
				}, [createVNode(unref(CirclePlus), { size: 17 }), _cache[13] || (_cache[13] = createBaseVNode("span", null, "2. Добавление новых карточек (без фото)", -1))], 2)]),
				mode.value === "update" ? (openBlock(), createElementBlock("div", _hoisted_3$3, [createBaseVNode("div", _hoisted_4$3, [createBaseVNode("article", _hoisted_5$2, [
					_cache[15] || (_cache[15] = createBaseVNode("div", { class: "step-badge" }, "Шаг 1", -1)),
					_cache[16] || (_cache[16] = createBaseVNode("h2", { class: "bulk-card-title" }, "Скачайте Excel-шаблон с текущими товарами", -1)),
					_cache[17] || (_cache[17] = createBaseVNode("p", { class: "bulk-card-desc" }, [
						createTextVNode(" В шаблон уже выгружены все ваши текущие артикулы, цены и остатки. Заполните только те ячейки в колонках "),
						createBaseVNode("strong", null, "«Новая розничная цена»"),
						createTextVNode(", "),
						createBaseVNode("strong", null, "«Новая оптовая цена»"),
						createTextVNode(" или "),
						createBaseVNode("strong", null, "«Остаток»"),
						createTextVNode(", которые нужно изменить. Пустые ячейки останутся без изменений. ")
					], -1)),
					createBaseVNode("button", {
						type: "button",
						class: "btn-bulk-secondary",
						onClick: downloadUpdateTemplate
					}, [createVNode(unref(Download), { size: 17 }), _cache[14] || (_cache[14] = createBaseVNode("span", null, "Скачать шаблон цен и остатков (.xlsx)", -1))])
				]), createBaseVNode("article", _hoisted_6$2, [
					_cache[20] || (_cache[20] = createBaseVNode("div", { class: "step-badge" }, "Шаг 2", -1)),
					_cache[21] || (_cache[21] = createBaseVNode("h2", { class: "bulk-card-title" }, "Выберите правило остатков и загрузите файл", -1)),
					createBaseVNode("div", _hoisted_7$2, [createBaseVNode("label", { class: normalizeClass(["stock-radio-card", { selected: stockMode.value === "add" }]) }, [withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => stockMode.value = $event),
						type: "radio",
						value: "add"
					}, null, 512), [[vModelRadio, stockMode.value]]), _cache[18] || (_cache[18] = createBaseVNode("div", null, [createBaseVNode("strong", null, "Прибавить к существующим остаткам (+ / −)"), createBaseVNode("span", null, "Например: было 10 шт., в файле 5 → станет 15 шт. (для списания укажите -3).")], -1))], 2), createBaseVNode("label", { class: normalizeClass(["stock-radio-card danger", { selected: stockMode.value === "replace" }]) }, [withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => stockMode.value = $event),
						type: "radio",
						value: "replace"
					}, null, 512), [[vModelRadio, stockMode.value]]), _cache[19] || (_cache[19] = createBaseVNode("div", null, [createBaseVNode("strong", null, "Полностью заменить остатки (=)"), createBaseVNode("span", null, "Перезапишет текущее количество на складе точным числом из таблицы (инвентаризация).")], -1))], 2)]),
					createBaseVNode("input", {
						ref_key: "updateFileInput",
						ref: updateFileInput,
						type: "file",
						accept: ".xlsx,.xls",
						hidden: "",
						onChange: handleUpdateFileChange
					}, null, 544),
					createBaseVNode("button", {
						type: "button",
						class: "btn-bulk-primary",
						onClick: _cache[4] || (_cache[4] = ($event) => updateFileInput.value?.click())
					}, [createVNode(unref(Upload), { size: 17 }), createBaseVNode("span", null, toDisplayString(updateFileName.value ? `Файл: ${updateFileName.value}` : "Загрузить заполненный Excel (.xlsx)"), 1)])
				])]), parsedUpdateRows.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_8$2, [
					createBaseVNode("div", _hoisted_9$2, [createBaseVNode("div", null, [createBaseVNode("h3", null, "Предпросмотр изменений (" + toDisplayString(updateFileName.value) + ")", 1), createBaseVNode("p", null, [
						_cache[24] || (_cache[24] = createTextVNode(" Готово к обновлению: ", -1)),
						createBaseVNode("strong", null, toDisplayString(validUpdateRows.value.length), 1),
						_cache[25] || (_cache[25] = createTextVNode(" поз. ", -1)),
						missingUpdateRows.value.length > 0 ? (openBlock(), createElementBlock("span", _hoisted_10$2, [
							_cache[22] || (_cache[22] = createTextVNode(" • Не найдено в базе: ", -1)),
							createBaseVNode("strong", null, toDisplayString(missingUpdateRows.value.length), 1),
							_cache[23] || (_cache[23] = createTextVNode(" SKU ", -1))
						])) : createCommentVNode("", true)
					])]), createBaseVNode("div", _hoisted_11$2, [createBaseVNode("button", {
						type: "button",
						class: "btn-clear-preview",
						onClick: _cache[5] || (_cache[5] = ($event) => {
							parsedUpdateRows.value = [];
							updateFileName.value = "";
						})
					}, " Сбросить "), createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["btn-apply-bulk", { danger: stockMode.value === "replace" && stockAffectedCount.value > 0 }]),
						disabled: validUpdateRows.value.length === 0 || isApplyingUpdate.value,
						onClick: triggerApplyUpdate
					}, [createVNode(unref(CircleCheck), { size: 17 }), createBaseVNode("span", null, toDisplayString(isApplyingUpdate.value ? "Применение..." : `Применить изменения (${validUpdateRows.value.length})`), 1)], 10, _hoisted_12$1)])]),
					createBaseVNode("div", _hoisted_13$1, [withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => previewSearchQuery.value = $event),
						type: "text",
						class: "preview-search-input",
						placeholder: "Быстрый поиск в таблице по артикулу, названию или цвету..."
					}, null, 512), [[vModelText, previewSearchQuery.value]])]),
					createBaseVNode("div", _hoisted_14$1, [createBaseVNode("table", _hoisted_15$1, [createBaseVNode("thead", null, [createBaseVNode("tr", null, [
						_cache[26] || (_cache[26] = createBaseVNode("th", null, "Артикул", -1)),
						_cache[27] || (_cache[27] = createBaseVNode("th", null, "Товар", -1)),
						_cache[28] || (_cache[28] = createBaseVNode("th", null, "Цвет", -1)),
						_cache[29] || (_cache[29] = createBaseVNode("th", null, "Розница (BYN)", -1)),
						_cache[30] || (_cache[30] = createBaseVNode("th", null, "Опт (BYN)", -1)),
						createBaseVNode("th", null, "Остаток (" + toDisplayString(stockMode.value === "add" ? "прибавление" : "замена") + ")", 1)
					])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredUpdatePreview.value, (row, idx) => {
						return openBlock(), createElementBlock("tr", {
							key: idx,
							class: normalizeClass({ "row-invalid": !row.found })
						}, [
							createBaseVNode("td", null, [createBaseVNode("strong", null, toDisplayString(row.sku), 1)]),
							createBaseVNode("td", null, toDisplayString(row.name), 1),
							createBaseVNode("td", null, [row.colorName ? (openBlock(), createElementBlock("span", _hoisted_16$1, toDisplayString(row.colorName), 1)) : (openBlock(), createElementBlock("span", _hoisted_17$1, "—"))]),
							createBaseVNode("td", null, [!row.found ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode("—")], 64)) : row.retailPrice !== null ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
								createBaseVNode("span", _hoisted_18$1, toDisplayString(row.currentRetail.toFixed(2)), 1),
								_cache[31] || (_cache[31] = createTextVNode(" → ", -1)),
								createBaseVNode("strong", _hoisted_19, toDisplayString(row.retailPrice.toFixed(2)), 1)
							], 64)) : (openBlock(), createElementBlock("span", _hoisted_20, "без изм. (" + toDisplayString(row.currentRetail.toFixed(2)) + ")", 1))]),
							createBaseVNode("td", null, [!row.found ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode("—")], 64)) : row.wholesalePrice !== null ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
								createBaseVNode("span", _hoisted_21, toDisplayString(row.currentWholesale.toFixed(2)), 1),
								_cache[32] || (_cache[32] = createTextVNode(" → ", -1)),
								createBaseVNode("strong", _hoisted_22, toDisplayString(row.wholesalePrice.toFixed(2)), 1)
							], 64)) : (openBlock(), createElementBlock("span", _hoisted_23, "без изм. (" + toDisplayString(row.currentWholesale.toFixed(2)) + ")", 1))]),
							createBaseVNode("td", null, [!row.found ? (openBlock(), createElementBlock("span", _hoisted_24, "Не найден")) : row.stockValue !== null ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
								createBaseVNode("span", _hoisted_25, toDisplayString(row.currentStock), 1),
								_cache[33] || (_cache[33] = createTextVNode(" → ", -1)),
								createBaseVNode("strong", { class: normalizeClass(["new-val", { warn: stockMode.value === "replace" }]) }, toDisplayString(calcPreviewStock(row)) + " шт. ", 3),
								createBaseVNode("span", _hoisted_26, toDisplayString(stockMode.value === "add" ? row.stockValue >= 0 ? `+${row.stockValue}` : row.stockValue : "замена"), 1)
							], 64)) : (openBlock(), createElementBlock("span", _hoisted_27, "без изм. (" + toDisplayString(row.currentStock) + " шт.)", 1))])
						], 2);
					}), 128))])])])
				])) : createCommentVNode("", true)])) : (openBlock(), createElementBlock("div", _hoisted_28, [createBaseVNode("div", _hoisted_29, [createBaseVNode("article", _hoisted_30, [
					_cache[35] || (_cache[35] = createBaseVNode("div", { class: "step-badge" }, "Шаг 1", -1)),
					_cache[36] || (_cache[36] = createBaseVNode("h2", { class: "bulk-card-title" }, "Скачайте шаблон для новых товаров", -1)),
					_cache[37] || (_cache[37] = createBaseVNode("p", { class: "bulk-card-desc" }, [
						createTextVNode(" В файле есть пример заполнения и второй лист "),
						createBaseVNode("strong", null, "«Справочник категорий»"),
						createTextVNode(", откуда удобно копировать точные названия разделов и подкатегорий. Фотографии можно загрузить позже в карточках. ")
					], -1)),
					createBaseVNode("button", {
						type: "button",
						class: "btn-bulk-secondary",
						onClick: downloadCreateTemplate
					}, [createVNode(unref(FileSpreadsheet), { size: 17 }), _cache[34] || (_cache[34] = createBaseVNode("span", null, "Скачать шаблон новых карточек (.xlsx)", -1))])
				]), createBaseVNode("article", _hoisted_31, [
					_cache[38] || (_cache[38] = createBaseVNode("div", { class: "step-badge" }, "Шаг 2", -1)),
					_cache[39] || (_cache[39] = createBaseVNode("h2", { class: "bulk-card-title" }, "Загрузите заполненный файл для проверки", -1)),
					_cache[40] || (_cache[40] = createBaseVNode("p", { class: "bulk-card-desc" }, " Система проверит уникальность артикулов (SKU) и наличие указанных категорий перед сохранением в каталог. ", -1)),
					createBaseVNode("input", {
						ref_key: "createFileInput",
						ref: createFileInput,
						type: "file",
						accept: ".xlsx,.xls",
						hidden: "",
						onChange: handleCreateFileChange
					}, null, 544),
					createBaseVNode("button", {
						type: "button",
						class: "btn-bulk-primary",
						onClick: _cache[7] || (_cache[7] = ($event) => createFileInput.value?.click())
					}, [createVNode(unref(Upload), { size: 17 }), createBaseVNode("span", null, toDisplayString(createFileName.value ? `Файл: ${createFileName.value}` : "Загрузить таблицу новых товаров (.xlsx)"), 1)])
				])]), parsedCreateRows.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_32, [createBaseVNode("div", _hoisted_33, [createBaseVNode("div", null, [createBaseVNode("h3", null, "Проверка новых карточек (" + toDisplayString(createFileName.value) + ")", 1), createBaseVNode("p", null, [
					_cache[42] || (_cache[42] = createTextVNode(" Готово к созданию: ", -1)),
					createBaseVNode("strong", null, toDisplayString(validCreateRows.value.length), 1),
					_cache[43] || (_cache[43] = createTextVNode(" шт. ", -1)),
					invalidCreateRows.value.length > 0 ? (openBlock(), createElementBlock("span", _hoisted_34, [_cache[41] || (_cache[41] = createTextVNode(" • С ошибками (будут пропущены): ", -1)), createBaseVNode("strong", null, toDisplayString(invalidCreateRows.value.length), 1)])) : createCommentVNode("", true)
				])]), createBaseVNode("div", _hoisted_35, [createBaseVNode("button", {
					type: "button",
					class: "btn-clear-preview",
					onClick: _cache[8] || (_cache[8] = ($event) => {
						parsedCreateRows.value = [];
						createFileName.value = "";
					})
				}, " Сбросить "), createBaseVNode("button", {
					type: "button",
					class: "btn-apply-bulk",
					disabled: validCreateRows.value.length === 0 || isApplyingCreate.value,
					onClick: executeBulkCreate
				}, [createVNode(unref(CirclePlus), { size: 17 }), createBaseVNode("span", null, toDisplayString(isApplyingCreate.value ? "Создание карточек..." : `Добавить в каталог (${validCreateRows.value.length})`), 1)], 8, _hoisted_36)])]), createBaseVNode("div", _hoisted_37, [createBaseVNode("table", _hoisted_38, [_cache[44] || (_cache[44] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [
					createBaseVNode("th", null, "Статус"),
					createBaseVNode("th", null, "Артикул"),
					createBaseVNode("th", null, "Категория"),
					createBaseVNode("th", null, "Подкатегория"),
					createBaseVNode("th", null, "Наименование"),
					createBaseVNode("th", null, "Розница / Опт"),
					createBaseVNode("th", null, "Остаток")
				])], -1)), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(parsedCreateRows.value, (row, idx) => {
					return openBlock(), createElementBlock("tr", {
						key: idx,
						class: normalizeClass({ "row-invalid": !row.isValid })
					}, [
						createBaseVNode("td", null, [row.isValid ? (openBlock(), createElementBlock("span", _hoisted_39, "ОК")) : (openBlock(), createElementBlock("span", _hoisted_40, toDisplayString(row.errorReason), 1))]),
						createBaseVNode("td", null, [createBaseVNode("strong", null, toDisplayString(row.sku || "—"), 1)]),
						createBaseVNode("td", null, toDisplayString(row.category || "—"), 1),
						createBaseVNode("td", null, toDisplayString(row.subcategory || "—"), 1),
						createBaseVNode("td", null, toDisplayString(row.name || "—"), 1),
						createBaseVNode("td", null, toDisplayString(row.retailPrice.toFixed(2)) + " / " + toDisplayString(row.wholesalePrice.toFixed(2)) + " BYN", 1),
						createBaseVNode("td", null, toDisplayString(row.stock) + " шт.", 1)
					], 2);
				}), 128))])])])])) : createCommentVNode("", true)])),
				(openBlock(), createBlock(Teleport, { to: "body" }, [isReplaceConfirmOpen.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: "bulk-modal-backdrop",
					onClick: _cache[11] || (_cache[11] = withModifiers(($event) => isReplaceConfirmOpen.value = false, ["self"]))
				}, [createBaseVNode("div", _hoisted_41, [
					createBaseVNode("div", _hoisted_42, [createBaseVNode("div", _hoisted_43, [createVNode(unref(TriangleAlert), {
						size: 26,
						color: "#dc2626"
					})]), createBaseVNode("button", {
						type: "button",
						class: "btn-close-warn",
						onClick: _cache[9] || (_cache[9] = ($event) => isReplaceConfirmOpen.value = false)
					}, [createVNode(unref(X), { size: 18 })])]),
					_cache[52] || (_cache[52] = createBaseVNode("h3", { class: "warn-modal-title" }, "Подтвердите полную замену остатков!", -1)),
					createBaseVNode("p", _hoisted_44, [
						_cache[45] || (_cache[45] = createTextVNode(" Вы выбрали режим ", -1)),
						_cache[46] || (_cache[46] = createBaseVNode("strong", null, "«Полностью заменить остатки»", -1)),
						_cache[47] || (_cache[47] = createTextVNode(". Текущие значения остатков на складе будут безвозвратно перезаписаны числами из Excel-файла для ", -1)),
						createBaseVNode("strong", null, toDisplayString(stockAffectedCount.value) + " поз.", 1)
					]),
					zeroStockReplaceCount.value > 0 ? (openBlock(), createElementBlock("div", _hoisted_45, [
						_cache[48] || (_cache[48] = createTextVNode(" Внимание: для ", -1)),
						createBaseVNode("strong", null, toDisplayString(zeroStockReplaceCount.value) + " поз.", 1),
						_cache[49] || (_cache[49] = createTextVNode(" остаток будет установлен в ", -1)),
						_cache[50] || (_cache[50] = createBaseVNode("strong", null, "0 шт.", -1)),
						_cache[51] || (_cache[51] = createTextVNode(" (товары станут недоступны для заказа). ", -1))
					])) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_46, [createBaseVNode("button", {
						type: "button",
						class: "btn-warn-cancel",
						onClick: _cache[10] || (_cache[10] = ($event) => isReplaceConfirmOpen.value = false)
					}, " Отмена, проверить файл "), createBaseVNode("button", {
						type: "button",
						class: "btn-warn-confirm-danger",
						onClick: executeBulkUpdate
					}, " Да, полностью заменить остатки ")])
				])])) : createCommentVNode("", true)]))
			]);
		};
	}
}, [["__scopeId", "data-v-22ad2a0c"]]);
// src/components/admin/AdminPrivacyTab.vue
var _hoisted_1$2 = { class: "privacy-admin-panel" };
var _hoisted_2$2 = { class: "dropzone-icon" };
var _hoisted_3$2 = { class: "dropzone-actions" };
var _hoisted_4$2 = ["disabled"];
var _hoisted_5$1 = {
	href: "/privacy",
	target: "_blank",
	rel: "noopener",
	class: "btn-open-public"
};
var _hoisted_6$1 = {
	key: 0,
	class: "editor-loading"
};
var _hoisted_7$1 = {
	key: 1,
	class: "editor-card"
};
var _hoisted_8$1 = { class: "editor-top" };
var _hoisted_9$1 = { class: "title-field" };
var _hoisted_10$1 = { class: "mode-switcher" };
var _hoisted_11$1 = {
	key: 0,
	class: "preview-box"
};
var _hoisted_12 = { class: "preview-badge" };
var _hoisted_13 = {
	key: 0,
	class: "preview-empty"
};
var _hoisted_14 = ["innerHTML"];
var _hoisted_15 = {
	key: 1,
	class: "html-editor-box"
};
var _hoisted_16 = { class: "editor-footer" };
var _hoisted_17 = { class: "updated-meta" };
var _hoisted_18 = ["disabled"];
var AdminPrivacyTab_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AdminPrivacyTab",
	emits: ["toast", "error"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const API_BASE = "/api".replace(/\/api\/?$/, "");
		const isLoading = /* @__PURE__ */ ref(true);
		const isUploading = /* @__PURE__ */ ref(false);
		const isSaving = /* @__PURE__ */ ref(false);
		const isDragging = /* @__PURE__ */ ref(false);
		const title = /* @__PURE__ */ ref("Политика в отношении обработки персональных данных");
		const contentHtml = /* @__PURE__ */ ref("");
		const updatedAt = /* @__PURE__ */ ref(null);
		const viewMode = /* @__PURE__ */ ref("preview");
		const fileInputRef = /* @__PURE__ */ ref(null);
		const getAuthHeaders = () => {
			const token = localStorage.getItem("sandrintime_token");
			return token ? { Authorization: `Bearer ${token}` } : {};
		};
		const loadDocument = async () => {
			isLoading.value = true;
			try {
				const res = await fetch(`${API_BASE}/api/documents/privacy`);
				if (!res.ok) throw new Error("Не удалось загрузить текущий текст политики");
				const data = await res.json();
				title.value = data?.title || "Политика в отношении обработки персональных данных";
				contentHtml.value = data?.contentHtml || "";
				updatedAt.value = data?.updatedAt || null;
			} catch (err) {
				emit("error", err.message || "Ошибка загрузки документа");
			} finally {
				isLoading.value = false;
			}
		};
		const uploadDocxFile = async (file) => {
			if (!file) return;
			if (!file.name.toLowerCase().endsWith(".docx")) {
				emit("error", "Пожалуйста, выберите файл Word в формате .docx");
				return;
			}
			isUploading.value = true;
			emit("error", "");
			try {
				const formData = new FormData();
				formData.append("file", file);
				const res = await fetch(`${API_BASE}/api/admin/documents/privacy/upload-docx`, {
					method: "POST",
					headers: getAuthHeaders(),
					body: formData
				});
				const data = await res.json().catch(() => ({}));
				if (!res.ok) throw new Error(data.detail || "Ошибка при обработке .docx файла");
				title.value = data.title;
				contentHtml.value = data.contentHtml;
				updatedAt.value = data.updatedAt;
				viewMode.value = "preview";
				emit("toast", `Файл «${file.name}» успешно распознан и опубликован на сайте!`);
			} catch (err) {
				emit("error", err.message || "Не удалось загрузить файл");
			} finally {
				isUploading.value = false;
				if (fileInputRef.value) fileInputRef.value.value = "";
			}
		};
		const handleFileSelect = (event) => {
			const file = event.target.files?.[0];
			uploadDocxFile(file);
		};
		const handleDrop = (event) => {
			isDragging.value = false;
			const file = event.dataTransfer?.files?.[0];
			uploadDocxFile(file);
		};
		const handleSaveManual = async () => {
			if (!title.value.trim() || title.value.trim().length < 3) {
				emit("error", "Укажите заголовок документа (минимум 3 символа)");
				return;
			}
			if (!contentHtml.value.trim() || contentHtml.value.trim().length < 10) {
				emit("error", "Текст документа слишком короткий для сохранения");
				return;
			}
			isSaving.value = true;
			emit("error", "");
			try {
				const res = await fetch(`${API_BASE}/api/admin/documents/privacy`, {
					method: "PUT",
					headers: {
						"Content-Type": "application/json",
						...getAuthHeaders()
					},
					body: JSON.stringify({
						title: title.value.trim(),
						contentHtml: contentHtml.value
					})
				});
				const data = await res.json().catch(() => ({}));
				if (!res.ok) throw new Error(data.detail || "Ошибка при сохранении документа");
				title.value = data.title;
				contentHtml.value = data.contentHtml;
				updatedAt.value = data.updatedAt;
				emit("toast", "Изменения в Политике конфиденциальности сохранены!");
			} catch (err) {
				emit("error", err.message || "Не удалось сохранить изменения");
			} finally {
				isSaving.value = false;
			}
		};
		onMounted(() => {
			loadDocument();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$2, [createBaseVNode("div", {
				class: normalizeClass(["docx-dropzone", {
					dragging: isDragging.value,
					uploading: isUploading.value
				}]),
				onDragover: _cache[1] || (_cache[1] = withModifiers(($event) => isDragging.value = true, ["prevent"])),
				onDragleave: _cache[2] || (_cache[2] = withModifiers(($event) => isDragging.value = false, ["prevent"])),
				onDrop: withModifiers(handleDrop, ["prevent"])
			}, [
				createBaseVNode("input", {
					ref_key: "fileInputRef",
					ref: fileInputRef,
					type: "file",
					accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
					class: "hidden-file-input",
					onChange: handleFileSelect
				}, null, 544),
				createBaseVNode("div", _hoisted_2$2, [isUploading.value ? (openBlock(), createBlock(unref(LoaderCircle), {
					key: 0,
					size: 28,
					class: "spin-icon",
					color: "#0284c7"
				})) : (openBlock(), createBlock(unref(FileUp), {
					key: 1,
					size: 28,
					color: "#0284c7"
				}))]),
				_cache[8] || (_cache[8] = createBaseVNode("div", { class: "dropzone-text" }, [createBaseVNode("h3", null, "Импорт из документа Word (.docx)"), createBaseVNode("p", null, [
					createTextVNode(" Перетащите сюда файл "),
					createBaseVNode("strong", null, ".docx"),
					createTextVNode(" с текстом Политики или нажмите кнопку выбора. Парсер автоматически выделит заголовки, списки и абзацы и сразу обновит страницу на сайте. ")
				])], -1)),
				createBaseVNode("div", _hoisted_3$2, [createBaseVNode("button", {
					type: "button",
					class: "btn-upload-docx",
					disabled: isUploading.value,
					onClick: _cache[0] || (_cache[0] = ($event) => fileInputRef.value?.click())
				}, [createVNode(unref(FileUp), { size: 16 }), createBaseVNode("span", null, toDisplayString(isUploading.value ? "Обработка файла..." : "Выбрать .docx файл"), 1)], 8, _hoisted_4$2), createBaseVNode("a", _hoisted_5$1, [_cache[7] || (_cache[7] = createBaseVNode("span", null, "Открыть на сайте", -1)), createVNode(unref(ExternalLink), { size: 14 })])])
			], 34), isLoading.value ? (openBlock(), createElementBlock("div", _hoisted_6$1, "Загрузка текущего документа...")) : (openBlock(), createElementBlock("div", _hoisted_7$1, [
				createBaseVNode("div", _hoisted_8$1, [createBaseVNode("div", _hoisted_9$1, [_cache[9] || (_cache[9] = createBaseVNode("label", null, "Заголовок страницы", -1)), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => title.value = $event),
					type: "text",
					placeholder: "Политика в отношении обработки персональных данных"
				}, null, 512), [[vModelText, title.value]])]), createBaseVNode("div", _hoisted_10$1, [createBaseVNode("button", {
					type: "button",
					class: normalizeClass(["mode-btn", { active: viewMode.value === "preview" }]),
					onClick: _cache[4] || (_cache[4] = ($event) => viewMode.value = "preview")
				}, [createVNode(unref(Eye), { size: 15 }), _cache[10] || (_cache[10] = createBaseVNode("span", null, "Предпросмотр", -1))], 2), createBaseVNode("button", {
					type: "button",
					class: normalizeClass(["mode-btn", { active: viewMode.value === "html" }]),
					onClick: _cache[5] || (_cache[5] = ($event) => viewMode.value = "html")
				}, [createVNode(unref(CodeXml), { size: 15 }), _cache[11] || (_cache[11] = createBaseVNode("span", null, "HTML-редактор", -1))], 2)])]),
				viewMode.value === "preview" ? (openBlock(), createElementBlock("div", _hoisted_11$1, [createBaseVNode("div", _hoisted_12, [createVNode(unref(ShieldCheck), { size: 15 }), _cache[12] || (_cache[12] = createBaseVNode("span", null, [createTextVNode("Так документ отображается для покупателей на странице "), createBaseVNode("code", null, "/privacy")], -1))]), !contentHtml.value ? (openBlock(), createElementBlock("div", _hoisted_13, [createVNode(unref(FileText), {
					size: 32,
					color: "#94a3b8"
				}), _cache[13] || (_cache[13] = createBaseVNode("p", null, [
					createTextVNode("Документ пока пуст. Загрузите файл "),
					createBaseVNode("strong", null, ".docx"),
					createTextVNode(" выше или перейдите во вкладку «HTML-редактор».")
				], -1))])) : (openBlock(), createElementBlock("div", {
					key: 1,
					class: "preview-rendered",
					innerHTML: contentHtml.value
				}, null, 8, _hoisted_14))])) : (openBlock(), createElementBlock("div", _hoisted_15, [_cache[14] || (_cache[14] = createStaticVNode("<label class=\"editor-hint\" data-v-9c8e89a9> Поддерживаемые теги: <code data-v-9c8e89a9>&lt;h2&gt;</code>, <code data-v-9c8e89a9>&lt;h3&gt;</code>, <code data-v-9c8e89a9>&lt;p&gt;</code>, <code data-v-9c8e89a9>&lt;ul&gt;</code>, <code data-v-9c8e89a9>&lt;li&gt;</code>, <code data-v-9c8e89a9>&lt;strong&gt;</code>, <code data-v-9c8e89a9>&lt;em&gt;</code>. </label>", 1)), withDirectives(createBaseVNode("textarea", {
					"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => contentHtml.value = $event),
					rows: "18",
					placeholder: "<h3>1. Общие положения</h3>\n<p>Текст политики...</p>"
				}, null, 512), [[vModelText, contentHtml.value]])])),
				createBaseVNode("div", _hoisted_16, [createBaseVNode("span", _hoisted_17, toDisplayString(updatedAt.value ? `Последнее обновление: ${new Date(updatedAt.value).toLocaleString("ru-RU")}` : "Документ ещё не сохранён в базе данных"), 1), createBaseVNode("button", {
					type: "button",
					class: "btn-save-doc",
					disabled: isSaving.value,
					onClick: handleSaveManual
				}, [createVNode(unref(Save), { size: 16 }), createBaseVNode("span", null, toDisplayString(isSaving.value ? "Сохранение..." : "Сохранить изменения"), 1)], 8, _hoisted_18)])
			]))]);
		};
	}
}, [["__scopeId", "data-v-9c8e89a9"]]);
// src/composables/useAdminData.js
/**
* Управление данными админ-панели: загрузка, кэш, действия с заказами/товарами.
* Admin panel data management: fetching, caching, order/product actions.
*
* @param {Function} emit — emit из AdminPanel (для обновления App.vue)
*/
function useAdminData(emit) {
	const isLoading = /* @__PURE__ */ ref(false);
	const actionMessage = /* @__PURE__ */ ref("");
	const errorMessage = /* @__PURE__ */ ref("");
	const wholesaleRequests = /* @__PURE__ */ ref([]);
	const allOrders = /* @__PURE__ */ ref([]);
	const archiveOrders = /* @__PURE__ */ ref([]);
	const allProducts = /* @__PURE__ */ ref([]);
	const allCategories = /* @__PURE__ */ ref([]);
	const orderDrafts = /* @__PURE__ */ ref({});
	const productQuickDrafts = /* @__PURE__ */ ref({});
	const ordersTotalCount = /* @__PURE__ */ ref(0);
	const hasMoreOrders = /* @__PURE__ */ ref(false);
	const isLoadingMoreOrders = /* @__PURE__ */ ref(false);
	const archiveTotalCount = /* @__PURE__ */ ref(0);
	const hasMoreArchive = /* @__PURE__ */ ref(false);
	const isLoadingMoreArchive = /* @__PURE__ */ ref(false);
	const ORDERS_PAGE_SIZE = 20;
	const showToast = (msg) => {
		actionMessage.value = msg;
		setTimeout(() => {
			actionMessage.value = "";
		}, 3e3);
	};
	const setError = (msg) => {
		errorMessage.value = msg;
	};
	const fillOrderDrafts = (ordersArray) => {
		const updated = { ...orderDrafts.value };
		for (const o of ordersArray) updated[o.id] = {
			status: o.status,
			trackCode: o.trackCode || ""
		};
		orderDrafts.value = updated;
	};
	const syncProductsState = (productsList) => {
		allProducts.value = Array.isArray(productsList) ? productsList : [];
		const pDrafts = {};
		for (const p of allProducts.value) pDrafts[p.id] = {
			retailPrice: p.retailPrice,
			wholesalePrice: p.wholesalePrice,
			stock: p.stock ?? 0
		};
		productQuickDrafts.value = pDrafts;
	};
	const loadAdminData = async () => {
		isLoading.value = true;
		errorMessage.value = "";
		try {
			const [reqRes, ordersRes, productsRes, categoriesRes, archiveRes] = await Promise.allSettled([
				api.adminGetWholesaleRequests(),
				api.adminGetOrders("active", ORDERS_PAGE_SIZE, 0),
				api.getProducts(),
				api.getCategories(),
				api.adminGetOrders("archive", ORDERS_PAGE_SIZE, 0)
			]);
			if (reqRes.status === "fulfilled") wholesaleRequests.value = Array.isArray(reqRes.value) ? reqRes.value : [];
			orderDrafts.value = {};
			if (ordersRes.status === "fulfilled") {
				const data = ordersRes.value;
				const items = Array.isArray(data) ? data : Array.isArray(data?.items) ? data.items : [];
				allOrders.value = items;
				ordersTotalCount.value = Array.isArray(data) ? items.length : data?.total ?? items.length;
				hasMoreOrders.value = Boolean(data?.hasMore);
				fillOrderDrafts(allOrders.value);
			}
			if (archiveRes.status === "fulfilled") {
				const aData = archiveRes.value;
				const aItems = Array.isArray(aData) ? aData : Array.isArray(aData?.items) ? aData.items : [];
				archiveOrders.value = aItems;
				archiveTotalCount.value = Array.isArray(aData) ? aItems.length : aData?.total ?? aItems.length;
				hasMoreArchive.value = Boolean(aData?.hasMore);
				fillOrderDrafts(archiveOrders.value);
			}
			if (productsRes.status === "fulfilled") syncProductsState(productsRes.value);
			if (categoriesRes.status === "fulfilled") allCategories.value = Array.isArray(categoriesRes.value) ? categoriesRes.value : [];
			const firstRejected = [
				reqRes,
				ordersRes,
				productsRes,
				categoriesRes,
				archiveRes
			].find((r) => r.status === "rejected");
			if (firstRejected) errorMessage.value = firstRejected.reason?.message || "Часть данных не загрузилась";
		} finally {
			isLoading.value = false;
		}
	};
	const handleWholesaleDecision = async ({ userId, decision }) => {
		errorMessage.value = "";
		try {
			await api.adminReviewWholesale(userId, decision);
			const target = wholesaleRequests.value.find((u) => u.id === userId);
			if (target) {
				target.wholesaleStatus = decision;
				target.role = decision === "approved" ? "wholesale" : "retail";
			}
			showToast(decision === "approved" ? "Оптовый доступ одобрен!" : "Заявка отклонена");
		} catch (err) {
			errorMessage.value = err.message || "Не удалось обновить статус юрлица";
		}
	};
	const fetchOrdersList = async (reset = true) => {
		const offset = reset ? 0 : allOrders.value.length;
		if (!reset) isLoadingMoreOrders.value = true;
		try {
			const res = await api.adminGetOrders("active", ORDERS_PAGE_SIZE, offset);
			const loadedItems = Array.isArray(res?.items) ? res.items : [];
			allOrders.value = reset ? loadedItems : [...allOrders.value, ...loadedItems];
			ordersTotalCount.value = res?.total ?? allOrders.value.length;
			hasMoreOrders.value = Boolean(res?.hasMore);
			fillOrderDrafts(loadedItems);
		} finally {
			isLoadingMoreOrders.value = false;
		}
	};
	const fetchArchiveList = async (reset = true) => {
		const offset = reset ? 0 : archiveOrders.value.length;
		if (!reset) isLoadingMoreArchive.value = true;
		try {
			const res = await api.adminGetOrders("archive", ORDERS_PAGE_SIZE, offset);
			const loadedItems = Array.isArray(res?.items) ? res.items : [];
			archiveOrders.value = reset ? loadedItems : [...archiveOrders.value, ...loadedItems];
			archiveTotalCount.value = res?.total ?? archiveOrders.value.length;
			hasMoreArchive.value = Boolean(res?.hasMore);
			fillOrderDrafts(loadedItems);
		} finally {
			isLoadingMoreArchive.value = false;
		}
	};
	const saveOrderChanges = async (orderId) => {
		const draft = orderDrafts.value[orderId];
		if (!draft) return;
		errorMessage.value = "";
		try {
			await api.adminUpdateOrder(orderId, {
				status: draft.status,
				trackCode: draft.trackCode
			});
			const isArchivedStatus = draft.status === "completed" || draft.status === "cancelled";
			const activeIdx = allOrders.value.findIndex((o) => o.id === orderId);
			const archiveIdx = archiveOrders.value.findIndex((o) => o.id === orderId);
			if (activeIdx !== -1) {
				const updatedOrder = {
					...allOrders.value[activeIdx],
					status: draft.status,
					trackCode: draft.trackCode
				};
				if (isArchivedStatus) {
					allOrders.value.splice(activeIdx, 1);
					ordersTotalCount.value = Math.max(0, ordersTotalCount.value - 1);
					archiveOrders.value.unshift(updatedOrder);
					archiveTotalCount.value += 1;
				} else allOrders.value[activeIdx] = updatedOrder;
			} else if (archiveIdx !== -1) {
				const updatedOrder = {
					...archiveOrders.value[archiveIdx],
					status: draft.status,
					trackCode: draft.trackCode
				};
				if (!isArchivedStatus) {
					archiveOrders.value.splice(archiveIdx, 1);
					archiveTotalCount.value = Math.max(0, archiveTotalCount.value - 1);
					allOrders.value.unshift(updatedOrder);
					ordersTotalCount.value += 1;
				} else archiveOrders.value[archiveIdx] = updatedOrder;
			}
			if (draft.status === "cancelled" || archiveIdx !== -1) {
				const freshProducts = await api.getProducts();
				if (Array.isArray(freshProducts)) {
					syncProductsState(freshProducts);
					emit("products-updated");
				}
			}
			showToast(draft.status === "cancelled" ? "Заказ отменён, остатки возвращены на склад" : isArchivedStatus ? "Заказ перенесён в архив" : "Статус заказа обновлён");
		} catch (err) {
			errorMessage.value = err.message || "Ошибка сохранения заказа";
		}
	};
	const handleDeleteOrder = async ({ order, fromArchive }) => {
		const warningText = fromArchive ? `Удалить архивный заказ №${order.number} из истории навсегда?` : `Удалить активный заказ №${order.number}? Товары из заказа автоматически вернутся на склад.`;
		if (!confirm(warningText)) return;
		errorMessage.value = "";
		try {
			await api.adminDeleteOrder(order.id);
			if (fromArchive) {
				archiveOrders.value = archiveOrders.value.filter((o) => o.id !== order.id);
				archiveTotalCount.value = Math.max(0, archiveTotalCount.value - 1);
			} else {
				allOrders.value = allOrders.value.filter((o) => o.id !== order.id);
				ordersTotalCount.value = Math.max(0, ordersTotalCount.value - 1);
				const freshProducts = await api.getProducts();
				if (Array.isArray(freshProducts)) {
					syncProductsState(freshProducts);
					emit("products-updated");
				}
			}
			showToast(fromArchive ? "Запись удалена из архива" : "Заказ удалён, остатки возвращены на склад");
		} catch (err) {
			errorMessage.value = err.message || "Не удалось удалить заказ";
		}
	};
	const handleProductsUpdated = async () => {
		try {
			const freshProducts = await api.getProducts();
			syncProductsState(freshProducts);
			emit("products-updated");
		} catch (err) {
			errorMessage.value = err.message || "Не удалось обновить список товаров";
		}
	};
	const handleCategoriesUpdated = async () => {
		try {
			const freshCategories = await api.getCategories();
			allCategories.value = Array.isArray(freshCategories) ? freshCategories : [];
			emit("categories-updated");
		} catch (err) {
			errorMessage.value = err.message || "Не удалось обновить категории";
		}
	};
	const handleCatalogRestored = async () => {
		await loadAdminData();
		emit("categories-updated");
		emit("catalog-restored");
	};
	return {
		isLoading,
		actionMessage,
		errorMessage,
		wholesaleRequests,
		allOrders,
		archiveOrders,
		allProducts,
		allCategories,
		orderDrafts,
		productQuickDrafts,
		ordersTotalCount,
		hasMoreOrders,
		isLoadingMoreOrders,
		archiveTotalCount,
		hasMoreArchive,
		isLoadingMoreArchive,
		showToast,
		setError,
		loadAdminData,
		handleWholesaleDecision,
		fetchOrdersList,
		fetchArchiveList,
		saveOrderChanges,
		handleDeleteOrder,
		handleProductsUpdated,
		handleCategoriesUpdated,
		handleCatalogRestored
	};
}
// src/components/AdminPanel.vue
var _hoisted_1$1 = { class: "admin-container" };
var _hoisted_2$1 = { class: "admin-top-bar" };
var _hoisted_3$1 = {
	key: 0,
	class: "admin-breadcrumbs"
};
var _hoisted_4$1 = { class: "crumb-current" };
var _hoisted_5 = {
	class: "admin-title",
	style: {
		"display": "flex",
		"align-items": "center",
		"gap": "10px"
	}
};
var _hoisted_6 = { class: "admin-subtitle" };
var _hoisted_7 = { class: "admin-top-actions" };
var _hoisted_8 = ["disabled"];
var _hoisted_9 = {
	key: 0,
	class: "admin-toast"
};
var _hoisted_10 = {
	key: 1,
	class: "admin-error"
};
var _hoisted_11 = {
	key: 2,
	class: "admin-loading"
};
var AdminPanel_default = /*#__PURE__*/ _plugin_vue_export_helper_default({
	__name: "AdminPanel",
	emits: [
		"close",
		"categories-updated",
		"products-updated",
		"catalog-restored"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const route = useRoute();
		const router = useRouter();
		const activeTab = computed({
			get() {
				return route.params.section ? String(route.params.section) : "menu";
			},
			set(newSection) {
				if (!newSection || newSection === "menu") router.push({ name: "admin" });
				else router.push({
					name: "admin",
					params: { section: newSection }
				});
			}
		});
		const { isLoading, actionMessage, errorMessage, wholesaleRequests, allOrders, archiveOrders, allProducts, allCategories, orderDrafts, productQuickDrafts, ordersTotalCount, hasMoreOrders, isLoadingMoreOrders, archiveTotalCount, hasMoreArchive, isLoadingMoreArchive, showToast, setError, loadAdminData, handleWholesaleDecision, fetchOrdersList, fetchArchiveList, saveOrderChanges, handleDeleteOrder, handleProductsUpdated, handleCategoriesUpdated, handleCatalogRestored } = useAdminData(emit);
		const activeSectionTitle = computed(() => {
			return {
				wholesale: "Заявки юрлиц (УНП)",
				orders: "Управление заказами",
				products: "Товары и остатки",
				categories: "Категории и подкатегории",
				archive: "Архив заявок",
				backup: "Резервное копирование",
				bulk: "Массовые операции",
				privacy: "Политика конфиденциальности (Закон № 99-З)"
			}[activeTab.value] || "";
		});
		onMounted(() => {
			loadAdminData();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", _hoisted_1$1, [
				createBaseVNode("div", _hoisted_2$1, [createBaseVNode("div", null, [
					activeTab.value !== "menu" ? (openBlock(), createElementBlock("div", _hoisted_3$1, [
						createBaseVNode("button", {
							type: "button",
							class: "crumb-link",
							onClick: _cache[0] || (_cache[0] = ($event) => activeTab.value = "menu")
						}, " Главное меню "),
						_cache[7] || (_cache[7] = createBaseVNode("span", { class: "crumb-sep" }, "/", -1)),
						createBaseVNode("span", _hoisted_4$1, toDisplayString(activeSectionTitle.value), 1)
					])) : createCommentVNode("", true),
					createBaseVNode("h1", _hoisted_5, [activeTab.value === "menu" ? (openBlock(), createBlock(unref(Settings), {
						key: 0,
						size: 24,
						color: "#A3D2F9"
					})) : createCommentVNode("", true), createBaseVNode("span", null, toDisplayString(activeTab.value === "menu" ? "Центр управления «СандринТайм»" : activeSectionTitle.value), 1)]),
					createBaseVNode("p", _hoisted_6, toDisplayString(activeTab.value === "menu" ? "Выберите нужный раздел для работы с магазином, клиентами и складом" : "Управление выбранным разделом панели администратора"), 1)
				]), createBaseVNode("div", _hoisted_7, [
					activeTab.value !== "menu" ? (openBlock(), createElementBlock("button", {
						key: 0,
						type: "button",
						class: "btn-back-menu",
						onClick: _cache[1] || (_cache[1] = ($event) => activeTab.value = "menu")
					}, [createVNode(unref(ArrowLeft), { size: 15 }), _cache[8] || (_cache[8] = createBaseVNode("span", null, "В меню админки", -1))])) : createCommentVNode("", true),
					createBaseVNode("button", {
						type: "button",
						class: "btn-refresh",
						disabled: unref(isLoading),
						onClick: _cache[2] || (_cache[2] = (...args) => unref(loadAdminData) && unref(loadAdminData)(...args))
					}, [createVNode(unref(RefreshCw), { size: 15 }), _cache[9] || (_cache[9] = createBaseVNode("span", null, "Обновить", -1))], 8, _hoisted_8),
					createBaseVNode("button", {
						type: "button",
						class: "btn-back-store",
						onClick: _cache[3] || (_cache[3] = ($event) => emit("close"))
					}, [_cache[10] || (_cache[10] = createBaseVNode("span", null, "В магазин", -1)), createVNode(unref(ArrowUpRight), { size: 15 })])
				])]),
				unref(actionMessage) ? (openBlock(), createElementBlock("div", _hoisted_9, toDisplayString(unref(actionMessage)), 1)) : createCommentVNode("", true),
				unref(errorMessage) ? (openBlock(), createElementBlock("div", _hoisted_10, toDisplayString(unref(errorMessage)), 1)) : createCommentVNode("", true),
				unref(isLoading) ? (openBlock(), createElementBlock("div", _hoisted_11, "Загрузка данных...")) : activeTab.value === "menu" ? (openBlock(), createBlock(AdminHub_default, {
					key: 3,
					"wholesale-requests": unref(wholesaleRequests),
					"all-orders": unref(allOrders),
					"all-products": unref(allProducts),
					"all-categories": unref(allCategories),
					"orders-total-count": unref(ordersTotalCount),
					"archive-total-count": unref(archiveTotalCount),
					onNavigate: _cache[4] || (_cache[4] = ($event) => activeTab.value = $event)
				}, null, 8, [
					"wholesale-requests",
					"all-orders",
					"all-products",
					"all-categories",
					"orders-total-count",
					"archive-total-count"
				])) : activeTab.value === "wholesale" ? (openBlock(), createBlock(AdminWholesaleTab_default, {
					key: 4,
					requests: unref(wholesaleRequests),
					onDecision: unref(handleWholesaleDecision)
				}, null, 8, ["requests", "onDecision"])) : activeTab.value === "orders" ? (openBlock(), createBlock(_sfc_main$12, {
					key: 5,
					orders: unref(allOrders),
					"order-drafts": unref(orderDrafts),
					"has-more": unref(hasMoreOrders),
					"is-loading-more": unref(isLoadingMoreOrders),
					onSaveOrder: unref(saveOrderChanges),
					onDeleteOrder: unref(handleDeleteOrder),
					onLoadMore: _cache[5] || (_cache[5] = ($event) => unref(fetchOrdersList)(false))
				}, null, 8, [
					"orders",
					"order-drafts",
					"has-more",
					"is-loading-more",
					"onSaveOrder",
					"onDeleteOrder"
				])) : activeTab.value === "archive" ? (openBlock(), createBlock(_sfc_main$11, {
					key: 6,
					orders: unref(archiveOrders),
					"order-drafts": unref(orderDrafts),
					"has-more": unref(hasMoreArchive),
					"is-loading-more": unref(isLoadingMoreArchive),
					onSaveOrder: unref(saveOrderChanges),
					onDeleteOrder: unref(handleDeleteOrder),
					onLoadMore: _cache[6] || (_cache[6] = ($event) => unref(fetchArchiveList)(false))
				}, null, 8, [
					"orders",
					"order-drafts",
					"has-more",
					"is-loading-more",
					"onSaveOrder",
					"onDeleteOrder"
				])) : activeTab.value === "products" ? (openBlock(), createBlock(AdminProductsTab_default, {
					key: 7,
					products: unref(allProducts),
					categories: unref(allCategories),
					"quick-drafts": unref(productQuickDrafts),
					onUpdated: unref(handleProductsUpdated),
					onToast: unref(showToast),
					onError: unref(setError)
				}, null, 8, [
					"products",
					"categories",
					"quick-drafts",
					"onUpdated",
					"onToast",
					"onError"
				])) : activeTab.value === "bulk" ? (openBlock(), createBlock(AdminBulkTab_default, {
					key: 8,
					products: unref(allProducts),
					categories: unref(allCategories),
					onUpdated: unref(handleProductsUpdated),
					onToast: unref(showToast),
					onError: unref(setError)
				}, null, 8, [
					"products",
					"categories",
					"onUpdated",
					"onToast",
					"onError"
				])) : activeTab.value === "categories" ? (openBlock(), createBlock(_sfc_main$5, {
					key: 9,
					categories: unref(allCategories),
					onUpdated: unref(handleCategoriesUpdated),
					onToast: unref(showToast),
					onError: unref(setError)
				}, null, 8, [
					"categories",
					"onUpdated",
					"onToast",
					"onError"
				])) : activeTab.value === "backup" ? (openBlock(), createBlock(AdminBackupTab_default, {
					key: 10,
					"categories-count": unref(allCategories).length,
					"products-count": unref(allProducts).length,
					onRestored: unref(handleCatalogRestored),
					onToast: unref(showToast),
					onError: unref(setError)
				}, null, 8, [
					"categories-count",
					"products-count",
					"onRestored",
					"onToast",
					"onError"
				])) : activeTab.value === "privacy" ? (openBlock(), createBlock(AdminPrivacyTab_default, {
					key: 11,
					onToast: unref(showToast),
					onError: unref(setError)
				}, null, 8, ["onToast", "onError"])) : createCommentVNode("", true)
			]);
		};
	}
}, [["__scopeId", "data-v-a3d45e52"]]);
// src/App.vue
var _hoisted_1 = { class: "app-layout" };
var _hoisted_2 = { class: "main-content" };
var _hoisted_3 = {
	key: 1,
	class: "shop-shell"
};
var _hoisted_4 = { class: "shop-content-area" };
var _sfc_main = {
	__name: "App",
	setup(__props) {
		const { currentUser, userOrders, userRole, isAdmin, loadUserOrders, setUser, handleLogout: authLogout, initAuth } = useAuth();
		const isAuthModalOpen = /* @__PURE__ */ ref(false);
		const authModalMode = /* @__PURE__ */ ref("login");
		const isCartOpen = /* @__PURE__ */ ref(false);
		const isAccountOpen = /* @__PURE__ */ ref(false);
		const selectedProduct = /* @__PURE__ */ ref(null);
		const orderSuccessInfo = /* @__PURE__ */ ref(null);
		const pendingCartAction = /* @__PURE__ */ ref(null);
		const { cartItems, totalCartCount, addProduct, addToCart: handleAddToCart, repeatOrder, updateQty: handleUpdateQty, setQty: handleSetQty, removeItem: handleRemoveItem, clearCart: handleClearCart, checkout } = useCart({
			currentUser,
			onUnauthorized: (product, quantity) => {
				pendingCartAction.value = {
					product,
					quantity
				};
				openAuth("login");
			}
		});
		const route = useRoute();
		const router = useRouter();
		const searchQuery = /* @__PURE__ */ ref("");
		const selectedCategory = /* @__PURE__ */ ref("");
		const selectedSubcategory = /* @__PURE__ */ ref("");
		const handleSelectCategory = (payload) => {
			if (typeof payload === "string") {
				selectedCategory.value = payload;
				selectedSubcategory.value = "";
			} else if (payload && typeof payload === "object") {
				selectedCategory.value = payload.category || "";
				selectedSubcategory.value = payload.subcategory || "";
			}
			if (route.name !== "catalog") router.push({ name: "catalog" });
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		};
		const openAuth = (mode = "login") => {
			authModalMode.value = mode;
			isAuthModalOpen.value = true;
		};
		const handleAuthSuccess = async (result) => {
			const updatedUser = result?.user || result;
			const token = result?.access_token || result?.token;
			if (!updatedUser) return;
			await setUser(updatedUser, token);
			if (pendingCartAction.value) {
				const { product, quantity } = pendingCartAction.value;
				pendingCartAction.value = null;
				addProduct(product, quantity);
			}
		};
		const handleLogout = () => {
			authLogout();
			handleClearCart();
		};
		const openAccountModal = async () => {
			isAccountOpen.value = true;
			await loadUserOrders();
		};
		const resetFilters = () => {
			searchQuery.value = "";
			selectedCategory.value = "";
			selectedSubcategory.value = "";
		};
		const handleAddFromModal = ({ product, quantity }) => {
			addProduct(product, quantity);
		};
		const handleRepeatOrder = (items) => {
			repeatOrder(items);
			isCartOpen.value = true;
		};
		const handleCheckout = async (orderPayload) => {
			const isEuropost = orderPayload.delivery?.method === "europost";
			try {
				const createdOrder = await checkout(orderPayload);
				if (currentUser.value) await loadUserOrders();
				orderSuccessInfo.value = {
					isEuropost,
					title: `Заявка №${createdOrder.number} оформлена!`,
					message: isEuropost ? "Заявка отправлена в обработку для уточнения цены доставки." : "Заявка отправлена в обработку.",
					subtext: isEuropost ? "Вы можете отслеживать статус заявки в личном кабинете. Менеджер свяжется с вами после расчёта стоимости доставки Европочтой." : "Вы можете отслеживать статус заявки в личном кабинете. Ожидайте звонка менеджера."
				};
				isCartOpen.value = false;
			} catch (err) {
				alert(`Не удалось отправить заявку на сервер: ${err.message}`);
			}
		};
		const allProducts = /* @__PURE__ */ ref([]);
		const openProductModal = (product) => {
			if (!product) return;
			selectedProduct.value = product;
			if (route.params.sku !== product.sku) router.push({
				name: "product",
				params: { sku: product.sku }
			});
		};
		const closeProductModal = () => {
			selectedProduct.value = null;
			if (route.name === "product") router.push({ name: "catalog" });
		};
		const handleSelectVariant = (variantId) => {
			const target = allProducts.value.find((item) => item.id === variantId);
			if (target) openProductModal(target);
		};
		watch([() => route.params.sku, allProducts], ([sku, productsList]) => {
			if (!sku) {
				selectedProduct.value = null;
				return;
			}
			if (Array.isArray(productsList) && productsList.length > 0) {
				const found = productsList.find((p) => p.sku.toLowerCase() === String(sku).toLowerCase());
				selectedProduct.value = found || null;
			}
		}, { immediate: true });
		useSeoMeta(selectedProduct);
		const loadProducts = async () => {
			try {
				const serverProducts = await api.getProducts();
				if (Array.isArray(serverProducts)) allProducts.value = serverProducts;
			} catch (err) {
				console.warn("Не удалось загрузить товары:", err.message);
			}
		};
		onMounted(async () => {
			await Promise.all([loadCategories(), loadProducts()]);
			await initAuth();
		});
		const isAdminPage = computed(() => route.name === "admin");
		const openAdminPanel = () => {
			if (isAdmin.value) router.push({ name: "admin" });
		};
		const closeAdminPanel = () => {
			router.push({ name: "home" });
		};
		watch([isAdminPage, currentUser], ([inAdmin]) => {
			if (inAdmin && !isAdmin.value) router.replace({ name: "home" });
		}, { immediate: true });
		const categories = /* @__PURE__ */ ref([]);
		const loadCategories = async () => {
			try {
				const data = await api.getCategories();
				if (Array.isArray(data)) categories.value = data;
			} catch (err) {
				console.warn("Не удалось загрузить категории:", err.message);
			}
		};
		const goToHome = () => {
			resetFilters();
			router.push({ name: "home" });
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		};
		const goToCatalog = () => {
			router.push({ name: "catalog" });
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		};
		const goToAbout = () => {
			router.push({ name: "about" });
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		};
		const goToCooperation = () => {
			router.push({ name: "cooperation" });
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		};
		const goToPrivacy = () => {
			router.push({ name: "privacy" });
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		};
		watch(searchQuery, (newVal) => {
			if (newVal.trim() && route.name === "home") router.push({ name: "catalog" });
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				unref(isAdmin) ? (openBlock(), createElementBlock("button", {
					key: 0,
					type: "button",
					class: "btn-admin-nav",
					style: {
						"display": "inline-flex",
						"align-items": "center",
						"gap": "6px"
					},
					onClick: _cache[0] || (_cache[0] = ($event) => isAdminPage.value ? closeAdminPanel() : openAdminPanel())
				}, [isAdminPage.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(unref(ArrowLeft), { size: 15 }), _cache[11] || (_cache[11] = createBaseVNode("span", null, "Вернуться в магазин", -1))], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(unref(Settings), { size: 15 }), _cache[12] || (_cache[12] = createBaseVNode("span", null, "Админ-панель", -1))], 64))])) : createCommentVNode("", true),
				(openBlock(), createBlock(Navbar_default, {
					key: "nav-" + (unref(currentUser)?.role || "guest"),
					"cart-count": unref(totalCartCount),
					"current-user": unref(currentUser),
					categories: categories.value,
					onOpenAuth: openAuth,
					onOpenAccount: openAccountModal,
					onLogout: handleLogout,
					onOpenCart: _cache[1] || (_cache[1] = ($event) => isCartOpen.value = true),
					onUpdateSearch: _cache[2] || (_cache[2] = ($event) => searchQuery.value = $event),
					onSelectCategory: handleSelectCategory,
					onGoHome: goToHome,
					onGoCatalog: goToCatalog,
					onGoAbout: goToAbout,
					onGoCooperation: goToCooperation
				}, null, 8, [
					"cart-count",
					"current-user",
					"categories"
				])),
				createVNode(AuthModal_default, {
					"is-open": isAuthModalOpen.value,
					"initial-mode": authModalMode.value,
					onClose: _cache[3] || (_cache[3] = ($event) => {
						isAuthModalOpen.value = false;
						pendingCartAction.value = null;
					}),
					onSuccess: handleAuthSuccess
				}, null, 8, ["is-open", "initial-mode"]),
				createBaseVNode("main", _hoisted_2, [isAdminPage.value && unref(isAdmin) ? (openBlock(), createBlock(AdminPanel_default, {
					key: 0,
					onClose: closeAdminPanel,
					onCategoriesUpdated: loadCategories,
					onProductsUpdated: loadProducts,
					onCatalogRestored: _cache[4] || (_cache[4] = ($event) => _ctx.Promise.all([loadCategories(), loadProducts()]))
				})) : (openBlock(), createElementBlock("div", _hoisted_3, [unref(route).name === "catalog" || unref(route).name === "product" ? (openBlock(), createBlock(CategorySidebar_default, {
					key: 0,
					categories: categories.value,
					"selected-category": selectedCategory.value,
					"selected-subcategory": selectedSubcategory.value,
					onSelectCategory: handleSelectCategory
				}, null, 8, [
					"categories",
					"selected-category",
					"selected-subcategory"
				])) : createCommentVNode("", true), createBaseVNode("div", _hoisted_4, [unref(route).name === "home" ? (openBlock(), createBlock(HomeView_default, {
					key: 0,
					categories: categories.value,
					products: allProducts.value,
					"current-user": unref(currentUser),
					onGoCatalog: goToCatalog,
					onGoAbout: goToAbout,
					onGoCooperation: goToCooperation,
					onSelectCategory: handleSelectCategory,
					onOpenAuth: openAuth,
					onOpenAccount: openAccountModal,
					onSelectProduct: openProductModal
				}, null, 8, [
					"categories",
					"products",
					"current-user"
				])) : unref(route).name === "about" ? (openBlock(), createBlock(AboutView_default, {
					key: 1,
					onGoCatalog: goToCatalog,
					onGoCooperation: goToCooperation,
					onOpenAuth: openAuth
				})) : unref(route).name === "cooperation" ? (openBlock(), createBlock(CooperationView_default, {
					key: 2,
					"current-user": unref(currentUser),
					onOpenAuth: openAuth,
					onOpenAccount: openAccountModal,
					onGoCatalog: goToCatalog
				}, null, 8, ["current-user"])) : unref(route).name === "privacy" ? (openBlock(), createBlock(PrivacyPolicyView_default, {
					key: 3,
					onGoCatalog: goToCatalog,
					onGoHome: goToHome
				})) : (openBlock(), createBlock(ProductCatalog_default, {
					key: 4,
					products: allProducts.value,
					"user-role": unref(userRole),
					"current-user": unref(currentUser),
					"cart-items": unref(cartItems),
					"search-query": searchQuery.value,
					"selected-category": selectedCategory.value,
					"selected-subcategory": selectedSubcategory.value,
					onUpdateSearch: _cache[5] || (_cache[5] = ($event) => searchQuery.value = $event),
					onSelectProduct: openProductModal,
					onAddToCart: unref(handleAddToCart),
					onUpdateQty: unref(handleUpdateQty),
					onSetQty: unref(handleSetQty),
					onResetFilters: resetFilters
				}, null, 8, [
					"products",
					"user-role",
					"current-user",
					"cart-items",
					"search-query",
					"selected-category",
					"selected-subcategory",
					"onAddToCart",
					"onUpdateQty",
					"onSetQty"
				]))])]))]),
				createVNode(ProductModal_default, {
					product: selectedProduct.value,
					"user-role": unref(userRole),
					"cart-items": unref(cartItems),
					onSelectVariant: handleSelectVariant,
					onClose: closeProductModal,
					onAddToCart: handleAddFromModal
				}, null, 8, [
					"product",
					"user-role",
					"cart-items"
				]),
				createVNode(AccountModal_default, {
					"is-open": isAccountOpen.value,
					"current-user": unref(currentUser),
					orders: unref(userOrders),
					onClose: _cache[6] || (_cache[6] = ($event) => isAccountOpen.value = false),
					onLogout: handleLogout,
					onRepeatOrder: handleRepeatOrder,
					onUserUpdated: handleAuthSuccess
				}, null, 8, [
					"is-open",
					"current-user",
					"orders"
				]),
				createVNode(CartDrawer_default, {
					"is-open": isCartOpen.value,
					items: unref(cartItems),
					"user-role": unref(userRole),
					"current-user": unref(currentUser),
					onClose: _cache[7] || (_cache[7] = ($event) => isCartOpen.value = false),
					onUpdateQty: unref(handleUpdateQty),
					onSetQty: unref(handleSetQty),
					onRemoveItem: unref(handleRemoveItem),
					onClearCart: unref(handleClearCart),
					onCheckout: handleCheckout
				}, null, 8, [
					"is-open",
					"items",
					"user-role",
					"current-user",
					"onUpdateQty",
					"onSetQty",
					"onRemoveItem",
					"onClearCart"
				]),
				createVNode(Footer_default, {
					categories: categories.value,
					onSelectCategory: handleSelectCategory,
					onOpenAuth: openAuth,
					onOpenCart: _cache[8] || (_cache[8] = ($event) => isCartOpen.value = true),
					onGoAbout: goToAbout,
					onGoCooperation: goToCooperation,
					onGoPrivacy: goToPrivacy
				}, null, 8, ["categories"]),
				!isAdminPage.value ? (openBlock(), createBlock(MobileBottomNav_default, {
					key: 1,
					"cart-count": unref(totalCartCount),
					"current-user": unref(currentUser),
					"is-cart-open": isCartOpen.value,
					"is-account-open": isAccountOpen.value,
					"is-auth-open": isAuthModalOpen.value,
					onGoHome: goToHome,
					onGoCatalog: goToCatalog,
					onOpenCart: _cache[9] || (_cache[9] = ($event) => isCartOpen.value = true),
					onOpenAccount: openAccountModal,
					onOpenAuth: openAuth
				}, null, 8, [
					"cart-count",
					"current-user",
					"is-cart-open",
					"is-account-open",
					"is-auth-open"
				])) : createCommentVNode("", true),
				createVNode(OrderSuccessModal_default, {
					info: orderSuccessInfo.value,
					onClose: _cache[10] || (_cache[10] = ($event) => orderSuccessInfo.value = null)
				}, null, 8, ["info"])
			]);
		};
	}
};
// src/router/index.js
var EmptyRouteView = { render: () => null };
var ALLOWED_ADMIN_SECTIONS = [
	"wholesale",
	"orders",
	"archive",
	"products",
	"categories",
	"bulk",
	"backup",
	"privacy"
];
var router = createRouter({
	history: createWebHistory(),
	routes: [
		{
			path: "/",
			name: "home",
			component: EmptyRouteView
		},
		{
			path: "/catalog",
			name: "catalog",
			component: EmptyRouteView
		},
		{
			path: "/about",
			name: "about",
			component: EmptyRouteView
		},
		{
			path: "/cooperation",
			name: "cooperation",
			component: EmptyRouteView
		},
		{
			path: "/product/:sku",
			name: "product",
			component: EmptyRouteView
		},
		{
			path: "/admin/:section?",
			name: "admin",
			component: EmptyRouteView,
			meta: { requiresAuth: true }
		},
		{
			path: "/:pathMatch(.*)*",
			redirect: "/"
		},
		{
			path: "/privacy",
			name: "privacy",
			component: EmptyRouteView
		}
	]
});
router.beforeEach((to) => {
	if (to.meta.requiresAuth) {
		if (!localStorage.getItem("sandrintime_token")) return { name: "home" };
	}
	if (to.name === "admin" && to.params.section) {
		if (!ALLOWED_ADMIN_SECTIONS.includes(String(to.params.section))) return { name: "admin" };
	}
	return true;
});
// src/main.js
var app = createApp(_sfc_main);
app.use(router);
app.mount("#app");
