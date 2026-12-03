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

<!-- vibe-harness:begin -->
## Working agreement (vibe-harness)

These standing orders apply to every agent session. Project facts (commands, enabled surfaces, evidence per surface) live in the [project profile](.agents/project-profile.md); reusable workflows live in [.agents/skills/](.agents/skills/). Put project-specific rules outside this managed block: `vibe-harness` upgrades rewrite only the text between its markers.

### Evidence

- Run the narrowest check that would fail for the regression you are preventing. Leave exhaustive coverage to CI unless the user asks or the change is genuinely repository-wide. Before pushing, follow `pre-push-checks`; report only commands you actually ran.
- When the profile's `vcs.review-flow` is `trunk`, no pull request reviews a change. Before reporting a change complete, review it and resolve the findings as `self-review` describes, and read each pull-request step in these rules and in the skills as that skill's "Where pull-request steps go" table maps it.
- Tests describe behavior. When behavior changes on purpose, change its tests and state why in the pull request, or in the commit message when the change has no pull request.
- Put every mechanically checkable rule into an executed check, and prove each new or changed check rejects an invalid case. Use narrow, justified exceptions instead of disabling a rule globally.
- A change that can move the cost of a hot path carries before-and-after measurements (`perf-evidence`).
- When a required command fails because the agent sandbox blocks credentials, network, inter-process communication, file watching, or a nested sandbox, retry it unchanged with the narrowest escalation the host offers. Require evidence that the sandbox caused the failure; never escalate to bypass a test failure or the product's own sandbox.
- Never commit credentials, and never print secret values.

### History

- Split independent changes. Fix a defect in the change that introduced it, then propagate the fix to the changes built on it.
- Unless the project rules outside this block restrict it, branches may merge-forward or rebase, including after review. A rewrite publishes with an exact `--force-with-lease` and aborts when the remote moved; raw `--force` is never used. Preserve an in-progress merge-forward checkpoint before taking a newer base.

### Design

- Put state and ownership into types and structure instead of relying on timing, convention, or defensive code (`code-style`).
- Explicit beats implicit at module and package boundaries. Defaulting is an explicit resolve step owned by the implementation, never a hidden fallback inside the operation.
- Deployment-varying choices are validated configuration, not hardcoded constants or test hooks. Protocol constants, external specifications, and security invariants stay fixed.
- Misconfiguration fails loudly at load when it is self-contained, otherwise at the earliest point where it can be resolved. Never silently skip a missing referent.
- Trust the type system at typed same-process boundaries: do not add runtime validation, fallback behavior, or hostile-input tests solely for values the static interface already requires. Validate at parsers, configuration, queues, model or tool JSON, files, workers, processes, and wire boundaries.
- Shared state has one named owner with a lifecycle; do not add module-level singletons or global caches. Registrations return their disposers, and teardown awaits quiescence (`lifecycle-review`).
- New behavior attaches through an existing extension point instead of adding a business branch to a central runtime, controller, or dispatcher.
- Prefer a maintained dependency when it genuinely deletes owned code and tests.
- Prefer symmetry for parallel values; unexplained asymmetry usually signals a missed extraction.
- When the profile enables `surfaces.ui`, `ui-ux-review` is the design and review entry point for UI changes; load its references only as needed.
- Failures are typed and structured, with a handling owner, containment, and a visible, actionable report (`error-handling`). Coded errors and expected tool failures extend the project's coded base error class. An empty `catch` names the error and the reason, and its `try` holds one statement.

### Prose

- Comments and documentation state complete current contracts (behavior, failure, timing, ownership), not reasoning transcripts, change history, or review dialogue (`prose-standard`, `trim-cot-leakage`).
- Each fact has one home; elsewhere, link to it ([documentation standard](docs/AGENTS.md), `docs-standard`).
- Documentation accompanies every code change: a change to a documented type, configuration key, command, or behavior updates its owning page and inline contract documentation in the same change.
- Record durable decision rationale (what was chosen, what lost, and what it cost) as an [Agent Note](.agents/notes/README.md) (`agent-notes`). Mechanical and local edits are exempt.
- Record every externally perceptible breaking change in an upgrade guide in the same change (`upgrade-guide`).

### Before changing code

Read the [defensive patterns](docs/defensive-patterns/README.md) page for the artifact you are changing and any active Agent Note that owns the decision. Treat disagreement with an Agent Note as a design discussion, not as permission to ignore it.
<!-- vibe-harness:end -->
