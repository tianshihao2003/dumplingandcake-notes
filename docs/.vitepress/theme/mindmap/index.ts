/**
 * 把同步脚本生成的 ```mindmap 代码块渲染成脑图。
 *
 * 解析和排版来自 gogoga-mindmap（core/，MIT），这里只负责 DOM、缩放和折叠；
 * 站点是静态页，不需要编辑与写回。
 */
import "./mindmap.css";
import MarkdownIt from "markdown-it";
import taskLists from "markdown-it-task-lists";
import {
	DEFAULT_LAYOUT,
	allSpines,
	edgeGeometry,
	edgePath,
	isStructure,
	layoutMap,
	relGeometry,
	type LayoutOptions,
	type Placed,
	type Structure,
} from "./core/layout";
import {
	findById,
	numberLabel,
	walkMap,
	type MindDoc,
	type MindNode,
} from "./core/model";
import {
	frontmatterValue,
	parseMarkdown,
} from "./core/markdown";
import {
	edgeFromFrontmatter,
	isThemeId,
	isUnderlineAt,
	resolveTheme,
	type ThemeId,
} from "./core/theme";
import { estimateSize, type TierMetrics } from "./core/virtual-core";

interface Tier {
	size: number;
	weight: string;
	padX: number;
	padY: number;
	maxW: number;
	minH: number;
}

interface Metrics {
	fontFamily: string;
	root: Tier;
	main: Tier;
	node: Tier;
}

interface View {
	tx: number;
	ty: number;
	k: number;
}

const HTML_ESCAPE: Record<string, string> = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	'"': "&quot;",
};

