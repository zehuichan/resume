<script setup lang="ts">
import type { Rich } from '../../content/types'
import { parseRich } from '../text'

defineProps<{ text: Rich }>()
</script>

<template>
  <template v-for="(t, i) in parseRich(text)" :key="i">
    <code v-if="t.kind === 'tech'" class="tech">{{ t.value }}</code>
    <strong v-else-if="t.kind === 'hl'" class="font-bold text-primary">{{ t.value }}</strong>
    <template v-else>{{ t.value }}</template>
  </template>
</template>
