<script setup lang="ts">
import { computed } from 'vue'
import type { Rich } from '@/resume/types'

const props = defineProps<{ text: Rich }>()

const tokens = computed(() =>
  props.text
    .split(/(`[^`]+`|\*\*[^*]+\*\*|==[^=]+==)/g)
    .filter(Boolean)
    .map((part) => {
      if (/^`.+`$/.test(part)) return { kind: 'tech', value: part.slice(1, -1) } as const
      if (/^\*\*.+\*\*$/.test(part)) return { kind: 'bold', value: part.slice(2, -2) } as const
      if (/^==.+==$/.test(part)) return { kind: 'hl', value: part.slice(2, -2) } as const
      return { kind: 'text', value: part } as const
    })
)
</script>

<template>
  <template v-for="(t, i) in tokens" :key="i">
    <code v-if="t.kind === 'tech'" class="tech">{{ t.value }}</code>
    <strong v-else-if="t.kind === 'bold'" class="font-semibold text-sheet-ink">{{ t.value }}</strong>
    <strong v-else-if="t.kind === 'hl'" class="hl">{{ t.value }}</strong>
    <template v-else>{{ t.value }}</template>
  </template>
</template>
