# Agent Note: 只放内容的简历站

Status: implemented

## Problem

站点只有两张页面和一份数据，却背着一套应用级的架子：自造快捷键（命令表、按键匹配、`?` 清单、悬停提示）、shadcn-vue 和 reka-ui 组件、懒加载路由、手写的剪贴板降级和复制状态、主题 composable，以及简历数据和线上版补充两份按公司名拼接的数据（拼不上就显示「待补充」）。页面上还有指标卡、结束语、栏目副标题、「关键词」「项目背景」这类小标签，在替正文解释正文。

样式分成工具界面和简历纸面两张表、两套颜色，各引一遍 Tailwind；明暗靠 `index.html` 的内联脚本往 `<html>` 写 `data-theme` 和 `.dark`；字体走 Google Fonts，每次访问多一串第三方请求。规划文档写的是组件名和文件名，同一条规矩散在五份文档里，A4 那页有简历、纸面、sheet、paper 四个叫法。

读者要多读字；改内容的人要同时改两份数据；改一个颜色要想起两个文件；Agent 要读懂命令表、组件库和一份描述现有实现的规划才能动一个按钮，能力一般的模型照着规划只会在原结构上修补。

## Decision

- **一份内容，三个出口。** `content/resume.ts` 是唯一内容，类型在 `content/types.ts`。公司自带线上版的 `online.content` / `online.result`，类型上必填；项目用 `show: 'full' | 'brief' | 'online-only'` 决定在简历上怎么出现；数组顺序就是页面顺序。`src/online.ts` 生成线上版栏目，`src/markdown.ts` 生成 Markdown，`src/text.ts` 是三个出口共用的正文标记解析。
- **给 Agent 一个能直接读的文件。** 构建时 `vite.config.ts` 的插件用 `runnerImport` 执行 `src/markdown.ts`，写出 `dist/resume.md`；`index.html` 用 `<link rel="alternate" type="text/markdown">` 和 `<noscript>` 指向它。工具条「复制 Markdown」复制同一份文字。
- **一套颜色和字号。** 简历页和线上版共用 `src/style.css` 里同一组角色令牌（`page`、`surface`、`hover`、`selected`、`line`、`ink`、`ink-soft`、`ink-faint`、`primary`、`primary-soft`、`brand`）和六档命名字号；栏目标题和条目头是两页共用的 `base-section.vue`、`base-entry.vue`。`@theme inline` 把类名指到变量上，组件只写角色类名。
- **明暗只靠 CSS。** `:root` 声明 `color-scheme: light dark`，深色令牌放在 `@media screen and (prefers-color-scheme: dark)` 里，没有脚本。打印拿不到深色令牌；`@media print` 只列和浅色不同的令牌，靠源码顺序覆盖，不用 `!important`。
- **系统字体。** `--font-sans` 是 `system-ui`，中文落到 PingFang SC、Microsoft YaHei、Noto Sans CJK SC；`--font-mono` 从 `ui-monospace` 起。页面只请求本站的 JS、CSS 和头像。
- **键盘只用浏览器自带的。** 工具条在 DOM 最前面，Tab / Enter 走完全部操作；没有命令表、快捷键和弹层。
- **不用组件库。** 全站只有链接、幽灵按钮和图标按钮，直接写 Tailwind 类。组件按 Vue 风格指南命名（`the-dock.vue`、`base-*.vue`），统一从 `src/components/index.ts` 导出。
- **复制用 VueUse。** 每个按钮各自调用 `useClipboard({ legacy: true, copiedDuring: 1600 })`，成功换成勾，读屏念「已复制」。
- **两张页面直接打包。** 路由在 `src/main.ts`，不懒加载；`document.title` 来自路由的 `meta.title`；栏目锚点、切页回顶、后退回原位都在 `scrollBehavior` 里。
- **文档只写目标和地图。** `AGENTS.md` 写「改什么去哪」、名字表、规矩和不做；`DESIGN.md` 只写视觉。没有描述现有实现的规划文档。

