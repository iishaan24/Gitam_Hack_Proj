import { t as motion } from "../_libs/framer-motion.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { n as cn } from "./button-BpE9Czok.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/risk-meter-IrIS6jIo.js
var import_jsx_runtime = require_jsx_runtime();
function RiskMeter({ score, size = 200 }) {
	const clamped = Math.max(0, Math.min(100, score));
	const circ = Math.PI * 80;
	const dash = clamped / 100 * circ;
	const color = clamped >= 75 ? "var(--color-success)" : clamped >= 50 ? "var(--color-warning)" : "var(--color-destructive)";
	const label = clamped >= 75 ? "Trustworthy" : clamped >= 50 ? "Caution" : "High Risk";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center",
		style: { width: size },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 200 120",
			className: "w-full",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "riskGrad",
					x1: "0",
					x2: "1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "var(--color-destructive)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "50%",
							stopColor: "var(--color-warning)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "var(--color-success)"
						})
					]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M20,110 A80,80 0 0 1 180,110",
					fill: "none",
					stroke: "var(--color-muted)",
					strokeWidth: "14",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.path, {
					d: "M20,110 A80,80 0 0 1 180,110",
					fill: "none",
					stroke: "url(#riskGrad)",
					strokeWidth: "14",
					strokeLinecap: "round",
					strokeDasharray: circ,
					initial: { strokeDashoffset: circ },
					animate: { strokeDashoffset: circ - dash },
					transition: {
						duration: 1.1,
						ease: "easeOut"
					}
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "-mt-10 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-display text-4xl font-semibold",
				style: { color },
				children: clamped
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("text-xs uppercase tracking-widest text-muted-foreground"),
				children: label
			})]
		})]
	});
}
//#endregion
export { RiskMeter as t };
