import type { Project, Resume } from '@content/types'
import { markdownInline as md, specLine } from './text'

const linked = (name: string, href?: string) => (href ? `[${name}](${href})` : name)

function project(p: Project): string[] {
  const heading = [`### ${linked(p.name, p.href)}`, '', `${p.role} · ${p.period}`, '']
  if (p.show === 'brief') return [...heading, md(p.result), '']
  const rows: [string, string | undefined][] = [
    ['背景', p.scene],
    ['做法', p.action],
    ['结果', p.result],
    ['收获', p.learning]
  ]
  return [...heading, ...rows.flatMap(([label, text]) => (text ? [`- ${label}：${md(text)}`] : [])), '']
}

/** 整份简历转成 Markdown，栏目顺序和简历页一样；`show: 'online-only'` 的项目不写 */
export function toMarkdown(resume: Resume, now: Date): string {
  return [
    `# ${resume.name}`,
    '',
    resume.title,
    '',
    specLine(resume, now),
    '',
    resume.contacts.map((c) => c.text).join(' / '),
    '',
    '## 个人优势',
    '',
    md(resume.summary),
    '',
    '## 专业技能',
    '',
    ...resume.skills.map((s) => `- **${s.name}**：${md(s.body)}`),
    '',
    '## 工作经历',
    '',
    ...resume.companies.flatMap((c) => [
      `### ${c.name}`,
      '',
      `${c.role} · ${c.period}`,
      '',
      ...c.highlights.map((h) => `- ${md(h)}`),
      '',
      `关键词：${c.keywords.join(' · ')}`,
      ''
    ]),
    '## 项目经历',
    '',
    ...resume.projects.filter((p) => p.show !== 'online-only').flatMap(project),
    '## 开源经历',
    '',
    ...resume.openSource.map((o) => `- [${o.name}](${o.href})：${o.desc}`),
    '',
    '## 教育背景',
    '',
    ...resume.education.map((e) => `- ${e.school} · ${e.major} · ${e.degree}`),
    ''
  ].join('\n')
}
