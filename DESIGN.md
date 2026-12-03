---
version: alpha
name: chenzehui-resume
description: 陈泽辉简历站的设计规范。工具界面（工具条、线上版）照 Linear 的手感：中性灰阶，主色青绿只给主按钮、链接和聚焦，层次靠底色和 1px 线。A4 简历纸面是例外，保留自己的排版和青绿强调；打印永远是白纸。
assets:
  mark: ./brand/mark.svg
  mark-loading: ./brand/mark-loading.svg
  logo: ./brand/logo.svg
  logo-dark: ./brand/logo-dark.svg
  preview: ./brand/preview.html
colors:
  # 品牌青（Boss 直聘同款）：只给标志和纸面栏目分隔线，不当字色
  brand: '#1db3b5'
  # 工具界面 · 浅色（src/styles.css 的 :root）
  background: '#fafafa'
  muted: '#f5f5f5'
  accent: '#f0f0f0'
  selected: '#e4e4e4'
  border: '#e5e5e5'
  card: '#ffffff'
  foreground: '#1f1f1f'
  muted-foreground: '#444746'
  primary: '#087a7c'
  on-primary: '#ffffff'
  primary-soft: '#d6f1f2'
  link: '#087a7c'
  ok: '#2e7d4f'
  warn: '#946000'
  bad: '#b3261e'
  done: '#5f6b7a'
  ok-soft: '#eef5f1'
  warn-soft: '#f6f2eb'
  bad-soft: '#f9eeed'
  done-soft: '#f2f3f4'
  # 工具界面 · 深色（styles.css 里 prefers-color-scheme: dark 的 :root）
  background-dark: '#131314'
  card-dark: '#1e1f20'
  popover-dark: '#282a2c'
  accent-dark: '#333537'
  selected-dark: '#3a3c3e'
  border-dark: '#444746'
  foreground-dark: '#e3e3e3'
  muted-foreground-dark: '#c4c7c5'
  primary-dark: '#087a7c'
  primary-soft-dark: '#164344'
  link-dark: '#1db3b5'
  ring-dark: '#1db3b5'
  ok-dark: '#6dd58c'
  warn-dark: '#f6c35b'
  bad-dark: '#f2b8b5'
  done-dark: '#a3adba'
  ok-soft-dark: '#29382f'
  warn-soft-dark: '#3c3628'
  bad-soft-dark: '#3c3435'
  done-soft-dark: '#313336'
  # 简历纸面（例外，styles.css 的 --sheet-*）
  sheet-paper: '#ffffff'
  sheet-ink: '#111827'
  sheet-ink-soft: '#5b6472'
  sheet-ink-faint: '#6b7280'
  sheet-accent: '#087a7c'
  sheet-rule: '#1db3b5'
  sheet-tech: '#065254'
  sheet-line: 'rgba(17, 24, 39, 0.1)'
  sheet-paper-dark: '#191c1e'
  sheet-ink-dark: '#e4e7e9'
  sheet-ink-soft-dark: '#b2b9bf'
  sheet-ink-faint-dark: '#858d94'
  sheet-accent-dark: '#1db3b5'
  sheet-rule-dark: '#1b6062'
  sheet-tech-dark: '#d3d8dc'
  # 打印（压过深色，永远白纸）
  print-ink-soft: '#374151'
  print-ink-faint: '#5f6773'
  print-accent: '#066163'
  print-rule: '#087a7c'
  print-tech: '#033c3e'
  print-line: '#ccd2da'

typography:
  ui-title:
    fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif'
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
  ui-body:
    fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  ui-label:
    fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif'
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1
  ui-caption:
    fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif'
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
  sheet-name:
    fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif'
    fontSize: 2.8rem
    fontWeight: 700
    lineHeight: 1.15
  sheet-section:
    fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif'
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1
  sheet-body:
    fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif'
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.7
  sheet-meta:
    fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif'
    fontSize: 11.5px
    fontWeight: 400
    lineHeight: 1.6
  sheet-highlight:
    fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif'
    fontSize: 1em
    fontWeight: 700
    lineHeight: 1.7
  sheet-tech:
    fontFamily: 'ui-monospace, SF Mono, Menlo, Cascadia Mono, Consolas, monospace'
    fontSize: 0.84em
    fontWeight: 600
    lineHeight: 1.4

