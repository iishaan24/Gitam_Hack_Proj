import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { r as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-B16ZHTMx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-BzYPSUUq.css";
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
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-gradient-hero flex min-h-screen items-center justify-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass max-w-md rounded-2xl p-10 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "gradient-text font-display text-7xl font-bold",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold",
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
						className: "bg-gradient-primary shadow-glow inline-flex items-center justify-center rounded-lg px-5 py-2 text-sm font-medium text-primary-foreground",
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
			className: "glass max-w-md rounded-2xl p-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold",
					children: "Something went wrong"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Try refreshing, or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "bg-gradient-primary rounded-lg px-4 py-2 text-sm font-medium text-primary-foreground",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "rounded-lg border px-4 py-2 text-sm font-medium hover:bg-accent/10",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$12 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Veritas — AI Fake News Detection & Fact Verification" },
			{
				name: "description",
				content: "Veritas is an AI-powered platform that detects fake news, verifies claims, scans URLs, and explains why an article is or isn't trustworthy."
			},
			{
				name: "author",
				content: "Veritas"
			},
			{
				property: "og:title",
				content: "Veritas — AI Fake News Detection"
			},
			{
				property: "og:description",
				content: "Analyze articles, URLs, PDFs, and images. Get credibility scores, evidence, and explainable AI verdicts."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "stylesheet",
			href: styles_default
		}, {
			rel: "icon",
			href: "/favicon.ico",
			type: "image/x-icon"
		}]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$12.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {})]
	});
}
var $$splitComponentImporter$11 = () => import("./register-BiOFumpF.mjs");
var Route$11 = createFileRoute("/register")({
	head: () => ({ meta: [{ title: "Create account — Veritas" }, {
		name: "description",
		content: "Create your Veritas account."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./login-BaOHiErH.mjs");
var Route$10 = createFileRoute("/login")({
	head: () => ({ meta: [{ title: "Sign in — Veritas" }, {
		name: "description",
		content: "Sign in to your Veritas account."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./forgot-password-F7N-2jFG.mjs");
var Route$9 = createFileRoute("/forgot-password")({
	head: () => ({ meta: [{ title: "Reset password — Veritas" }, {
		name: "description",
		content: "Reset your Veritas password."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./app-1pN4WLuh.mjs");
var Route$8 = createFileRoute("/app")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./routes-lgL9E60l.mjs");
var Route$7 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "Veritas — Detect Fake News with Explainable AI" }, {
		name: "description",
		content: "Paste an article, URL, PDF, or image. Get a credibility score, evidence, and a plain-English explanation in seconds."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./app.index-B0-BqrPS.mjs");
var Route$6 = createFileRoute("/app/")({
	head: () => ({ meta: [{ title: "Dashboard — Veritas" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./app.settings-Drvcig4e.mjs");
var Route$5 = createFileRoute("/app/settings")({
	head: () => ({ meta: [{ title: "Settings — Veritas" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./app.scanner-z2EGy5eR.mjs");
var Route$4 = createFileRoute("/app/scanner")({
	head: () => ({ meta: [{ title: "URL Scanner — Veritas" }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./app.reports-DSFm5Qdp.mjs");
var Route$3 = createFileRoute("/app/reports")({
	head: () => ({ meta: [{ title: "Saved Reports — Veritas" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./app.history-Ca78waoi.mjs");
var Route$2 = createFileRoute("/app/history")({
	head: () => ({ meta: [{ title: "History — Veritas" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./app.chat-DpSZctxm.mjs");
var Route$1 = createFileRoute("/app/chat")({
	head: () => ({ meta: [{ title: "AI Chat — Veritas" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./app.analyze-CHf5xe1B.mjs");
var Route = createFileRoute("/app/analyze")({
	head: () => ({ meta: [{ title: "Analyze News — Veritas" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var RegisterRoute = Route$11.update({
	id: "/register",
	path: "/register",
	getParentRoute: () => Route$12
});
var LoginRoute = Route$10.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$12
});
var ForgotPasswordRoute = Route$9.update({
	id: "/forgot-password",
	path: "/forgot-password",
	getParentRoute: () => Route$12
});
var AppRoute = Route$8.update({
	id: "/app",
	path: "/app",
	getParentRoute: () => Route$12
});
var IndexRoute = Route$7.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$12
});
var AppIndexRoute = Route$6.update({
	id: "/",
	path: "/",
	getParentRoute: () => AppRoute
});
var AppSettingsRoute = Route$5.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AppRoute
});
var AppScannerRoute = Route$4.update({
	id: "/scanner",
	path: "/scanner",
	getParentRoute: () => AppRoute
});
var AppReportsRoute = Route$3.update({
	id: "/reports",
	path: "/reports",
	getParentRoute: () => AppRoute
});
var AppHistoryRoute = Route$2.update({
	id: "/history",
	path: "/history",
	getParentRoute: () => AppRoute
});
var AppChatRoute = Route$1.update({
	id: "/chat",
	path: "/chat",
	getParentRoute: () => AppRoute
});
var AppRouteChildren = {
	AppAnalyzeRoute: Route.update({
		id: "/analyze",
		path: "/analyze",
		getParentRoute: () => AppRoute
	}),
	AppChatRoute,
	AppHistoryRoute,
	AppReportsRoute,
	AppScannerRoute,
	AppSettingsRoute,
	AppIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AppRoute: AppRoute._addFileChildren(AppRouteChildren),
	ForgotPasswordRoute,
	LoginRoute,
	RegisterRoute
};
var routeTree = Route$12._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
