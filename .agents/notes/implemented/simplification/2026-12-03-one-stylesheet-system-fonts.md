# Agent Note: 一张样式表、系统字体、纯 CSS 明暗

Status: implemented

## Problem

站点的样式分在两张表里：工具界面一张，简历纸面一张，各自引一遍 Tailwind，基础样式和工具类各生成一份。明暗靠 `index.html` 里的内联脚本往 `<html>` 写 `data-theme`、`.dark` 和 `data-resume`，两张表再按这些标记取色。字体走 Google Fonts：每次访问都要请求 `fonts.googleapis.com`，Noto Sans SC 被切成上百个字体切片；为了连不上 Google 的网络不白屏，还要把样式表按 `media="print"` 加载、`onload` 里再换成 `all`。

改一个颜色要想起两个文件；明暗的行为要同时读脚本和样式才看得懂；字体让每次访问多出一串第三方请求，页面的快慢取决于别人的服务器。

## Decision

- **一张样式表。** `src/styles.css` 只引一次 Tailwind。工具界面的颜色按角色命名（`--background`、`--selected`），纸面的颜色带 `--sheet-` 前缀，都是 `:root` 上的变量；`@theme inline` 把类名指到变量上，组件只写角色类名（`bg-card`、`text-sheet-ink`），不写色值。样式表里只留页面用到的规则。
- **明暗只靠 CSS。** `:root` 声明 `color-scheme: light dark`，深色令牌放在 `@media screen and (prefers-color-scheme: dark)` 里。没有脚本，没有 `data-theme` 和 `.dark`；系统切换明暗时页面直接跟着变。
- **深色只在 `screen` 里生效。** 打印拿不到深色令牌，`@media print` 只列和浅色不同的纸面令牌，打印规则靠源码顺序覆盖，不用 `!important`；深色系统下打印线上版也是深字白底。
- **字体用系统字体。** `--font-sans` 是 `system-ui`，中文依次落到 PingFang SC、Microsoft YaHei、Noto Sans CJK SC；`--font-mono` 从 `ui-monospace` 起，经 SF Mono、Menlo、Cascadia Mono 到 Consolas。页面只请求本站的 JS、CSS 和头像。

## Alternatives considered

**用 `light-dark()` 把浅深写在同一行。** 一个令牌一行更好维护，但不认识 `light-dark()` 的浏览器会让整条声明作废：令牌没有值，页面没有颜色。简历要给各种设备上的招聘方看，包括内置浏览器，两段令牌更稳，也和 DESIGN.md 里浅色、深色分开的两张表对得上。

**留着明暗脚本，只当回退。** 脚本只为 `data-theme` 和 `.dark` 服务；这两个标记去掉以后它没有剩余用途，留下只是让首帧多一段内联脚本。

**自托管 IBM Plex Sans 和 Noto Sans SC。** 能去掉第三方请求，但字体切片（或按简历文字做的子集）要进仓库、随部署发布，字库更新和子集都要自己维护；一页简历用系统中文字体已经足够清楚。

**两张样式表各留各的。** 纸面是例外、工具界面是常规，分开能看出这层区别；但两边各生成一份 Tailwind 基础样式，令牌又分在两处。合并后用 `--sheet-` 前缀保留这层区别。

## Consequences

- 首屏 CSS 从 26.9 KB 降到 21.1 KB（gzip 6.2 KB 到 5.4 KB），不再请求 `fonts.googleapis.com` 和字体切片，连不上外网的环境也一样快。
- 各平台字体不同：苹方、微软雅黑、Noto Sans CJK 的字形和字宽各异，Windows 上西文是 Segoe UI。纸面的换行可能略有差别；Windows 上 A4 下纸面从约 3.46 页变成约 3.48 页。
- 失去 IBM Plex 带来的统一外观，也失去等宽字体在各平台一致的字形。
- 明暗完全跟系统，没有脚本介入，也就没有办法在页面里单独覆盖；这和「不加设置项」一致。

## Verification

`pnpm build`、`pnpm run budget`、`pnpm --package=@google/design.md@0.4.0 dlx designmd lint DESIGN.md`；`pnpm preview` 里切系统明暗（页面不重载就跟着变）、看打印预览（白纸深字、工具条隐藏），Network 面板里只有本站的请求。

## Related

[只放内容的简历站](2026-12-03-plain-resume.md)：一份数据、三个出口，以及路由、复制、键盘这些决定；其中「明暗只跟系统」的机制归本笔记。
