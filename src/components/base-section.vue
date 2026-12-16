<script setup lang="ts">
/** 一个栏目。简历页传 `id`，`#/#<id>` 能直接链到这一栏，栏目改名不影响链接 */
defineProps<{ title: string; id?: string }>()
</script>

<template>
  <section :id="id" class="mt-8 print:mt-5">
    <h2 class="break-avoid m-0 mb-4 border-b-2 border-brand pb-2 text-heading font-semibold text-ink print:mb-2.5 print:pb-1.5 print:break-after-avoid">
      {{ title }}
    </h2>
    <slot />
  </section>
</template>
