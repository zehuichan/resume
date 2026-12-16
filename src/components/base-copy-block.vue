<script setup lang="ts">
import { Check, Copy } from '@lucide/vue'
import { useClipboard } from '@vueuse/core'
import { computed } from 'vue'

/** `name` 给读屏用，按钮念「复制工作内容」；`label` 是招聘平台上的字段名，栏目只有一个字段时不写 */
const props = defineProps<{ name: string; label?: string; text: string; kind?: 'tags' }>()

const { copy, copied } = useClipboard({ legacy: true, copiedDuring: 1600 })

type ListItem = { num: string; lead?: string; body: string }
type Block = { kind: 'list'; items: ListItem[] } | { kind: 'lines'; lines: string[] }

function splitLead(body: string): { lead?: string; body: string } {
  const m = body.match(/^([^：:，。；;]{2,14})：(.+)$/)
  return m ? { lead: m[1], body: m[2] } : { body }
}

const tags = computed(() => (props.kind === 'tags' ? props.text.split('、').filter(Boolean) : []))

/** 把纯文本拆成段落和编号列表，仅改善阅读排版，复制仍用原始 `text` */
const blocks = computed<Block[]>(() => {
  if (props.kind === 'tags') return []
  return props.text
    .split(/\n\n+/)
    .map((chunk): Block => {
      const lines = chunk.split('\n').filter(Boolean)
      const allNumbered = lines.length > 0 && lines.every((l) => /^\d+\.\s+/.test(l))
      if (allNumbered) {
        return {
          kind: 'list',
          items: lines.map((l) => {
            const [, num, rest] = l.match(/^(\d+)\.\s+(.*)$/)!
            return { num, ...splitLead(rest) }
          })
        }
      }
      return { kind: 'lines', lines }
    })
})

const copyButton =
  'inline-flex size-8 items-center justify-center rounded-md text-ink-soft transition-colors duration-150 hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
</script>

<template>
  <div class="relative rounded-xl border border-line bg-surface transition-colors duration-150 has-[button:focus-visible]:bg-hover">
    <div v-if="label" class="flex h-10 items-center justify-between gap-3 border-b border-line pr-1.5 pl-4">
      <span class="text-meta font-medium text-ink-faint">{{ label }}</span>
      <button type="button" :aria-label="`复制${name}`" :class="copyButton" @click="copy(text)">
        <Check v-if="copied" class="size-4 text-primary" />
        <Copy v-else class="size-4" />
      </button>
    </div>
    <button v-else type="button" :aria-label="`复制${name}`" :class="[copyButton, 'absolute top-2 right-2']" @click="copy(text)">
      <Check v-if="copied" class="size-4 text-primary" />
      <Copy v-else class="size-4" />
    </button>

    <div v-if="kind === 'tags'" class="flex flex-wrap gap-1.5 px-4 py-3.5">
      <span v-for="t in tags" :key="t" class="rounded-md border border-line bg-page px-2 py-0.5 text-meta text-ink-soft">{{ t }}</span>
    </div>

    <div v-else :class="['space-y-4 px-4 py-3.5 text-ui leading-[1.75] text-ink-soft', { 'pr-12': !label }]">
      <template v-for="(b, bi) in blocks" :key="bi">
        <ol
          v-if="b.kind === 'list'"
          :class="['m-0 list-none space-y-2.5 p-0', { 'border-t border-line pt-4': bi > 0 }]"
        >
          <li v-for="item in b.items" :key="item.num" class="grid grid-cols-[1.5rem_1fr] items-baseline gap-x-1">
            <span class="text-meta text-ink-faint tabular-nums select-none">{{ item.num }}.</span>
            <span class="min-w-0 break-words">
              <strong v-if="item.lead" class="font-semibold text-ink">{{ item.lead }}：</strong>{{ item.body }}
            </span>
          </li>
        </ol>
        <div v-else class="space-y-1.5">
          <p v-for="(line, li) in b.lines" :key="li" class="m-0 break-words text-ink">{{ line }}</p>
        </div>
      </template>
    </div>

    <span role="status" class="sr-only">{{ copied ? '已复制' : '' }}</span>
  </div>
</template>
