/** 带标记的正文：`==重点==` 主色加粗，`` `技术词` `` 等宽 */
export type Rich = string

export interface Resume {
  name: string
  title: string
  /** `public/` 下的头像文件名 */
  avatar: string
  /** 工作年限从这一年算起 */
  careerStart: number
  /** 页头年限后面的几项，如城市、学历、到岗时间 */
  meta: string[]
  contacts: { text: string; href: string }[]
  summary: Rich
  skills: { name: string; body: Rich }[]
  companies: Company[]
  projects: Project[]
  openSource: { name: string; href: string; desc: string }[]
  education: { school: string; major: string; degree: string }[]
}

export interface Company {
  name: string
  role: string
  period: string
  highlights: Rich[]
  keywords: string[]
}

export interface Project {
  name: string
  href?: string
  role: string
  period: string
  /** `full`：写背景、做法、结果、收获四条；`brief`：只写一行结果 */
  show: 'full' | 'brief'
  scene: Rich
  action: Rich
  result: Rich
  /** 只在 `full` 上出现 */
  learning?: Rich
}
