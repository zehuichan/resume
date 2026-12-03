import type { Resume, Rich } from '@content/types'

export type RichToken = { kind: 'text' | 'tech' | 'bold' | 'hl'; value: string }

const MARK = /(`[^`]+`|\*\*[^*]+\*\*|==[^=]+==)/g

/** 拆成带类型的片段，给 `base-rich-text.vue` 渲染 */
export function parseRich(text: Rich): RichToken[] {
  return text
    .split(MARK)
    .filter(Boolean)
    .map((part): RichToken => {
      if (/^`.+`$/.test(part)) return { kind: 'tech', value: part.slice(1, -1) }
      if (/^\*\*.+\*\*$/.test(part)) return { kind: 'bold', value: part.slice(2, -2) }
      if (/^==.+==$/.test(part)) return { kind: 'hl', value: part.slice(2, -2) }
      return { kind: 'text', value: part }
    })
}

/** 去掉所有标记，给招聘平台用 */
export function plain(text: Rich): string {
  return parseRich(text)
    .map((t) => t.value)
    .join('')
    .trim()
}

/** 转成 Markdown：`==重点==` 写成加粗，`**加重**` 和 `` `代码` `` 本来就是 Markdown */
export function markdownInline(text: Rich): string {
  return text.replace(/==([^=]+)==/g, '**$1**').trim()
}

/** 页头一行：「N 年+ 工作经验 · 城市 · 学历 · 到岗」 */
export function specLine(resume: Resume, now: Date): string {
  return [`${now.getFullYear() - resume.careerStart} 年+ 工作经验`, ...resume.meta].join(' · ')
}
