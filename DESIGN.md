---
version: alpha
name: chenzehui-resume
description: 陈泽辉简历站的设计规范。照 Linear 的调性：中性灰阶加一个青绿，层次靠字号、字重、留白和 1px 线，不靠阴影和装饰。简历页和线上版共用同一套令牌；打印永远白纸深字。
assets:
  mark: ./brand/mark.svg
  mark-loading: ./brand/mark-loading.svg
  logo: ./brand/logo.svg
  logo-dark: ./brand/logo-dark.svg
  preview: ./brand/preview.html
colors:
  # 浅色（src/style.css 的 :root）
  page: '#fafafa'
  surface: '#ffffff'
  hover: '#f0f0f0'
  selected: '#e4e4e4'
  line: '#e5e5e5'
  ink: '#1f1f1f'
  ink-soft: '#444746'
  ink-faint: '#6b6b6b'
  primary: '#087a7c'
  primary-soft: '#d6f1f2'
  brand: '#1db3b5'
  # 深色（只在屏幕上）
  page-dark: '#131314'
  surface-dark: '#1e1f20'
  hover-dark: '#333537'
  selected-dark: '#3a3c3e'
  line-dark: '#444746'
  ink-dark: '#e3e3e3'
  ink-soft-dark: '#c4c7c5'
  ink-faint-dark: '#9e9e9e'
  primary-dark: '#1db3b5'
  primary-soft-dark: '#164344'
  brand-dark: '#1b6062'
  # 打印（压过深色，比浅色深一档）
  print-ink-soft: '#333333'
  print-ink-faint: '#525252'
  print-primary: '#066163'
  print-brand: '#087a7c'
  print-line: '#cccccc'
