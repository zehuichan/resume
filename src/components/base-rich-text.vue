<script setup lang="ts">
import { computed } from 'vue'
import type { Rich } from '@content/types'
import { parseRich } from '@/text'

const props = defineProps<{ text: Rich }>()

const tokens = computed(() => parseRich(props.text))
</script>

<template>
  <template v-for="(t, i) in tokens" :key="i">
    <code v-if="t.kind === 'tech'" class="tech">{{ t.value }}</code>
    <strong v-else-if="t.kind === 'bold'" class="font-semibold text-ink">{{ t.value }}</strong>
    <strong v-else-if="t.kind === 'hl'" class="font-bold text-primary">{{ t.value }}</strong>
    <template v-else>{{ t.value }}</template>
  </template>
</template>
