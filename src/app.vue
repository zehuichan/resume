<script setup lang="ts">
import { resume } from '../content/resume'
import type { Project } from '../content/types'
import BaseEntry from './components/base-entry.vue'
import BaseRichText from './components/base-rich-text.vue'
import BaseSection from './components/base-section.vue'

const avatar = `${import.meta.env.BASE_URL}${resume.avatar}`
const spec = [`${new Date().getFullYear() - resume.careerStart} 年+ 工作经验`, ...resume.meta].join(' · ')
const facts = (p: Project) => [p.scene, p.action, p.result]

const body = 'text-body text-ink-soft'
const list = `m-0 mt-1.5 list-disc space-y-1 pl-5 marker:text-ink-faint print:mt-1 print:space-y-0.5 ${body}`
</script>

<template>
  <div class="resume-page flex justify-center px-4 py-4 sm:py-12 print:p-0">
    <main class="resume w-full max-w-[860px] border border-line bg-surface p-[clamp(28px,5vw,60px)]">
      <header class="break-avoid flex items-start justify-between gap-6 print:pb-[2mm]">
        <div class="min-w-0">
          <h1 class="m-0 text-name font-bold text-ink">{{ resume.name }}</h1>
          <p class="m-0 mt-1 text-heading font-semibold text-primary">{{ resume.title }}</p>
          <p class="m-0 mt-3.5 text-meta text-ink-soft">{{ spec }}</p>
          <p class="m-0 mt-1 flex flex-col gap-y-0.5 text-meta text-ink-faint sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2">
            <template v-for="(c, i) in resume.contacts" :key="c.href">
              <span v-if="i > 0" class="hidden sm:inline" aria-hidden="true">·</span>
              <a :href="c.href" target="_blank" rel="noreferrer" class="hover:text-primary">{{ c.text }}</a>
            </template>
          </p>
        </div>
        <img :src="avatar" :alt="resume.name" class="size-[72px] flex-none border border-line object-cover sm:size-20" />
      </header>

      <BaseSection id="summary" title="个人优势">
        <p class="m-0 text-ui leading-[1.75] text-ink-soft"><BaseRichText :text="resume.summary" /></p>
      </BaseSection>

      <BaseSection id="skills" title="专业技能">
        <dl class="m-0 grid gap-y-2.5 print:gap-y-1.5">
          <div v-for="s in resume.skills" :key="s.name" class="break-avoid grid gap-y-0.5 sm:grid-cols-[96px_1fr] sm:gap-x-5">
            <dt class="text-body font-semibold text-ink">{{ s.name }}</dt>
            <dd :class="['m-0', body]"><BaseRichText :text="s.body" /></dd>
          </div>
        </dl>
      </BaseSection>

      <BaseSection id="experience" title="工作经历">
        <div class="grid gap-5 print:gap-3">
          <BaseEntry v-for="c in resume.companies" :key="c.name" :title="c.name" :detail="c.role" :end="c.period">
            <ul :class="list">
              <li v-for="h in c.highlights" :key="h"><BaseRichText :text="h" /></li>
            </ul>
            <p class="m-0 mt-1.5 text-meta text-ink-faint print:mt-1">{{ c.keywords.join(' · ') }}</p>
          </BaseEntry>
        </div>
      </BaseSection>

      <BaseSection id="projects" title="项目经历">
        <div class="grid gap-5 print:gap-3">
          <BaseEntry v-for="p in resume.projects" :key="p.name" :title="p.name" :href="p.href" :detail="p.role" :end="p.period">
            <template v-if="p.show === 'full'">
              <ul :class="list">
                <li v-for="text in facts(p)" :key="text"><BaseRichText :text="text" /></li>
              </ul>
              <p v-if="p.learning" class="m-0 mt-2 border-l-2 border-line pl-3 text-meta leading-[1.6] text-ink-faint print:mt-1.5">
                <BaseRichText :text="p.learning" />
              </p>
            </template>
            <p v-else :class="['m-0 mt-1.5 print:mt-1', body]"><BaseRichText :text="p.result" /></p>
          </BaseEntry>
        </div>
      </BaseSection>

      <BaseSection id="open-source" title="开源经历">
        <div class="grid gap-2">
          <BaseEntry v-for="o in resume.openSource" :key="o.href" :title="o.name" :href="o.href" :detail="o.desc" />
        </div>
      </BaseSection>

      <BaseSection id="education" title="教育背景">
        <div class="grid gap-2">
          <BaseEntry v-for="e in resume.education" :key="e.school" :title="e.school" :detail="e.major" :end="e.degree" />
        </div>
      </BaseSection>
    </main>
  </div>
</template>