typography:
  name: { fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif', fontSize: 32px, fontWeight: 700, lineHeight: 1.2 }
  title: { fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif', fontSize: 24px, fontWeight: 600, lineHeight: 1.3 }
  heading: { fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif', fontSize: 16px, fontWeight: 600, lineHeight: 1.4 }
  ui: { fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif', fontSize: 14px, fontWeight: 400, lineHeight: 1.6 }
  body: { fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif', fontSize: 13px, fontWeight: 400, lineHeight: 1.7 }
  meta: { fontFamily: 'system-ui, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif', fontSize: 12px, fontWeight: 400, lineHeight: 1.6 }
  tech: { fontFamily: 'ui-monospace, SF Mono, Menlo, Cascadia Mono, Consolas, monospace', fontSize: 0.84em, fontWeight: 600, lineHeight: 1.4 }
rounded:
  none: 0px
  md: 6px
  xl: 10px
spacing:
  xs: 4px
  md: 16px
  xl: 32px
components:
  page: { backgroundColor: '{colors.page}', textColor: '{colors.ink}', typography: '{typography.ui}' }
  page-dark: { backgroundColor: '{colors.page-dark}', textColor: '{colors.ink-dark}' }
  resume: { backgroundColor: '{colors.surface}', textColor: '{colors.ink-soft}', typography: '{typography.body}', rounded: '{rounded.none}', padding: '{spacing.xl}' }
  resume-dark: { backgroundColor: '{colors.surface-dark}', textColor: '{colors.ink-soft-dark}' }
  section-title: { backgroundColor: '{colors.surface}', textColor: '{colors.ink}', typography: '{typography.heading}' }
  section-rule: { backgroundColor: '{colors.brand}', height: 2px }
  section-rule-dark: { backgroundColor: '{colors.brand-dark}', height: 2px }
  entry-meta: { backgroundColor: '{colors.surface}', textColor: '{colors.ink-faint}', typography: '{typography.meta}' }
  entry-meta-dark: { backgroundColor: '{colors.surface-dark}', textColor: '{colors.ink-faint-dark}' }
  highlight: { backgroundColor: '{colors.surface}', textColor: '{colors.primary}' }
  highlight-dark: { backgroundColor: '{colors.surface-dark}', textColor: '{colors.primary-dark}' }
  tech: { backgroundColor: '{colors.surface}', textColor: '{colors.ink-soft}', typography: '{typography.tech}' }
  copy-block: { backgroundColor: '{colors.surface}', textColor: '{colors.ink}', typography: '{typography.ui}', rounded: '{rounded.xl}', padding: '{spacing.md}' }
  copy-block-focus: { backgroundColor: '{colors.hover}', textColor: '{colors.ink}' }
  copy-block-focus-dark: { backgroundColor: '{colors.hover-dark}', textColor: '{colors.ink-dark}' }
  dock: { backgroundColor: '{colors.surface}', textColor: '{colors.ink-soft}', rounded: '{rounded.xl}', padding: '{spacing.xs}' }
  dock-current: { backgroundColor: '{colors.selected}', textColor: '{colors.ink}', rounded: '{rounded.md}', height: 36px }
  dock-current-dark: { backgroundColor: '{colors.selected-dark}', textColor: '{colors.ink-dark}' }
  divider: { backgroundColor: '{colors.line}', height: 1px }
  divider-dark: { backgroundColor: '{colors.line-dark}', height: 1px }
  text-selection: { backgroundColor: '{colors.primary-soft}', textColor: '{colors.ink}' }
  text-selection-dark: { backgroundColor: '{colors.primary-soft-dark}', textColor: '{colors.ink-dark}' }
  print-resume: { backgroundColor: '#ffffff', textColor: '{colors.print-ink-soft}' }
  print-meta: { backgroundColor: '#ffffff', textColor: '{colors.print-ink-faint}' }
  print-highlight: { backgroundColor: '#ffffff', textColor: '{colors.print-primary}' }
  print-rule: { backgroundColor: '{colors.print-brand}', height: 2px }
  print-line: { backgroundColor: '{colors.print-line}', height: 1px }
  brand-mark: { backgroundColor: '{colors.brand}', rounded: 5px, size: 32px }
---

# 陈泽辉简历 · 设计规范

## Overview

两张页面加一条工具条：简历（A4，打印或存 PDF）和线上版（按招聘平台栏目分段复制）。两页共用同一套颜色、字号和组件，长得像同一个产品。调性照 Linear：中性灰阶，主色青绿只给链接、`==重点==`、聚焦框和文字选区；层次靠字号、字重、留白和 1px 线；不用阴影（工具条除外）、渐变、发光和插画。明暗只跟系统。

品牌：mark「一页简历打勾」（`brand/mark.svg`，倾斜 -6° 的品牌青纸面加两行字和一个勾），启动画面用会动的 `brand/mark-loading.svg`，字标 `brand/logo.svg` / `logo-dark.svg`，`public/favicon.svg` 是 mark 的副本。改图形时这五个一起改。

## Colors

色值只写在 `src/style.css`，组件只用角色类名（`bg-surface`、`text-ink-soft`、`border-brand`）。深色令牌在 `@media screen and (prefers-color-scheme: dark)` 里；打印令牌排在最后，所以深色永远进不了打印。字色对比度按 WCAG 2.x 实算，依次在 `surface` / `page` / `hover` 上，正文要求 ≥ 4.5:1。

| 令牌 | 浅色 | 深色 | 用在哪 | 对比度（浅 · 深） |
| --- | --- | --- | --- | --- |
| `page` | `#fafafa` | `#131314` | 两页的底 | |
| `surface` | `#ffffff` | `#1e1f20` | 简历纸、复制块、工具条 | |
| `hover` | `#f0f0f0` | `#333537` | 按钮悬停、焦点所在的复制块 | |
| `selected` | `#e4e4e4` | `#3a3c3e` | 工具条上的当前页 | |
| `line` | `#e5e5e5` | `#444746` | 边框、分隔线 | |
| `ink` | `#1f1f1f` | `#e3e3e3` | 标题、复制块正文 | 16.5 / 15.8 / 14.5 · 12.9 / 14.5 / 9.6 |
| `ink-soft` | `#444746` | `#c4c7c5` | 简历正文、按钮 | 9.4 / 9.0 / 8.2 · 9.7 / 10.9 / 7.2 |
| `ink-faint` | `#6b6b6b` | `#9e9e9e` | 时间、关键词、字段名 | 5.3 / 5.1 / 4.7 · 6.2 / 6.9 / 4.6 |
| `primary` | `#087a7c` | `#1db3b5` | 链接、`==重点==`、职位、聚焦框 | 5.1 / 4.9 / 4.5 · 6.4 / 7.2 / 4.8 |
| `primary-soft` | `#d6f1f2` | `#164344` | 只给文字选区 | |
| `brand` | `#1db3b5` | `#1b6062` | 只给栏目标题下的 2px 线和 mark | |

品牌青 `#1db3b5` 在白底上只有 2.6:1，浅色里不当字色；深色里它是主色。打印时 `ink-soft`、`ink-faint`、`primary`、`brand`、`line` 各深一档（front matter 的 `print-*`），黑白打印也清楚。

## Typography

- 系统字体，不请求网络字体：西文 `system-ui`，中文落到 PingFang SC、Microsoft YaHei、Noto Sans CJK SC；技术词用系统等宽字体，不另配色。
- 字号六档，在 `style.css` 的 `@theme` 里命名，页面只写这些类名，不写 `text-[Npx]`：

| 类名 | 字号 | 用在哪 |
| --- | --- | --- |
| `text-name` | 32px | 简历上的姓名 |
| `text-title` | 24px | 线上版页标题 |
| `text-heading` | 16px | 栏目标题、职位 |
| `text-ui` | 14px | 条目标题、按钮、复制块正文、个人优势 |
| `text-body` | 13px | 简历正文、条目角色 |
| `text-meta` | 12px | 时间、关键词、联系方式、字段名 |

## Layout

- 间距基数 4px。栏目之间 32px，条目之间 20px。
- 简历：居中，最宽 860px，内边距 `clamp(28px, 5vw, 60px)`；打印时 A4、页边 12mm、条目不拆页、最小 9pt（技术词按 0.84em 会更小，打印时固定 9pt）。
- 线上版：单列，最宽 672px，一个字段一个复制块。
- 工具条：窄屏是底部通栏（左右 12px，控件高 40px），≥ 640px 停在右下角 20px（控件高 36px）。两页底部留 112px，不挡内容。
- 层次靠 `surface` 叠在 `page` 上加 1px `line`，只有工具条用 `shadow-sm`。圆角：按钮 6px，复制块和工具条 10px，简历纸 0。

## Components

- **工具条** `the-dock.vue`：「简历」「线上版」（当前页 `selected` 底）、竖线、「复制 Markdown」。复制后字变「已复制」，1.6 秒复原。打印时隐藏。
- **栏目** `base-section.vue`：`text-heading` 600，下面 2px `brand` 线。两页都用。
- **条目** `base-entry.vue`：左边标题（有链接时 `primary`）和 `ink-soft` 角色，右边 `ink-faint` 时间。两页都用。
- **复制块** `base-copy-block.vue`：`surface` 卡片，顶行字段名和复制图标按钮，下面正文。焦点在按钮上时整块变 `hover`；复制成功图标换成勾，读屏念「已复制」。
- **正文标记** `base-rich-text.vue`：`==重点==` 是 `primary` 加粗，`` `技术词` `` 等宽，`**加重**` 是 `ink` 加粗。
- 按钮只有一种：透明底、`ink-soft` 字、悬停 `hover`。颜色过渡 150ms，聚焦框 2px `primary`、偏移 2px。

## 加载

启动画面是唯一的加载状态：脚本跑起来之前，页面正中 48px 的 `brand/mark-loading.svg`。前 400ms 不画；之后纸面升起转到 -6°、两行字铺开、勾一笔画出，勾每 1.6 秒重画，停下时和 `mark.svg` 一样；时间写在 SVG 里。减少动态效果时到 400ms 直接出现。第一页画好就撤，不淡出。进站后的动效只有颜色过渡。
