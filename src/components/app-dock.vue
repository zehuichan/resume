<script setup lang="ts">
import { useClipboard } from '@vueuse/core'
import { RouterLink } from 'vue-router'
import { resume } from '@/resume/data'
import { toMarkdown } from '@/resume/markdown'

const { copy, copied } = useClipboard({ legacy: true, copiedDuring: 1600 })

const item =
  'inline-flex h-10 items-center justify-center rounded-md px-3.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-9'
const page = `${item} flex-1 sm:flex-none aria-[current=page]:bg-selected aria-[current=page]:text-selected-foreground`
</script>

<template>
  <!-- 停在底部：线上版复制块的按钮在右上角，顶部浮层会盖住它 -->
  <nav
    aria-label="页面"
    class="fixed inset-x-3 bottom-3 z-40 flex items-center gap-1 rounded-xl border border-border bg-card p-1 font-sans shadow-sm print:hidden sm:inset-x-auto sm:right-5 sm:bottom-5"
  >
    <RouterLink to="/" :class="page">简历</RouterLink>
    <RouterLink to="/online" :class="page">线上版</RouterLink>
    <span class="mx-1 h-5 w-px bg-border" aria-hidden="true" />
    <button type="button" :class="item" @click="copy(toMarkdown(resume, new Date()))">
      {{ copied ? '已复制' : '复制 Markdown' }}
    </button>
  </nav>
</template>