## Alternatives considered

**保留快捷键，只删提示文字。** `G R`、`J`/`K`/`C` 不提示就没人知道；要提示就得有清单和悬停提示，又回到页面上的说明文字。Tab / Enter 的按键次数相当，读屏原生支持，不用学。

**保留 shadcn-vue。** 它带来 reka-ui、class-variance-authority、clsx、tailwind-merge 和一个 skill，而页面只用到三种按钮样式。删掉后首屏 JS gzip 从 62.7 KB 降到 46.3 KB。

**继续手写剪贴板降级。** 手写版能报告失败、在原地说「复制失败」并选中正文；VueUse 版不报告失败。两条路（Clipboard API 和 `execCommand`）都失败的浏览器极少，正文就在按钮旁边，换掉一个自维护的模块和它的测试更划算。

**线上版数据单独一份。** 招聘平台的字段确实和简历不同，但按公司名拼接让改名变成两处改动，拼不上时只能显示占位字。把 `online` 并进公司对象，类型保证每家公司都有。

**运行时请求 Markdown，或者不出 Markdown 文件。** 运行时生成需要 JS，Agent 抓到的是空壳；不出文件则 Agent 只能解析 HTML。构建时写静态文件最简单。

**简历页保留自己的一套颜色（`--sheet-*`）。** 能看出「纸面是例外、工具界面是常规」这层区别，但两套令牌让改色要在两组里各找一次，状态色、popover 这类从没用上的令牌也跟着留下，两页看起来不像同一个产品。合成一套后令牌从 62 个降到 27 个（含深色和打印），A4 的特殊处理只剩排版和打印规则。

**用 `light-dark()` 把浅深写在同一行。** 一个令牌一行更好维护，但不认识 `light-dark()` 的浏览器会让整条声明作废：令牌没有值，页面没有颜色。简历要给各种设备上的招聘方看，包括内置浏览器，两段令牌更稳，也和 DESIGN.md 里浅色、深色分开的写法对得上。

**留着明暗脚本，只当回退。** 脚本只为 `data-theme` 和 `.dark` 服务；这两个标记去掉以后它没有剩余用途，留下只是让首帧多一段内联脚本。

**自托管 IBM Plex Sans 和 Noto Sans SC。** 能去掉第三方请求，但字体切片要进仓库、随部署发布，字库更新和子集都要自己维护；一页简历用系统中文字体已经足够清楚。

**保留规划文档，只删实现细节。** 「做什么 / 验收 / 不做」能约束功能，但它和 AGENTS.md、DESIGN.md 在规矩上反复重叠，而且每次改需求都要先改它；把不做和规矩并进 AGENTS.md、视觉并进 DESIGN.md 后，每件事只有一个地方要读要改。

## Consequences

- 首屏 JS 46.1 KB、CSS 4.6 KB（gzip），预算 JS 54 KB、CSS 8 KB；不再请求 `fonts.googleapis.com`，连不上外网的环境也一样快。
- 失去自造快捷键和复制失败提示；有人要求时，先看浏览器自带的能不能做到。
- 项目只能整体决定在简历上的形态（三种之一），不能逐条挑选要点。
- 简历页的颜色从冷灰改成和线上版一样的中性灰，技术词不再单独配色，只靠等宽字体区分；简历纸去掉投影，改用 1px 线。
- 各平台字体不同：苹方、微软雅黑、Noto Sans CJK 的字形和字宽各异，A4 下的换行可能略有差别；也失去等宽字体在各平台一致的字形。
- 明暗完全跟系统，没有办法在页面里单独覆盖；这和「不加设置项」一致。

## Verification

`pnpm run check`（类型检查、构建、首屏体积）；`pnpm run lint:design`；构建后 `dist/resume.md` 存在且项目按 `show` 过滤；`pnpm preview` 里切系统明暗（页面不重载就跟着变）、看打印预览（白纸深字、工具条隐藏）、Network 面板里只有本站的请求；用 Tab / Enter 走一遍。