function esc(s: string): string {
	return s.replace(/[&<>"]/g, (c) => HTML_ESCAPE[c]);
}

function safeUrl(url: string): string | null {
	return /^(?:https?:|mailto:|\/|\.{1,2}\/|#)/i.test(url) ? url : null;
}

/** 节点标签的行内 Markdown：常用的粗体、斜体、代码、链接、图片。 */
function renderInline(src: string): string {
	const slots: string[] = [];
	const hold = (html: string) => `\u0000${slots.push(html) - 1}\u0000`;
	let s = esc(src).replace(/&lt;br\s*\/?&gt;/gi, "<br>");

	s = s.replace(/`([^`]+)`/g, (_, code: string) => hold(`<code>${code}</code>`));
	s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (whole, alt: string, url: string) => {
		const safe = safeUrl(url);
		return safe ? hold(`<img src="${safe}" alt="${alt}" loading="lazy">`) : whole;
	});
	s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (whole, text: string, url: string) => {
		const safe = safeUrl(url);
		return safe
			? hold(`<a href="${safe}"${/^https?:/i.test(safe) ? ' target="_blank" rel="noreferrer"' : ""}>${text}</a>`)
			: whole;
	});
	s = s.replace(/\[\[([^\]]+)\]\]/g, (_, inner: string) => {
		const pipe = inner.indexOf("|");
		return hold(pipe === -1 ? inner : inner.slice(pipe + 1));
	});

	s = s
		.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
		.replace(/__([^_]+)__/g, "<strong>$1</strong>")
		.replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>")
		.replace(/(^|[^_])_([^_]+)_/g, "$1<em>$2</em>")
		.replace(/~~([^~]+)~~/g, "<del>$1</del>")
		.replace(/==([^=]+)==/g, "<mark>$1</mark>");

	while (s.includes("\u0000")) {
		s = s.replace(/\u0000(\d+)\u0000/g, (_, i: string) => slots[Number(i)]);
	}
	return s;
}

function contrastText(color: string): string {
	const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim());
	if (!hex) return "#1f1f1f";
	let h = hex[1];
	if (h.length === 3) h = h.split("").map((c) => c + c).join("");
	const n = parseInt(h, 16);
	const r = (n >> 16) & 255;
	const g = (n >> 8) & 255;
	const b = n & 255;
	const l = (r * 299 + g * 587 + b * 114) / 1000;
	return l > 150 ? "#1f1f1f" : "#ffffff";
}

function readMetrics(el: HTMLElement): Metrics {
	const cs = getComputedStyle(el);
	const num = (name: string, fallback: number) => {
		const v = parseFloat(cs.getPropertyValue(name));
		return Number.isFinite(v) ? v : fallback;
	};
	const tier = (prefix: string, size: number, weight: string, padX: number, padY: number, maxW: number): Tier => {
		const px = num(`${prefix}-size`, size);
		const w = num(`${prefix}-pad-x`, padX);
		const h = num(`${prefix}-pad-y`, padY);
		return {
			size: px,
			weight: cs.getPropertyValue(`${prefix}-weight`).trim() || weight,
			padX: w * 2,
			padY: h * 2,
			maxW: num(`${prefix}-max`, maxW),
			minH: px * 1.4 + h * 2,
		};
	};
	return {
		fontFamily: cs.fontFamily || "sans-serif",
		root: tier("--mm-root", 26, "600", 32, 18, 440),
		main: tier("--mm-main", 17, "600", 16, 10, 300),
		node: tier("--mm-node", 14, "400", 10, 6, 300),
	};
}

const COLOR_NAMES = new Set(["red", "orange", "yellow", "green", "teal", "blue", "purple", "pink", "gray"]);

const CALL_OUT_TITLES: Record<string, string> = {
	note: "Note",
	tip: "Tip",
	important: "Important",
	warning: "Warning",
	caution: "Caution",
};

function prepareMarkdownSource(source: string): string {
	return source
		.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "")
		// 注释可能跨行：只删字符、保留换行，源行号和笔记里的行号才对得上
		.replace(/%%[\s\S]*?%%/g, (m) => m.replace(/[^\n]/g, ""))
		.replace(/^(\s*)>\s*\[!(\w+)\][-+]?[ \t]*(.*)$/gm, (_, indent: string, type: string, title: string) => {
			const text = title.trim() || CALL_OUT_TITLES[type.toLowerCase()] || type;
			return `${indent}> **${text}**`;
		})
		.replace(/\s+$/, "");
}

function frontmatterLineCount(source: string): number {
	const lines = source.replace(/\r\n?/g, "\n").split("\n");
	if (lines[0] !== "---") return 0;
	for (let i = 1; i < lines.length; i++) {
		if (/^---[ \t]*$/.test(lines[i])) return i + 1;
	}
	return 0;
}

const mdRenderer = new MarkdownIt({ html: false, linkify: true, breaks: false });
mdRenderer.use(taskLists, { enabled: false });
mdRenderer.inline.ruler.before("link", "wikilink", (state, silent) => {
	const start = state.pos;
	if (state.src.charCodeAt(start) !== 0x5b || state.src.charCodeAt(start + 1) !== 0x5b) return false;
	const end = state.src.indexOf("]]", start + 2);
	if (end < 0) return false;
	if (!silent) {
		const inner = state.src.slice(start + 2, end);
		const pipe = inner.indexOf("|");
		const text = pipe === -1 ? inner : inner.slice(pipe + 1);
		state.push("text", "", 0).content = text;
	}
	state.pos = end + 2;
	return true;
});

// 给标题、列表项标上源文件行号：分屏时点节点就能找到左边对应的块
for (const rule of ["heading_open", "list_item_open"]) {
	const original =
		mdRenderer.renderer.rules[rule] ??
		((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));
	mdRenderer.renderer.rules[rule] = (tokens, idx, options, env, self) => {
		const map = tokens[idx].map;
		if (map) tokens[idx].attrSet("data-line", String(map[0]));
		return original(tokens, idx, options, env, self);
	};
}

// `> [!note]` 被预处理成 `> **注意**`：给这种 blockquote 加类，避免套用 Things 的绿色斜体引言样式
const originalBlockquote =
	mdRenderer.renderer.rules.blockquote_open ??
	((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));
mdRenderer.renderer.rules.blockquote_open = (tokens, idx, options, env, self) => {
	let depth = 1;
	let firstInline = null;
	for (let i = idx + 1; i < tokens.length; i++) {
		const token = tokens[i];
		if (token.type === "blockquote_open") depth++;
		else if (token.type === "blockquote_close" && --depth === 0) break;
		else if (token.type === "inline" && !firstInline && depth === 1) firstInline = token;
	}
	if (firstInline && /^\*\*[^*\n]+\*\*/.test(firstInline.content.trim())) {
		const title = /^\*\*([^*\n]+)\*\*/.exec(firstInline.content.trim())?.[1] ?? "";
		const kind = Object.keys(CALL_OUT_TITLES).find((key) => CALL_OUT_TITLES[key] === title) ?? "note";
		tokens[idx].attrSet("class", `things-callout things-callout-${kind}`);
	}
	return originalBlockquote(tokens, idx, options, env, self);
};

// 分屏里的代码高亮：和站内其余代码块一样用 Shiki，按需加载对应语言
const LANG_ALIASES: Record<string, string> = {
	python: "python",
	py: "python",
	bash: "bash",
	sh: "bash",
	shell: "bash",
	json: "json",
	javascript: "javascript",
	js: "javascript",
	typescript: "typescript",
	ts: "typescript",
	sql: "sql",
	html: "html",
	css: "css",
	yaml: "yaml",
	yml: "yaml",
	markdown: "markdown",
	md: "markdown",
	dockerfile: "dockerfile",
	docker: "dockerfile",
	java: "java",
};

const LANG_LOADERS: Record<string, () => Promise<{ default?: unknown }>> = {
	python: () => import("@shikijs/langs/python"),
	bash: () => import("@shikijs/langs/bash"),
	json: () => import("@shikijs/langs/json"),
	javascript: () => import("@shikijs/langs/javascript"),
	typescript: () => import("@shikijs/langs/typescript"),
	sql: () => import("@shikijs/langs/sql"),
	html: () => import("@shikijs/langs/html"),
	css: () => import("@shikijs/langs/css"),
	yaml: () => import("@shikijs/langs/yaml"),
	markdown: () => import("@shikijs/langs/markdown"),
	dockerfile: () => import("@shikijs/langs/dockerfile"),
	java: () => import("@shikijs/langs/java"),
};

interface CodeHighlighter {
	loadLanguage: (lang: unknown) => Promise<void>;
	codeToHtml: (code: string, options: Record<string, unknown>) => string;
}

let highlighterPromise: Promise<CodeHighlighter> | null = null;

function getHighlighter(): Promise<CodeHighlighter> {
	if (!highlighterPromise) {
		highlighterPromise = (async () => {
			const [core, engine, light, dark] = await Promise.all([
				import("shiki/core"),
				import("shiki/engine/javascript"),
				import("@shikijs/themes/github-light"),
				import("@shikijs/themes/github-dark"),
			]);
			return core.createHighlighterCore({
				themes: [light.default, dark.default],
				langs: [],
				engine: engine.createJavaScriptRegexEngine(),
			}) as unknown as CodeHighlighter;
		})();
	}
	return highlighterPromise;
}

async function highlightCode(root: HTMLElement): Promise<void> {
	for (const code of root.querySelectorAll<HTMLElement>("pre > code")) {
		const cls = [...code.classList].find((c) => c.startsWith("language-"));
		if (!cls) continue;
		const lang = LANG_ALIASES[cls.slice("language-".length).toLowerCase()];
		const loader = lang && LANG_LOADERS[lang];
		if (!lang || !loader) continue;
		try {
			const highlighter = await getHighlighter();
			const mod = await loader();
			await highlighter.loadLanguage(mod.default ?? mod);
			const html = highlighter.codeToHtml(code.textContent ?? "", {
				lang,
				themes: { light: "github-light", dark: "github-dark" },
				defaultColor: false,
			});
			const template = document.createElement("template");
			template.innerHTML = html;
			const pre = template.content.firstElementChild;
			if (pre) code.parentElement?.replaceWith(pre);
		} catch {
			// 高亮失败就保留原代码块
		}
	}
}

function mk(tag: string, cls?: string): HTMLElement {
	const el = document.createElement(tag);
	if (cls) el.className = cls;
	return el;
}

export function renderMindMaps(root: HTMLElement, isMapPage: boolean): () => void {
	const cleanups: (() => void)[] = [];
	let blockIndex = 0;

	root.querySelectorAll<HTMLElement>("div[class*='language-']").forEach((block) => {
		const lang = [...block.classList].find((c) => c.startsWith("language-"))?.slice("language-".length);
		if (lang !== "mindmap" && lang !== "gogoga-mindmap") return;
		const source = block.querySelector("code")?.textContent ?? "";
		const holder = document.createElement("div");
		block.replaceWith(holder);
		const cleanup = renderOne(holder, source, isMapPage && blockIndex++ === 0);
		cleanups.push(cleanup);
	});

	return () => cleanups.forEach((fn) => fn());
}

function renderOne(holder: HTMLElement, source: string, isPage: boolean): () => void {
	const nodeLines = new Map<MindNode, number>();
	const doc: MindDoc = parseMarkdown(source, {
		fallbackTitle: "",
		style: { maxHeadingLevel: 6, indent: "\t" },
		lines: nodeLines,
	});
	const fm = (key: string) => frontmatterValue(doc.frontmatter, key);
	const title = fm("mindmap-title") ?? "";
	const href = fm("mindmap-href") ?? "";
	if (!doc.root.text) doc.root.text = title;
	const zoom = (() => {
		const v = Number((fm("mindmap-zoom") ?? "").replace(/%$/, ""));
		return Number.isFinite(v) && v > 0 ? v : 0;
	})();
	const themeId: ThemeId = isThemeId(fm("mindmap-theme")) ? (fm("mindmap-theme") as ThemeId) : "snow";
	const theme = resolveTheme(themeId);
	const structure: Structure = isStructure(fm("mindmap-structure")) ? (fm("mindmap-structure") as Structure) : "logic-right";
	const edgeOpts = edgeFromFrontmatter(fm);
	const background = fm("mindmap-background");

	const container = mk("div", `gmm ${isPage ? "is-page" : "is-embed"}`);
	container.dataset.theme = theme.name;
	container.dataset.branchColors = String(theme.branchColors);
	if (background && /^#[0-9a-f]{3,6}$/i.test(background)) container.style.setProperty("--mm-bg", background);

	if (href) {
		const head = mk("div", "gmm-head");
		const link = document.createElement("a");
		link.className = "gmm-title";
		link.href = href;
		link.textContent = title || "思维导图";
		const tag = mk("span", "gmm-tag");
		tag.textContent = "拖动画布 · Ctrl + 滚轮缩放";
		head.append(link, tag);
		container.append(head);
	}

	const body = mk("div", "gmm-body");
	const world = mk("div", "gmm-world");
	const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	svg.classList.add("gmm-svg");
	world.append(svg);
	body.append(world);
	container.append(body);

	// 分屏对照：左边只读 Markdown 正文，右边脑图。源码里的 %% 标记是插件元数据，去掉，和 Obsidian 阅读模式一致
	const mdSource = prepareMarkdownSource(source);
	const lineOffset = frontmatterLineCount(source);
	const splitWrap = mk("div", "gmm-split");
	const mdPane = mk("div", "gmm-md");
	const splitter = mk("div", "gmm-splitter");
	const mdHead = mk("div", "gmm-md-head");
	mdHead.textContent = "Markdown";
	const mdBody = mk("div", "gmm-md-body");
	mdBody.innerHTML = mdRenderer.render(mdSource);
	mdPane.append(mdHead, mdBody);
	let splitOn = false;
	let highlighted = false;
	let splitRatio = 0.5;
	let nodeTargets: Map<string, HTMLElement> | null = null;
	let splitBtn: HTMLButtonElement | null = null;

	holder.replaceWith(container);

	const metrics = readMetrics(container);
	const ctx = document.createElement("canvas").getContext("2d");
	const measureText = (s: string, font: string) => {
		if (!ctx) return s.length * 7;
		if (ctx.font !== font) ctx.font = font;
		return ctx.measureText(s).width;
	};

	const measure = (node: MindNode) => {
		const rel = node.depth - doc.root.depth;
		const tier = rel === 0 ? metrics.root : rel === 1 ? metrics.main : metrics.node;
		const scale = node.textScale ?? 1;
		const font = `${tier.weight} ${tier.size * scale}px ${metrics.fontFamily}`;
		const m: TierMetrics = {
			font,
			lineH: tier.size * scale * 1.4,
			padX: tier.padX,
			padY: tier.padY,
			maxW: node.width ?? tier.maxW,
			minW: 0,
			minH: tier.minH * scale,
			px: tier.size * scale,
		};
		const size = estimateSize(node.text, m, (s) => measureText(s, font));
		let w = node.width ?? Math.min(m.maxW, Math.max(60, Math.ceil(size.w) + 2));
		let h = Math.ceil(size.h) + 1;
		if (node.table) {
			w = Math.max(w, 320);
			h += 40 + 30 * (node.note.match(/^\s*\|/gm)?.length ?? 3);
		} else if (/!\[/.test(node.text)) {
			w = Math.max(w, 260);
			h += 180;
		}
		return { w, h };
	};

	const layoutOpts: LayoutOptions = {
		...DEFAULT_LAYOUT,
		...theme.layout,
		structure,
	};
	const branches = new Map<string, number>();
	doc.root.children.forEach((child, i) => walkMap(child, (n) => branches.set(n.id, i % 6)));
	const branchOf = (node: MindNode) => (theme.branchColors ? branches.get(node.id) : undefined);

	let result = layoutMap(doc.root, measure, layoutOpts);
	let bounds = result.bounds;
	const view: View = { tx: 0, ty: 0, k: 1 };
	let userAdjusted = false;
	let lastWidth = 0;
	let drag: { x: number; y: number; tx: number; ty: number } | null = null;
	let dragged = false;
	let pressedNodeId: string | null = null;
	const pointers = new Map<number, { x: number; y: number }>();
	let pinch: { dist: number; cx: number; cy: number } | null = null;

	const apply = () => {
		world.style.transform = `translate(${view.tx}px, ${view.ty}px) scale(${view.k})`;
	};

	const sizeContainer = () => {
		if (isPage) return;
		const width = body.clientWidth || container.clientWidth;
		if (!width) return;
		const kw = Math.min(1, (width - 40) / Math.max(1, bounds.w));
		const height = Math.max(240, Math.min(640, Math.round(bounds.h * kw + 64)));
		container.style.height = `${height}px`;
	};

	const fit = () => {
		const w = body.clientWidth;
		const h = body.clientHeight;
		if (!w || !h) return;
		sizeContainer();
		const nowH = body.clientHeight || h;
		let k = Math.min(1, (w - 48) / Math.max(1, bounds.w), (nowH - 40) / Math.max(1, bounds.h));
		if (zoom) k *= zoom / 100;
		view.k = Math.max(0.1, Math.min(4, k));
		view.tx = (w - bounds.w * view.k) / 2 - bounds.x * view.k;
		view.ty = (nowH - bounds.h * view.k) / 2 - bounds.y * view.k;
		apply();
	};

	const actualSize = () => {
		const root = result.placed.get(doc.root.id);
		view.k = 1;
		view.tx = body.clientWidth / 2 - (root ? root.x + root.w / 2 : 0);
		view.ty = body.clientHeight / 2 - (root ? root.y + root.h / 2 : 0);
		apply();
	};

	const buildNodeTargets = () => {
		const byLine = new Map<number, HTMLElement>();
		mdBody.querySelectorAll<HTMLElement>("[data-line]").forEach((el) => {
			const line = Number(el.dataset.line);
			if (Number.isFinite(line) && !byLine.has(line)) byLine.set(line, el);
		});
		const targets = new Map<string, HTMLElement>();
		walkMap(doc.root, (node) => {
			const line = nodeLines.get(node);
			if (line === undefined) return;
			const hit = byLine.get(line - lineOffset);
			if (hit) targets.set(node.id, hit);
		});
		return targets;
	};

	const scrollToNode = (node: MindNode) => {
		mdBody.querySelectorAll(".is-sync-target").forEach((el) => el.classList.remove("is-sync-target"));
		const target = nodeTargets?.get(node.id);
		if (!target) {
			// 合成根节点没有源行：滚到最上面
			if (node === doc.root) mdBody.scrollTo({ top: 0, behavior: "smooth" });
			return;
		}
		const pane = mdBody.getBoundingClientRect();
		const rect = target.getBoundingClientRect();
		mdBody.scrollTo({
			top: mdBody.scrollTop + rect.top - pane.top - 10,
			behavior: "smooth",
		});
		target.classList.remove("is-sync-target");
		void target.offsetWidth;
		target.classList.add("is-sync-target");
		window.setTimeout(() => target.classList.remove("is-sync-target"), 1200);
	};

	const setSplit = (on: boolean) => {
		if (on === splitOn) return;
		splitOn = on;
		container.classList.toggle("is-split", on);
		if (on) {
			body.before(splitWrap);
			splitWrap.append(mdPane, splitter, body);
			mdPane.style.flex = `0 0 ${splitRatio * 100}%`;
			if (!highlighted) {
				highlighted = true;
				void highlightCode(mdBody);
			}
			if (!nodeTargets) nodeTargets = buildNodeTargets();
		} else {
			splitWrap.before(body);
			splitWrap.remove();
		}
		if (splitBtn) {
			splitBtn.textContent = on ? "退出对照" : "对照";
			splitBtn.title = on ? "收起 Markdown 源码" : "Markdown 和思维导图分屏";
		}
		requestAnimationFrame(() => {
			userAdjusted = false;
			fit();
		});
	};

	// 拖动中间分隔线调整两边大小（手机上上下拖）
	let splitterFrame = 0;
	splitter.addEventListener("pointerdown", (ev) => {
		if (!splitOn) return;
		ev.preventDefault();
		ev.stopPropagation();
		splitter.setPointerCapture(ev.pointerId);
		splitter.classList.add("is-dragging");
		const vertical = getComputedStyle(splitWrap).flexDirection === "column";
		const rect = splitWrap.getBoundingClientRect();
		const total = (vertical ? rect.height : rect.width) - (vertical ? splitter.offsetHeight : splitter.offsetWidth);
		const startSize = vertical ? mdPane.getBoundingClientRect().height : mdPane.getBoundingClientRect().width;
		const startPos = vertical ? ev.clientY : ev.clientX;
		const move = (e: PointerEvent) => {
			const delta = (vertical ? e.clientY : e.clientX) - startPos;
			const next = startSize + (vertical ? -delta : delta);
			splitRatio = Math.max(0.2, Math.min(0.8, next / Math.max(1, total)));
			mdPane.style.flex = `0 0 ${splitRatio * 100}%`;
			if (!splitterFrame) {
				splitterFrame = requestAnimationFrame(() => {
					splitterFrame = 0;
					userAdjusted = false;
					fit();
				});
			}
		};
		const end = () => {
			splitter.classList.remove("is-dragging");
			splitter.removeEventListener("pointermove", move);
			splitter.removeEventListener("pointerup", end);
			splitter.removeEventListener("pointercancel", end);
			try {
				splitter.releasePointerCapture(ev.pointerId);
			} catch {
				// 指针已经释放
			}
		};
		splitter.addEventListener("pointermove", move);
		splitter.addEventListener("pointerup", end);
		splitter.addEventListener("pointercancel", end);
	});

	const draw = () => {
		result = layoutMap(doc.root, measure, layoutOpts);
		bounds = result.bounds;
		svg.replaceChildren();
		world.querySelectorAll(".gmm-node").forEach((el) => el.remove());
		svg.setAttribute("viewBox", `${bounds.x} ${bounds.y} ${bounds.w} ${bounds.h}`);
		svg.style.left = `${bounds.x}px`;
		svg.style.top = `${bounds.y}px`;
		svg.style.width = `${bounds.w}px`;
		svg.style.height = `${bounds.h}px`;

		const line = (d: string, color: string, width: number, dashed = false, extra = "") => {
			const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
			p.setAttribute("d", d);
			p.setAttribute("fill", "none");
			p.setAttribute("stroke", color);
			p.setAttribute("stroke-width", String(width));
			p.setAttribute("stroke-linecap", "round");
			p.setAttribute("stroke-linejoin", "round");
			if (dashed) p.setAttribute("stroke-dasharray", "6 5");
			if (extra) p.setAttribute("opacity", extra);
			svg.append(p);
			return p;
		};

		const branchColor = (node: MindNode) => {
			const b = branchOf(node);
			return b === undefined ? "var(--mm-line)" : `var(--mm-branch-${b})`;
		};

		// 外框
		for (const box of result.boxes) {
			const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
			rect.setAttribute("class", "gmm-box");
			rect.setAttribute("x", String(box.x));
			rect.setAttribute("y", String(box.y));
			rect.setAttribute("width", String(box.w));
			rect.setAttribute("height", String(box.h));
			rect.setAttribute("rx", "8");
			svg.append(rect);
			const label = box.start.box?.title || box.start.frame?.title;
			if (label) {
				const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
				text.setAttribute("class", "gmm-box-title");
				text.setAttribute("x", String(box.x + 8));
				text.setAttribute("y", String(box.y + 16));
				text.textContent = label;
				svg.append(text);
			}
		}

		// 连线
		const base = doc.root.depth;
		for (const placed of result.placed.values()) {
			const node = placed.node;
			const rel = node.depth - base;
			if (!node.parent || result.floating?.has(node)) continue;
			const parent = result.placed.get(node.parent.id);
			if (!parent) continue;
			const style = edgeOpts.shape ?? (rel <= 1 ? theme.rootEdge : theme.edge);
			const d = edgePath(edgeGeometry(parent, placed), style, (edgeOpts.sharp ?? theme.sharp) ? 0 : 8);
			const widthVar = rel <= 1 ? "--mm-edge-w1" : rel === 2 ? "--mm-edge-w2" : "--mm-edge-w3";
			line(
				d,
				branchColor(node),
				Number.parseFloat(getComputedStyle(container).getPropertyValue(widthVar)) || 2,
				edgeOpts.dashed ?? theme.dashed ?? false,
			);
		}

		// 时间轴 / 鱼骨图主轴与鱼骨
		for (const spine of allSpines(result)) {
			for (const seg of spine.segs.values()) {
				line(`M${seg.x1},${seg.y1} L${seg.x2},${seg.y2}`, "var(--mm-line)", 2);
			}
			if (spine.end) {
				line(`M${spine.end.x1},${spine.end.y1} L${spine.end.x2},${spine.end.y2}`, "var(--mm-line)", 2);
			}
		}
		for (const placed of result.placed.values()) {
			if (placed.bone) line(`M${placed.bone.x1},${placed.bone.y1} L${placed.bone.x2},${placed.bone.y2}`, branchColor(placed.node), 2);
		}

		// 关联线
		const anchors = new Map<string, MindNode>();
		walkMap(doc.root, (n) => {
			if (n.anchor) anchors.set(n.anchor, n);
		});
		for (const placed of result.placed.values()) {
			for (const rel of placed.node.rels ?? []) {
				const target = anchors.get(rel.to);
				const end = target && result.placed.get(target.id);
				if (!end) continue;
				const geo = relGeometry(
					placed,
					end,
					rel.c,
					rel.c1 && rel.c2 ? { c1: rel.c1, c2: rel.c2 } : undefined,
					rel.shape ?? "curve",
					rel.arrow ?? "end",
				);
				const color = branchColor(placed.node);
				line(geo.d, color, 1.5, rel.stroke !== "solid");
				if (geo.arrow) {
					const arrow = document.createElementNS("http://www.w3.org/2000/svg", "path");
					arrow.setAttribute("d", geo.arrow);
					arrow.setAttribute("fill", color);
					arrow.setAttribute("stroke", "none");
					svg.append(arrow);
				}
			}
		}

		// 节点
		for (const placed of result.placed.values()) {
			const node = placed.node;
			const rel = node.depth - base;
			const tier = rel === 0 ? metrics.root : rel === 1 ? metrics.main : metrics.node;
			const el = mk("div", "gmm-node");
			el.dataset.id = node.id;
			el.dataset.depth = String(Math.min(rel, 3));
			const branch = branchOf(node);
			if (branch !== undefined) el.dataset.branch = String(branch);
			if (rel === 0) el.classList.add("is-root");
			if (isUnderlineAt(theme, rel) && !node.color) el.classList.add("is-underline");
			el.style.left = `${placed.x}px`;
			el.style.top = `${placed.y}px`;
			el.style.width = `${placed.w}px`;
			el.style.height = `${placed.h}px`;
			el.style.padding = `${tier.padY / 2}px ${tier.padX / 2}px`;
			el.style.fontSize = `${tier.size * (node.textScale ?? 1)}px`;
			el.style.fontWeight = tier.weight;
			if (node.color) {
				el.classList.add("has-color");
				if (COLOR_NAMES.has(node.color)) el.dataset.color = node.color;
				else {
					el.style.setProperty("--mm-node-bg", node.color);
					el.style.setProperty("--mm-node-fg", contrastText(node.color));
				}
			}

			const label = mk("div", "gmm-label");
			label.innerHTML = renderInline(node.text || (rel === 0 ? "中心主题" : ""));
			const num = numberLabel(node);
			if (num) {
				const n = mk("span", "gmm-num");
				n.textContent = num;
				el.append(n);
			}
			el.append(label);

			if (node.children.length > 0) {
				const toggle = document.createElement("button");
				toggle.type = "button";
				toggle.className = "gmm-toggle";
				const side = placed.side;
				toggle.classList.add(
					side === "left" ? "is-left" : side === "down" || side === "tree" ? "is-down" : side === "up" || side === "tree-up" ? "is-up" : "is-right",
				);
				toggle.textContent = node.folded ? "+" : "−";
				toggle.title = node.folded ? "展开" : "折叠";
				toggle.addEventListener("pointerdown", (ev) => ev.stopPropagation());
				toggle.addEventListener("click", (ev) => {
					ev.stopPropagation();
					const saved = { ...view };
					node.folded = !node.folded;
					draw();
					Object.assign(view, saved);
					apply();
				});
				el.append(toggle);
			}
			label.querySelectorAll("a").forEach((a) => a.addEventListener("pointerdown", (ev) => ev.stopPropagation()));
			world.append(el);
		}
	};

	const zoomAt = (cx: number, cy: number, factor: number) => {
		userAdjusted = true;
		const k = Math.max(0.1, Math.min(4, view.k * factor));
		const ratio = k / view.k;
		view.tx = cx - (cx - view.tx) * ratio;
		view.ty = cy - (cy - view.ty) * ratio;
		view.k = k;
		apply();
	};

	body.addEventListener("pointerdown", (ev) => {
		if (ev.pointerType === "mouse" && ev.button !== 0) return;
		body.setPointerCapture(ev.pointerId);
		pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
		const hit = (ev.target as HTMLElement | null)?.closest?.(".gmm-node") as HTMLElement | null;
		if (pointers.size === 1) {
			pressedNodeId = hit?.dataset.id ?? null;
			drag = { x: ev.clientX, y: ev.clientY, tx: view.tx, ty: view.ty };
			dragged = false;
			body.classList.add("is-dragging");
			pinch = null;
		} else if (pointers.size === 2) {
			pressedNodeId = null;
			drag = null;
			body.classList.remove("is-dragging");
			const [a, b] = [...pointers.values()];
			pinch = { dist: Math.hypot(b.x - a.x, b.y - a.y), cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 };
		}
	});
	body.addEventListener("pointermove", (ev) => {
		if (!pointers.has(ev.pointerId)) return;
		pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });

		// 双指：中点跟着走（平移），两指距离变化换算成缩放
		if (pointers.size >= 2) {
			const [a, b] = [...pointers.values()];
			const dist = Math.hypot(b.x - a.x, b.y - a.y);
			const cx = (a.x + b.x) / 2;
			const cy = (a.y + b.y) / 2;
			if (pinch && pinch.dist > 0) {
				const rect = body.getBoundingClientRect();
				const localX = cx - rect.left;
				const localY = cy - rect.top;
				view.tx += cx - pinch.cx;
				view.ty += cy - pinch.cy;
				const k = Math.max(0.1, Math.min(4, view.k * (dist / pinch.dist)));
				const ratio = k / view.k;
				view.tx = localX - (localX - view.tx) * ratio;
				view.ty = localY - (localY - view.ty) * ratio;
				view.k = k;
				userAdjusted = true;
				apply();
			}
			pinch = { dist, cx, cy };
			return;
		}

		if (!drag) return;
		userAdjusted = true;
		if (Math.abs(ev.clientX - drag.x) > 3 || Math.abs(ev.clientY - drag.y) > 3) dragged = true;
		view.tx = drag.tx + ev.clientX - drag.x;
		view.ty = drag.ty + ev.clientY - drag.y;
		apply();
	});
	const stopDrag = (ev: PointerEvent) => {
		pointers.delete(ev.pointerId);
		if (pointers.size < 2) pinch = null;
		if (pointers.size === 0) {
			drag = null;
			body.classList.remove("is-dragging");
		} else if (pointers.size === 1) {
			const p = [...pointers.values()][0];
			drag = { x: p.x, y: p.y, tx: view.tx, ty: view.ty };
			body.classList.add("is-dragging");
		}
	};
	body.addEventListener("pointerup", (ev) => {
		const clickNodeId = !dragged && pointers.size === 1 ? pressedNodeId : null;
		stopDrag(ev);
		pressedNodeId = null;
		dragged = false;
		if (clickNodeId && splitOn) {
			const node = findById(doc.root, clickNodeId);
			if (node) scrollToNode(node);
		}
	});
	body.addEventListener("pointercancel", (ev) => {
		stopDrag(ev);
		pressedNodeId = null;
		dragged = false;
	});
	body.addEventListener(
		"wheel",
		(ev) => {
			if (!ev.ctrlKey && !ev.metaKey) return;
			ev.preventDefault();
			const rect = body.getBoundingClientRect();
			zoomAt(ev.clientX - rect.left, ev.clientY - rect.top, ev.deltaY < 0 ? 1.1 : 1 / 1.1);
		},
		{ passive: false },
	);

	// 全屏：优先用浏览器 Fullscreen API；iOS 不支持时退回 fixed 铺满
	const ownDoc = container.ownerDocument;
	let fallbackOverflow = "";
	let fsBtn: HTMLButtonElement | null = null;
	const isFallbackFullscreen = () => container.classList.contains("is-fullscreen");
	const syncFsButton = () => {
		if (!fsBtn) return;
		const on = ownDoc.fullscreenElement === container || isFallbackFullscreen();
		fsBtn.textContent = on ? "退出" : "全屏";
		fsBtn.title = on ? "退出全屏" : "全屏显示";
	};
	const enterFallback = () => {
		fallbackOverflow = ownDoc.body.style.overflow;
		container.classList.add("is-fullscreen");
		ownDoc.body.style.overflow = "hidden";
		syncFsButton();
		requestAnimationFrame(() => {
			userAdjusted = false;
			fit();
		});
	};
	const exitFallback = () => {
		container.classList.remove("is-fullscreen");
		ownDoc.body.style.overflow = fallbackOverflow;
		syncFsButton();
		requestAnimationFrame(() => {
			userAdjusted = false;
			fit();
		});
	};
	const onFullscreenChange = () => {
		syncFsButton();
		requestAnimationFrame(() => {
			userAdjusted = false;
			fit();
		});
	};
	const onFallbackKey = (ev: KeyboardEvent) => {
		if (ev.key === "Escape" && isFallbackFullscreen()) exitFallback();
	};
	const toggleFullscreen = async () => {
		if (ownDoc.fullscreenElement === container) {
			await ownDoc.exitFullscreen().catch(() => {});
			return;
		}
		if (isFallbackFullscreen()) {
			exitFallback();
			return;
		}
		if (ownDoc.fullscreenElement) await ownDoc.exitFullscreen().catch(() => {});
		if (container.requestFullscreen) {
			try {
				await container.requestFullscreen();
				return;
			} catch {
				// 某些手机浏览器（尤其 iOS）不允许元素全屏
			}
		}
		enterFallback();
	};
	ownDoc.addEventListener("fullscreenchange", onFullscreenChange);
	ownDoc.addEventListener("keydown", onFallbackKey);

	const tools = mk("div", "gmm-tools");
	const addTool = (text: string, title: string, cls: string, fn: () => void) => {
		const b = document.createElement("button");
		b.type = "button";
		b.textContent = text;
		b.title = title;
		b.className = cls;
		b.addEventListener("click", fn);
		tools.append(b);
		return b;
	};
	addTool("−", "缩小", "gmm-zoom", () => zoomAt(body.clientWidth / 2, body.clientHeight / 2, 1 / 1.2));
	addTool("+", "放大", "gmm-zoom", () => zoomAt(body.clientWidth / 2, body.clientHeight / 2, 1.2));
	addTool("1:1", "原始大小", "gmm-fit", () => {
		userAdjusted = true;
		actualSize();
	});
	addTool("适应", "适应画布", "gmm-fit", () => {
		userAdjusted = false;
		fit();
	});
	splitBtn = addTool("对照", "Markdown 和思维导图分屏", "gmm-fit", () => setSplit(!splitOn));
	fsBtn = addTool("全屏", "全屏显示", "gmm-fit", () => void toggleFullscreen());
	tools.addEventListener("pointerdown", (ev) => ev.stopPropagation());
	body.append(tools);

	draw();
	fit();

	const ro = new ResizeObserver(() => {
		const w = body.clientWidth;
		if (!w || w === lastWidth) return;
		lastWidth = w;
		if (!userAdjusted) fit();
	});
	ro.observe(body);

	return () => {
		ro.disconnect();
		ownDoc.removeEventListener("fullscreenchange", onFullscreenChange);
		ownDoc.removeEventListener("keydown", onFallbackKey);
		if (isFallbackFullscreen()) {
			container.classList.remove("is-fullscreen");
			ownDoc.body.style.overflow = fallbackOverflow;
		}
		if (ownDoc.fullscreenElement === container) void ownDoc.exitFullscreen().catch(() => {});
	};
}
