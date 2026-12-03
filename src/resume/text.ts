import type { Resume, Rich } from './types'

/** 页头一行：「N 年+ 工作经验 · 城市 · 学历 · 到岗」 */
export function specLine(resume: Resume, now: Date): string {
  return [`${now.getFullYear() - resume.careerStart} 年+ 工作经验`, ...resume.meta].join(' · ')
}

/** 去掉所有标记，给招聘平台用 */
export function plain(text: Rich): string {
  return text
    .replace(/==([^=]+)==/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .trim()
}

/** 转成 Markdown：`==重点==` 写成加粗，`**加重**` 和 `` `代码` `` 本来就是 Markdown */
export function markdownInline(text: Rich): string {
  return text.replace(/==([^=]+)==/g, '**$1**').trim()
}