rounded:
  none: 0px
  sm: 4px
  md: 6px
  xl: 10px
  mark: 5px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  sheet: 60px

components:
  page:
    backgroundColor: '{colors.background}'
    textColor: '{colors.foreground}'
    typography: '{typography.ui-body}'
  page-dark:
    backgroundColor: '{colors.background-dark}'
    textColor: '{colors.foreground-dark}'
  page-secondary-text:
    backgroundColor: '{colors.muted}'
    textColor: '{colors.muted-foreground}'
  page-secondary-text-dark:
    backgroundColor: '{colors.background-dark}'
    textColor: '{colors.muted-foreground-dark}'
  card:
    backgroundColor: '{colors.card}'
    textColor: '{colors.foreground}'
    rounded: '{rounded.xl}'
    padding: '{spacing.md}'
  card-title:
    backgroundColor: '{colors.card}'
    textColor: '{colors.foreground}'
    typography: '{typography.ui-title}'
  card-dark:
    backgroundColor: '{colors.card-dark}'
    textColor: '{colors.foreground-dark}'
  popover-dark:
    backgroundColor: '{colors.popover-dark}'
    textColor: '{colors.foreground-dark}'
  row-hover:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.foreground}'
  row-hover-dark:
    backgroundColor: '{colors.accent-dark}'
    textColor: '{colors.foreground-dark}'
  current-item:
    backgroundColor: '{colors.selected}'
    textColor: '{colors.foreground}'
    typography: '{typography.ui-label}'
    rounded: '{rounded.md}'
  current-item-dark:
    backgroundColor: '{colors.selected-dark}'
    textColor: '{colors.foreground-dark}'
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    typography: '{typography.ui-label}'
    rounded: '{rounded.md}'
    height: 36px
  button-primary-dark:
    backgroundColor: '{colors.primary-dark}'
    textColor: '{colors.on-primary}'
  button-ghost:
    backgroundColor: '{colors.card}'
    textColor: '{colors.muted-foreground}'
    typography: '{typography.ui-label}'
    rounded: '{rounded.md}'
    height: 36px
  link:
    backgroundColor: '{colors.background}'
    textColor: '{colors.link}'
  link-dark:
    backgroundColor: '{colors.background-dark}'
    textColor: '{colors.link-dark}'
  text-selection:
    backgroundColor: '{colors.primary-soft}'
    textColor: '{colors.foreground}'
  text-selection-dark:
    backgroundColor: '{colors.primary-soft-dark}'
    textColor: '{colors.foreground-dark}'
  divider:
    backgroundColor: '{colors.border}'
    height: 1px
  divider-dark:
    backgroundColor: '{colors.border-dark}'
    height: 1px
  focus-ring-dark:
    backgroundColor: '{colors.ring-dark}'
    width: 3px
  badge-ok:
    backgroundColor: '{colors.ok-soft}'
    textColor: '{colors.ok}'
    typography: '{typography.ui-caption}'
    rounded: '{rounded.sm}'
  badge-warn:
    backgroundColor: '{colors.warn-soft}'
    textColor: '{colors.warn}'
  badge-bad:
    backgroundColor: '{colors.bad-soft}'
    textColor: '{colors.bad}'
  badge-done:
    backgroundColor: '{colors.done-soft}'
    textColor: '{colors.done}'
  badge-ok-dark:
    backgroundColor: '{colors.ok-soft-dark}'
    textColor: '{colors.ok-dark}'
  badge-warn-dark:
    backgroundColor: '{colors.warn-soft-dark}'
    textColor: '{colors.warn-dark}'
  badge-bad-dark:
    backgroundColor: '{colors.bad-soft-dark}'
    textColor: '{colors.bad-dark}'
  badge-done-dark:
    backgroundColor: '{colors.done-soft-dark}'
    textColor: '{colors.done-dark}'
  app-dock:
    backgroundColor: '{colors.card}'
    textColor: '{colors.foreground}'
    rounded: '{rounded.xl}'
    padding: '{spacing.xxs}'
  copy-field:
    backgroundColor: '{colors.card}'
    textColor: '{colors.foreground}'
    typography: '{typography.ui-body}'
    rounded: '{rounded.xl}'
    padding: '{spacing.md}'
  copy-field-active:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.foreground}'
  resume-sheet:
    backgroundColor: '{colors.sheet-paper}'
    textColor: '{colors.sheet-ink}'
    typography: '{typography.sheet-body}'
    rounded: '{rounded.none}'
    padding: '{spacing.sheet}'
  sheet-name:
    backgroundColor: '{colors.sheet-paper}'
    textColor: '{colors.sheet-ink}'
    typography: '{typography.sheet-name}'
  sheet-section-header:
    backgroundColor: '{colors.sheet-paper}'
    textColor: '{colors.sheet-ink}'
    typography: '{typography.sheet-section}'
  sheet-rule:
    backgroundColor: '{colors.sheet-rule}'
    height: 2px
  sheet-line:
    backgroundColor: '{colors.sheet-line}'
    height: 1px
  sheet-secondary:
    backgroundColor: '{colors.sheet-paper}'
    textColor: '{colors.sheet-ink-soft}'
  sheet-meta:
    backgroundColor: '{colors.sheet-paper}'
    textColor: '{colors.sheet-ink-faint}'
    typography: '{typography.sheet-meta}'
  sheet-highlight:
    backgroundColor: '{colors.sheet-paper}'
    textColor: '{colors.sheet-accent}'
    typography: '{typography.sheet-highlight}'
  sheet-tech:
    backgroundColor: '{colors.sheet-paper}'
    textColor: '{colors.sheet-tech}'
    typography: '{typography.sheet-tech}'
  resume-sheet-dark:
    backgroundColor: '{colors.sheet-paper-dark}'
    textColor: '{colors.sheet-ink-dark}'
  sheet-secondary-dark:
    backgroundColor: '{colors.sheet-paper-dark}'
    textColor: '{colors.sheet-ink-soft-dark}'
  sheet-meta-dark:
    backgroundColor: '{colors.sheet-paper-dark}'
    textColor: '{colors.sheet-ink-faint-dark}'
  sheet-highlight-dark:
    backgroundColor: '{colors.sheet-paper-dark}'
    textColor: '{colors.sheet-accent-dark}'
  sheet-tech-dark:
    backgroundColor: '{colors.sheet-paper-dark}'
    textColor: '{colors.sheet-tech-dark}'
  sheet-rule-dark:
    backgroundColor: '{colors.sheet-rule-dark}'
    height: 2px
  print-secondary:
    backgroundColor: '{colors.sheet-paper}'
    textColor: '{colors.print-ink-soft}'
  print-meta:
    backgroundColor: '{colors.sheet-paper}'
    textColor: '{colors.print-ink-faint}'
  print-highlight:
    backgroundColor: '{colors.sheet-paper}'
    textColor: '{colors.print-accent}'
  print-tech:
    backgroundColor: '{colors.sheet-paper}'
    textColor: '{colors.print-tech}'
  print-line:
    backgroundColor: '{colors.print-line}'
    height: 1px
  print-rule:
    backgroundColor: '{colors.print-rule}'
    height: 2px
  brand-mark:
    backgroundColor: '{colors.brand}'
    rounded: '{rounded.mark}'
    size: 32px
