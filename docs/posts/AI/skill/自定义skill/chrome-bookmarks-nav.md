---
状态: 在用
类型: skill
更新: 2026-12-06
cover: false
date: 2026-12-06
title: "chrome-bookmarks-nav"
---

# chrome-bookmarks-nav（Chrome 书签 → 博客导航）

把 Chrome 书签栏镜像成博客导航：Chrome 是唯一数据源，博客只负责展示。

## 怎么用

在博客仓跑两条命令：

```bash
cd /d E:\GithubProgect\MyRunProject\dumplingandcakeblog
pnpm cli bookmarks --dry-run   # 只预览
pnpm cli bookmarks             # 真跑
```

也可以直接说「同步书签」「更新导航」「把浏览器书签加到导航」。

## 它做什么

- 书签栏的**一级文件夹 = 导航分类**；子文件夹链 = 条目的 tags。
- Chrome 新增 / 改名 / 换文件夹 / 删除，全部照搬到博客。
- 博客里已有的 `description` 和自定义 `icon` 会保留；名称、URL、分类、tags 以 Chrome 为准。
- 散在书签栏上的链接、其他书签、移动端书签不同步。

## 同步后

1. **补描述**：扫 `src/content/导航` 里没有 `description` 或为空的条目，每条写一句 30 字内的中文说明。优先用站点 meta description，拿不到就按站名/域名写，不编功能，不写「官网」「欢迎访问」这类废话。
2. **校验**：再跑一次 `--dry-run` 应为 0 变更；`pnpm build` 通过。
3. **镜像回库**：`src/content/导航` 是副本（2026-12 起不再是 junction），同步完要镜像回 `B:\...\blog\导航`，否则下次 `pnpm sync` 会用库里的旧导航把副本覆盖掉：

```bash
robocopy "E:\GithubProgect\MyRunProject\dumplingandcakeblog\src\content\导航" "B:\Obsidian Vault Collection\Obsidian Vault content\blog\导航" /MIR /NFL /NDL /NJH /NJS /NC /NS
# robocopy 退出码 0-7 都算正常
```

## 和闪念迁移的配合（2026-12-06 起）

每次迁移闪念时顺手同步导航，顺序固定：

```text
写闪念 → pnpm sync → pnpm cli bookmarks → 镜像回库 → pnpm images → 一次 commit + push
```

- 闪念和导航合成**一个 commit**，只 **push 一次**；库仓交给 obsidian-git 自动提交一次，不手动 commit 库仓。
- 自动模式不问人；`--dry-run` 提示删除超过一半、Chrome 数据读不到、或 build 失败时，跳过导航，闪念照常提交，报告里写清楚。

## 安全阀与坑

- **删除超过一半就中止**：说明 Chrome 书签文件可能没同步完或被清空；先确认书签栏完整，别强行跑。
- **账号书签 vs 本机书签**：新版 Chrome 把「账号里的」和「仅本机」分开存成 `AccountBookmarks` 和 `Bookmarks`，脚本两个都读、按 URL 去重。账号书签可能被 Chrome 的同步策略清掉，恢复时优先保住「仅本机」的 `Bookmarks`。
- **同步盘旧副本**：Resilio 等把旧副本放回来，会按 URL 去重后被算作删除；确认是旧版本再让它删。
- **私密链接**：内网 IP、带 token / 账号 ID 的后台地址，推到公开站点前先提醒。
- **不要手改博客导航的名字 / 分类 / tags**：下次同步会被 Chrome 覆盖；要改就在 Chrome 书签管理器里改。

## 相关路径

- Skill：`C:\Users\你的用户名\.claude\skills\chrome-bookmarks-nav\`
- 脚本：`E:\GithubProgect\MyRunProject\dumplingandcakeblog\scripts\同步书签\index.js`
- 命令：`pnpm cli bookmarks [--dry-run]`
- 导航（库源）：`B:\Obsidian Vault Collection\Obsidian Vault content\blog\导航\`
- 导航（博客副本）：`E:\GithubProgect\MyRunProject\dumplingandcakeblog\src\content\导航\`
- Chrome 数据：`%LOCALAPPDATA%\Google\Chrome\User Data\Default\AccountBookmarks` + `Bookmarks`
