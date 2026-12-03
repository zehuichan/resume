<script setup lang="ts">
import CopyField from '@/components/copy-field.vue'
import { resume } from '@/resume/data'
import { toOnline } from '@/resume/online'

const sections = toOnline(resume)
</script>

<template>
  <div class="min-h-screen bg-background px-4 pt-10 pb-28 font-sans text-foreground sm:pt-16">
    <main class="mx-auto max-w-2xl">
      <h1 class="m-0 text-2xl font-semibold">{{ resume.name }}</h1>

      <section v-for="s in sections" :key="s.title" class="mt-12">
        <h2 class="m-0 border-b border-border pb-2 text-base font-semibold">{{ s.title }}</h2>
        <article v-for="(e, i) in s.entries" :key="e.title ?? i" class="mt-6">
          <template v-if="e.title">
            <h3 class="m-0 text-sm font-semibold">{{ e.title }}</h3>
            <p class="m-0 mt-0.5 text-xs text-muted-foreground">{{ e.meta }}</p>
          </template>
          <div class="mt-3 grid gap-3">
            <CopyField v-for="f in e.fields" :key="f.label ?? s.title" :field="f" :name="f.label ?? s.title" />
          </div>
        </article>
      </section>
    </main>
  </div>
</template>