---

# 陈泽辉简历 · 设计规范

## Overview

一份给招聘方看的中文技术简历，两张页面加一条工具条：

- **简历**（`/#/`）：A4 纸面，打印或存 PDF 投递。纸面是**例外**，保留自己的排版、字号和青绿强调，下面工具界面的规矩不管它（见 [规划](docs/规划.md) 的「基调」）。
- **线上版**（`/#/online`）：按招聘平台的栏目分段复制。
- **工具条**：两页切换、复制 Markdown。

工具界面照 Linear 的手感：中性灰阶，主色青绿 `{colors.primary}` 只给主按钮、链接、聚焦和文字选区；层次靠底色和 1px 线，不靠阴影；没有设置项，明暗跟系统走；键盘用 Tab / Enter 走完全部操作。

品牌识别：

- **mark「一页简历打勾」**（`brand/mark.svg`）：一张倾斜 -6° 的品牌青纸面，上面两行字和一个勾。浏览器标签页图标 `public/favicon.svg` 是它的副本。
- **启动画面的标志**（`brand/mark-loading.svg`）：会动的 mark，停下时和 `mark.svg` 一模一样，见「速度和加载」。
- **字标**：mark 加「陈泽辉」（600，字距 0），`brand/logo.svg` 放浅色底，`brand/logo-dark.svg` 放深色底。

