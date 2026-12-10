// 站点不需要插件里的界面文案（只用到解析/排版），保留一个空实现让原源码能直接跑。
export function t(key: string, _opts?: Record<string, unknown>): string {
	return key;
}
