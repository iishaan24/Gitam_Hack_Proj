import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { n as cn } from "./button-BpE9Czok.mjs";
import { t as Badge } from "./badge-DHlcf1ty.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/classification-badge-Bnpaqdq1.js
var import_jsx_runtime = require_jsx_runtime();
var map = {
	real: {
		label: "Real",
		className: "bg-success/15 text-success border-success/30"
	},
	fake: {
		label: "Fake",
		className: "bg-destructive/15 text-destructive border-destructive/30"
	},
	misleading: {
		label: "Misleading",
		className: "bg-warning/15 text-warning border-warning/30"
	},
	mixed: {
		label: "Mixed",
		className: "bg-accent/15 text-accent border-accent/30"
	}
};
function ClassificationBadge({ value, className }) {
	const m = map[value];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "outline",
		className: cn("rounded-full px-3 py-1 font-medium", m.className, className),
		children: m.label
	});
}
//#endregion
export { ClassificationBadge as t };
