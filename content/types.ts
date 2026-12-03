/**
 * 带标记的正文：`==重点==` 主色加粗，`` `技术词` `` 等宽，`**加重**` 加粗。
 * 线上版去掉标记，Markdown 把 `==重点==` 写成加粗。
 */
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
  contacts: Contact[]
  summary: Rich
  skills: Skill[]
  companies: Company[]
  /** 数组顺序就是简历、线上版和 Markdown 里的顺序 */
  projects: Project[]
  openSource: OpenSource[]
  education: Education[]
  /** 只进线上版 */
  expectations: Expectation[]
}

export interface Contact {
  text: string
  href: string
}

export interface Skill {
  name: string
  body: Rich
}

export interface Company {
  name: string
  /** 招聘平台上的公司全称；不填用 `name` */
  fullName?: string
  department: string
  role: string
  period: string
  /** 简历上的要点 */
  highlights: Rich[]
  /** 行业词在前、技术在后，只写这段任职里真用过的；线上版复制成「拥有技能」 */
  keywords: string[]
  /** 线上版的「工作内容」「工作业绩」，每条一行，复制时编号 */
  online: { content: string[]; result: string[] }
}

export interface Project {
  name: string
  href?: string
  role: string
  period: string
  /** `full`：简历上写背景、做法、结果、收获四条；`brief`：只写一行结果；`online-only`：只进线上版 */
  show: 'full' | 'brief' | 'online-only'
  scene: Rich
  action: Rich
  result: Rich
  /** 这个项目改了你什么判断，一句话；只在 `full` 上出现 */
  learning?: Rich
}

export interface OpenSource {
  name: string
  href: string
  desc: string
}

export interface Education {
  school: string
  major: string
  degree: string
}

export interface Expectation {
  title: string
  salary: string
  cities: string
}
