# 陈泽辉的简历

一份中文技术简历，三种拿法：

- 简历：<https://zehuichan.github.io/resume/>，A4，`Ctrl/Cmd + P` 打印或存 PDF
- 线上版：<https://zehuichan.github.io/resume/#/online>，按 BOSS 直聘等平台的栏目分段复制
- Markdown：<https://zehuichan.github.io/resume/resume.md>，给 Agent 和 AI 工具读

栏目可以直接链接，例如 `/#/#projects`。明暗跟系统，打印永远白纸。

## 本地开发

需要 Node.js `^20.19.0 || >=22.12.0` 和 pnpm `>=10`。

```bash
pnpm install
pnpm dev             # 本地开发
pnpm run check       # 类型检查 + 构建 + 首屏体积预算
pnpm preview         # 预览构建产物
```

改内容只动 `content/resume.ts`。其他东西在哪、有哪些规矩，见 [AGENTS.md](./AGENTS.md)；颜色、字号和组件的样子见 [DESIGN.md](./DESIGN.md)，品牌预览页是 [brand/preview.html](./brand/preview.html)。

## 部署

推到 `main` 后，GitHub Actions 依次跑构建和首屏体积预算，全过才把 `dist/` 发布到 `gh-pages` 分支。换域名或部署到仓库根路径时，改 `vite.config.ts` 里的 `base`。
