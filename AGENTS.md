# AGENTS.md

陈泽辉的中文技术简历站：「简历」（A4 纸面，打印或存 PDF）和「线上版」（按招聘平台栏目分段复制）两张页面，加一条底部工具条。Vue 3 + Vite + Tailwind v4 + shadcn-vue，静态部署到 GitHub Pages。

## 规矩

- 产品手感照 Linear 的 14 条规矩，逐条落点见 [规划](docs/规划.md) 的「产品基调」；功能、验收和「不做」也在那里。
- 视觉（颜色角色、对比度、字号、圆角、按键样子、文案）按 [DESIGN.md](DESIGN.md)。A4 纸面是例外，保留自己的排版。
- 内容只改 `src/views/classic/data`；简历、线上版、Markdown 都从这里读，不在页面里另写一份。
- 按键只加在命令表 `src/shared/commands/commands.ts`，页面用 `useCommand` 登记处理函数；不在页面里写按键文字。
- 色值只写在 `src/shared/styles/ui.css`（工具界面）和 `src/views/classic/styles/resume.css`（纸面和打印）；改颜色同时改 `brand/preview.html`。
- 页面上不写操作说明，不弹 `alert` 和确认框；失败在原地说原因和下一步。
- 不加设置项。明暗只跟系统。
- 首屏体积有预算（`pnpm run budget`）；加依赖前先看它进不进首屏的公共包。

## 改需求的流程

1. 先改 [规划](docs/规划.md)：功能的「做什么 / 验收 / 不做 / 页面」，碰到规矩写不下的进「不做」并写原因。
2. 视觉有变化就改 DESIGN.md，跑 `pnpm --package=@google/design.md@0.4.0 dlx designmd lint DESIGN.md`，不留新警告。
3. 改代码，补规划「测试」表里对应的用例。
4. 跑下面的检查；键盘相关的改动在浏览器里用纯键盘走一遍。
5. 提交用 conventional commits（`feat:` `fix:` `refactor:` `docs:` `test:` `chore:`），一个提交一件事。

## 命令

```bash
pnpm install
pnpm dev          # 本地开发
pnpm test:run     # 单元测试
pnpm build        # 类型检查 + 构建
pnpm run budget   # 构建后查首屏体积，超了退出码 1
pnpm preview      # 预览构建产物
```

推到 `main` 后 `.github/workflows/deploy.yml` 依次跑测试、构建、体积预算，全过才发布到 `gh-pages`。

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
