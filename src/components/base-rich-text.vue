<script setup lang="ts">
import type { Rich } from '../../content/types'

defineProps<{ text: Rich }>()
</script>

<template>
  <!-- 按带捕获组的正则拆分，奇数项就是 ==重点== 里的字 -->
  <template v-for="(part, i) in text.split(/==([^=]+)==/)" :key="i">
    <strong v-if="i % 2" class="font-bold text-primary">{{ part }}</strong>
    <template v-else>{{ part }}</template>
  </template>
</template>
