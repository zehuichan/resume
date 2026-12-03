import type { Resume } from '@content/types'
import { plain } from './text'

/** 一个复制块。`label` 是招聘平台上的字段名，栏目只有一个字段时不写 */
export interface CopyField {
  label?: string
  text: string
}

export interface OnlineEntry {
  title?: string
  meta?: string
  fields: CopyField[]
}

export interface OnlineSection {
  title: string
  entries: OnlineEntry[]
}

const numbered = (lines: string[]) => lines.map((line, i) => `${i + 1}. ${plain(line)}`).join('\n')

/** 结果按句号、分号拆成几条 */
const sentences = (text: string) =>
  plain(text)
    .split(/(?<=[。；;])/)
    .map((s) => s.trim())
    .filter(Boolean)

/** 按招聘平台的栏目和字段名排好线上版 */
export function toOnline(resume: Resume): OnlineSection[] {
  const advantage = [plain(resume.summary), numbered(resume.skills.map((s) => `${s.name}：${s.body}`))].join('\n\n')

  return [
    { title: '个人优势', entries: [{ fields: [{ text: advantage }] }] },
    {
      title: '期望职位',
      entries: [{ fields: [{ text: resume.expectations.map((e) => `${e.title} · ${e.salary} · ${e.cities}`).join('\n') }] }]
    },
    {
      title: '工作经历',
      entries: resume.companies.map((c) => ({
        title: c.fullName ?? c.name,
        meta: `${c.role} · ${c.department} · ${c.period}`,
        fields: [
          { label: '工作内容', text: numbered(c.online.content) },
          { label: '工作业绩', text: numbered(c.online.result) },
          { label: '拥有技能', text: c.keywords.join('、') }
        ]
      }))
    },
    {
      title: '项目经历',
      entries: resume.projects.map((p) => ({
        title: p.name,
        meta: `${p.role} · ${p.period}`,
        fields: [
          { label: '项目描述', text: numbered([p.scene, p.action]) },
          { label: '项目业绩', text: numbered(sentences(p.result)) }
        ]
      }))
    },
    {
      title: '教育经历',
      entries: [{ fields: [{ text: resume.education.map((e) => `${e.school} · ${e.major} · ${e.degree}`).join('\n') }] }]
    }
  ]
}
