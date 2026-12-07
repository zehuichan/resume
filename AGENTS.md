# AGENTS.md

陈泽辉的中文技术简历站。一份内容，三个出口：简历（A4，打印或存 PDF）、线上版（按招聘平台栏目分段复制）、构建时生成的 `resume.md`。Vue 3 + Vite + Tailwind v4 + VueUse，静态部署到 GitHub Pages。

## 改什么去哪

| 要改 | 改这里 |
| --- | --- |
| 简历内容（文字、项目、公司） | `content/resume.ts`；字段说明在 `content/types.ts` |
| 颜色、字号 | `src/style.css` 的令牌，同时改 [DESIGN.md](DESIGN.md) 和 `brand/preview.html` |
| 简历页排版 | `src/pages/resume-page.vue` |
| 线上版的栏目和字段 | `src/online.ts`；页面在 `src/pages/online-page.vue` |
| Markdown | `src/markdown.ts` |
| 正文标记 `==重点==` `` `技术词` `` `**加粗**` | `src/text.ts` |
| 工具条 | `src/components/the-dock.vue` |
| 栏目、条目、复制块的样子 | `src/components/base-*.vue` |
| 路由、页面标题、栏目滚动 | `src/main.ts` |
| 标志、启动动画 | `brand/`，`public/favicon.svg` 跟着改 |

## 名字

一个东西一个名字，代码、文档、提交信息都用它。

| 叫法 | 代码里 | 是什么 |
| --- | --- | --- |
| 简历 | `resume` | A4 那页，`/#/` |
| 线上版 | `online` | 分段复制那页，`/#/online` |
| 工具条 | `TheDock` | 右下角的「简历 / 线上版 / 复制 Markdown」 |
| 栏目 / 条目 | `BaseSection` / `BaseEntry` | 带品牌线的标题 / 标题加角色加时间，两页共用 |
| 复制块 | `BaseCopyBlock` | 线上版的一个字段加复制按钮 |

## 规矩

- 内容只写在 `content/resume.ts`，页面里不另写一份。项目在简历上怎么出现看 `show`：`full`、`brief`、`online-only`。
- 色值只写在 `src/style.css`，页面只用角色类名（`bg-surface`、`text-ink-soft`）；字号只用 `text-name` `text-title` `text-heading` `text-ui` `text-body` `text-meta` 六档。视觉细节见 [DESIGN.md](DESIGN.md)。
- 文件名和目录名用短横线小写。组件命名照 Vue 风格指南：全站只有一个的用 `the-`，通用展示组件用 `base-`；页面放在 `src/pages/`，叫 `xxx-page.vue`。
- 组件只从 `@/components` 引（`import { BaseEntry } from '@/components'`）；新组件在 `src/components/index.ts` 加一行导出。
- 页面上只有标题、字段名、数据和按钮，不写标语、操作说明、次要标签；看不懂就改布局。
- 键盘只用浏览器自带的 Tab / Enter；明暗只跟系统；不弹 `alert` 和确认框。
- 加依赖前跑 `pnpm run check`，看首屏体积预算。
- 不写单元测试，不装 vitest：靠类型和清楚的代码。

## 不做

每条的原因在 [Agent Note](.agents/notes/implemented/simplification/2026-12-03-plain-resume.md)。

- 自造快捷键、命令面板、悬停提示；主题开关等任何设置项
- 组件库（shadcn-vue、reka-ui）、懒加载页面、网页字体和第三方请求
- 复制失败提示、`alert`、引导；站内打印按钮和服务端 PDF（用浏览器 `Ctrl P`）
- 在线编辑、多套模板、按岗位切换内容；单元测试

## 检查

```bash
pnpm install
pnpm dev                # 本地看页面
pnpm run check          # 类型检查 + 构建 + 首屏体积，改代码后必跑
pnpm run lint:design    # 改了 DESIGN.md 后跑，不留新警告
```

改了页面就在 `pnpm dev` 里看一眼：浅色、深色、打印预览；动了按钮或焦点，用纯 Tab / Enter 走一遍。改了 Markdown 看 `dist/resume.md`。

推到 `main` 后 `.github/workflows/deploy.yml` 跑构建和体积预算，全过才发布到 `gh-pages`。提交用 conventional commits（`feat:` `fix:` `refactor:` `docs:` `chore:`），一个提交一件事。
