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
    '敬城集团前端负责人，带 ==20 人==前端团队，负责前端技术路线决策、排期分工与 Code Review。集团 all in AI、研发全员配备 Cursor，我把团队规范固化为 Agent Skills 与 `create-app` 脚手架：三端模板、brick 组件库、Apifox 接口生成、Sentry 告警与 E2E 回归建仓即接齐，==21== 个业务仓统一按此交付。自研 Tenon 低代码画布、Forme 表单引擎与 Flowgram 审批流设计器，牵头 21 仓从 commonPage 渐进迁移到 Forme。此前负责中视 ETC 一站式发行平台前端，落地多省、==日均发行 10000+==。',

  skills: [
    {
      name: '团队管理',
      body: '敬城带 ==20 人==前端团队，负责排期、分工、Code Review 与技术方案决策，组织 AI-Coding 技术分享；兴工建立分支策略、Code Review 与 CI/CD，中视建立 Code Review 规范。规范落进脚手架与 Skills，不靠口头约定。'
    },
    {
      name: '架构设计',
      body: 'Tenon / Forme 协议先行：设计器与渲染器读同一份文档，物料、插件解耦并拆成可独立发布的包，存量页面按板块渐进迁移；三端（后台 / H5 / 小程序）标准模板配 brick / brick-mobile / brick-mini（Ant Design Vue / Vant / TDesign UniApp）；Flowgram 包结构对齐 Vue Flow。'
    },
    {
      name: '前端工程化',
      body: '主导 `vite` / monorepo 与 GitLab CI/CD；`create-app`、`create-e2e` 发布私服，==21== 个业务仓统一建仓并接入回归；Apifox 作为 OpenAPI 真相源，`openapi-ts-request` 统一生成类型、请求与错误码语义。'
    },
    {
      name: '质量与稳定性',
      body: '请求层、权限、字典与异常兜底先定规范再写业务；Sentry SOP 全量接入，Issue 推送企微告警群；业务仓用 `create-e2e` 接入 Playwright 回归，agent-browser 辅助探路写测；神策 / 友盟埋点统一接入。'
    },
    {
      name: 'AI 工程化',
      body: '集团研发全员 `Cursor`，维护团队 `agent-skills`：`vue-vben-crud`、`vue-components-practices`、`ui-autotest`、`first-principles-review`；`e2e-module-sop` 随 `create-e2e` 下发，Agent 按团队标准产码与写测。'
    },
    {
      name: '跨端研发',
      body: '物流、科技成果、ETC、商城、燃气等项目中，用 `vue2/3`、`taro`、`uniapp` 与原生小程序交付 H5、公众号、小程序与后台，多端共用同一套工程规范。'
    }
  ],

  companies: [
    {
      name: '敬城集团',
      fullName: '佛山敬城投资管理有限公司',
      department: '技术中心',
      role: '前端负责人',
      period: '2025.09 - 至今',
      highlights: [
        '带 ==20 人==前端团队，负责排期、分工、Code Review 与规范推广，前端技术路线与方案由本人决策，组织 AI-Coding 技术分享',
        '集团 all in AI、研发全员 Cursor，0-1 搭建前端基建主链路（脚手架、三端模板、brick、OpenAPI、Sentry、CI/CD、埋点）、Tenon / Forme 低代码、Flowgram 审批流与 Agent Skills',
        'ERP / QMS / SRM / OA / CRM 等 ==21== 个业务仓统一建仓、接口与回归口径，全员 AI 产出按同一套规范合入生产；牵头 21 仓从 commonPage 渐进迁移到 Forme（新板块先上、旧板块逐步迁）'
      ],
      keywords: [
        '集团中后台',
        'ERP',
        '低代码',
        '前端架构',
        'Vue3',
        'TypeScript',
        'Vite',
        'monorepo',
        'Ant Design Vue',
        'Vant',
        'TDesign UniApp',
        'OpenAPI',
        'Playwright',
        'Sentry',
        'GitLab CI/CD',
        'Cursor',
        'Agent Skills',
        'MCP'
      ],
      online: {
        content: [
          '担任前端负责人，带领 20 人前端团队，负责排期、分工、Code Review 与规范推广，前端技术路线与方案由本人决策，组织 AI-Coding 技术分享；集团 all in AI、研发全员配备 Cursor，由本人制定 AI 编码标准与落地链路',
          '主导前端基建主链路：规范固化为可安装脚手架，建仓即带三端模板、brick 组件与回归层；Apifox 作为接口唯一真相源，生成类型与请求；Sentry SOP 全量接入，Issue 推送企微告警群；GitLab CI/CD 自动部署，神策 / 友盟埋点统一接入',
          '架构主导 Tenon 低代码画布：Schema 协议先行，设计器、渲染器、物料与插件解耦，业务仓接入 @tenon/plugin 一行即可；Agent 经 MCP 读写同一份 Schema，写操作需人工审批',
          '架构主导 Forme 表单页面引擎：按协议 → 引擎 → 物料 kit → 成品壳分层，设计器与渲染器读同一份 FormDocument，@forme/plugin 以一个 Vite 插件接入；独立开发 Flowgram 审批流设计器，兼容 EasyProcess 存量流程',
          '独立主导 GeorgeGroup Agent Skills：把提示词做成可安装 Skills（vue-vben-crud、组件实践、UI 自测、第一性原理评审），E2E SOP 随 create-e2e 下发，回归统一走 Playwright'
        ],
        result: [
          'create-app@1.0.0、create-e2e@1.2.0 发布私服，新仓从开局到可回归一次给齐；ERP / QMS / SRM / OA / CRM 等 21 个业务仓统一运行这套链路',
          '人工搭建与 Agent 共用一份 Schema，@tenon/* 1.x 已接入 FIMS 业务仓；官网 https://tenon.gbuilderchina.com/',
          'Forme 7 个包、Flowgram 全套发布私服；制定 21 个业务仓渐进迁移路线：新板块直接上 Forme，旧路由保留 commonPage 按板块逐步迁移，迁移期间旧板块照常运行',
          '标准 CRUD 分钟级生成；20 人团队的 Cursor 产出按同一套 Skills 落进脚手架回归层，评审与 UI 自测纳入日常流程'
        ]
      }
    },
    {
      name: '广州高鼎信息科技有限公司',
      department: '技术中心',
      role: '高级前端',
      period: '2023.07 - 2025.08',
      highlights: [
        '负责和林、双马两套国际物流平台，交付 `vue3` 管理后台与移动 H5，覆盖运营、客户、仓库、客服、派送等多角色端',
        '从零定 `vue3` 技术栈与组件分层，围绕订单、配载、出仓、财务与报表建设 Table / CRUD、Schema 表单、权限、字典与精度计算等公共能力',
        '持续交付 ==4 个==主要前端项目，公共能力支撑两条产品线长期迭代'
      ],
      keywords: [
        '国际物流',
        '订舱',
        '配载',
        '清关',
        '多角色端',
        'Vue3',
        'TypeScript',
        'Schema 表单',
        'CRUD',
        '动态权限',
        '移动 H5',
        '微信支付'
      ],
      online: {
        content: [
          '负责 Holen（和林）、SM（双马）两套国际物流平台研发，交付 Vue3 管理后台与移动 H5，覆盖运营、客户、仓库、客服、派送等多角色端',
          '主导和林前端架构与迭代：从零定 Vue3 技术栈与组件分层，围绕订单、配载、出仓、财务、目的港与报表等业务域，持续建设 Table / CRUD、表单、权限、字典与精度计算等公共能力',
          '负责双马双端研发：管理端落地 Schema 表单、增强表格、动态菜单与按钮级权限；移动端完成多角色路由、列表缓存及微信支付等核心链路'
        ],
        result: [
          '持续交付两套物流平台、4 个主要前端项目，核心流程覆盖下单、仓储、配载、出仓、清关、派送、签收、财务与报表',
          '沉淀 Table / CRUD、Schema 表单、动态权限与移动端缓存等公共能力，支撑两条产品线长期迭代'
        ]
      }
    },
    {
      name: '广州兴工科技有限公司',
      department: '技术中心',
      role: '高级前端',
      period: '2022.11 - 2023.06',
      highlights: [
        '整站负责广东科技成果转移转化中心线上平台，前站、管理后台、专家小程序与直播==四端==并行',
        '担任前端主程，建立分支策略、Code Review 与 CI/CD，把问题前置到提交阶段'
      ],
      keywords: ['科技成果转化', '众包平台', '小程序', '直播', 'zego 音视频', '超级白板', 'OSS 上传', 'Code Review', 'CI/CD'],
      online: {
        content: [
          '整站负责广东科技成果转移转化中心线上平台：前站、管理后台、专家小程序与直播四端并行开发',
          '统一请求层、缓存与工具函数，OSS 上传、动态录入等重复表单抽成业务组件；直播侧接 zego 音视频与超级白板',
          '担任前端主程，建立分支策略、Code Review 与 CI/CD，把问题前置到提交阶段'
        ],
        result: ['四端按期上线，公共组件与工具层被后续需求直接复用，专家直播稳定开播']
      }
    },
    {
      name: '广东中视信息科技有限公司',
      department: '技术中心',
      role: '高级前端',
      period: '2020.09 - 2022.10',
      highlights: [
        '负责 ETC 一站式发行平台前端，主导选型与框架搭建，把请求、字典、菜单权限重构为公共基础层',
        '高频控件基于 `element-ui` 做成公司级组件库发布私服，同期建立 Code Review 规范',
        '独立开发 4S 店 SAAS 支付宝小程序，用户端与商户端一人交付'
      ],
      keywords: ['ETC 发行', '支付宝生态', '支付宝小程序', 'Vue2', 'element-ui', '组件库', 'npm 私服', 'OCR', 'Code Review'],
      online: {
        content: [
          '负责中视 ETC 一站式发行平台前端：主导选型与框架搭建，把请求、字典、菜单权限重构为公共基础层',
          '高频控件基于 element-ui 做成公司级组件库发布私服，同期建立 Code Review 规范',
          '独立开发 4S 店 SAAS 支付宝小程序：定双端结构与接口约定，OSS 上传、OCR、车牌输入、选择器等高频交互一次封装、两端复用'
        ],
        result: [
          'ETC 平台落地广西、内蒙古、黑龙江、北京、安徽、江苏等省份，日均发行 10000+，累计服务用户 100 万',
          '4S 店单店月保养 GMV 做到 40 万，后续接入支付宝域内消息与灯火平台承接投放',
          '公司级组件库让高频控件跨项目复用'
        ]
      }
    },
    {
      name: '广州创思云网络科技有限公司',
      department: '技术部',
      role: '中级前端',
      period: '2019.04 - 2020.06',
      highlights: [
        '独立开发同律人法律咨询 App，前端搭建与接口联调一人完成',
        '参与前端小组技术选型与框架搭建，设计可复用基础组件并落地动态路由'
      ],
      keywords: ['法律咨询', '移动端 App', '在线支付', 'IM', 'tim-js-sdk', '动态路由'],
      online: {
        content: [
          '独立开发同律人法律咨询移动端 App：前端搭建与接口联调，在线咨询接 tim-js-sdk，分享配置与图片上传抽成公共能力',
          '参与前端小组技术选型与框架搭建，设计可复用基础组件并落地动态路由'
        ],
        result: ['整站独立交付，IM 在线咨询串起课程、支付与订单']
      }
    },
    {
      name: '佛山市电子口岸有限公司',
      department: '技术部',
      role: '中级前端',
      period: '2015.11 - 2019.04',
      highlights: [
        '从页面开发成长到整站交付，开始独立负责技术选型、工程搭建与疑难排查',
        '核心开发南海燃气管家、佛山智慧口岸与国药齐富微信商城，覆盖公众号前站、H5 商城、管理后台与分级权限'
      ],
      keywords: ['口岸政务', '燃气服务', '医药电商', 'Vue2', 'Vuex', 'Vue Router', 'axios', '公众号', 'H5 适配', '按钮级权限'],
      online: {
        content: [
          '从页面开发成长到整站交付，开始独立负责技术选型、工程搭建与疑难排查',
          '核心开发南海燃气管家：负责前站与配套后台，用全局 filters 与 require.context 自动注册 vuex module',
          '核心开发佛山智慧口岸：router.beforeEach 配合 addRoutes 做动态菜单，v-permission 指令统一按钮级权限',
          '核心开发国药齐富微信商城：统一 axios 请求与异常兜底，重复表单抽成业务组件'
        ],
        result: [
          '燃气管家把用户预约、后台派单、师傅现场回填接成闭环，覆盖安装、维修、安检等多类民生服务',
          '智慧口岸菜单与按钮双层权限支撑分级管理，查验与预警模块长期稳定运行',
          '国药商城交付商品浏览、购物车、下单支付、医生预约与积分卡券全链路页面'
        ]
      }
    }
  ],

  projects: [
    {
      name: '敬城集团前端基建主链路',
      role: '负责人 · 体系主导',
      period: '2025.09 - 至今',
      show: 'full',
      scene:
        '20 人前端团队并行支撑集团后台、H5、小程序，各仓模板、组件、接口与测试各自维护，新仓反复从零搭建；全员用 Cursor 后，写法差异被成倍放大。',
      action:
        '定下「规范进工具、不靠口头约定」的路线：`create-app` 建仓即带三端模板、brick 三端组件与回归层；Apifox 作为接口唯一真相源，生成类型与请求；Sentry SOP、GitLab CI/CD、神策 / 友盟埋点统一接入，Issue 推送企微告警群。',
      result:
        '`create-app@1.0.0`、`create-e2e@1.2.0` 发布私服，新仓从开局到可回归一次给齐；ERP / QMS / SRM / OA / CRM 等 ==21== 个业务仓、==20 人==团队统一运行这套链路。',
      learning: '团队一旦用 AI 写代码，口头规范就管不住；规范要做成建仓即带的工具和回归层，才会真的被执行。'
    },
    {
      name: 'Tenon 低代码画布引擎',
      href: 'https://tenon.gbuilderchina.com/',
      role: '架构主导',
      period: '2026.07 - 至今',
      show: 'full',
      scene: '中后台表单、表格、流程页重复开发成本高；需要在现有 pro-code 体系内补上可视化搭建，不另起一套，并让 Agent 操作同一画布。',
      action:
        'Schema 协议先行，设计器、渲染器、物料与插件按协议解耦，拆成可独立发布的包；业务仓接入 `@tenon/plugin` 一行即可；Agent 经 MCP 读写同一份 Schema，写操作需人工审批。',
      result: '人工搭建与 Agent 共用一份 Schema；`@tenon/*` 1.x 已接入 FIMS 业务仓；官网 https://tenon.gbuilderchina.com/。',
      learning: '先把协议定稳再写设计器：人和 Agent 改的是同一份 Schema，Agent 的写操作必须留人工审批这道口。'
    },
    {
      name: 'Forme 表单页面引擎',
      role: '架构主导',
      period: '2026.09 - 至今',
      show: 'full',
      scene:
        '业务仓的列表与表单页依赖各仓自维护的 commonPage（`views/common/index.vue` 单文件 1400+ 行，tabs / tabs-form 各近千行），改一处要多仓同步。',
      action:
        '按协议 → 引擎 → 物料 kit → 成品壳分层：零依赖 `@forme/protocol` 定义 FormDocument，设计器与渲染器读同一份文档；ant-design-vue 物料注册进 registry，数据、权限与副作用留在宿主 pro-code；`@forme/plugin` 以一个 Vite 插件接入设计器路由与跨窗口实时预览。',
      result:
        '7 个包发布私服，团队成员在其上扩展搜索、表格物料与事件契约；制定 ==21== 个业务仓渐进迁移路线：新板块直接上 Forme，旧路由保留 commonPage 按板块逐步迁移，迁移期间旧板块照常运行。',
      learning: '换掉存量页面靠按板块渐进，不靠一次替换；引擎只管页面结构，数据、权限和副作用留给宿主。'
    },
    {
      name: 'GeorgeGroup Agent Skills · AI 编码基建',
      role: '独立主导',
      period: '2025.09 - 至今',
      show: 'full',
      scene: '集团 all in AI，研发全员配备 `Cursor`；CRUD 产出变快，但目录、写法与自测各凭习惯，难以直接合入生产。',
      action:
        '把提示词做成可安装 Skills：`vue-vben-crud` 管 CRUD 骨架，组件实践、UI 自测、第一性原理评审各成一项；E2E SOP 随 `create-e2e` 下发，回归统一走 Playwright；配套 AI-Coding 技术分享推广到全员。',
      result: '标准 CRUD ==分钟级==生成；==20 人==团队的 Cursor 产出按同一套 Skills 落进脚手架回归层，评审与 UI 自测纳入日常流程。',
      learning: 'AI 让产出变快，瓶颈就挪到了评审和自测；提示词要做成能安装、能回归的 Skills，团队才复用得起来。'
    },
    {
      name: '中视 ETC 一站式发行平台',
      role: '前端负责',
      period: '2020.09 - 2022.10',
      show: 'full',
      scene: '全国 ETC 发行平台对接多省发行方，客货车发行、通行扣费、售后与车主服务压在同一套后台。',
      action:
        '负责选型与框架搭建，把请求、字典、菜单权限重构为公共基础层；高频控件基于 `element-ui` 做成业务组件库发布私服，同期建立 Code Review 规范。',
      result: '落地广西、内蒙古、黑龙江、北京、安徽、江苏等省份，==日均发行 10000+==，累计服务用户 100 万；公司级组件库跨项目复用。',
      learning: '多个省份共用一套后台时，先把请求、字典和权限收成公共层，再往上叠各省的差异。'
    },
    {
      name: 'Flowgram 审批流设计器',
      role: '独立主导',
      period: '2026.10 - 至今',
      show: 'brief',
      scene: '审批流程（发起、审批、抄送、条件、结束）原由 EasyProcess 设计器承载，存量流程数据需要直接沿用。',
      action: '迁入 EasyProcess 的递归渲染、条件分支、校验角标与平移缩放；节点配置、人员、部门与持久化交给宿主，设计器只负责画布。',
      result: '文档结构兼容 EasyProcess JSON，存量流程直接读取；包结构对齐 Vue Flow，core 与背景、控件、缩略图分包，全套发布私服。'
    },
    {
      name: '和林国际物流信息管理系统',
      role: '架构主导',
      period: '2023.07 - 2025.08',
      show: 'brief',
      scene: '国际物流全链路系统，前端同时覆盖后台重表单流转与公众号下单查货。',
      action: '从零定 `vue3` 技术栈与组件分层，请求、权限、表单、字典先做成基础层，业务流程再往上叠。',
      result: '基础层先行的 `vue3` 架构支撑下单、配载、订舱、清关、派送、签收、财务 ==7 大模块==稳定运行，用户端与管理端共用组件持续迭代。'
    },
    {
      name: '广东科技成果转移转化中心线上平台',
      role: '整站负责 · 前端主程',
      period: '2022.11 - 2023.06',
      show: 'brief',
      scene: '科技成果转移转化平台连接专家成果、知识产权与企业需求，前站、管理后台、专家小程序与直播四端并行。',
      action: '统一请求层、缓存与工具函数，OSS 上传、动态录入等重复表单抽成业务组件；直播侧接入 zego 音视频与超级白板；建立分支策略、Code Review 与 CI/CD。',
      result: '==四端==按期上线；分支策略、Code Review 与 CI/CD 把问题前置到提交阶段，公共组件与工具层被后续需求直接复用。'
    },
    {
      name: '4S 店 SAAS 系统',
      role: '独立开发',
      period: '2022.02 - 2022.08',
      show: 'brief',
      scene: '基于支付宝芝麻 GO、花呗分期的 4S 店营销工具，用户端承接活动、商户端负责运营，一人负责双端。',
      action: '定下双端结构与接口约定，OSS 上传、OCR、车牌输入、选择器等高频交互一次封装、两端复用。',
      result: '单店月保养 GMV ==40 万==，后续接入支付宝域内消息与灯火平台承接投放。'
    },
    {
      name: '同律人 · 法律咨询',
      role: '独立开发',
      period: '2020.01 - 2020.07',
      show: 'online-only',
      scene: '法律咨询 App，覆盖内容课程、在线咨询、支付、订单与钱包，一人从零做到上线。',
      action: '前端搭建与接口联调独立完成；在线咨询接入 `tim-js-sdk`，分享配置与图片上传抽成公共能力。',
      result: '整站独立交付，==IM 在线咨询==串起课程、支付与订单。'
    },
    {
      name: '国药齐富微信商城',
      role: '核心开发',
      period: '2018.12 - 2019.12',
      show: 'online-only',
      scene: '医药电商 H5 商城，从药品、保健、医疗器械、医生预约到下单支付，都在同一套移动端壳里。',
      action: '统一 `axios` 请求与异常兜底，多机型适配用 postcss-px-to-viewport 收口；地址、预约、优惠券等重复表单抽成业务组件。',
      result: '交付商品浏览、购物车、下单支付、医生预约与积分卡券==全链路==，请求层与组件沿用到后续版本。'
    },
    {
      name: '南海燃气 · 燃气管家',
      role: '核心开发',
      period: '2017.08 - 2019.03',
      show: 'online-only',
      scene: '燃气用户、客服与施工师傅共用公众号加后台，缴费报数到安装、改管、维修、安检线上流转。',
      action: '负责前站与配套后台；用全局 filters 与 `require.context` 自动注册 vuex module，省掉多模块重复接线。',
      result: '用户预约、后台派单、师傅现场回填接成闭环，覆盖安装、维修、安检等==多类民生服务==。'
    },
    {
      name: '佛山智慧口岸',
      role: '核心开发',
      period: '2018.01 - 2018.07',
      show: 'brief',
      scene: '「单一窗口」延伸的口岸信息化平台，查验管理、集装箱动态与多类预警按机构与角色分权。',
      action: '用 `router.beforeEach` 配合 addRoutes 做动态菜单，以 ==v-permission== 指令统一按钮级校验。',
      result: '菜单与按钮双层权限支撑分级管理，查验与预警模块长期稳定运行。'
    }
  ],

  openSource: [
    {
      name: 'workbench',
      href: 'https://zehuichan.github.io/workbench/',
      desc: 'Vue · 可编辑表格工作台（PlusTable / Filters）· 含 ERP 联动场景 playground'
    },
    {
      name: 'element-components',
      href: 'https://github.com/zehuichan/element-components',
      desc: 'Vue · 基于 element-ui 二次封装的业务组件库 · PC 管理后台场景'
    },
    {
      name: 'vant-components',
      href: 'https://github.com/zehuichan/vant-components',
      desc: 'Vue · 基于 vant-ui 二次封装的业务组件库 · 移动端业务场景'
    }
  ],

  education: [
    { school: '广东外语外贸大学', major: '工商管理', degree: '本科' },
    { school: '广东机电职业技术学院', major: '应用电子技术', degree: '大专' }
  ],

  expectations: [
    { title: '前端负责人', salary: '20-28K', cities: '广州，佛山' },
    { title: '前端架构师', salary: '20-28K', cities: '广州' },
    { title: '高级前端工程师', salary: '18-25K', cities: '广州，佛山' }
  ]
}
