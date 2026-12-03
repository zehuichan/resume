// 首屏体积预算：pnpm build 之后跑，超了就以非零退出，CI 部署前拦下。
// 首屏 = index.html 引用的 JS 和 CSS，按 gzip 后的字节数算；预算比现状留约 15% 余量。
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'

const BUDGET_KB = { js: 54, css: 8 }

const dist = process.argv[2] ?? 'dist'
const html = readFileSync(join(dist, 'index.html'), 'utf8')
const files = [...html.matchAll(/assets\/([^"]+\.(?:js|css))"/g)].map((m) => m[1])
const gzipKb = (file) => gzipSync(readFileSync(join(dist, 'assets', file))).length / 1024

let failed = false
for (const [ext, budget] of Object.entries(BUDGET_KB)) {
  const kb = files.filter((file) => file.endsWith(`.${ext}`)).reduce((sum, file) => sum + gzipKb(file), 0)
  failed ||= kb > budget
  console.log(`${kb > budget ? '超出' : '通过'}  首屏 ${ext.toUpperCase()} ${kb.toFixed(1)} KB，预算 ${budget} KB`)
}

if (failed) process.exit(1)
