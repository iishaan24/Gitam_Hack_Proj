import { a as urlScanResult, i as mockAnalysis, n as dashboardStats, o as weeklySeries, r as historyItems, t as classificationBreakdown } from "./mock-data-DuhU-g1x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/analysis-DByEoXRx.js
var delay = (ms) => new Promise((r) => setTimeout(r, ms));
var analysisService = {
	async analyze(payload) {
		await delay(1400);
		return {
			...mockAnalysis,
			id: `an_${Date.now()}`
		};
	},
	async factCheck(claim) {
		await delay(800);
		return {
			claim,
			evidence: mockAnalysis.evidence
		};
	},
	async upload(file) {
		await delay(700);
		return {
			id: `up_${Date.now()}`,
			name: file.name,
			size: file.size
		};
	},
	async chat(messages) {
		await delay(900);
		return {
			role: "assistant",
			content: `Based on the analyzed article, here's what I found regarding "${(messages[messages.length - 1]?.content ?? "").slice(0, 60)}"…\n\n• Two claims lack peer-reviewed sources.\n• Headline framing is mildly sensationalized.\n• Primary quoted source (WHO) is verified.`
		};
	},
	async history() {
		await delay(400);
		return historyItems;
	},
	async dashboard() {
		await delay(300);
		return {
			stats: dashboardStats,
			weekly: weeklySeries,
			breakdown: classificationBreakdown
		};
	},
	async report(id) {
		await delay(300);
		return {
			...mockAnalysis,
			id
		};
	},
	async scanUrl(url) {
		await delay(1e3);
		return {
			...urlScanResult,
			url
		};
	}
};
//#endregion
export { analysisService as t };
