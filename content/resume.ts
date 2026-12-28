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

  summary:
    '现任敬城集团前端负责人，带 ==20 人==团队，负责技术路线、架构治理与研发效能，从零搭建了集团前端==内部开发者平台（IDP）==。此前负责中视 ETC 发行平台前端，==日均发行 10000+==。',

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
        '主导 IDP、Forme 表单引擎、Tenon 画布与 Flowgram 审批流设计器，Flowgram 已在 ERP3 替换旧版设计器',
        '完成 6 大核心仓 SSO 修复，统一企微扫码登录'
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
      name: '敬城集团前端内部开发者平台（IDP）',
      role: '负责人',
      period: '2025.09 - 至今',
      points: [
        '脚手架与 CI 脚本靠复制进各仓，26 份部署脚本演化出 16 种写法，平台升级无法下发',
        '改为单一源、各仓只引用：统一四端脚手架、lint 包与 GitLab CI 模板，Renovate 自动提升级 MR，16 维记分卡每日体检 ==45 个==前端仓',
        '20 个仓切换后 CI 配置压减 ==80%+==，新仓初始化从半天缩至 ==10 分钟=='
      ]
    },
    {
      name: 'Forme 表单页面引擎',
      role: '架构主导',
      period: '2026.09 - 至今',
      points: [
        '各业务仓自行维护上千行的列表与表单页，改一处要多仓同步',
        '设计器与渲染器读同一份零依赖协议，物料可扩展；数据、权限与副作用留在业务代码里',
        '多包发布私服，成为集团新的页面搭建底座，==21 个==业务仓可按板块渐进替换旧页面'
      ]
    },
    {
      name: 'AI 工程化套件',
      role: '独立主导',
      period: '2025.09 - 至今',
      points: [
        '把 CRUD、组件、原型、自测与评审规范做成可安装的 Agent Skills，经 MCP 接入记分卡与 Playwright 回归',
        '标准 CRUD ==分钟级==生成，AI 产出统一过门禁；上线 Token 成本看板，按月核算'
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