品牌青 `{colors.brand}` 是 Boss 直聘同款，和 Forme 天青蓝 `#0b57d0`、Tenon 钴蓝 `#2647e0` 的色相分开。它在白底上只有 2.6:1，只给标志和纸面栏目分隔线这种不承载文字的地方；字、链接和聚焦框用同色相深一档的 `{colors.primary}`。改图形时 mark、启动画面、favicon 和两版字标一起改。

## Colors

先定角色再定色值。色值只写在 `src/styles.css` 里（工具界面、纸面和打印都在这一个文件），组件和页面只用角色类名（`bg-selected`、`text-muted-foreground`、`text-sheet-ink`）。明暗只靠 CSS：`styles.css` 在 `prefers-color-scheme: dark` 里换令牌，没有脚本；打印令牌排在最后，压过深色。对比度按 WCAG 2.x 算，正文要求 ≥ 4.5:1，聚焦框等非文字元素 ≥ 3:1。

### 工具界面

| 角色 | 令牌 | 浅色 | 深色 | 用在哪 |
| --- | --- | --- | --- | --- |
| 页面底 | `background` | `#fafafa` | `#131314` | 两页的页面底、未选中的复制块 |
| 次要底 | `muted` | `#f5f5f5` | `#1e1f20` | 次要区块 |
| 悬停、键盘停留 | `accent` | `#f0f0f0` | `#333537` | 幽灵按钮悬停、线上版 J/K 停着的复制块 |
| 当前项 | `selected` | `#e4e4e4` 配 `#1f1f1f` | `#3a3c3e` 配 `#e3e3e3` | 工具条上「当前在哪一页」 |
| 线 | `border` | `#e5e5e5` | `#444746` | 卡片边框、分隔线、按键框 |
| 卡片 | `card` / `popover` | `#ffffff` | `#1e1f20` / `#282a2c` | 卡片、工具条、提示、快捷键清单 |
| 正文 / 次要字 | `foreground` / `muted-foreground` | `#1f1f1f` / `#444746` | `#e3e3e3` / `#c4c7c5` | |
| 主色 | `primary` | `#087a7c` | `#087a7c` | 主按钮底、聚焦框（`ring`，深色 `#1db3b5`） |
| 链接字 | `link` | `#087a7c` | `#1db3b5` | 链接；深色主色当字只有 3.6:1，改用品牌青 |
| 浅主色 | `primary-soft` | `#d6f1f2` | `#164344` | 只给文字选区 |
| 状态四色 | `ok` `warn` `bad` `done` 和 `*-soft` | 绿黄红灰 | 同 | 只表示状态，例如「复制失败」用 `bad` |

- 灰阶四档逐档变深：页面底 → 次要底 → 悬停 → 当前项。深色里当前项 `#3a3c3e` 比悬停 `#333537` 深一档，两者同时出现分得开。
- 当前项用墨色灰底，不用主色。一页最多一个主色按钮；现在两页都没有，工具条上全是幽灵按钮。

对比度（实算）：

