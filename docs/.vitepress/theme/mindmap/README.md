# 思维导图（gogoga Mind Map）

站点里的脑图渲染复用 [gogoga-mindmap](https://github.com/JackWeiGogoga/gogoga-mindmap) 的解析与排版（MIT，v1.23.0），
文件在 `core/`，只做了两处改动：

- 新增 `core/i18n.ts` 空实现，替代插件的界面文案表。
- 没有引入 Obsidian / CodeMirror 相关代码，只保留纯计算部分。

`index.ts` 负责把 Markdown 代码块（```` ```mindmap ```` / ```` ```gogoga-mindmap ````）换成可拖拽、双指/滚轮缩放、可全屏、可折叠、可和 Markdown 正文分屏对照的脑图；分屏时点节点会滚到左侧对应内容并高亮，中间分隔线可拖动调整两边宽度；
同步脚本 `scripts/sync-notes.mjs` 会把 `mindmap: true` 的笔记和 `![[脑图笔记]]` 嵌入转成这种代码块。
