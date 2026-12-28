/** 正文，`==重点==` 会主色加粗 */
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
  /** 每条先写能力，再用事实支撑 */
  summary: { name: string; body: Rich }[]
  /** 每类一行关键词 */
  skills: { name: string; body: string }[]
  companies: Entry[]
  projects: Entry[]
  openSource: { name: string; href: string; desc: string }[]
  education: { school: string; major: string; degree: string }[]
}

/** 一段工作或一个项目 */
export interface Entry {
  name: string
  role: string
  period: string
  points: Rich[]
}
