import type { Rich } from '../content/types'

export type RichToken = { kind: 'text' | 'tech' | 'hl'; value: string }

const MARK = /(`[^`]+`|==[^=]+==)/g

/** 拆成带类型的片段，给 `base-rich-text.vue` 渲染 */
export function parseRich(text: Rich): RichToken[] {
  return text
    .split(MARK)
    .filter(Boolean)
    .map((part): RichToken => {
      if (/^`.+`$/.test(part)) return { kind: 'tech', value: part.slice(1, -1) }
      if (/^==.+==$/.test(part)) return { kind: 'hl', value: part.slice(2, -2) }
      return { kind: 'text', value: part }
    })
}
