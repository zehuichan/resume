<script setup lang="ts">
import { resume } from '@content/resume'
import { BaseCopyBlock, BaseEntry, BaseSection } from '@/components'
import { toOnline } from '@/online'

const sections = toOnline(resume)
</script>

<template>
  <div class="min-h-screen px-4 pt-10 pb-28 sm:pt-16">
    <main class="mx-auto max-w-2xl">
      <h1 class="m-0 mb-12 text-title font-semibold">{{ resume.name }}</h1>

      <BaseSection v-for="s in sections" :key="s.title" :title="s.title">
        <div class="grid gap-8">
          <template v-for="(e, i) in s.entries" :key="e.title ?? i">
            <BaseEntry v-if="e.title" :title="e.title" :detail="e.meta" :end="e.end">
              <div class="mt-3 grid gap-3">
                <BaseCopyBlock
                  v-for="f in e.fields"
                  :key="f.label ?? s.title"
                  :name="f.label ?? s.title"
                  :label="f.label"
                  :text="f.text"
                  :kind="f.kind"
                />
              </div>
            </BaseEntry>
            <template v-else>
              <BaseCopyBlock
                v-for="f in e.fields"
                :key="f.label ?? s.title"
                :name="f.label ?? s.title"
                :label="f.label"
                :text="f.text"
                :kind="f.kind"
              />
            </template>
          </template>
        </div>
      </BaseSection>
    </main>
  </div>
</template>
