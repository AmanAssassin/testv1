import { i as __toESM } from "../_runtime.mjs";
import { n as MODELS } from "./config-sXfrzTWL.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { a as useRouter, n as Outlet } from "../_libs/@tanstack/react-router~server-Bm7FpROR~router-Dj2zcXSW+[...].mjs";
import { a as createFileRoute, i as lazyRouteComponent, n as HeadContent, o as createRootRouteWithContext, r as createRouter, s as Link, t as Scripts } from "../_libs/@tanstack/react-router~router-Dj2zcXSW+[...].mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Dj2zcXSW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-BoWsEjl2.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$2 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Nimbus Assistant" },
			{
				name: "description",
				content: "A modern AI assistant for chat and email drafting."
			},
			{
				property: "og:title",
				content: "Nimbus Assistant"
			},
			{
				property: "og:description",
				content: "A modern AI assistant for chat and email drafting."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: "@Lovable"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "dark",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$2.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter = () => import("./routes-DCviSPe0.mjs");
var Route$1 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Nimbus Assistant — AI Chat & Email Drafting" },
		{
			name: "description",
			content: "A fast, modern AI assistant for chat, coding help and drafting professional emails with selectable models and tones."
		},
		{
			property: "og:title",
			content: "Nimbus Assistant — AI Chat & Email Drafting"
		},
		{
			property: "og:description",
			content: "Chat with an AI assistant, get syntax-highlighted code answers, and draft professional emails in any tone."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var GEMINI_API_BASE_URL = "https://generativelanguage.googleapis.com/v1beta";
function json(body, status = 200, extraHeaders = {}) {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			"content-type": "application/json; charset=utf-8",
			...extraHeaders
		}
	});
}
function isValidModel(model) {
	return typeof model === "string" && model in MODELS;
}
function isValidContents(contents) {
	if (!Array.isArray(contents) || contents.length === 0) return false;
	return contents.every((item) => {
		if (!item || typeof item !== "object") return false;
		const value = item;
		if (value.role !== "user" && value.role !== "model") return false;
		if (!Array.isArray(value.parts) || value.parts.length === 0) return false;
		return value.parts.every((part) => !!part && typeof part === "object" && typeof part.text === "string");
	});
}
function upstreamErrorMessage(status, body) {
	try {
		const message = JSON.parse(body).error?.message;
		if (message) return message;
	} catch {}
	if (status === 400) return "Gemini rejected the request. Please check the model and request.";
	if (status === 401 || status === 403) return "Gemini authentication failed. Please check your API key.";
	if (status === 429) return "Gemini API quota or rate limit reached. Please try again later.";
	return `Gemini API request failed with HTTP ${status}.`;
}
async function handlePost(request) {
	const apiKey = request.headers.get("x-gemini-api-key")?.trim();
	if (!apiKey) return json({ error: "Missing Gemini API key. Click Connect and add your API key." }, 401);
	let payload;
	try {
		payload = await request.json();
	} catch {
		return json({ error: "Invalid JSON request." }, 400);
	}
	if (!isValidModel(payload.model)) return json({ error: "Invalid Gemini model." }, 400);
	if (!isValidContents(payload.contents)) return json({ error: "Invalid chat contents." }, 400);
	const stream = payload.stream === true;
	const method = stream ? "streamGenerateContent" : "generateContent";
	const url = new URL(`${GEMINI_API_BASE_URL}/models/${MODELS[payload.model]}:${method}`);
	if (stream) url.searchParams.set("alt", "sse");
	const upstreamBody = { contents: payload.contents };
	if (payload.systemInstruction) upstreamBody.systemInstruction = payload.systemInstruction;
	let upstream;
	try {
		upstream = await fetch(url, {
			method: "POST",
			headers: {
				"content-type": "application/json",
				"x-goog-api-key": apiKey
			},
			body: JSON.stringify(upstreamBody)
		});
	} catch {
		return json({ error: "Unable to reach the Gemini API. Please check the server network." }, 502);
	}
	if (!upstream.ok) {
		const body = await upstream.text();
		return json({ error: upstreamErrorMessage(upstream.status, body) }, upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502);
	}
	if (stream) return new Response(upstream.body, {
		status: upstream.status,
		headers: {
			"content-type": "text/event-stream; charset=utf-8",
			"cache-control": "no-cache, no-transform",
			"x-accel-buffering": "no"
		}
	});
	return new Response(upstream.body, {
		status: upstream.status,
		headers: {
			"content-type": "application/json; charset=utf-8",
			"cache-control": "no-store"
		}
	});
}
var Route = createFileRoute("/api/gemini")({ server: { handlers: { POST: ({ request }) => handlePost(request) } } });
var rootRouteChildren = {
	IndexRoute: Route$1.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$2
	}),
	ApiGeminiRoute: Route.update({
		id: "/api/gemini",
		path: "/api/gemini",
		getParentRoute: () => Route$2
	})
};
var routeTree = Route$2._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
