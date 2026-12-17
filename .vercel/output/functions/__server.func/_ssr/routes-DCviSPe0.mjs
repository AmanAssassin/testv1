import { i as __toESM } from "../_runtime.mjs";
import { i as SYSTEM_INSTRUCTION, r as MODEL_OPTIONS, t as DEFAULT_MODEL } from "./config-sXfrzTWL.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { C as ChevronRight, E as ArrowUp, S as ChevronUp, T as Check, _ as Eye, a as ThumbsDown, b as Copy, c as Plus, d as Pencil, f as MessageSquare, g as KeyRound, h as LoaderCircle, i as ThumbsUp, l as Plug, m as Mail, n as TriangleAlert, o as Square, p as Menu, r as Trash2, s as RefreshCw, t as X, u as PlugZap, v as EyeOff, w as ChevronDown, x as Circle, y as Ellipsis } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog~routes-DCviSPe0+[...].mjs";
import { a as DropdownMenuItemIndicator, c as DropdownMenuRadioItem$1, d as DropdownMenuSubTrigger$1, f as DropdownMenuTrigger$1, i as DropdownMenuItem$1, l as DropdownMenuSeparator$1, n as DropdownMenuCheckboxItem$1, o as DropdownMenuLabel$1, r as DropdownMenuContent$1, s as DropdownMenuPortal, t as DropdownMenu$1, u as DropdownMenuSubContent$1 } from "../_libs/@radix-ui/react-dropdown-menu~routes-DCviSPe0+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as SelectItemIndicator, c as SelectPortal, d as SelectSeparator$1, f as SelectTrigger$1, i as SelectItem$1, l as SelectScrollDownButton$1, m as SelectViewport, n as SelectContent$1, o as SelectItemText, p as SelectValue$1, r as SelectIcon, s as SelectLabel$1, t as Select$1, u as SelectScrollUpButton$1 } from "../_libs/@radix-ui/react-select~routes-DCviSPe0+[...].mjs";
import { t as Markdown$1 } from "../_libs/react-markdown~routes-DCviSPe0+[...].mjs";
import { t as rehypeHighlight } from "../_libs/rehype-highlight.mjs";
import { t as remarkGfm } from "../_libs/remark-gfm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DCviSPe0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var DropdownMenu = DropdownMenu$1;
var DropdownMenuTrigger = DropdownMenuTrigger$1;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuSubTrigger$1, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = DropdownMenuSubTrigger$1.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSubContent$1, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = DropdownMenuSubContent$1.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent$1, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = DropdownMenuContent$1.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = DropdownMenuItem$1.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuCheckboxItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = DropdownMenuCheckboxItem$1.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuRadioItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = DropdownMenuRadioItem$1.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = DropdownMenuLabel$1.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = DropdownMenuSeparator$1.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
var STORAGE_KEY$1 = "ai-assistant.conversations.v1";
function uid() {
	return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function loadConversations() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY$1);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveConversations(conversations) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(STORAGE_KEY$1, JSON.stringify(conversations));
	} catch {}
}
function createConversation(model = DEFAULT_MODEL) {
	const now = Date.now();
	return {
		id: uid(),
		title: "New chat",
		createdAt: now,
		updatedAt: now,
		model,
		messages: []
	};
}
function createMessage(role, content) {
	return {
		id: uid(),
		role,
		content,
		createdAt: Date.now()
	};
}
function titleFromText(text) {
	const clean = text.replace(/\s+/g, " ").trim();
	return clean.length > 42 ? `${clean.slice(0, 42)}…` : clean || "New chat";
}
function groupConversations(conversations) {
	const now = /* @__PURE__ */ new Date();
	const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
	const startOfYesterday = startOfToday - 864e5;
	const startOfWeek = startOfToday - 6048e5;
	const groups = [
		{
			label: "Today",
			items: []
		},
		{
			label: "Yesterday",
			items: []
		},
		{
			label: "Previous 7 days",
			items: []
		},
		{
			label: "Older",
			items: []
		}
	];
	for (const c of [...conversations].sort((a, b) => b.updatedAt - a.updatedAt)) if (c.updatedAt >= startOfToday) groups[0].items.push(c);
	else if (c.updatedAt >= startOfYesterday) groups[1].items.push(c);
	else if (c.updatedAt >= startOfWeek) groups[2].items.push(c);
	else groups[3].items.push(c);
	return groups.filter((g) => g.items.length > 0);
}
function AppSidebar({ conversations, activeId, view, onNewChat, onSelect, onRename, onDelete, onOpenMail, onClose }) {
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [draftTitle, setDraftTitle] = (0, import_react.useState)("");
	const inputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (editingId) inputRef.current?.focus();
	}, [editingId]);
	const groups = groupConversations(conversations);
	const commitRename = () => {
		if (editingId) onRename(editingId, draftTitle.trim() || "Untitled chat");
		setEditingId(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-sidebar text-sidebar-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 px-4 pt-4 pb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-7 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold tracking-tight",
						children: "Nimbus Assistant"
					})]
				}), onClose ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close menu",
					className: "rounded-md p-1.5 text-muted-foreground hover:bg-sidebar-accent md:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onNewChat,
					className: "inline-flex w-full items-center gap-2 rounded-lg border border-sidebar-border bg-sidebar-accent/40 px-3 py-2 text-sm font-medium transition-colors hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "New Chat"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "mt-4 min-h-0 flex-1 overflow-y-auto px-3 pb-2",
				"aria-label": "Chat history",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-2 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase",
						children: "Chats"
					}),
					conversations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-2 py-2 text-xs text-muted-foreground",
						children: "No conversations yet."
					}) : null,
					groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-2 py-1 text-[11px] font-medium text-muted-foreground",
							children: group.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-0.5",
							children: group.items.map((c) => {
								const isActive = view === "chat" && c.id === activeId;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "group/item relative",
									children: editingId === c.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 px-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: inputRef,
											value: draftTitle,
											onChange: (e) => setDraftTitle(e.target.value),
											onKeyDown: (e) => {
												if (e.key === "Enter") commitRename();
												if (e.key === "Escape") setEditingId(null);
											},
											onBlur: commitRename,
											"aria-label": "Rename conversation",
											className: "w-full rounded-md border border-sidebar-border bg-background px-2 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onMouseDown: (e) => e.preventDefault(),
											onClick: commitRename,
											"aria-label": "Save name",
											className: "rounded-md p-1.5 hover:bg-sidebar-accent",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" })
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onSelect(c.id),
										className: cn("w-full truncate rounded-lg py-2 pr-9 pl-2.5 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none", isActive ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/60"),
										children: c.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
										"aria-label": `Options for ${c.title}`,
										className: "absolute top-1/2 right-1 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground opacity-0 transition-opacity group-hover/item:opacity-100 focus-visible:opacity-100 hover:bg-sidebar-border data-[state=open]:opacity-100",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "size-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
										align: "end",
										className: "w-40",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
											onSelect: () => {
												setDraftTitle(c.title);
												setEditingId(c.id);
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), "Rename"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
											className: "text-destructive focus:text-destructive",
											onSelect: () => onDelete(c.id),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), "Delete"]
										})]
									})] })] })
								}, c.id);
							})
						})]
					}, group.label))
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-sidebar-border px-3 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-2 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase",
					children: "Tools"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onOpenMail,
					className: cn("inline-flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none", view === "mail" ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/60"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4" }), "Draft Mail"]
				})]
			})
		]
	});
}
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
	ref,
	className: cn("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
	ref,
	className: cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
}));
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectSeparator$1.displayName;
/**
* Runtime Gemini API key store.
* The key is pasted by the user at runtime and kept in LocalStorage only.
*/
var STORAGE_KEY = "nimbus.gemini-key";
var ENV_KEY = ({
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/"
}["VITE_GEMINI_API_KEY"] ?? "").trim();
var cached = null;
var listeners = /* @__PURE__ */ new Set();
function getApiKey() {
	if (cached !== null) return cached;
	if (typeof window === "undefined") return ENV_KEY;
	cached = (window.localStorage.getItem(STORAGE_KEY) ?? ENV_KEY).trim();
	return cached;
}
function setApiKey(key) {
	const value = key.trim();
	cached = value;
	if (typeof window !== "undefined") if (value) window.localStorage.setItem(STORAGE_KEY, value);
	else window.localStorage.removeItem(STORAGE_KEY);
	listeners.forEach((fn) => fn(value));
}
function hasApiKey() {
	return getApiKey().length > 0;
}
function subscribeApiKey(fn) {
	listeners.add(fn);
	return () => listeners.delete(fn);
}
var GeminiError = class extends Error {};
var MESSAGES = {
	missingKey: "Connect your Gemini API key using the Connect button in the top bar.",
	auth: "Authentication failed. Please check your Gemini API key.",
	quota: "API limit reached. Please try again later.",
	network: "Unable to connect to the Gemini service. Please check your internet connection.",
	generic: "Something went wrong while contacting Gemini. Please try again."
};
function toContents(messages) {
	return messages.filter((m) => !m.error && m.content.trim().length > 0).map((m) => ({
		role: m.role === "assistant" ? "model" : "user",
		parts: [{ text: m.content }]
	}));
}
function errorForStatus(status, serverMessage) {
	if (serverMessage?.trim()) {
		if (status === 401 || status === 403) return new GeminiError(MESSAGES.auth);
		if (status === 429) return new GeminiError(MESSAGES.quota);
		return new GeminiError(serverMessage.trim());
	}
	if (status === 401 || status === 403) return new GeminiError(MESSAGES.auth);
	if (status === 429) return new GeminiError(MESSAGES.quota);
	if (status === 400) return new GeminiError("Gemini rejected the request. Please check your API key and model.");
	return new GeminiError(MESSAGES.generic);
}
async function readProxyError(res) {
	try {
		const payload = await res.json();
		return typeof payload.error === "string" ? payload.error : void 0;
	} catch {
		return;
	}
}
async function callProxy(options) {
	if (!hasApiKey()) throw new GeminiError(MESSAGES.missingKey);
	try {
		return await fetch("/api/gemini", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"x-gemini-api-key": getApiKey()
			},
			...options.signal ? { signal: options.signal } : {},
			body: JSON.stringify({
				model: options.model,
				stream: options.stream,
				contents: toContents(options.messages),
				...options.systemInstruction ? { systemInstruction: { parts: [{ text: options.systemInstruction }] } } : {}
			})
		});
	} catch (err) {
		if (err?.name === "AbortError") throw err;
		throw new GeminiError(MESSAGES.network);
	}
}
/**
* Streams a chat completion through our same-origin server proxy.
*
* The browser never calls Google directly, so Gemini's CORS policy cannot
* block the frontend. The API key is sent only to our server endpoint,
* which forwards it to Google using the x-goog-api-key header.
*/
async function streamResponse({ model, messages, systemInstruction = SYSTEM_INSTRUCTION, signal, onDelta }) {
	const res = await callProxy({
		model,
		messages,
		systemInstruction,
		stream: true,
		signal
	});
	if (!res.ok || !res.body) throw errorForStatus(res.status, await readProxyError(res));
	const reader = res.body.getReader();
	const decoder = new TextDecoder();
	let buffer = "";
	let full = "";
	const processLine = (line) => {
		const trimmed = line.trim();
		if (!trimmed.startsWith("data:")) return;
		const payload = trimmed.slice(5).trim();
		if (!payload || payload === "[DONE]") return;
		try {
			const parts = JSON.parse(payload).candidates?.[0]?.content?.parts ?? [];
			for (const part of parts) if (typeof part.text === "string" && part.text) {
				full += part.text;
				onDelta(part.text);
			}
		} catch {}
	};
	while (true) {
		const { done, value } = await reader.read();
		if (done) break;
		buffer += decoder.decode(value, { stream: true });
		const lines = buffer.split(/\r?\n/);
		buffer = lines.pop() ?? "";
		for (const line of lines) processLine(line);
	}
	buffer += decoder.decode();
	if (buffer.trim()) for (const line of buffer.split(/\r?\n/)) processLine(line);
	if (!full.trim()) throw new GeminiError(MESSAGES.generic);
	return full;
}
/** Single-shot generation used by Draft Mail. */
async function generateResponse(options) {
	if (!hasApiKey()) throw new GeminiError(MESSAGES.missingKey);
	let res;
	try {
		res = await fetch("/api/gemini", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"x-gemini-api-key": getApiKey()
			},
			...options.signal ? { signal: options.signal } : {},
			body: JSON.stringify({
				model: options.model,
				stream: false,
				contents: [{
					role: "user",
					parts: [{ text: options.prompt }]
				}],
				...options.systemInstruction ? { systemInstruction: { parts: [{ text: options.systemInstruction }] } } : {}
			})
		});
	} catch (err) {
		if (err?.name === "AbortError") throw err;
		throw new GeminiError(MESSAGES.network);
	}
	if (!res.ok) throw errorForStatus(res.status, await readProxyError(res));
	let json;
	try {
		json = await res.json();
	} catch {
		throw new GeminiError(MESSAGES.generic);
	}
	const text = (json.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? "").join("");
	if (!text.trim()) throw new GeminiError(MESSAGES.generic);
	return text;
}
var MAIL_TONES = [
	{
		value: "professional",
		label: "Professional",
		description: "Formal workplace communication",
		instruction: "Write in a clear, professional workplace tone."
	},
	{
		value: "friendly",
		label: "Friendly",
		description: "Professional but warm",
		instruction: "Write in a professional but warm, approachable tone."
	},
	{
		value: "casual",
		label: "Casual",
		description: "Relaxed and conversational",
		instruction: "Write in a relaxed, conversational tone."
	},
	{
		value: "formal",
		label: "Formal",
		description: "Highly polished and formal",
		instruction: "Write in a highly polished, very formal tone."
	},
	{
		value: "concise",
		label: "Concise",
		description: "Short, direct and to the point",
		instruction: "Write a very short, direct email. Keep it under 80 words with no filler."
	}
];
function buildMailPrompt(input) {
	const tone = MAIL_TONES.find((t) => t.value === input.tone) ?? MAIL_TONES[0];
	return `You are an expert professional email writer.

Write an email based on the user's instructions.

Tone: ${tone.label} — ${tone.instruction}

Recipient: ${input.recipient || "(unspecified)"}
Subject: ${input.subject || "(unspecified)"}

User request:
${input.instructions}

Requirements:
- Follow the requested tone.
- Keep the email natural.
- Do not add unnecessary explanations.
- Return only the email body.
- Do not wrap the email in markdown unless required.`;
}
async function generateMail(input) {
	return (await generateResponse({
		model: input.model,
		prompt: buildMailPrompt(input),
		...input.signal ? { signal: input.signal } : {}
	})).replace(/^```[a-z]*\n?/i, "").replace(/```$/, "").trim();
}
function DraftMail({ model }) {
	const [recipient, setRecipient] = (0, import_react.useState)("");
	const [subject, setSubject] = (0, import_react.useState)("");
	const [tone, setTone] = (0, import_react.useState)("professional");
	const [instructions, setInstructions] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const abortRef = (0, import_react.useRef)(null);
	const run = async () => {
		if (!instructions.trim() || loading) return;
		setLoading(true);
		setError(null);
		const controller = new AbortController();
		abortRef.current = controller;
		try {
			const text = await generateMail({
				model,
				recipient,
				subject,
				tone,
				instructions,
				signal: controller.signal
			});
			setEmail(text);
		} catch (err) {
			if (err?.name !== "AbortError") setError(err.message || "Unable to generate the email.");
		} finally {
			setLoading(false);
			abortRef.current = null;
		}
	};
	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText(email);
			setCopied(true);
			setTimeout(() => setCopied(false), 1600);
		} catch {
			setCopied(false);
		}
	};
	const clearAll = () => {
		setEmail("");
		setError(null);
	};
	const fieldClass = "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring/30";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex size-9 items-center justify-center rounded-xl bg-accent text-accent-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4.5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-lg font-semibold tracking-tight",
					children: "Draft Mail"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Draft professional emails in seconds. Choose a tone and describe what you need."
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "mail-to",
					className: "mb-1.5 block text-xs font-medium",
					children: "To"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "mail-to",
					value: recipient,
					onChange: (e) => setRecipient(e.target.value),
					placeholder: "manager@company.com",
					className: fieldClass
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "mail-subject",
					className: "mb-1.5 block text-xs font-medium",
					children: "Subject"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "mail-subject",
					value: subject,
					onChange: (e) => setSubject(e.target.value),
					placeholder: "Sick leave request",
					className: fieldClass
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 max-w-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "mail-tone",
					className: "mb-1.5 block text-xs font-medium",
					children: "Tone"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: tone,
					onValueChange: (v) => setTone(v),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						id: "mail-tone",
						"aria-label": "Email tone",
						className: "w-full bg-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: MAIL_TONES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: t.value,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex flex-col",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm",
								children: t.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: t.description
							})]
						})
					}, t.value)) })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "mail-instructions",
					className: "mb-1.5 block text-xs font-medium",
					children: "Instructions"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					id: "mail-instructions",
					value: instructions,
					onChange: (e) => setInstructions(e.target.value),
					rows: 5,
					placeholder: "Describe what you want to write...",
					className: `${fieldClass} resize-y leading-6`
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: run,
					disabled: !instructions.trim() || loading,
					className: "inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
					children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4" }), loading ? "Generating..." : "Generate Mail"]
				}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => abortRef.current?.abort(),
					className: "rounded-lg border border-border px-3 py-2 text-sm transition-colors hover:bg-muted",
					children: "Stop"
				}) : null]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/5 px-3.5 py-3 text-sm text-destructive",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: error })]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-1.5 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "mail-output",
						className: "text-xs font-medium",
						children: "Generated email"
					}), email ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: copyEmail,
								className: "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
								children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5" }), copied ? "Copied!" : "Copy Email"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: run,
								className: "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "size-3.5" }), "Regenerate"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: clearAll,
								className: "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" }), "Clear"]
							})
						]
					}) : null]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					id: "mail-output",
					value: email,
					onChange: (e) => setEmail(e.target.value),
					rows: 12,
					placeholder: "Your generated email will appear here — you can edit it before sending.",
					className: `${fieldClass} resize-y font-normal leading-7`
				})]
			})
		]
	});
}
function ChatInput({ value, onChange, onSend, onStop, isGenerating }) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		el.style.height = "0px";
		el.style.height = `${Math.min(el.scrollHeight, 220)}px`;
	}, [value]);
	const canSend = value.trim().length > 0 && !isGenerating;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto w-full max-w-3xl px-4 pb-4 sm:px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border border-border bg-card p-2 shadow-sm transition-shadow focus-within:border-primary/40 focus-within:shadow-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "chat-input",
					className: "sr-only",
					children: "Message the assistant"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					id: "chat-input",
					ref,
					rows: 1,
					value,
					onChange: (e) => onChange(e.target.value),
					onKeyDown: (e) => {
						if (e.key === "Enter" && !e.shiftKey) {
							e.preventDefault();
							if (canSend) onSend();
						}
					},
					placeholder: "Ask anything...",
					className: "max-h-[220px] w-full resize-none bg-transparent px-3 py-2 text-[15px] leading-6 outline-none placeholder:text-muted-foreground"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 px-2 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hidden text-[11px] text-muted-foreground sm:block",
						children: "Enter to send · Shift + Enter for a new line"
					}), isGenerating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onStop,
						"aria-label": "Stop generating",
						className: "inline-flex size-9 items-center justify-center rounded-full bg-foreground text-background transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-3.5 fill-current" })
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onSend,
						disabled: !canSend,
						"aria-label": "Send message",
						className: "inline-flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "size-4" })
					})]
				})
			]
		})
	});
}
function CodeBlock({ language, code, children }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const timer = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => () => timer.current ? clearTimeout(timer.current) : void 0, []);
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(code);
			setCopied(true);
			timer.current = setTimeout(() => setCopied(false), 1600);
		} catch {
			setCopied(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "my-4 overflow-hidden rounded-xl border border-border/60 shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3 bg-code-header px-3 py-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-[11px] tracking-wide text-code-surface-foreground/70 uppercase",
				children: language || "code"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: copy,
				"aria-label": copied ? "Code copied" : "Copy code",
				className: "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-code-surface-foreground/75 transition-colors hover:bg-white/10 hover:text-code-surface-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none",
				children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5" }), copied ? "Copied!" : "Copy"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "overflow-x-auto bg-code-surface px-4 py-3 text-[13px] leading-relaxed text-code-surface-foreground",
			children
		})]
	});
}
function textOf(node) {
	if (node == null || typeof node === "boolean") return "";
	if (typeof node === "string" || typeof node === "number") return String(node);
	if (Array.isArray(node)) return node.map(textOf).join("");
	const el = node;
	return el?.props ? textOf(el.props.children) : "";
}
var components = {
	h1: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "mt-6 mb-3 text-xl font-semibold tracking-tight",
		...p
	}),
	h2: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "mt-6 mb-2.5 text-lg font-semibold tracking-tight",
		...p
	}),
	h3: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
		className: "mt-5 mb-2 text-base font-semibold",
		...p
	}),
	p: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "my-3 leading-7",
		...p
	}),
	ul: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "my-3 list-disc space-y-1.5 pl-5",
		...p
	}),
	ol: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "my-3 list-decimal space-y-1.5 pl-5",
		...p
	}),
	li: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
		className: "leading-7",
		...p
	}),
	a: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		className: "font-medium text-primary underline underline-offset-4 hover:opacity-80",
		target: "_blank",
		rel: "noreferrer noopener",
		...p
	}),
	blockquote: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
		className: "my-4 border-l-2 border-primary/40 bg-muted/50 py-1 pl-4 text-muted-foreground italic",
		...p
	}),
	hr: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-6 border-border" }),
	table: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "my-4 overflow-x-auto rounded-lg border border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
			className: "w-full border-collapse text-sm",
			...p
		})
	}),
	thead: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
		className: "bg-muted/70",
		...p
	}),
	th: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
		className: "border-b border-border px-3 py-2 text-left font-medium",
		...p
	}),
	td: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
		className: "border-b border-border/60 px-3 py-2 align-top",
		...p
	}),
	pre: ({ children }) => {
		const props = (Array.isArray(children) ? children[0] : children)?.props;
		const language = /language-([\w-]+)/.exec(props?.className ?? "")?.[1] ?? "";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
			language,
			code: textOf(props?.children),
			children
		});
	},
	code: ({ className, children, ...rest }) => {
		if ((className ?? "").includes("language-") || (className ?? "").includes("hljs")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
			className: `${className ?? ""} font-mono`,
			...rest,
			children
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
			className: "rounded-[5px] border border-border/70 bg-muted px-[0.35em] py-[0.15em] font-mono text-[0.85em] text-foreground",
			...rest,
			children
		});
	}
};
function Markdown({ content }) {
	const plugins = (0, import_react.useMemo)(() => ({
		remark: [remarkGfm],
		rehype: [rehypeHighlight]
	}), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "text-[15px] text-foreground [&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown$1, {
			remarkPlugins: plugins.remark,
			rehypePlugins: plugins.rehype,
			components,
			children: content
		})
	});
}
function ActionButton({ label, active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		"aria-label": label,
		title: label,
		className: cn("inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none", active && "text-primary"),
		children
	});
}
function MessageItem({ message, streaming, canRegenerate, onRegenerate }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [vote, setVote] = (0, import_react.useState)(null);
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(message.content);
			setCopied(true);
			setTimeout(() => setCopied(false), 1600);
		} catch {
			setCopied(false);
		}
	};
	if (message.role === "user") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex justify-end",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "max-w-[85%] rounded-2xl rounded-br-md bg-secondary px-4 py-2.5 text-[15px] leading-7 whitespace-pre-wrap text-secondary-foreground",
			children: message.content
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "group/message",
		children: [message.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/5 px-3.5 py-3 text-sm text-destructive",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: message.content })]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn(streaming && !message.content && "text-muted-foreground"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn(streaming && "streaming-caret"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, { content: message.content })
			})
		}), !streaming && !message.error && message.content ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-1.5 -ml-2 flex items-center gap-0.5 opacity-70 transition-opacity group-hover/message:opacity-100",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ActionButton, {
					label: copied ? "Copied" : "Copy response",
					onClick: copy,
					children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5" }), copied ? "Copied" : "Copy"]
				}),
				canRegenerate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ActionButton, {
					label: "Regenerate response",
					onClick: onRegenerate,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "size-3.5" }), "Regenerate"]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
					label: "Good response",
					active: vote === "up",
					onClick: () => setVote(vote === "up" ? null : "up"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsUp, { className: "size-3.5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionButton, {
					label: "Bad response",
					active: vote === "down",
					onClick: () => setVote(vote === "down" ? null : "down"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsDown, { className: "size-3.5" })
				})
			]
		}) : null]
	});
}
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
function ApiKeyButton() {
	const [connected, setConnected] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [reveal, setReveal] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setConnected(getApiKey().length > 0);
		return subscribeApiKey((key) => setConnected(key.length > 0));
	}, []);
	const openDialog = () => {
		setDraft(getApiKey());
		setReveal(false);
		setOpen(true);
	};
	const save = () => {
		setApiKey(draft);
		setOpen(false);
	};
	const disconnect = () => {
		setApiKey("");
		setDraft("");
		setOpen(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: openDialog,
		"aria-label": connected ? "API key connected. Manage key" : "Connect your Gemini API key",
		className: `inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${connected ? "border-primary/40 bg-primary/10 text-primary hover:bg-primary/15" : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"}`,
		children: [connected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlugZap, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plug, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "hidden sm:inline",
			children: connected ? "Connected" : "Connect"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "size-4" }), " Gemini API key"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Paste your key to start chatting. It is stored only in this browser. When you send a request, the key is forwarded through this app's server proxy to Google's Gemini API." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: reveal ? "text" : "password",
						value: draft,
						onChange: (e) => setDraft(e.target.value),
						onKeyDown: (e) => {
							if (e.key === "Enter") save();
						},
						placeholder: "AIza...",
						autoComplete: "off",
						spellCheck: false,
						className: "w-full rounded-lg border border-input bg-background px-3 py-2 pr-10 font-mono text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setReveal((v) => !v),
						"aria-label": reveal ? "Hide key" : "Show key",
						className: "absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground",
						children: reveal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "gap-2 sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: disconnect,
						disabled: !connected,
						className: "rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40",
						children: "Disconnect"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: save,
						disabled: !draft.trim(),
						className: "rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50",
						children: "Save key"
					})]
				})
			]
		})
	})] });
}
function ModelSelector({ value, onChange }) {
	const active = MODEL_OPTIONS.find((m) => m.key === value) ?? MODEL_OPTIONS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuTrigger, {
		"aria-label": `Model: ${active.label}. Change model`,
		className: "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
		children: [active.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 text-muted-foreground" })]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent, {
		align: "start",
		className: "w-72",
		children: MODEL_OPTIONS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
			onSelect: () => onChange(option.key),
			className: "items-start gap-2 py-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: `mt-0.5 size-4 shrink-0 ${option.key === value ? "opacity-100 text-primary" : "opacity-0"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex flex-col gap-0.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-medium",
					children: option.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: option.description
				})]
			})]
		}, option.key))
	})] });
}
var SUGGESTIONS = [
	"Explain Kubernetes architecture",
	"Write a Dockerfile for Node.js",
	"Create a Terraform VPC",
	"Draft a professional leave email",
	"Explain CI/CD pipeline"
];
function WelcomeScreen({ onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-12 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold tracking-tight sm:text-3xl",
				children: "Hello, how can I help you?"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-md text-sm leading-6 text-muted-foreground",
				children: "Ask anything, write code, troubleshoot infrastructure, or draft a professional email."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex flex-wrap justify-center gap-2",
				children: SUGGESTIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onPick(s),
					className: "rounded-full border border-border bg-card px-3.5 py-1.5 text-[13px] text-muted-foreground transition-colors hover:border-primary/40 hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
					children: s
				}, s))
			})
		]
	});
}
function AssistantPage() {
	const [conversations, setConversations] = (0, import_react.useState)([]);
	const [activeId, setActiveId] = (0, import_react.useState)(null);
	const [view, setView] = (0, import_react.useState)("chat");
	const [model, setModel] = (0, import_react.useState)(DEFAULT_MODEL);
	const [input, setInput] = (0, import_react.useState)("");
	const [isGenerating, setIsGenerating] = (0, import_react.useState)(false);
	const [streamingId, setStreamingId] = (0, import_react.useState)(null);
	const [sidebarOpen, setSidebarOpen] = (0, import_react.useState)(false);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const [apiKeyConnected, setApiKeyConnected] = (0, import_react.useState)(() => hasApiKey());
	const abortRef = (0, import_react.useRef)(null);
	const bottomRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const stored = loadConversations();
		setConversations(stored);
		setActiveId(stored[0]?.id ?? null);
		if (stored[0]?.model) setModel(stored[0].model);
		setHydrated(true);
	}, []);
	(0, import_react.useEffect)(() => subscribeApiKey((key) => setApiKeyConnected(key.length > 0)), []);
	(0, import_react.useEffect)(() => {
		if (hydrated) saveConversations(conversations);
	}, [conversations, hydrated]);
	const active = (0, import_react.useMemo)(() => conversations.find((c) => c.id === activeId) ?? null, [conversations, activeId]);
	(0, import_react.useEffect)(() => {
		bottomRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "end"
		});
	}, [active?.messages, streamingId]);
	const patchConversation = (0, import_react.useCallback)((id, updater) => {
		setConversations((prev) => prev.map((c) => c.id === id ? updater(c) : c));
	}, []);
	const stop = (0, import_react.useCallback)(() => {
		abortRef.current?.abort();
		abortRef.current = null;
		setIsGenerating(false);
		setStreamingId(null);
	}, []);
	const runGeneration = (0, import_react.useCallback)(async (conversationId, history, usedModel) => {
		const assistantId = uid();
		const placeholder = {
			id: assistantId,
			role: "assistant",
			content: "",
			createdAt: Date.now()
		};
		patchConversation(conversationId, (c) => ({
			...c,
			messages: [...history, placeholder],
			updatedAt: Date.now()
		}));
		const controller = new AbortController();
		abortRef.current = controller;
		setIsGenerating(true);
		setStreamingId(assistantId);
		const appendDelta = (chunk) => {
			patchConversation(conversationId, (c) => ({
				...c,
				messages: c.messages.map((m) => m.id === assistantId ? {
					...m,
					content: m.content + chunk
				} : m)
			}));
		};
		try {
			await streamResponse({
				model: usedModel,
				messages: history,
				signal: controller.signal,
				onDelta: appendDelta
			});
		} catch (err) {
			if (!(err?.name === "AbortError")) {
				const message = err.message || "Something went wrong. Please try again.";
				patchConversation(conversationId, (c) => ({
					...c,
					messages: c.messages.map((m) => m.id === assistantId ? {
						...m,
						content: message,
						error: true
					} : m)
				}));
			} else patchConversation(conversationId, (c) => ({
				...c,
				messages: c.messages.filter((m) => m.id !== assistantId || m.content.length > 0)
			}));
		} finally {
			abortRef.current = null;
			setIsGenerating(false);
			setStreamingId(null);
			patchConversation(conversationId, (c) => ({
				...c,
				updatedAt: Date.now()
			}));
		}
	}, [patchConversation]);
	const send = (0, import_react.useCallback)(() => {
		const text = input.trim();
		if (!text || isGenerating) return;
		let conversation = active;
		if (!conversation) {
			conversation = createConversation(model);
			setConversations((prev) => [conversation, ...prev]);
			setActiveId(conversation.id);
		}
		const userMessage = createMessage("user", text);
		const history = [...conversation.messages, userMessage];
		const isFirst = conversation.messages.length === 0;
		patchConversation(conversation.id, (c) => ({
			...c,
			title: isFirst ? titleFromText(text) : c.title,
			model,
			messages: history,
			updatedAt: Date.now()
		}));
		setInput("");
		setView("chat");
		runGeneration(conversation.id, history, model);
	}, [
		active,
		input,
		isGenerating,
		model,
		patchConversation,
		runGeneration
	]);
	const regenerate = (0, import_react.useCallback)(() => {
		if (!active || isGenerating) return;
		const messages = [...active.messages];
		while (messages.length && messages[messages.length - 1].role === "assistant") messages.pop();
		if (!messages.length) return;
		patchConversation(active.id, (c) => ({
			...c,
			messages
		}));
		runGeneration(active.id, messages, model);
	}, [
		active,
		isGenerating,
		model,
		patchConversation,
		runGeneration
	]);
	const newChat = (0, import_react.useCallback)(() => {
		stop();
		const conversation = createConversation(model);
		setConversations((prev) => [conversation, ...prev]);
		setActiveId(conversation.id);
		setView("chat");
		setSidebarOpen(false);
		setInput("");
	}, [model, stop]);
	const selectChat = (0, import_react.useCallback)((id) => {
		stop();
		setActiveId(id);
		setView("chat");
		setSidebarOpen(false);
		const found = conversations.find((c) => c.id === id);
		if (found?.model) setModel(found.model);
	}, [conversations, stop]);
	const deleteChat = (0, import_react.useCallback)((id) => {
		setConversations((prev) => {
			const next = prev.filter((c) => c.id !== id);
			if (id === activeId) setActiveId(next[0]?.id ?? null);
			return next;
		});
	}, [activeId]);
	const renameChat = (0, import_react.useCallback)((id, title) => patchConversation(id, (c) => ({
		...c,
		title
	})), [patchConversation]);
	const sidebar = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppSidebar, {
		conversations,
		activeId,
		view,
		onNewChat: newChat,
		onSelect: selectChat,
		onRename: renameChat,
		onDelete: deleteChat,
		onOpenMail: () => {
			setView("mail");
			setSidebarOpen(false);
		},
		onClose: () => setSidebarOpen(false)
	});
	const lastAssistantId = [...active?.messages ?? []].reverse().find((m) => m.role === "assistant" && !m.error)?.id;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-screen overflow-hidden bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "hidden w-[272px] shrink-0 border-r border-sidebar-border md:block",
				children: sidebar
			}),
			sidebarOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-40 md:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close menu",
					onClick: () => setSidebarOpen(false),
					className: "absolute inset-0 bg-foreground/25"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-y-0 left-0 w-[280px] border-r border-sidebar-border shadow-xl",
					children: sidebar
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "flex h-14 shrink-0 items-center gap-1 border-b border-border px-3 sm:px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSidebarOpen(true),
								"aria-label": "Open menu",
								className: "rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted md:hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
							}),
							view === "chat" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModelSelector, {
								value: model,
								onChange: setModel
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 text-sm font-medium",
								children: "Draft Mail"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ml-auto flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApiKeyButton, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: newChat,
									"aria-label": "New chat",
									className: "inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
								})]
							})
						]
					}),
					!apiKeyConnected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2.5 border-b border-destructive/20 bg-destructive/5 px-4 py-2.5 text-sm text-destructive",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Connect your Gemini API key with the Connect button in the top bar to start chatting." })]
					}) : null,
					view === "mail" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 overflow-y-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DraftMail, { model })
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex min-h-0 flex-1 flex-col overflow-y-auto",
						children: !active || active.messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WelcomeScreen, { onPick: setInput }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto w-full max-w-3xl space-y-6 px-4 py-6 sm:px-6",
							children: [
								active.messages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageItem, {
									message: m,
									streaming: m.id === streamingId,
									canRegenerate: m.id === lastAssistantId && !isGenerating,
									onRegenerate: regenerate
								}, m.id)),
								isGenerating && streamingId && !active.messages.find((m) => m.id === streamingId)?.content ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "animate-pulse text-sm text-muted-foreground",
									children: "Thinking..."
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: bottomRef })
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatInput, {
						value: input,
						onChange: setInput,
						onSend: send,
						onStop: stop,
						isGenerating
					})] })
				]
			})
		]
	});
}
//#endregion
export { AssistantPage as component };
