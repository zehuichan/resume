<script setup lang="ts">
/** 简历的一个栏目；`id` 是固定链接 `#/#<id>` 的锚点，栏目改名不受影响 */
defineProps<{ id: string; title: string }>()
</script>

<template>
  <section :id="id" class="mt-8">
    <h2 class="break-avoid m-0 mb-4 border-b-2 border-sheet-rule pb-2 text-[16px] font-bold text-sheet-ink">
      {{ title }}
    </h2>
    <slot />
  </section>
</template>
