<script setup lang="ts">
/** 简历上的一条：左边标题和角色，右边时间或学历，下面是正文 */
defineProps<{ title: string; href?: string; detail?: string; end?: string }>()
</script>

<template>
  <div class="break-avoid">
    <div class="flex flex-wrap items-baseline justify-between gap-x-4">
      <h3 class="m-0 text-[14px] font-semibold text-sheet-ink">
        <a v-if="href" :href="href" target="_blank" rel="noreferrer" class="hover:underline">
          <!-- 颜色写在里层：styles.css 的 `.sheet-page a { color: inherit }` 压过链接上的类 -->
          <span class="text-sheet-accent">{{ title }}</span>
        </a>
        <template v-else>{{ title }}</template>
        <span v-if="detail" class="ml-2 text-[13px] font-normal text-sheet-ink-soft">{{ detail }}</span>
      </h3>
      <span v-if="end" class="text-[12px] text-sheet-ink-faint tabular-nums">{{ end }}</span>
    </div>
    <slot />
  </div>
</template>
