<script setup lang="ts">
import { Check, Copy } from '@lucide/vue'
import { useClipboard } from '@vueuse/core'

/** `name` 给读屏用，按钮念「复制工作内容」；`label` 是招聘平台上的字段名，栏目只有一个字段时不写 */
defineProps<{ name: string; label?: string; text: string }>()

const { copy, copied } = useClipboard({ legacy: true, copiedDuring: 1600 })
</script>

<template>
  <div class="rounded-xl border border-line bg-surface transition-colors duration-150 has-[button:focus-visible]:bg-hover">
    <div class="flex h-10 items-center justify-between gap-3 pr-1.5 pl-4">
      <span class="text-meta text-ink-faint">{{ label }}</span>
      <button
        type="button"
        :aria-label="`复制${name}`"
        class="inline-flex size-8 items-center justify-center rounded-md text-ink-soft transition-colors duration-150 hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        @click="copy(text)"
      >
        <Check v-if="copied" class="size-4" />
        <Copy v-else class="size-4" />
      </button>
    </div>
    <p class="m-0 px-4 pb-3.5 text-ui break-words whitespace-pre-wrap">{{ text }}</p>
    <span role="status" class="sr-only">{{ copied ? '已复制' : '' }}</span>
  </div>
</template>
