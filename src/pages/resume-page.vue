<script setup lang="ts">
import RichText from '@/components/rich-text.vue'
import SheetItem from '@/components/sheet-item.vue'
import SheetSection from '@/components/sheet-section.vue'
import { resume } from '@/resume/data'
import { specLine } from '@/resume/text'
import type { Project } from '@/resume/types'

const avatar = `${import.meta.env.BASE_URL}${resume.avatar}`
const spec = specLine(resume, new Date())
const onPaper = resume.projects.filter((p) => p.paper !== 'none')
const points = (p: Project) => [p.scene, p.action, p.result, p.learning].filter((text) => text !== undefined)

const body = 'text-[13px] leading-[1.7] text-sheet-ink-soft'
const list = `m-0 mt-1.5 list-disc space-y-1 pl-5 marker:text-sheet-ink-faint ${body}`
</script>

<template>
  <div class="sheet-page flex justify-center px-4 pt-4 pb-28 sm:pt-12">
    <main class="sheet w-full max-w-[860px]">
      <header class="break-avoid flex items-start justify-between gap-6">
        <div class="min-w-0">
          <h1 class="m-0 text-[32px] leading-tight font-bold text-sheet-ink">{{ resume.name }}</h1>
          <p class="m-0 mt-1 text-[16px] font-semibold text-sheet-accent">{{ resume.title }}</p>
          <p class="m-0 mt-4 text-[12px] text-sheet-ink-soft">{{ spec }}</p>
          <p class="m-0 mt-1 flex flex-wrap gap-x-3 text-[12px] text-sheet-ink-faint">
            <a v-for="c in resume.contacts" :key="c.href" :href="c.href" target="_blank" rel="noreferrer" class="hover:text-sheet-accent">
              {{ c.text }}
            </a>
          </p>
        </div>
        <img :src="avatar" :alt="resume.name" class="size-[72px] flex-none border border-sheet-line object-cover sm:size-20" />
      </header>

      <SheetSection id="summary" title="个人优势">
        <p class="m-0 text-[14px] leading-[1.85] text-sheet-ink-soft"><RichText :text="resume.summary" /></p>
      </SheetSection>

      <SheetSection id="skills" title="专业技能">
        <dl class="m-0 grid gap-x-5 gap-y-2.5 sm:grid-cols-[88px_1fr]">
          <template v-for="s in resume.skills" :key="s.name">
            <dt class="break-avoid text-[13px] font-semibold text-sheet-ink">{{ s.name }}</dt>
            <dd :class="['break-avoid m-0', body]"><RichText :text="s.body" /></dd>
          </template>
        </dl>
      </SheetSection>

      <SheetSection id="experience" title="工作经历">
        <div class="grid gap-5">
          <SheetItem v-for="c in resume.companies" :key="c.name" :title="c.name" :detail="c.role" :end="c.period">
            <ul :class="list">
              <li v-for="h in c.highlights" :key="h"><RichText :text="h" /></li>
            </ul>
            <p class="m-0 mt-1.5 text-[12px] leading-relaxed text-sheet-ink-faint">{{ c.keywords.join(' · ') }}</p>
          </SheetItem>
        </div>
      </SheetSection>

      <SheetSection id="projects" title="项目经历">
        <div class="grid gap-5">
          <SheetItem
            v-for="p in onPaper"
            :key="p.name"
            :data-paper="p.paper"
            :title="p.name"
            :href="p.href"
            :detail="p.role"
            :end="p.period"
          >
            <ul v-if="p.paper === 'full'" :class="list">
              <li v-for="text in points(p)" :key="text"><RichText :text="text" /></li>
            </ul>
            <p v-else :class="['m-0 mt-1', body]"><RichText :text="p.result" /></p>
          </SheetItem>
        </div>
      </SheetSection>

      <SheetSection id="open-source" title="开源经历">
        <div class="grid gap-2">
          <SheetItem v-for="o in resume.openSource" :key="o.href" :title="o.name" :href="o.href" :detail="o.desc" />
        </div>
      </SheetSection>

      <SheetSection id="education" title="教育背景">
        <div class="grid gap-2">
          <SheetItem v-for="e in resume.education" :key="e.school" :title="e.school" :detail="e.major" :end="e.degree" />
        </div>
      </SheetSection>
    </main>
  </div>
</template>
