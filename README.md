# 陈泽辉的简历

一份数据驱动、打印优先的中文技术简历。工具界面照 Linear 的手感：中性灰阶、键盘能走完全部操作、没有设置项；品牌青 `#1db3b5`（Boss 直聘同款）只给标志和纸面分隔线，字用深一档的 `#087a7c`；字体用系统字体，不加载网页字体，也没有第三方请求。

功能、验收和「不做」：[`docs/规划.md`](./docs/规划.md)。接手改代码先读 [`AGENTS.md`](./AGENTS.md)。

## 品牌

设计规范：[`DESIGN.md`](./DESIGN.md)。预览页：[`brand/preview.html`](./brand/preview.html)（可本地直接打开，或加 `?theme=dark` 看暗色）。

资产：

- [`brand/mark.svg`](./brand/mark.svg) — mark「一页简历打勾」
- [`brand/mark-loading.svg`](./brand/mark-loading.svg) — 启动画面用的会动的 mark
- [`brand/logo.svg`](./brand/logo.svg) / [`brand/logo-dark.svg`](./brand/logo-dark.svg) — mark + 字标「陈泽辉」，浅色底 / 深色底
- [`public/favicon.svg`](./public/favicon.svg) — mark 的副本

工具界面和简历纸面的颜色、字体、打印都在 `src/styles.css` 一个文件里，明暗只靠 CSS。识别核改动需同步品牌包和这个文件。

## 技术栈

- [Vue 3](https://vuejs.org/) + `<script setup>`
- [Vite](https://vitejs.dev/) 构建
- [TypeScript](https://www.typescriptlang.org/) 类型化内容
- [Tailwind CSS v4](https://tailwindcss.com/)（`@tailwindcss/vite`，CSS-first `@theme` 配置）
- [VueUse](https://vueuse.org/) 复制到剪贴板
- [@lucide/vue](https://lucide.dev/) 图标组件

## 本地开发

需要 [Node.js](https://nodejs.org/) `^20.19.0 || >=22.12.0` 与 [pnpm](https://pnpm.io/) `>=10`（版本见 `package.json` 的 `packageManager` 字段）。

```bash
pnpm install
pnpm dev         # 本地开发
pnpm build       # 生产构建，产物在 dist/
pnpm run budget  # 构建后查首屏体积预算
pnpm preview     # 预览构建产物
```

## 维护内容

简历：`/#/`；线上版：`/#/online`；Markdown：`/resume/resume.md`（构建时生成）

工具条（桌面停靠右下角，移动端通栏）在「简历 / 线上版」之间切换、把整份简历复制为 Markdown；明暗跟系统走。线上版用于复制 BOSS 直聘等平台所需的分段文案。键盘用 Tab / Enter。栏目可以直接链接，例如 `/#/#projects`。

全部内容在 `src/resume/data.ts`，字段见 `src/resume/types.ts`。数组的顺序就是页面上的顺序。

- 行内 `` `vue3` `` 渲染为技术标签，`**x**` 加粗，`==x==` 是重点数字。
- 工作年限由 `careerStart` 自动计算。
- 项目的 `paper` 决定纸面上怎么出现：`full` 写背景、做法、结果、收获四条，`brief` 只写一行结果，`none` 只在线上版和 Markdown 里。
- 公司的 `keywords` 在纸面是经历末尾的一行，线上版复制成「拥有技能」；`online.content` / `online.result` 是线上版的「工作内容」「工作业绩」。只写真实用过、面试讲得出来的。

## 目录结构

```
.
├─ AGENTS.md              # 接手须知：规矩、改需求的流程、命令
├─ DESIGN.md              # 设计规范
├─ docs/规划.md           # 功能、验收、不做、技术方案、检查
├─ brand/                 # mark.svg · mark-loading.svg · logo(-dark).svg · preview.html
├─ index.html             # 入口页：启动画面的位置、指向 resume.md 的链接
├─ scripts/               # check-budget.mjs：首屏体积预算
├─ vite.config.ts         # base 为 /resume/；构建时生成 resume.md
├─ public/                # avatar.png、favicon.svg
└─ src/
   ├─ app.vue              # 工具条 + 路由出口
   ├─ router.ts            # 两个页面、栏目滚动、页面标题
   ├─ resume/              # data.ts（唯一数据）及线上版、Markdown 的生成
   ├─ pages/               # 简历页、线上版页
   ├─ components/          # 工具条、复制块、纸面栏目和条目、正文标记
   └─ styles.css           # 唯一的样式表：颜色（浅、深、打印）、字体、纸面排版
```

## 打印

`Ctrl/Cmd + P` 调用浏览器打印。样式已针对 A4 做了分页与防截断处理；打印时自动隐藏工具栏、去除纸张投影，并强制亮色白纸。

## 部署

推送到 `main` 分支后，GitHub Actions 依次跑构建、首屏体积预算，全过才把 `dist/` 发布到 `gh-pages` 分支（Pages Source = 从 `gh-pages` 分支部署）。
如部署到自定义域名或仓库根路径，请相应调整 `vite.config.ts` 中的 `base`。