| 前景 | 背景 | 比值 |
| --- | --- | --- |
| 主色字 `#087a7c` | 白 `#ffffff` / 页面底 `#fafafa` / 次要底 `#f5f5f5` / 悬停 `#f0f0f0` | 5.14 / 4.92 / 4.72 / 4.51 |
| 白字 | 主色 `#087a7c`（深浅同值） | 5.14 |
| 正文 `#1f1f1f` / 深色正文 `#e3e3e3` | 选区 `#d6f1f2` / `#164344` | 13.91 / 8.52 |
| 正文 `#1f1f1f` | `#fafafa` / `#ffffff` / `#e4e4e4` | 15.79 / 16.48 / 12.96 |
| 次要字 `#444746` | `#fafafa` / `#ffffff` / `#f0f0f0` / `#e4e4e4` | 9.00 / 9.39 / 8.24 / 7.39 |
| 深色正文 `#e3e3e3` | `#131314` / `#1e1f20` / `#282a2c` / `#3a3c3e` | 14.47 / 12.86 / 11.22 / 8.63 |
| 深色次要字 `#c4c7c5` | `#131314` / `#1e1f20` / `#333537` | 10.90 / 9.69 / 7.23 |
| 深色链接 `#1db3b5` | `#131314` / `#1e1f20` / `#282a2c` / `#333537` | 7.22 / 6.42 / 5.60 / 4.79 |
| 状态字（浅） `ok` `warn` `bad` `done` | 各自的 `*-soft` | 4.56 / 4.79 / 5.75 / 4.88 |
| 状态字（深） | 各自的 `*-soft` | 6.79 / 7.36 / 7.09 / 5.58 |

### 简历纸面（例外）

纸面保留青绿强调：姓名下的职位、指标数字、`==高亮==` 是 `{colors.sheet-accent}`，技术词用 Mono 和 `{colors.sheet-tech}`；栏目标题下 2px 的分隔线直接用品牌青 `{colors.sheet-rule}`，它不承载文字。深色里强调换成品牌青 `{colors.sheet-accent-dark}`，分隔线降到 `{colors.sheet-rule-dark}`，技术词回到正文色，避免满屏青色。纸面外的页面底跟工具界面同一个 `background`。

| 前景 | 背景 | 比值 |
| --- | --- | --- |
| 强调 `#087a7c` / 技术词 `#065254` / 次要字 `#5b6472` / 小字 `#6b7280` | 纸 `#ffffff` | 5.14 / 8.96 / 5.98 / 4.83 |
| 深色强调 `#1db3b5` / 次要字 `#b2b9bf` / 小字 `#858d94` | 深色纸 `#191c1e` | 6.66 / 8.63 / 5.08 |

### 打印

打印压过深色主题，永远白纸深字：强调 `{colors.print-accent}`，技术词 `{colors.print-tech}`，栏目分隔线加深到 `{colors.print-rule}`，细线 `{colors.print-line}`，小字 `{colors.print-ink-faint}`，最小字号 9pt，黑白打印也读得清。

## Typography

- 字体：系统字体，不加载网页字体。西文走 `system-ui`，中文按平台落到 PingFang SC（苹果）、Microsoft YaHei（Windows）、Noto Sans CJK SC（Android、Linux）；代码、技术词用系统等宽字体（`ui-monospace`、SF Mono / Menlo、Cascadia Mono / Consolas）。各平台字形不同，纸面的换行可能略有差别。
- 工具界面字号只有四档：12（字段名、条目副行）、14（正文、按钮、条目标题）、16（栏目标题）、24（页面标题）。不为单个元素发明新档。
- 纸面字号写在 `resume-page.vue` 和 `sheet-*.vue` 里，按 A4 排版定（姓名 32px、职位和栏目 16px、个人优势和条目标题 14px、正文 13px、小字 12px），不受上面四档约束。
- 中文正文行高不低于 1.5；字标和标题不用全大写宽字距。

## Layout

- 间距基数 4px：4 / 8 / 12 / 16 / 24 / 32；纸面内边距 `clamp(28px, 5vw, 60px)`。
- 简历：居中的 A4 纸面，最宽 860px。线上版：单列，最宽 672px，一个字段一个复制块。
- 工具条：`< 640px` 是底部通栏（左右 12px），两页切换平分宽度，控件高 40px；`≥ 640px` 停靠右下角 20px，控件高 36px。两页底部都留 112px，末尾内容不被挡住。
- 窄屏先折叠列，再缩字号。

## Elevation

- 层次靠底色和 1px `border`：页面底 `#fafafa` 上放白卡片，卡片不加阴影。
- 阴影只给浮在内容上面的东西，全站只有工具条（`shadow-sm`）。
- 纸面的投影是纸面例外的一部分，打印时去掉。
- 不用渐变、发光、插画。

