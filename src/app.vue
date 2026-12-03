<script setup lang="ts">
import { RouterView } from 'vue-router'
import { TheDock } from '@/components'
</script>

<template>
  <!-- 工具条放在最前面：Tab 第一下就到，看起来仍浮在右下角 -->
  <TheDock />
  <RouterView />
</template>
