# Agent Note: 只放内容的简历站

Status: implemented

## Problem

站点只有两张页面和一份数据，却背着一套应用级的架子：自造快捷键（命令表、按键匹配、`?` 清单、悬停提示）、shadcn-vue 和 reka-ui 组件、懒加载路由、手写的剪贴板降级和复制状态、主题 composable，以及简历数据和线上版补充两份按公司名拼接的数据（拼不上就显示「待补充」）。页面上还有指标卡、结束语、栏目副标题、「关键词」「项目背景」这类小标签，在替正文解释正文。

读者要多读字；改内容的人要同时改两份数据、记住项目的 `featured` / `archived` 组合；Agent 要读懂命令表和组件库才能动一个按钮，而且站点没有它能直接读的文本。

## Decision

- **一份数据，三个出口。** `src/resume/data.ts` 是唯一数据，类型在 `types.ts`。公司自带线上版的 `online.content` / `online.result`，类型上必填；项目用 `paper: 'full' | 'brief' | 'none'` 决定纸面上的出现方式；数组顺序就是页面顺序，不排序。`online.ts` 生成线上版的分段，`markdown.ts` 生成 Markdown。
- **给 Agent 一个能直接读的文件。** 构建时 `vite.config.ts` 的插件用 `runnerImport` 执行 `markdown.ts`，写出 `dist/resume.md`；`index.html` 用 `<link rel="alternate" type="text/markdown">` 和 `<noscript>` 指向它。工具条「复制 Markdown」复制同一份文字。
- **键盘只用浏览器自带的。** 工具条在 DOM 最前面，Tab / Enter 走完全部操作；没有命令表、快捷键和弹层。
- **不用组件库。** 全站只有链接、幽灵按钮和图标按钮，直接写 Tailwind 类。
- **复制用 VueUse。** 每个按钮各自调用 `useClipboard({ legacy: true, copiedDuring: 1600 })`，成功换成勾，读屏念「已复制」。
- **两张页面直接打包。** 路由不懒加载；`document.title` 来自路由的 `meta.title`；栏目锚点、切页回顶、后退回原位都在导出的 `scrollBehavior` 里。
- **明暗只跟系统。** 没有主题开关；机制见 [一张样式表、系统字体、纯 CSS 明暗](2026-12-03-one-stylesheet-system-fonts.md)。

## Alternatives considered

**保留快捷键，只删提示文字。** `G R`、`J`/`K`/`C` 不提示就没人知道；要提示就得有清单和悬停提示，又回到页面上的说明文字。Tab / Enter 的按键次数相当，读屏原生支持，不用学。

**保留 shadcn-vue。** 它带来 reka-ui、class-variance-authority、clsx、tailwind-merge 和一个 skill，而页面只用到三种按钮样式。删掉后首屏 JS gzip 从 62.7 KB 降到 46.3 KB。

**继续手写剪贴板降级。** 手写版能报告失败、在原地说「复制失败」并选中正文；VueUse 版不报告失败。两条路（Clipboard API 和 `execCommand`）都失败的浏览器极少，正文就在按钮旁边，换掉一个自维护的模块和它的测试更划算。

**线上版数据单独一份。** 招聘平台的字段确实和纸面不同，但按公司名拼接让改名变成两处改动，拼不上时只能显示占位字。把 `online` 并进公司对象，类型保证每家公司都有。

**运行时请求 Markdown，或者不出 Markdown 文件。** 运行时生成需要 JS，Agent 抓到的是空壳；不出文件则 Agent 只能解析 HTML。构建时写静态文件最简单。

## Consequences

- 首屏体积预算收紧为 JS 54 KB、CSS 8 KB（gzip），实测 46.4 KB / 5.3 KB；可交互元素从 17 个降到 9 个（简历页）。
- 失去自造快捷键和复制失败提示；有人要求时，先看浏览器自带的能不能做到。
- 项目只能整体决定纸面形态（三种之一），不能逐条挑选要点。
## Verification

`pnpm build`；`pnpm run budget`；`pnpm build` 后 `dist/resume.md` 存在；`pnpm dev` 里用 Tab / Enter 走一遍。
