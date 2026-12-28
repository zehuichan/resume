import type { Resume } from './types'

export const resume: Resume = {
  name: '陈泽辉',
  title: '前端负责人 / 前端架构师',
  avatar: 'avatar.png',
  careerStart: 2015,
  meta: ['广州', '本科', '随时到岗'],
  contacts: [
    { text: 'jasonchenzehui@gmail.com', href: 'mailto:jasonchenzehui@gmail.com' },
    { text: 'github.com/zehuichan', href: 'https://github.com/zehuichan' }
  ],

  summary: [
    {
      name: '能带团队，也能写核心',
      body: '现任集团前端负责人，带 ==20 人==团队定技术路线、抓跨仓治理；IDP、审批流引擎与 Tenon 低代码引擎均由本人设计并主力开发'
    },
    {
      name: '善于把重复问题做成平台',
      body: '从零建起集团前端基建，==45 个==前端仓纳入统一治理，审批流引擎接入 ==5 个==业务系统，自建组件库覆盖 PC、H5 与小程序'
    },
    {
      name: '让 AI 真正进入研发流程',
      body: '编码规范做成可安装的 Skills，平台能力经 MCP 开放给 Agent，再配上自动回归与 Token 成本看板，从生成、验证到成本形成闭环'
    },
    {
      name: '扛过规模化业务',
      body: '负责的 ETC 发行平台==日均发行 10000+==、服务 ==100 万==用户；ERP、国际物流、政务与电商均有完整交付，后台、H5、小程序全端覆盖'
    }
  ],

  skills: [
    { name: '框架与跨端', body: 'Vue 3 / Vue 2、TypeScript、Vite、uni-app、Taro、小程序、H5' },
    { name: '工程化', body: 'Monorepo、GitLab CI/CD、Renovate、Verdaccio、oxlint、Playwright、Sentry' },
    { name: '低代码', body: '表单引擎、画布设计器、审批流设计器、Schema 协议设计' },
    { name: 'AI 工程化', body: 'Cursor、Codex、Agent Skills、MCP' },
    { name: '组件库', body: 'Ant Design Vue、Element UI、Vant、TDesign UniApp' }
  ],

  companies: [
    {
      name: '敬城集团',
      role: '前端负责人',
      period: '2025.09 - 至今',
      points: [
        '统筹技术路线、排期分工、Code Review 与跨仓治理，推动全员按统一规范使用 Cursor / Codex',
        '深度参与 ERP 核心业务开发，覆盖流程、采购、项目跟进与权限；从业务痛点出发，主导建设 IDP、组件库、低代码与审批流引擎',
        '修复 ==6 大==核心业务仓的 SSO 回跳漏洞，上线统一认证企微扫码登录'
      ]
    },
    {
      name: '广州高鼎信息科技有限公司',
      role: '高级前端',
      period: '2023.07 - 2025.08',
      points: [
        '负责和林、双马两套国际物流平台的管理后台与移动 H5，覆盖下单、配载、清关、派送到财务',
        '从零定 Vue 3 技术栈与组件分层，沉淀表格、表单、动态权限等公共能力，支撑 ==4 个==主要项目'
      ]
    },
    {
      name: '广州兴工科技有限公司',
      role: '高级前端',
      period: '2022.11 - 2023.06',
      points: ['整站负责广东科技成果转移转化中心线上平台，前站、管理后台、专家小程序与直播==四端==并行，按期交付']
    },
    {
      name: '广东中视信息科技有限公司',
      role: '高级前端',
      period: '2020.09 - 2022.10',
      points: ['负责 ETC 一站式发行平台前端；独立交付 4S 店支付宝小程序双端，单店月保养 GMV ==40 万==']
    },
    {
      name: '广州创思云网络科技有限公司',
      role: '中级前端',
      period: '2019.04 - 2020.06',
      points: ['独立交付同律人法律咨询 App 前端，用 IM 在线咨询串起课程、支付与订单']
    },
    {
      name: '佛山市电子口岸有限公司',
      role: '中级前端',
      period: '2015.11 - 2019.04',
      points: ['核心开发南海燃气管家、佛山智慧口岸与国药齐富微信商城，覆盖公众号、H5 商城与管理后台']
    }
  ],

  projects: [
    {
      name: '前端内部开发者平台（IDP）',
      role: '负责人',
      period: '2026.07 - 至今',
      points: [
        '以「平台单一源，各仓只引用」重构集团前端工程体系，把 26 份、16 种写法的部署脚本收敛为统一方案，规范一次发版、全仓可升级',
        '一条命令生成后台、H5、小程序等四类新仓；统一 lint 包与 GitLab CI 模板，自托管 Renovate 自动提升级 MR',
        '16 维记分卡持续体检 ==45 个==前端仓，Agent 可经 MCP 查到未达标项和修复提示；==25 个==仓已切换统一 CI，配置从 140～320 行降到 ==25～49 行=='
      ]
    },
    {
      name: 'Flowgram 审批流引擎',
      role: '独立主导',
      period: '2026.10 - 至今',
      points: [
        '自研流程画布，支持递归渲染、条件分支、节点校验与缩放平移；画布与业务解耦，节点配置、人员和存储由业务系统接管',
        '兼容旧设计器的流程数据，存量流程无需迁移；替换 ERP3 旧版设计器，并接入 OA、质检、仓储等共 ==5 个==业务系统'
      ]
    },
    {
      name: 'Brick 三端组件库',
      role: '主导',
      period: '2026.03 - 至今',
      points: [
        '从零建设 PC、H5、小程序==三端==组件库，涵盖远程选项、高级表格、列筛选、手写签名等业务组件，支持按需引入与类型提示',
        '配套文档站、API 文档自动生成、命名校验与标准发版流程；组件文档同时面向开发者与 AI Agent，让 AI 直接用对组件'
      ]
    },
    {
      name: 'Tenon / Forme 低代码引擎',
      role: '架构主导',
      period: '2026.05 - 至今',
      points: [
        '独立主导 Tenon：协议、设计器、渲染器、物料与插件解耦为 ==12 个==包发布私服，Agent 可经 MCP 与人共编同一画布，并在 FIMS、FSSC 完成接入验证',
        '沉淀为新一代表单引擎 Forme：搭建零依赖协议与引擎骨架，首版 ==7 个==包一周内发布，现与团队共建'
      ]
    },
    {
      name: 'AI 工程化套件',
      role: '独立主导',
      period: '2026.05 - 至今',
      points: [
        '把 CRUD、组件与原型规范做成可安装的 Agent Skills，自研 E2E 脚手架接入 Playwright MCP，AI 产出可自动回归',
        '上线 Token 成本看板，自动拉取用量生成团队与个人月度台账，AI 投入可度量、可核算'
      ]
    },
    {
      name: '中视 ETC 一站式发行平台',
      role: '前端负责',
      period: '2020.09 - 2022.10',
      points: [
        '主导选型与框架搭建，把请求、字典与菜单权限收成公共层，高频控件封装为公司级组件库',
        '落地广西、内蒙古、黑龙江、北京、安徽、江苏等省份，累计服务用户 ==100 万=='
      ]
    }
  ],

  openSource: [
    {
      name: 'vue-vben-admin',
      href: 'https://github.com/vbenjs/vue-vben-admin/pulls?q=is%3Apr+author%3Azehuichan+is%3Amerged',
      desc: '合入 5 个 PR，涉及字典 Store、表单与 TableAction'
    },
    { name: 'workbench', href: 'https://zehuichan.github.io/workbench/', desc: 'Vue 3 组件与业务场景实验台' },
    { name: 'element-components', href: 'https://github.com/zehuichan/element-components', desc: '基于 Element UI 的后台业务组件库' },
    { name: 'vant-components', href: 'https://github.com/zehuichan/vant-components', desc: '基于 Vant 的移动端业务组件库' }
  ],

  education: [
    { school: '广东外语外贸大学', major: '工商管理', degree: '本科' },
    { school: '广东机电职业技术学院', major: '应用电子技术', degree: '大专' }
  ]
}
