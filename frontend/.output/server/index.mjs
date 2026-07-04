globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-07-04T17:24:13.125Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/assets/analysis-BqEyiEgU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"371-kEZTuQmURCjEGbxeq5vC2BVeQ6g\"",
		"mtime": "2026-07-04T18:27:02.213Z",
		"size": 881,
		"path": "../public/assets/analysis-BqEyiEgU.js"
	},
	"/assets/app.analyze-r95Ld1AY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53c3-K5z+AEXUevmRF8lBYfartG3qg4c\"",
		"mtime": "2026-07-04T18:27:02.214Z",
		"size": 21443,
		"path": "../public/assets/app.analyze-r95Ld1AY.js"
	},
	"/assets/app-CpTnSzUh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d847-WbeSTJPP31iCbJb9LazGu/hr8JQ\"",
		"mtime": "2026-07-04T18:27:02.214Z",
		"size": 55367,
		"path": "../public/assets/app-CpTnSzUh.js"
	},
	"/assets/app.chat-aGVM9SPL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bba-3ZPyIK3ZaFyFzcxVBzvoQCwrpYo\"",
		"mtime": "2026-07-04T18:27:02.240Z",
		"size": 3002,
		"path": "../public/assets/app.chat-aGVM9SPL.js"
	},
	"/assets/app.history-CzThIce2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"62e6-CNwPHKBOYBnSKLjYExjOCbh96Vw\"",
		"mtime": "2026-07-04T18:27:02.241Z",
		"size": 25318,
		"path": "../public/assets/app.history-CzThIce2.js"
	},
	"/assets/app.reports-C-4LAS2f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6b2-/Ry+3GhZPWNHiu3XyeHVkZ2ASmk\"",
		"mtime": "2026-07-04T18:27:02.242Z",
		"size": 1714,
		"path": "../public/assets/app.reports-C-4LAS2f.js"
	},
	"/assets/app.scanner-DwfY0Iyf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1559-5BSu5dGPgWnCN67J64GiQgOdqFU\"",
		"mtime": "2026-07-04T18:27:02.242Z",
		"size": 5465,
		"path": "../public/assets/app.scanner-DwfY0Iyf.js"
	},
	"/assets/app.settings-DBUAp1VF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e22-R7E75iD5G6Rmzhjoz9jlw2l6Nmc\"",
		"mtime": "2026-07-04T18:27:02.243Z",
		"size": 7714,
		"path": "../public/assets/app.settings-DBUAp1VF.js"
	},
	"/assets/avatar-DRYDBRLQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5e-hFgVpbOS+8b4NbIpcgIzMFFwyPM\"",
		"mtime": "2026-07-04T18:27:02.244Z",
		"size": 2654,
		"path": "../public/assets/avatar-DRYDBRLQ.js"
	},
	"/assets/auth-shell-j2ziCV8x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"565-nKSoVkNW+LnZE2Xgf7qQW2XPQpU\"",
		"mtime": "2026-07-04T18:27:02.243Z",
		"size": 1381,
		"path": "../public/assets/auth-shell-j2ziCV8x.js"
	},
	"/assets/badge-CPzHhwjg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"300-zjjx6O0pBPQkZJ+eTcjlLE9wn1A\"",
		"mtime": "2026-07-04T18:27:02.244Z",
		"size": 768,
		"path": "../public/assets/badge-CPzHhwjg.js"
	},
	"/assets/bookmark-Bt98wiJj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dc-2rcHV+cBqPge677Aj6yI9xz0fw4\"",
		"mtime": "2026-07-04T18:27:02.245Z",
		"size": 220,
		"path": "../public/assets/bookmark-Bt98wiJj.js"
	},
	"/assets/button-CHguRmGS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7f9a-feyPycxtPJYvMeZFhQEHeNTHFZU\"",
		"mtime": "2026-07-04T18:27:02.245Z",
		"size": 32666,
		"path": "../public/assets/button-CHguRmGS.js"
	},
	"/assets/card-kTi97arG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41d-zRJoNcPGW9WSFwwjvhOZ4aYsvIM\"",
		"mtime": "2026-07-04T18:27:02.246Z",
		"size": 1053,
		"path": "../public/assets/card-kTi97arG.js"
	},
	"/assets/circle-check-CxjLlz63.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a8-y20BD41VuiugfjGUhqNnLRPLql0\"",
		"mtime": "2026-07-04T18:27:02.246Z",
		"size": 168,
		"path": "../public/assets/circle-check-CxjLlz63.js"
	},
	"/assets/app.index-e6Gfwc5Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"678bb-qIOWnYBsURBdXkwg06Q1YGk8i/Q\"",
		"mtime": "2026-07-04T18:27:02.242Z",
		"size": 424123,
		"path": "../public/assets/app.index-e6Gfwc5Y.js"
	},
	"/assets/classification-badge-CBkfmG9U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28c-nf4BjjcmKDufF95ck/kHatreq+4\"",
		"mtime": "2026-07-04T18:27:02.246Z",
		"size": 652,
		"path": "../public/assets/classification-badge-CBkfmG9U.js"
	},
	"/assets/dist--dhY3U1n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"101-ob7bhaYXpX+K9DtOFnyjWDCGGo0\"",
		"mtime": "2026-07-04T18:27:02.247Z",
		"size": 257,
		"path": "../public/assets/dist--dhY3U1n.js"
	},
	"/assets/Combination-BBG1AIMz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bd1a-aBwkhePnZCe4Z8/2iz6E5/ZYVag\"",
		"mtime": "2026-07-04T18:27:02.213Z",
		"size": 48410,
		"path": "../public/assets/Combination-BBG1AIMz.js"
	},
	"/assets/dist-B2tanFfi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ec1-Na9P9i0PdAAiD0VtE1yzBm+dGnI\"",
		"mtime": "2026-07-04T18:27:02.247Z",
		"size": 3777,
		"path": "../public/assets/dist-B2tanFfi.js"
	},
	"/assets/dist-Bg0K02Hm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e02-xu2k09m2CXwkdDdBWUhEF86kfLY\"",
		"mtime": "2026-07-04T18:27:02.248Z",
		"size": 3586,
		"path": "../public/assets/dist-Bg0K02Hm.js"
	},
	"/assets/dist-DHoaflXv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"256-JAFPfyTrFd8/1jgSFYma4SHFkHU\"",
		"mtime": "2026-07-04T18:27:02.249Z",
		"size": 598,
		"path": "../public/assets/dist-DHoaflXv.js"
	},
	"/assets/dist-K-IUVznq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a21-0ssN+5QdlKHmbakme9jrVTCYHyw\"",
		"mtime": "2026-07-04T18:27:02.249Z",
		"size": 2593,
		"path": "../public/assets/dist-K-IUVznq.js"
	},
	"/assets/dist-PjzjsCuh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22e-nBKJdskmWVlJxdMNLL9CqDyWMqE\"",
		"mtime": "2026-07-04T18:27:02.250Z",
		"size": 558,
		"path": "../public/assets/dist-PjzjsCuh.js"
	},
	"/assets/download-B1F_ulr2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"de-/p2r+z5SxLVtzvFqUNwmqsNUI3I\"",
		"mtime": "2026-07-04T18:27:02.250Z",
		"size": 222,
		"path": "../public/assets/download-B1F_ulr2.js"
	},
	"/assets/gauge-C63DieYr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a6-vgLuT6nLnZySHwPatQ9bz+UX+44\"",
		"mtime": "2026-07-04T18:27:02.252Z",
		"size": 166,
		"path": "../public/assets/gauge-C63DieYr.js"
	},
	"/assets/forgot-password-H4Qehd_O.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e3-et0opu7RA4LKsFaG4igAuo+E55g\"",
		"mtime": "2026-07-04T18:27:02.251Z",
		"size": 995,
		"path": "../public/assets/forgot-password-H4Qehd_O.js"
	},
	"/assets/file-text-B0QCfJ_J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"177-eVtZhXVRDu+uvf7TXhxdjKAyt1k\"",
		"mtime": "2026-07-04T18:27:02.251Z",
		"size": 375,
		"path": "../public/assets/file-text-B0QCfJ_J.js"
	},
	"/assets/globe-DSyx_m-A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e8-ksV1z9bk6uw6JuIxJeh9K8yaqaQ\"",
		"mtime": "2026-07-04T18:27:02.252Z",
		"size": 232,
		"path": "../public/assets/globe-DSyx_m-A.js"
	},
	"/assets/input-2hGyAKJc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26e-m28tbtE0y/wHAJ97gOhk7/SgHRY\"",
		"mtime": "2026-07-04T18:27:02.253Z",
		"size": 622,
		"path": "../public/assets/input-2hGyAKJc.js"
	},
	"/assets/inter-cyrillic-400-normal-HOLc17fK.woff": {
		"type": "font/woff",
		"etag": "\"2634-ivoNz55T3CYjsRGYVvI78V6Hg84\"",
		"mtime": "2026-07-04T18:27:02.265Z",
		"size": 9780,
		"path": "../public/assets/inter-cyrillic-400-normal-HOLc17fK.woff"
	},
	"/assets/inter-cyrillic-400-normal-obahsSVq.woff2": {
		"type": "font/woff2",
		"etag": "\"1e20-2UATdNvSyhAwBTFW7JWXRnJeZyk\"",
		"mtime": "2026-07-04T18:27:02.265Z",
		"size": 7712,
		"path": "../public/assets/inter-cyrillic-400-normal-obahsSVq.woff2"
	},
	"/assets/inter-cyrillic-500-normal-BasfLYem.woff2": {
		"type": "font/woff2",
		"etag": "\"1edc-4p+L4DlZmQVqry+RH9lMmJQ+P0U\"",
		"mtime": "2026-07-04T18:27:02.266Z",
		"size": 7900,
		"path": "../public/assets/inter-cyrillic-500-normal-BasfLYem.woff2"
	},
	"/assets/inter-cyrillic-500-normal-CxZf_p3X.woff": {
		"type": "font/woff",
		"etag": "\"26d4-lAKYDJFVYDMKcLY/oR+ZyfOsllA\"",
		"mtime": "2026-07-04T18:27:02.266Z",
		"size": 9940,
		"path": "../public/assets/inter-cyrillic-500-normal-CxZf_p3X.woff"
	},
	"/assets/inter-cyrillic-600-normal-4D_pXhcN.woff": {
		"type": "font/woff",
		"etag": "\"26d0-I2CCKTFIJy7UNImTmVTFMc8WGWM\"",
		"mtime": "2026-07-04T18:27:02.267Z",
		"size": 9936,
		"path": "../public/assets/inter-cyrillic-600-normal-4D_pXhcN.woff"
	},
	"/assets/inter-cyrillic-600-normal-CWCymEST.woff2": {
		"type": "font/woff2",
		"etag": "\"1f24-tca4CMW+seK3RqmUMU0o0VZmyqg\"",
		"mtime": "2026-07-04T18:27:02.267Z",
		"size": 7972,
		"path": "../public/assets/inter-cyrillic-600-normal-CWCymEST.woff2"
	},
	"/assets/inter-cyrillic-ext-400-normal-BQZuk6qB.woff2": {
		"type": "font/woff2",
		"etag": "\"27f8-vx2gCiZcZIS7BSyHWqEe1Lm5p8Y\"",
		"mtime": "2026-07-04T18:27:02.268Z",
		"size": 10232,
		"path": "../public/assets/inter-cyrillic-ext-400-normal-BQZuk6qB.woff2"
	},
	"/assets/index-CY5G7qri.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a80c-BqxVNEanNspdNRsvi47O3pp0M5w\"",
		"mtime": "2026-07-04T18:27:02.212Z",
		"size": 370700,
		"path": "../public/assets/index-CY5G7qri.js"
	},
	"/assets/inter-cyrillic-ext-500-normal-B0yAr1jD.woff2": {
		"type": "font/woff2",
		"etag": "\"28c0-a4jJ9g181ZteaPVR7IOs0hVwtQg\"",
		"mtime": "2026-07-04T18:27:02.269Z",
		"size": 10432,
		"path": "../public/assets/inter-cyrillic-ext-500-normal-B0yAr1jD.woff2"
	},
	"/assets/inter-cyrillic-ext-600-normal-Bcila6Z-.woff": {
		"type": "font/woff",
		"etag": "\"3498-zNJjP5Amk16bEdqbbZNObDtX308\"",
		"mtime": "2026-07-04T18:27:02.270Z",
		"size": 13464,
		"path": "../public/assets/inter-cyrillic-ext-600-normal-Bcila6Z-.woff"
	},
	"/assets/inter-cyrillic-ext-400-normal-DQukG94-.woff": {
		"type": "font/woff",
		"etag": "\"3418-0efK3fiFhInlHHjq0SFm+GVey2Y\"",
		"mtime": "2026-07-04T18:27:02.268Z",
		"size": 13336,
		"path": "../public/assets/inter-cyrillic-ext-400-normal-DQukG94-.woff"
	},
	"/assets/inter-cyrillic-ext-600-normal-Dfes3d0z.woff2": {
		"type": "font/woff2",
		"etag": "\"28f4-KdWYNIoSwUf7MLulzakpM8nepFc\"",
		"mtime": "2026-07-04T18:27:02.271Z",
		"size": 10484,
		"path": "../public/assets/inter-cyrillic-ext-600-normal-Dfes3d0z.woff2"
	},
	"/assets/inter-greek-400-normal-B4URO6DV.woff2": {
		"type": "font/woff2",
		"etag": "\"1e60-ha06h5lB7nxuWvNKf61Dcnc1d1I\"",
		"mtime": "2026-07-04T18:27:02.272Z",
		"size": 7776,
		"path": "../public/assets/inter-greek-400-normal-B4URO6DV.woff2"
	},
	"/assets/inter-greek-400-normal-q2sYcFCs.woff": {
		"type": "font/woff",
		"etag": "\"26c4-bdX1N3nNMZxQdZJFiVUIvfgvPUk\"",
		"mtime": "2026-07-04T18:27:02.272Z",
		"size": 9924,
		"path": "../public/assets/inter-greek-400-normal-q2sYcFCs.woff"
	},
	"/assets/inter-cyrillic-ext-500-normal-BmqWE9Dz.woff": {
		"type": "font/woff",
		"etag": "\"348c-1TbeWRwD3bVotPqIc3c/7sVxfo0\"",
		"mtime": "2026-07-04T18:27:02.270Z",
		"size": 13452,
		"path": "../public/assets/inter-cyrillic-ext-500-normal-BmqWE9Dz.woff"
	},
	"/assets/inter-greek-500-normal-BIZE56-Y.woff2": {
		"type": "font/woff2",
		"etag": "\"1ef0-rzB1Hth7JnUPaEXqA8yr0SpwMxk\"",
		"mtime": "2026-07-04T18:27:02.273Z",
		"size": 7920,
		"path": "../public/assets/inter-greek-500-normal-BIZE56-Y.woff2"
	},
	"/assets/inter-greek-500-normal-Xzm54t5V.woff": {
		"type": "font/woff",
		"etag": "\"26fc-aBzOXUzctfu1t0AWou6edVMARPA\"",
		"mtime": "2026-07-04T18:27:02.273Z",
		"size": 9980,
		"path": "../public/assets/inter-greek-500-normal-Xzm54t5V.woff"
	},
	"/assets/inter-greek-600-normal-BZpKdvQh.woff": {
		"type": "font/woff",
		"etag": "\"2730-u0VEy1HjIfUMvAeVgiAlRXW3Gg0\"",
		"mtime": "2026-07-04T18:27:02.274Z",
		"size": 10032,
		"path": "../public/assets/inter-greek-600-normal-BZpKdvQh.woff"
	},
	"/assets/inter-greek-600-normal-plRanbMR.woff2": {
		"type": "font/woff2",
		"etag": "\"1f08-dL8q9T10oywr5Ie+w0fBRkD/K6s\"",
		"mtime": "2026-07-04T18:27:02.274Z",
		"size": 7944,
		"path": "../public/assets/inter-greek-600-normal-plRanbMR.woff2"
	},
	"/assets/inter-greek-ext-400-normal-DGGRlc-M.woff2": {
		"type": "font/woff2",
		"etag": "\"1490-FueWPOzdNQpScjKjfRcVv5Yv1HM\"",
		"mtime": "2026-07-04T18:27:02.275Z",
		"size": 5264,
		"path": "../public/assets/inter-greek-ext-400-normal-DGGRlc-M.woff2"
	},
	"/assets/inter-greek-ext-400-normal-KugGGMne.woff": {
		"type": "font/woff",
		"etag": "\"1b98-M0BooO/fFnrQlgRJzUMnDMWQ/Qo\"",
		"mtime": "2026-07-04T18:27:02.275Z",
		"size": 7064,
		"path": "../public/assets/inter-greek-ext-400-normal-KugGGMne.woff"
	},
	"/assets/inter-greek-ext-500-normal-2j5mBUwD.woff": {
		"type": "font/woff",
		"etag": "\"1c18-qcQk7wkL8ZD2jgfjekhd8K3qWn0\"",
		"mtime": "2026-07-04T18:27:02.276Z",
		"size": 7192,
		"path": "../public/assets/inter-greek-ext-500-normal-2j5mBUwD.woff"
	},
	"/assets/inter-greek-ext-500-normal-C4iEst2y.woff2": {
		"type": "font/woff2",
		"etag": "\"1534-eUg1Jo5WjHY2xgQTOkilC7LKn3I\"",
		"mtime": "2026-07-04T18:27:02.277Z",
		"size": 5428,
		"path": "../public/assets/inter-greek-ext-500-normal-C4iEst2y.woff2"
	},
	"/assets/inter-greek-ext-600-normal-B8X0CLgF.woff": {
		"type": "font/woff",
		"etag": "\"1c2c-ceWCifetUVyF5uPKYdA318gl/j8\"",
		"mtime": "2026-07-04T18:27:02.277Z",
		"size": 7212,
		"path": "../public/assets/inter-greek-ext-600-normal-B8X0CLgF.woff"
	},
	"/assets/inter-latin-400-normal-C38fXH4l.woff2": {
		"type": "font/woff2",
		"etag": "\"5c70-aPZFxrb/EuJcVLE9TtEZ5jHcuyY\"",
		"mtime": "2026-07-04T18:27:02.278Z",
		"size": 23664,
		"path": "../public/assets/inter-latin-400-normal-C38fXH4l.woff2"
	},
	"/assets/inter-latin-400-normal-CyCys3Eg.woff": {
		"type": "font/woff",
		"etag": "\"77e8-SbvLwKxssThdk7eEO6Aafq1EDIA\"",
		"mtime": "2026-07-04T18:27:02.279Z",
		"size": 30696,
		"path": "../public/assets/inter-latin-400-normal-CyCys3Eg.woff"
	},
	"/assets/inter-latin-500-normal-BL9OpVg8.woff": {
		"type": "font/woff",
		"etag": "\"7a34-RiJoWDij89wbmUrQ9vApTdR9iMs\"",
		"mtime": "2026-07-04T18:27:02.279Z",
		"size": 31284,
		"path": "../public/assets/inter-latin-500-normal-BL9OpVg8.woff"
	},
	"/assets/inter-greek-ext-600-normal-DRtmH8MT.woff2": {
		"type": "font/woff2",
		"etag": "\"1538-GoE9+rMXdldLs0MUbnyI6GfidCU\"",
		"mtime": "2026-07-04T18:27:02.277Z",
		"size": 5432,
		"path": "../public/assets/inter-greek-ext-600-normal-DRtmH8MT.woff2"
	},
	"/assets/inter-latin-500-normal-Cerq10X2.woff2": {
		"type": "font/woff2",
		"etag": "\"5ed0-a2bHQb+Lw84kivBLIFGmSKODkdY\"",
		"mtime": "2026-07-04T18:27:02.280Z",
		"size": 24272,
		"path": "../public/assets/inter-latin-500-normal-Cerq10X2.woff2"
	},
	"/assets/inter-latin-600-normal-LgqL8muc.woff2": {
		"type": "font/woff2",
		"etag": "\"5f84-4NYfbcUR1koHKy9NyU4VXs8btvY\"",
		"mtime": "2026-07-04T18:27:02.281Z",
		"size": 24452,
		"path": "../public/assets/inter-latin-600-normal-LgqL8muc.woff2"
	},
	"/assets/inter-latin-ext-400-normal-77YHD8bZ.woff": {
		"type": "font/woff",
		"etag": "\"b9c8-Bhja6T6VCwLwb1wadgBSy3MfJBM\"",
		"mtime": "2026-07-04T18:27:02.281Z",
		"size": 47560,
		"path": "../public/assets/inter-latin-ext-400-normal-77YHD8bZ.woff"
	},
	"/assets/inter-latin-600-normal-CiBQ2DWP.woff": {
		"type": "font/woff",
		"etag": "\"7a1c-7yTNkhBBRpiqSdmpUeo8hP6GAv8\"",
		"mtime": "2026-07-04T18:27:02.281Z",
		"size": 31260,
		"path": "../public/assets/inter-latin-600-normal-CiBQ2DWP.woff"
	},
	"/assets/inter-latin-ext-500-normal-BxGbmqWO.woff": {
		"type": "font/woff",
		"etag": "\"bd6c-QCyyMz9w4NbwgJiEMxZozI/r+Ds\"",
		"mtime": "2026-07-04T18:27:02.282Z",
		"size": 48492,
		"path": "../public/assets/inter-latin-ext-500-normal-BxGbmqWO.woff"
	},
	"/assets/inter-latin-ext-400-normal-C1nco2VV.woff2": {
		"type": "font/woff2",
		"etag": "\"88b8-G/H4NxekwCldh2+r75P8W7SzF98\"",
		"mtime": "2026-07-04T18:27:02.282Z",
		"size": 35e3,
		"path": "../public/assets/inter-latin-ext-400-normal-C1nco2VV.woff2"
	},
	"/assets/inter-latin-ext-500-normal-CV4jyFjo.woff2": {
		"type": "font/woff2",
		"etag": "\"8cb8-ncqRX/i2leXjDT1PI3s6qVpmf6g\"",
		"mtime": "2026-07-04T18:27:02.283Z",
		"size": 36024,
		"path": "../public/assets/inter-latin-ext-500-normal-CV4jyFjo.woff2"
	},
	"/assets/inter-latin-ext-600-normal-D2bJ5OIk.woff2": {
		"type": "font/woff2",
		"etag": "\"8da4-7QGAEIYrxx26VfuVX2p4gRkHOKo\"",
		"mtime": "2026-07-04T18:27:02.283Z",
		"size": 36260,
		"path": "../public/assets/inter-latin-ext-600-normal-D2bJ5OIk.woff2"
	},
	"/assets/inter-latin-ext-600-normal-CIVaiw4L.woff": {
		"type": "font/woff",
		"etag": "\"be1c-8cD1HFH6FU9hlLytWwPGGUY70n4\"",
		"mtime": "2026-07-04T18:27:02.283Z",
		"size": 48668,
		"path": "../public/assets/inter-latin-ext-600-normal-CIVaiw4L.woff"
	},
	"/assets/inter-vietnamese-400-normal-Bbgyi5SW.woff": {
		"type": "font/woff",
		"etag": "\"1964-Uz2qf+4P37GRYrj2tnfiNdz3cwc\"",
		"mtime": "2026-07-04T18:27:02.284Z",
		"size": 6500,
		"path": "../public/assets/inter-vietnamese-400-normal-Bbgyi5SW.woff"
	},
	"/assets/inter-vietnamese-400-normal-DMkecbls.woff2": {
		"type": "font/woff2",
		"etag": "\"136c-x5LSIOvtcMpNpAaXtHsgRr9Y068\"",
		"mtime": "2026-07-04T18:27:02.284Z",
		"size": 4972,
		"path": "../public/assets/inter-vietnamese-400-normal-DMkecbls.woff2"
	},
	"/assets/inter-vietnamese-500-normal-DOriooB6.woff2": {
		"type": "font/woff2",
		"etag": "\"13f8-CUM23jWJKM6nB7lsyh1fHy5MoZ4\"",
		"mtime": "2026-07-04T18:27:02.285Z",
		"size": 5112,
		"path": "../public/assets/inter-vietnamese-500-normal-DOriooB6.woff2"
	},
	"/assets/inter-vietnamese-600-normal-BuLX-rYi.woff": {
		"type": "font/woff",
		"etag": "\"19f0-dZ/EhN2gqjVMAOO8T5PiEnOw62w\"",
		"mtime": "2026-07-04T18:27:02.286Z",
		"size": 6640,
		"path": "../public/assets/inter-vietnamese-600-normal-BuLX-rYi.woff"
	},
	"/assets/inter-vietnamese-500-normal-mJboJaSs.woff": {
		"type": "font/woff",
		"etag": "\"19c4-GIi0pWixVrurGnEPzcWNPRmQHPA\"",
		"mtime": "2026-07-04T18:27:02.285Z",
		"size": 6596,
		"path": "../public/assets/inter-vietnamese-500-normal-mJboJaSs.woff"
	},
	"/assets/inter-vietnamese-600-normal-Cc8MFFhd.woff2": {
		"type": "font/woff2",
		"etag": "\"13ec-+Z5aj32FhioUUaW+56MD6v89VjU\"",
		"mtime": "2026-07-04T18:27:02.287Z",
		"size": 5100,
		"path": "../public/assets/inter-vietnamese-600-normal-Cc8MFFhd.woff2"
	},
	"/assets/jsx-runtime-D8nDyRPw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2210-qrBAUPDOR8ROKpBVNEla8AGnGKU\"",
		"mtime": "2026-07-04T18:27:02.253Z",
		"size": 8720,
		"path": "../public/assets/jsx-runtime-D8nDyRPw.js"
	},
	"/assets/label-pXY_nnJV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"272-KYTCXe+mDOQusXeScbQjQVClONQ\"",
		"mtime": "2026-07-04T18:27:02.256Z",
		"size": 626,
		"path": "../public/assets/label-pXY_nnJV.js"
	},
	"/assets/login-BR1x7uPa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"594-FuVlUJt2szIN9s9TsdOVGkEjVXI\"",
		"mtime": "2026-07-04T18:27:02.257Z",
		"size": 1428,
		"path": "../public/assets/login-BR1x7uPa.js"
	},
	"/assets/mock-data-Dg2KKgE6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11bc-LFTO+lBLxq/z5bZYVM3QoY8ahVY\"",
		"mtime": "2026-07-04T18:27:02.257Z",
		"size": 4540,
		"path": "../public/assets/mock-data-Dg2KKgE6.js"
	},
	"/assets/react-dom-CrK8yE57.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dda-TYAl7GnUPUCbV+AVNcbJobxY8L4\"",
		"mtime": "2026-07-04T18:27:02.258Z",
		"size": 3546,
		"path": "../public/assets/react-dom-CrK8yE57.js"
	},
	"/assets/proxy-BRh5b15N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d847-g5Z16IeHouAYf8fM3qu3pArI4Xk\"",
		"mtime": "2026-07-04T18:27:02.258Z",
		"size": 120903,
		"path": "../public/assets/proxy-BRh5b15N.js"
	},
	"/assets/register-DFxFGFoU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"561-uyWroGgum8RdVwo0yl40J20NTuM\"",
		"mtime": "2026-07-04T18:27:02.258Z",
		"size": 1377,
		"path": "../public/assets/register-DFxFGFoU.js"
	},
	"/assets/routes-UuOQVeeC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b78-xaVCR5VBkEROWZc64hJNGfD3dOA\"",
		"mtime": "2026-07-04T18:27:02.260Z",
		"size": 15224,
		"path": "../public/assets/routes-UuOQVeeC.js"
	},
	"/assets/risk-meter-BosqPp55.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5c3-zu1TkXKU084I2UUzfun1CmhidMc\"",
		"mtime": "2026-07-04T18:27:02.259Z",
		"size": 1475,
		"path": "../public/assets/risk-meter-BosqPp55.js"
	},
	"/assets/scan-search-DOybRnH9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"179-K7e7hqeK/Dv3eAQug9O7e/WtfNk\"",
		"mtime": "2026-07-04T18:27:02.260Z",
		"size": 377,
		"path": "../public/assets/scan-search-DOybRnH9.js"
	},
	"/assets/skeleton-C9n6W4OD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e5-GYzdIH9aNNY+Uv54crmSSlQwtjI\"",
		"mtime": "2026-07-04T18:27:02.261Z",
		"size": 229,
		"path": "../public/assets/skeleton-C9n6W4OD.js"
	},
	"/assets/shield-check-CemOgFJc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"136-H7I2zsXHE8JWsuPut3D2GQrMMCc\"",
		"mtime": "2026-07-04T18:27:02.260Z",
		"size": 310,
		"path": "../public/assets/shield-check-CemOgFJc.js"
	},
	"/assets/space-grotesk-latin-500-normal-CNSSEhBt.woff": {
		"type": "font/woff",
		"etag": "\"425c-1Gf7i6aAUt1Fd7tGn4+HkNYVOw0\"",
		"mtime": "2026-07-04T18:27:02.287Z",
		"size": 16988,
		"path": "../public/assets/space-grotesk-latin-500-normal-CNSSEhBt.woff"
	},
	"/assets/space-grotesk-latin-500-normal-lFbtlQH6.woff2": {
		"type": "font/woff2",
		"etag": "\"3400-3SdZBxxMFqhCiNds2b7VWFQknAo\"",
		"mtime": "2026-07-04T18:27:02.288Z",
		"size": 13312,
		"path": "../public/assets/space-grotesk-latin-500-normal-lFbtlQH6.woff2"
	},
	"/assets/space-grotesk-latin-600-normal-BflQw4A9.woff": {
		"type": "font/woff",
		"etag": "\"41f4-A1LHI2d4uZUcNIX0toiV/mWCn98\"",
		"mtime": "2026-07-04T18:27:02.289Z",
		"size": 16884,
		"path": "../public/assets/space-grotesk-latin-600-normal-BflQw4A9.woff"
	},
	"/assets/space-grotesk-latin-600-normal-DjKNqYRj.woff2": {
		"type": "font/woff2",
		"etag": "\"33e4-2jIlH+AsPyFgIaKwqDO5WYXfeQY\"",
		"mtime": "2026-07-04T18:27:02.289Z",
		"size": 13284,
		"path": "../public/assets/space-grotesk-latin-600-normal-DjKNqYRj.woff2"
	},
	"/assets/space-grotesk-latin-700-normal-CwsQ-cCU.woff": {
		"type": "font/woff",
		"etag": "\"4020-6+Lv6SyfClI9gHZHIfMCmlje8BE\"",
		"mtime": "2026-07-04T18:27:02.289Z",
		"size": 16416,
		"path": "../public/assets/space-grotesk-latin-700-normal-CwsQ-cCU.woff"
	},
	"/assets/space-grotesk-latin-700-normal-RjhwGPKo.woff2": {
		"type": "font/woff2",
		"etag": "\"3228-CUaBya012LbSd7QFPXYy34srV9k\"",
		"mtime": "2026-07-04T18:27:02.289Z",
		"size": 12840,
		"path": "../public/assets/space-grotesk-latin-700-normal-RjhwGPKo.woff2"
	},
	"/assets/space-grotesk-latin-ext-500-normal-3dgZTiw9.woff": {
		"type": "font/woff",
		"etag": "\"4194-lEc2+CK+OmFY8daY+Wm75LFagxg\"",
		"mtime": "2026-07-04T18:27:02.290Z",
		"size": 16788,
		"path": "../public/assets/space-grotesk-latin-ext-500-normal-3dgZTiw9.woff"
	},
	"/assets/space-grotesk-latin-ext-500-normal-DUe3BAxM.woff2": {
		"type": "font/woff2",
		"etag": "\"2ff0-mtGWYEDYMf3fdjHjQ1RuTjmuuKI\"",
		"mtime": "2026-07-04T18:27:02.290Z",
		"size": 12272,
		"path": "../public/assets/space-grotesk-latin-ext-500-normal-DUe3BAxM.woff2"
	},
	"/assets/space-grotesk-latin-ext-600-normal-DxxdqCpr.woff2": {
		"type": "font/woff2",
		"etag": "\"3000-6K2CsKJNrxHeh6w0a0WeKzYg/RY\"",
		"mtime": "2026-07-04T18:27:02.291Z",
		"size": 12288,
		"path": "../public/assets/space-grotesk-latin-ext-600-normal-DxxdqCpr.woff2"
	},
	"/assets/space-grotesk-latin-ext-600-normal-VcznFIpX.woff": {
		"type": "font/woff",
		"etag": "\"4158-hXJ05iafhGTLOF1Sjuwds70aYJk\"",
		"mtime": "2026-07-04T18:27:02.291Z",
		"size": 16728,
		"path": "../public/assets/space-grotesk-latin-ext-600-normal-VcznFIpX.woff"
	},
	"/assets/space-grotesk-latin-ext-700-normal-BQnZhY3m.woff2": {
		"type": "font/woff2",
		"etag": "\"2ed8-TBMRoktioCogW6/NM520zKySXcU\"",
		"mtime": "2026-07-04T18:27:02.291Z",
		"size": 11992,
		"path": "../public/assets/space-grotesk-latin-ext-700-normal-BQnZhY3m.woff2"
	},
	"/assets/space-grotesk-latin-ext-700-normal-HVCqSBdx.woff": {
		"type": "font/woff",
		"etag": "\"404c-FfjgS7J3XUuOSTAwuPCMJSSAvt0\"",
		"mtime": "2026-07-04T18:27:02.292Z",
		"size": 16460,
		"path": "../public/assets/space-grotesk-latin-ext-700-normal-HVCqSBdx.woff"
	},
	"/assets/space-grotesk-vietnamese-500-normal-BmEvtly_.woff2": {
		"type": "font/woff2",
		"etag": "\"10e4-UNTFOrnCmfOI7UspLiuWXm466zw\"",
		"mtime": "2026-07-04T18:27:02.293Z",
		"size": 4324,
		"path": "../public/assets/space-grotesk-vietnamese-500-normal-BmEvtly_.woff2"
	},
	"/assets/space-grotesk-vietnamese-500-normal-BTqKIpxg.woff": {
		"type": "font/woff",
		"etag": "\"1654-JlaMSeciVxCokGS+Dt+IN52KVoc\"",
		"mtime": "2026-07-04T18:27:02.293Z",
		"size": 5716,
		"path": "../public/assets/space-grotesk-vietnamese-500-normal-BTqKIpxg.woff"
	},
	"/assets/space-grotesk-vietnamese-700-normal-DMty7AZE.woff2": {
		"type": "font/woff2",
		"etag": "\"106c-OvrbrxRBqhaoWMfcV7ZXQfDd/bQ\"",
		"mtime": "2026-07-04T18:27:02.294Z",
		"size": 4204,
		"path": "../public/assets/space-grotesk-vietnamese-700-normal-DMty7AZE.woff2"
	},
	"/assets/space-grotesk-vietnamese-600-normal-D6zpsUhD.woff": {
		"type": "font/woff",
		"etag": "\"1648-U831D1UvvnP2XK3oeBMahBZ6uAA\"",
		"mtime": "2026-07-04T18:27:02.293Z",
		"size": 5704,
		"path": "../public/assets/space-grotesk-vietnamese-600-normal-D6zpsUhD.woff"
	},
	"/assets/space-grotesk-vietnamese-600-normal-DUi7WF5p.woff2": {
		"type": "font/woff2",
		"etag": "\"10d8-zLY8xT+eAaR0b+FEszj/7T+CXbA\"",
		"mtime": "2026-07-04T18:27:02.294Z",
		"size": 4312,
		"path": "../public/assets/space-grotesk-vietnamese-600-normal-DUi7WF5p.woff2"
	},
	"/assets/space-grotesk-vietnamese-700-normal-Duxec5Rn.woff": {
		"type": "font/woff",
		"etag": "\"15d4-G/yewNcLknFzx6or6nPJYti8zRg\"",
		"mtime": "2026-07-04T18:27:02.295Z",
		"size": 5588,
		"path": "../public/assets/space-grotesk-vietnamese-700-normal-Duxec5Rn.woff"
	},
	"/assets/sparkles-Cq_7FAf_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e4-eyzsOevM5OY6VIisyo8x4/dkKqw\"",
		"mtime": "2026-07-04T18:27:02.261Z",
		"size": 484,
		"path": "../public/assets/sparkles-Cq_7FAf_.js"
	},
	"/assets/useMutation-vyVLsH8a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8ca-AmRmygfPrsrU8yCrauDhG4tCyzI\"",
		"mtime": "2026-07-04T18:27:02.262Z",
		"size": 2250,
		"path": "../public/assets/useMutation-vyVLsH8a.js"
	},
	"/assets/useQuery-FZ10Qkwc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"225b-/1K1YYsiQtJfI2jgPr8ktS7FaVQ\"",
		"mtime": "2026-07-04T18:27:02.263Z",
		"size": 8795,
		"path": "../public/assets/useQuery-FZ10Qkwc.js"
	},
	"/assets/triangle-alert-BPlA_EUX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ff-3ShgmvKARBtumHPlySIfsUjF3xI\"",
		"mtime": "2026-07-04T18:27:02.262Z",
		"size": 255,
		"path": "../public/assets/triangle-alert-BPlA_EUX.js"
	},
	"/assets/styles-BzYPSUUq.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"155b8-AL5px+kalm5yT986uAwlnlS9FYs\"",
		"mtime": "2026-07-04T18:27:02.295Z",
		"size": 87480,
		"path": "../public/assets/styles-BzYPSUUq.css"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_azGr_a = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_azGr_a
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
