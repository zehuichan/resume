<script setup lang="ts">
import { resume } from '@content/resume'
import type { Project } from '@content/types'
import { BaseEntry, BaseRichText, BaseSection } from '@/components'
import { specLine } from '@/text'

const avatar = `${import.meta.env.BASE_URL}${resume.avatar}`
const spec = specLine(resume, new Date())
const projects = resume.projects.filter((p) => p.show !== 'online-only')
const points = (p: Project) => [p.scene, p.action, p.result, p.learning].filter((text) => text !== undefined)

const body = 'text-body text-ink-soft'
const list = `m-0 mt-1.5 list-disc space-y-1 pl-5 marker:text-ink-faint ${body}`
</script>

<template>
  <div class="resume-page flex justify-center px-4 pt-4 pb-28 sm:pt-12">
    <main class="resume w-full max-w-[860px] border border-line bg-surface p-[clamp(28px,5vw,60px)]">
      <header class="break-avoid flex items-start justify-between gap-6 print:pb-[5mm]">
        <div class="min-w-0">
          <h1 class="m-0 text-name font-bold text-ink">{{ resume.name }}</h1>
          <p class="m-0 mt-1 text-heading font-semibold text-primary">{{ resume.title }}</p>
          <p class="m-0 mt-4 text-meta text-ink-soft">{{ spec }}</p>
          <p class="m-0 mt-1 flex flex-wrap gap-x-3 text-meta text-ink-faint">
            <a v-for="c in resume.contacts" :key="c.href" :href="c.href" target="_blank" rel="noreferrer" class="hover:text-primary">
              {{ c.text }}
            </a>
          </p>
        </div>
        <img :src="avatar" :alt="resume.name" class="size-[72px] flex-none border border-line object-cover sm:size-20" />
      </header>

      <BaseSection id="summary" title="个人优势">
        <p class="m-0 text-ui leading-[1.85] text-ink-soft"><BaseRichText :text="resume.summary" /></p>
      </BaseSection>

      <BaseSection id="skills" title="专业技能">
        <dl class="m-0 grid gap-x-5 gap-y-2.5 sm:grid-cols-[88px_1fr]">
          <template v-for="s in resume.skills" :key="s.name">
            <dt class="break-avoid text-body font-semibold text-ink">{{ s.name }}</dt>
            <dd :class="['break-avoid m-0', body]"><BaseRichText :text="s.body" /></dd>
          </template>
        </dl>
      </BaseSection>

      <BaseSection id="experience" title="工作经历">
        <div class="grid gap-5">
          <BaseEntry v-for="c in resume.companies" :key="c.name" :title="c.name" :detail="c.role" :end="c.period">
            <ul :class="list">
              <li v-for="h in c.highlights" :key="h"><BaseRichText :text="h" /></li>
            </ul>
            <p class="m-0 mt-1.5 text-meta text-ink-faint">{{ c.keywords.join(' · ') }}</p>
          </BaseEntry>
        </div>
      </BaseSection>

      <BaseSection id="projects" title="项目经历">
        <div class="grid gap-5">
          <BaseEntry v-for="p in projects" :key="p.name" :title="p.name" :href="p.href" :detail="p.role" :end="p.period">
            <ul v-if="p.show === 'full'" :class="list">
              <li v-for="text in points(p)" :key="text"><BaseRichText :text="text" /></li>
            </ul>
            <p v-else :class="['m-0 mt-1', body]"><BaseRichText :text="p.result" /></p>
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
