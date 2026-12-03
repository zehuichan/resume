---
vibe-harness-profile: 1
project: resume
commands:
  install: pnpm install --frozen-lockfile
  focused-test: none
  full-test: none
  coverage: none
  typecheck: pnpm exec vue-tsc --noEmit -p tsconfig.app.json && pnpm exec vue-tsc --noEmit -p tsconfig.node.json
  lint: none
  format: none
  build: pnpm build
  docs-check: pnpm --package=@google/design.md@0.4.0 dlx designmd lint DESIGN.md
  e2e: none
  bench: pnpm run budget
  change-scope: git diff --name-status <base>...HEAD
vcs:
  host: github
  default-branch: main
  pr-cli: gh
  review-flow: trunk
surfaces:
  ui: true
  localized-ui: false
  bilingual-docs: false
  public-api: false
---

# Project profile: resume

This file holds the project facts that the vibe-harness skills read: commands, version-control host, and enabled surfaces. Skills stay project-neutral and refer to these keys, for example "the profile's `commands.focused-test`". Keep every value verified against the repository; replace a profile TODO marker only with a command you ran or a fact you confirmed, and write `none` when the project has no such command.

## Keys

- `commands.*`: exact shell commands run from the repository root. Use `<target>` for a test file or name, `<base>` for a base ref, and `<file>` for a path. `focused-test` runs one test file or test name; `full-test` runs the whole unit suite; `docs-check` validates documentation; `change-scope` lists committed changed paths against a verified base; skills add `git status --short` for worktree paths unless this command already reports them.
- `vcs.host`: `github`, `gitlab`, or `other`. `vcs.pr-cli`: `gh`, `glab`, or `none`.
- `vcs.review-flow`: `pull-request` when changes reach the default branch through reviewed pull or merge requests; `trunk` when commits are pushed to it directly with no review gate. `trunk` enables `self-review`.
- `surfaces.ui`: the project ships a user-visible GUI. Enables `ui-ux-review`, `responsive-ui`, and `record-browser-gif`.
- `surfaces.localized-ui`: user-visible copy goes through a locale mechanism; reviews reject hardcoded copy.
- `surfaces.bilingual-docs`: documentation is maintained as paired translations that must stay aligned.
- `surfaces.public-api`: something outside the repository depends on the project (published packages, CLI flags, configuration keys, wire formats, persisted user data). Breaking changes need upgrade guides.

## Evidence by surface

Map each kind of change to the narrowest evidence that would fail for its regression. `pre-push-checks` selects from this table.

| Change touches | Required evidence |
|---|---|
| Source behavior | `commands.typecheck`, then a look in `pnpm dev`; the repository has no unit tests |
| Public types or exports | `commands.typecheck`, then `commands.build` |
| Documentation | `commands.docs-check` and `git diff --check` |
| User-visible output | `commands.build`, then a look in `pnpm dev`, with a Tab / Enter pass for focus or control changes; for `resume.md`, check `dist/resume.md` after the build |
| Build, packaging, or entry points | `commands.build`, then `commands.bench` (first-screen size budget), then a smoke run with `pnpm preview` |
| Visual tokens or colors | `commands.docs-check` with no new warnings, and the matching change in `brand/preview.html` |

## Hooks and CI

No local git hooks are configured. `.github/workflows/deploy.yml` runs on pushes to `main` and on manual dispatch, on `ubuntu-latest` with Node 22: `pnpm install --frozen-lockfile`, `pnpm run build`, and `pnpm run budget`, then publishes `dist` to the `gh-pages` branch. No workflow runs on pull requests, so `commands.build` and `commands.bench` must pass locally before pushing.

## Project-specific rules

The rules outside the managed block in [AGENTS.md](../AGENTS.md) apply: content lives only in `src/resume/data.ts`, the keyboard is the browser's own Tab / Enter, and colors only in `src/styles.css`. Simplification work must not merge these single sources back into pages. Requirement changes start in [docs/规划.md](../docs/规划.md), and visual changes in [DESIGN.md](../DESIGN.md). Commits use conventional commits, one change per commit.
