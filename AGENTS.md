# AGENTS.md

陈泽辉的中文简历：一页，能看、能打印。Vue 3 + Vite + Tailwind v4，静态部署到 GitHub Pages。

- 内容只写在 `content/resume.ts`，字段说明在 `content/types.ts`；排版在 `src/app.vue`；颜色和字号只写在 `src/style.css`。
- 组件统一从 `src/components/index.ts` 导出和引入，新组件在里面加一行。
- 不加第二页、工具条、设置项、动画、组件库、网页字体和单元测试。
- 不写期望薪资：仓库和站点都是公开的。
- 改完跑 `pnpm build`，在 `pnpm dev` 里看浅色、深色和打印预览。
- 提交用 conventional commits，一个提交一件事。推到 `main` 就会发布。
