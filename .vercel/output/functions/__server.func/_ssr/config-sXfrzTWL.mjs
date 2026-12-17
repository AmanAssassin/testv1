//#region node_modules/.nitro/vite/services/ssr/assets/config-sXfrzTWL.js
/** Gemini model IDs. Change these to swap the underlying models. */
var MODELS = {
	fast: "gemini-3.5-flash-lite",
	pro: "gemini-3.5-flash-lite",
	thinking: "gemini-3.8-flash"
};
var MODEL_OPTIONS = [
	{
		key: "fast",
		label: "Gemini Fast",
		description: "Quick everyday answers and low latency"
	},
	{
		key: "pro",
		label: "Gemini Pro",
		description: "Stronger reasoning, coding and detail"
	},
	{
		key: "thinking",
		label: "Gemini Deep Thinking",
		description: "Complex reasoning, architecture and analysis"
	}
];
var DEFAULT_MODEL = "fast";
var SYSTEM_INSTRUCTION = "You are a helpful, precise AI assistant. Use Markdown for structure and always put code inside fenced code blocks with a language tag.";
//#endregion
export { SYSTEM_INSTRUCTION as i, MODELS as n, MODEL_OPTIONS as r, DEFAULT_MODEL as t };
