import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, runnerImport, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

/** 构建时把简历写成 `dist/resume.md`，Agent 不跑 JS 也能读 */
function resumeMarkdown(): Plugin {
  return {
    name: 'resume-markdown',
    apply: 'build',
    async generateBundle() {
      const [{ module: content }, { module: markdown }] = await Promise.all([
        runnerImport<typeof import('./content/resume')>('./content/resume.ts', { configFile: false }),
        runnerImport<typeof import('./src/markdown')>('./src/markdown.ts', { configFile: false })
      ])
      this.emitFile({ type: 'asset', fileName: 'resume.md', source: markdown.toMarkdown(content.resume, new Date()) })
    }
  }
}

const startupPlaceholder = '<!--startup-mark-->'

/** 把 `brand/mark-loading.svg` 内联进 `index.html` 的启动画面，首帧就在，不再等一次请求 */
function startupMark(): Plugin {
  return {
    name: 'startup-mark',
    transformIndexHtml(html) {
      if (!html.includes(startupPlaceholder)) {
        throw new Error(`index.html 里没有 ${startupPlaceholder}：启动画面的标志不知道放哪`)
      }
      const mark = readFileSync(new URL('./brand/mark-loading.svg', import.meta.url), 'utf8')
      return html.replace(startupPlaceholder, mark.trim())
    }
  }
}

// 部署到 GitHub Pages 项目站点：https://<user>.github.io/resume/
export default defineConfig({
  base: '/resume/',
  plugins: [tailwindcss(), vue(), resumeMarkdown(), startupMark()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@content': fileURLToPath(new URL('./content', import.meta.url))
    }
  },
  server: {
    strictPort: true,
    // Agent 的草稿目录：Windows 上文件被占用时监听会抛 EBUSY 让开发服务器退出
    watch: { ignored: ['**/.agent-scratch/**'] }
  }
})
