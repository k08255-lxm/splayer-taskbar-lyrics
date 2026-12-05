import { at as createBaseVNode, ct as createElementBlock, er as markRaw, nn as openBlock } from "./dist-QZzgYYth.js";
//#region ~icons/lucide/pause
var _hoisted_1 = {
	viewBox: "0 0 24 24",
	width: "1em",
	height: "1em"
};
function render(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1, [..._cache[0] || (_cache[0] = [createBaseVNode("g", {
		fill: "none",
		stroke: "currentColor",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"stroke-width": "2"
	}, [createBaseVNode("rect", {
		width: "5",
		height: "18",
		x: "14",
		y: "3",
		rx: "1"
	}), createBaseVNode("rect", {
		width: "5",
		height: "18",
		x: "5",
		y: "3",
		rx: "1"
	})], -1)])]);
}
var pause_default = markRaw({
	name: "lucide-pause",
	render
});
//#endregion
export { pause_default as t };