## Shapes

| 档 | 值 | 给谁 |
| --- | --- | --- |
| `sm` | 4px | 徽标、行内代码 |
| `md` | 6px | 按钮 |
| `xl` | 10px | 复制块、工具条 |

纸面圆角 0；mark 是 32 格里的纸面，`rx=5`、倾斜 -6°，只属于品牌资产。

## Components

- **工具条**（`app-dock.vue`）：全站唯一的浮层，在 DOM 最前面，Tab 第一下就到。依次是「简历」「线上版」（当前页 `selected` 灰底）→ 竖线 →「复制 Markdown」。复制后按钮字变「已复制」，1.6 秒后复原。打印时隐藏，打印交给浏览器 `Ctrl P`。
- **复制块**（`copy-field.vue`）：白卡片，顶行是字段名和右上角的复制图标按钮，下面是正文。按钮的读屏名是「复制」加字段名；键盘停在按钮上时整块底变 `accent`。复制成功图标换成勾，读屏念「已复制」，1.6 秒后复原。
- **按钮**：工具界面只用幽灵按钮（透明底、次要字、悬停 `accent`）；颜色过渡 150ms，没有阴影。
- **徽标**：4px 圆角；状态徽标用状态色字配 `*-soft` 底。

## 键盘

只用浏览器自带的：Tab / Shift Tab 移动，Enter 按下。聚焦框是 2px `ring` 描边，偏移 2px。不自造快捷键，原因见 [规划](docs/规划.md) 的「不做」。

## 速度和加载

- 预算看首屏传输体积（gzip）：首屏 JS ≤ 54 KB，CSS ≤ 8 KB，算 `index.html` 引用的文件（没有懒加载的页面）。`pnpm run budget` 检查，部署流水线在构建后跑，超了不发布。
- 全站是静态页，没有接口请求，没有骨架和转圈。复制是本地操作，按钮上直接给结果。
- **启动画面**是唯一的加载状态（规划 F5）：脚本还没跑起来时，页面正中放 48px 的 `brand/mark-loading.svg`。前 400ms 什么都不画；之后纸面淡入（100ms），同时从下面升起、从 85% 放大到原大（250ms）；从竖直转到 -6°（250ms，ease-in-out）；两行字从左往右铺开（各 200ms，错开 50ms）；勾一笔画出（250ms）；之后勾每 1.6 秒擦掉重画。时间都写在 SVG 里，页面不另计时。第一页画出来时直接撤掉，不淡出。减少动态效果时到 400ms 直接出现。
- 没有第三方请求：页面只请求本站的 JS、CSS 和头像；字体用系统字体，连不上外网的环境也一样快。
- 进站以后的动效只有颜色过渡（150ms）；`prefers-reduced-motion` 下纸面的动效关掉。

## 文案

- 页面上的字只有标题、字段名、数据和按钮。不写副标题、标语、计数和「点这里复制」之类的说明；看不懂就改布局，不加字。
- 一个东西一个名字：「简历」（纸面页）、「线上版」（分段复制页）、「复制 Markdown」。

## Do's and Don'ts

- Do：工具界面的色值只走令牌；改颜色同时改 `src/styles.css` 和 `brand/preview.html`，改完跑 `pnpm --package=@google/design.md@0.4.0 dlx designmd lint DESIGN.md`。
- Do：要加交互，先看 Tab / Enter 和浏览器自带的能不能做到。
- Do：改 `brand/mark.svg` 的图形时，同时改 `mark-loading.svg`、`logo.svg`、`logo-dark.svg` 和 `public/favicon.svg`。
- Do：打印路径每次都看一眼：白纸、深字、工具条隐藏。
- Don't：当前项用主色；一页放两个主色按钮；拿品牌青 `#1db3b5` 当浅底上的字色。
- Don't：给卡片加阴影，用渐变、发光或插画制造层次。
- Don't：加主题开关之类的设置项；明暗只跟系统。
- Don't：在页面里写操作说明或弹 `alert`；失败就在原地说。
- Don't：让深色主题漏进打印。
