<script setup lang="ts">
/** 一个条目：标题和角色在左，时间在右，下面是正文 */
defineProps<{ title: string; href?: string; detail?: string; end?: string }>()
</script>

<template>
  <div class="break-avoid">
    <div class="flex flex-wrap items-baseline justify-between gap-x-4">
      <h3 class="m-0 text-ui font-semibold text-ink">
        <a v-if="href" :href="href" target="_blank" rel="noreferrer" class="text-primary hover:underline">{{ title }}</a>
        <template v-else>{{ title }}</template>
        <span v-if="detail" class="ml-2 text-body font-normal text-ink-soft">{{ detail }}</span>
      </h3>
      <span v-if="end" class="text-meta text-ink-faint tabular-nums">{{ end }}</span>
    </div>
    <slot />
  </div>
</template>
