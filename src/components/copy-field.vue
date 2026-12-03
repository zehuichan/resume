<script setup lang="ts">
import { Check, Copy } from '@lucide/vue'
import { useClipboard } from '@vueuse/core'
import type { CopyField } from '@/resume/online'

/** `name` 给读屏用：「复制工作内容」 */
defineProps<{ field: CopyField; name: string }>()

const { copy, copied } = useClipboard({ legacy: true, copiedDuring: 1600 })
</script>

<template>
  <div
    data-slot="copy-field"
    class="rounded-xl border border-border bg-card transition-colors duration-150 has-[button:focus-visible]:bg-accent"
  >
    <div class="flex h-10 items-center justify-between gap-3 pr-1.5 pl-4">
      <span class="text-xs text-muted-foreground">{{ field.label }}</span>
      <button
        type="button"
        :aria-label="`复制${name}`"
        class="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        @click="copy(field.text)"
      >
        <Check v-if="copied" class="size-4" />
        <Copy v-else class="size-4" />
      </button>
    </div>
    <p class="m-0 px-4 pb-3.5 text-sm leading-relaxed break-words whitespace-pre-wrap">{{ field.text }}</p>
    <span role="status" class="sr-only">{{ copied ? '已复制' : '' }}</span>
  </div>
</template>
