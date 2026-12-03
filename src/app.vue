<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppDock from './components/app-dock.vue'
</script>

<template>
  <!-- 工具条放在最前面：Tab 第一下就到，看起来仍浮在右下角 -->
  <AppDock />
  <RouterView />
</template>
