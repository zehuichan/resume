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
    '敬城集团前端负责人，带 ==20 人==团队负责技术路线、架构治理与研发效能。0-1 搭建集团前端==内部开发者平台（IDP）==，以单一源收口脚手架、规范、CI 模板、自动升级与 16 维记分卡，纳管 ==45 个==前端仓、支撑 ==21 个==业务仓交付，新仓初始化从半天缩至 ==10 分钟==、业务仓 CI 配置压减 ==80%+==；围绕 `Cursor` / `Codex` 落地 Skills、MCP 与 Token 成本治理。自研 Forme 表单引擎、Tenon 画布与 Flowgram 审批流，向 `vue-vben-admin` 合入 ==5 个 PR==；此前负责中视 ETC 发行平台，落地多省、==日均发行 10000+==。',

  skills: [
    {
      name: '研发平台 IDP',
      body: '`platform` 单一源维护脚手架、`@platform/*` lint、部署命令与 GitLab CI 模板（`include` + `ci-v*` tag），自托管 Renovate 自动提升级 MR；`catalog-info.yaml` + 16 维记分卡与门户度量 ==45 个==前端仓。'
    },
    {
      name: 'AI 工程化',
      body: '全员 `Cursor` / `Codex` 落地：沉淀可安装 `agent-skills`（CRUD、组件、原型、自测、评审），打通 `@platform/mcp`、Tenon MCP 与 Playwright MCP，上线 AI Token 成本看板并组织全员 `vibe-coding` 分享。'
    },
    {
      name: '低代码与架构',
      body: 'Forme / Tenon 协议先行：设计器与渲染器读同一文档，物料与插件解耦发包，存量页面按板块渐进迁移；`brick` 三端组件库（Ant Design Vue / Vant / TDesign UniApp）；Flowgram 对齐 Vue Flow。'
    },
    {
      name: '质量与稳定性',
      body: '请求层（幂等键）、权限、字典与异常兜底先定规范；`@platform/*` lint + `lefthook` + CI `verify` 自动门禁；Apifox 生成 OpenAPI 请求层，Sentry 企微告警，`create-e2e` 接入 Playwright 回归。'
    },
    {
      name: '团队与跨端',
      body: '敬城带 ==20 人==团队统筹技术路线、排期与跨仓治理，规范进工具不靠口头约定；此前于兴工、中视建组件库、分支策略与 Code Review；具备后台、H5、公众号与小程序（`vue2/3`、`uniapp`、`taro`）全端交付经验。'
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
        '带 ==20 人==前端团队，统筹技术路线、排期分工、Code Review 与跨仓治理，推动全员 `Cursor` / `Codex` 按统一规范交付并建立月度 Token 成本核算',
        '0-1 建设集团前端==内部开发者平台（IDP）==：收口脚手架、lint、CI 模板、Renovate 与 16 维记分卡门户，纳管 ==45 个==前端仓，新仓就绪从半天缩至 ==10 分钟==、CI 配置压减 ==80%+==',
        '架构主导 Forme 表单引擎、Tenon 画布与 Flowgram 审批流，终结 ==21 个==业务仓重复维护千行级 commonPage；同期完成 6 大核心仓 SSO 修复与统一企微扫码登录'
      ],
      keywords: [
        '集团中后台',
        'ERP',
        '内部开发者平台(IDP)',
        '低代码',
        '前端架构',
        'Vue3',
        'TypeScript',
        'Vite',
        'Monorepo',
        'Ant Design Vue',
        'Vant',
        'TDesign UniApp',
        'OpenAPI',
        'oxlint',
        'Playwright',
        'Sentry',
        'Verdaccio',
        'GitLab CI/CD',
        'Renovate',
        'Cursor',
        'Codex',
        'Agent Skills',
        'MCP'
      ],
      online: {
        content: [
          '团队管理：带领 20 人前端团队，统筹技术路线、排期分工、Code Review 与跨仓治理；制定全员 Cursor / Codex 编码标准与 Token 成本治理，组织 vibe-coding 分享',
          '内部开发者平台（IDP）：建设 platform Monorepo，坚持「单一源、引用不复制」，集中维护 create-app 四端脚手架、5 个 @platform/*-config lint 包、@platform/deploy 与 GitLab CI 模板（include + ci-v* 受保护 tag），自托管 Renovate 自动提升级 MR',
          '仓库目录与度量：各仓用 catalog-info.yaml 登记负责人与生命周期，定时扫描 16 个维度生成记分卡；静态门户提供能力目录、记分卡、版本矩阵、黄金路径与 AI 五页，@platform/mcp 让业务仓 Agent 查未达标项并领取修复提示词',
          '基础黄金路径：搭建 Verdaccio 私服与 brick 三端组件库，Apifox 作为 OpenAPI 真相源生成请求层，统一接入 Sentry 企微告警、神策 / 友盟埋点与 create-e2e Playwright 回归层',
          '低代码与 AI 套件：架构主导 Forme 表单引擎、Tenon 画布与 Flowgram 审批流，协议先行、物料解耦发包；沉淀可安装 Agent Skills 与 Playwright MCP，上线 Cursor Admin API Token 成本看板'
        ],
        result: [
          'CI 与跨仓治理提效：门户每日自动体检 45 个前端仓（16 维记分卡）；20 个仓切换统一 CI 模板后，.gitlab-ci.yml 从 140~320 行降至 25~49 行（配置量压减 80%+），26 份 16 种重复部署脚本清零；规范与工具链升级从人工逐仓同步（人天级）转为平台单次发版 + Renovate 自动提 MR',
          '黄金路径交付提速：四端脚手架、lint 规范包、三端组件库与 E2E 回归全套托管私服，新业务仓从手工拷模板配环境（半天）缩至一条命令 10 分钟内就绪，21 个核心业务仓统一运行；同期完成 6 大核心仓 SSO 漏洞修复与企微扫码登录上线',
          '低代码降本复用：Forme 多包与 Flowgram 全套发布私服，Flowgram 已替换 ERP3 旧版 EasyProcess；Tenon 1.x（12 包）接入 FIMS、FSSC，后续演进收口至 Forme，终结 21 仓各自维护千行级 commonPage 的重复开发，按板块零停机渐进迁移',
          'AI 效能与成本可控：标准 CRUD 分钟级生成，20 人团队 AI 产出按同一 Skills 落入门禁与 Playwright 回归层，Cursor 月度台账实现 AI 消耗可度量、可核算；向 vue-vben-admin 开源社区合入 5 个 PR'
        ]
      }
    },
    {
      name: '广州高鼎信息科技有限公司',
      department: '技术中心',
      role: '高级前端',
      period: '2023.07 - 2025.08',
      highlights: [
        '负责和林、双马两套国际物流平台，交付 `vue3` 管理后台与移动 H5，覆盖运营、客户、仓库、客服、派送多角色端',
        '从零定 `vue3` 技术栈与组件分层，沉淀 Table / CRUD、Schema 表单、动态权限、字典与精度计算等公共能力，支撑 ==4 个==主要项目长期迭代'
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
        '整站负责广东科技成果转移转化中心线上平台，前站、管理后台、专家小程序与直播==四端==并行按期交付',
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
        '负责 ETC 一站式发行平台前端，主导选型与基础层重构；基于 `element-ui` 沉淀公司级组件库发布私服并建立 Code Review 规范',
        '独立交付 4S 店 SAAS 支付宝小程序（用户端与商户端双端），单店月保养 GMV 做到 ==40 万=='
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
        '独立交付同律人法律咨询 App（前端搭建、IM 在线咨询与接口联调），参与前端小组选型、基础组件与动态路由建设'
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
        '成长为整站交付骨干，核心开发南海燃气管家、佛山智慧口岸与国药齐富微信商城，覆盖公众号、H5 商城、管理后台与分级权限'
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
      name: '敬城集团前端内部开发者平台（IDP）',
      role: '负责人 · 平台主导',
      period: '2025.09 - 至今',
      show: 'full',
      scene:
        '20 人团队并行支撑后台、H5、小程序，规则与脚本从模板复制进各仓后持续漂移：27 份 `.gitlab-ci.yml` 无一复用 `include`，`rsync-dist.sh` 演化出 26 份 16 种写法，平台升级无从下发；全员接入 AI 后差异被成倍放大。',
      action:
        '以「平台资产单一源，各仓引用不复制」建设 `platform` Monorepo，集中维护 `create-app` 四端脚手架、5 个 `@platform/*-config` lint 包、`@platform/deploy` 与 GitLab CI 模板（`include` + `spec:inputs`，受保护 `ci-v*` tag 锁版本），自托管 Renovate 只提平台资产升级 MR；各仓以 `catalog-info.yaml` 登记元数据，定时扫描 ==16 个==维度生成记分卡，静态门户提供能力目录、记分卡、版本矩阵、黄金路径与 AI 五页，`@platform/mcp` 让业务仓 Agent 查询未达标项并领取修复提示词。',
      result:
        '门户每日自动体检 ==45 个==前端仓；==20 个==仓切换 `ci-v1.0.0` 后配置从 140~320 行降至 25~49 行（压减 ==80%+==），26 份部署脚本副本清零；跨仓升级从人工逐仓同步（人天级）转为单次发版 + Renovate 自动提 MR；新仓初始化从半天缩至 ==10 分钟==，配套私服与 `brick` / `create-e2e` 贯通建仓到发版黄金路径。',
      learning: '漂移靠复制和口头约定止不住：先扫描量出基线，再把规范改成「引用 + 自动升级 MR + 记分卡」，治理才看得见、守得住。'
    },
    {
      name: 'Forme 表单页面引擎',
      role: '架构主导',
      period: '2026.09 - 至今',
      show: 'full',
      scene:
        '业务仓列表与表单页长期依赖各仓自维护的 commonPage（单文件 1400+ 行，tabs / tabs-form 各近千行），改一处需多仓同步；同时需要统一收口此前的低代码探索。',
      action:
        '按协议 → 引擎 → 物料 kit → 成品壳分层：零依赖 `@forme/protocol` 定义 FormDocument，设计器与渲染器读同一份文档；Ant Design Vue 物料注册进 registry，数据、权限与副作用留在宿主 pro-code；`@forme/plugin` 以一个 Vite 插件接入设计器路由与跨窗口实时预览。',
      result:
        '多包发布私服并由团队成员持续扩展搜索、表格物料与事件契约；确立为集团新一代页面搭建底座（承接替代 Tenon），终结 ==21 个==业务仓各自维护千行级 commonPage 的重复开发，新板块直接复用底座、旧路由按板块零停机渐进替换。',
      learning: '换掉存量页面靠按板块渐进，不靠一次重写；引擎只管页面结构，数据、权限和副作用留给宿主。'
    },
    {
      name: 'GeorgeGroup AI 工程化套件（Skills · MCP · 成本治理）',
      role: '独立主导',
      period: '2025.09 - 至今',
      show: 'full',
      scene:
        '集团全员配备 `Cursor` 与 `Codex` 后，CRUD 产出明显提速，但目录结构、代码写法与自测各凭习惯，难以直接合入生产，团队 AI Token 消耗也缺乏透明度量。',
      action:
        '把团队规范做成可安装的 Agent Skills（CRUD、组件实践、原型、UI 自测、第一性原理评审）；将 `e2e-module-sop` 与锁定版 Playwright MCP 随 `create-e2e` 下发，配合 `@platform/mcp` 让 Agent 按记分卡定向修复；上线 AI Token 成本看板（Cursor Admin API 月度台账）并组织全员 `vibe-coding` 分享。',
      result:
        '标准 CRUD ==分钟级==生成；==20 人==团队的 AI 产出按同一套 Skills 进入门禁与 Playwright 回归层，代码评审、UI 自测与 Token 成本核算纳入日常研发流程。',
      learning: 'AI 让写代码变快后，瓶颈立刻挪到评审、验证与成本控制；规范做成可安装、可自动回归的 Skills，团队才真正用得起来。'
    },
    {
      name: 'Tenon 低代码画布引擎',
      href: 'https://tenon.gbuilderchina.com/',
      role: '架构主导',
      period: '2026.07 - 2026.11',
      show: 'brief',
      scene: '中后台表单、表格与流程页重复开发成本高，需要在现有 pro-code 体系内补上可视化搭建，并让 Agent 通过 MCP 操作同一画布。',
      action:
        'Schema 协议先行，设计器、渲染器、物料与插件解耦拆成 12 个独立发布的 `@tenon/*` 包，业务仓一行接入 `@tenon/plugin`；Agent 经 MCP 读写同一份 Schema，写操作保留人工审批关口。',
      result:
        '验证协议先行与人机共编路线：==12 个== `@tenon/*` 包发布私服并接入 FIMS、FSSC 等业务仓，Agent 经 MCP 读写同一 Schema（写操作人工审批）；后续表单页面演进统一收口至 Forme。'
    },
    {
      name: 'Flowgram 审批流设计器',
      role: '独立主导',
      period: '2026.10 - 至今',
      show: 'brief',
      scene: '审批流程（发起、审批、抄送、条件、结束）原由旧版 EasyProcess 设计器承载，需要升级画布体验同时直接沿用存量流程数据。',
      action: '迁入递归渲染、条件分支、校验角标与平移缩放；节点配置、人员、部门与持久化留在宿主，设计器专注画布。',
      result:
        '文档结构兼容 EasyProcess JSON，存量流程零迁移读取；包结构对齐 Vue Flow，==6 个==子包加伞包发布私服，已在 ERP3 正式替换旧版设计器。'
    },
    {
      name: '中视 ETC 一站式发行平台',
      role: '前端负责',
      period: '2020.09 - 2022.10',
      show: 'full',
      scene: '全国 ETC 发行平台对接多省发行方，客货车发行、通行扣费、售后与车主服务压在同一套后台。',
      action:
        '主导技术选型与框架搭建，将请求、字典与菜单权限收成公共基础层；高频控件基于 `element-ui` 封装为公司级组件库发布私服，同期建立 Code Review 规范。',
      result: '落地广西、内蒙古、黑龙江、北京、安徽、江苏等省份，==日均发行 10000+==，累计服务用户 ==100 万==；公司级组件库跨项目复用。',
      learning: '多省共用一套后台时，先把请求、字典和权限收成公共层，再往上叠各省差异。'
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
      action: '统一请求层、缓存与工具函数，重复表单抽成业务组件；直播侧接入 zego 音视频与超级白板；建立分支策略、Code Review 与 CI/CD。',
      result: '==四端==按期上线；分支策略、Code Review 与 CI/CD 将问题前置到提交阶段，公共组件与工具层被后续需求直接复用。'
    },
    {
      name: '4S 店 SAAS 系统',
      role: '独立开发',
      period: '2022.02 - 2022.08',
      show: 'brief',
      scene: '基于支付宝芝麻 GO、花呗分期的 4S 店营销工具，用户端承接活动、商户端负责运营，一人负责双端。',
      action: '定下双端结构与接口约定，OSS 上传、OCR、车牌输入与选择器等高频交互一次封装、两端复用。',
      result: '单店月保养 GMV ==40 万==，后续接入支付宝域内消息与灯火平台承接投放。'
    },
    {
      name: '佛山智慧口岸',
      role: '核心开发',
      period: '2018.01 - 2018.07',
      show: 'brief',
      scene: '「单一窗口」延伸的口岸信息化平台，查验管理、集装箱动态与多类预警按机构与角色分权。',
      action: '用 `router.beforeEach` 配合 addRoutes 做动态菜单，以 `v-permission` 指令统一按钮级校验。',
      result: '菜单与按钮双层权限支撑分级管理，查验与预警模块长期稳定运行。'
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
    }
  ],

  openSource: [
    {
      name: 'vue-vben-admin',
      href: 'https://github.com/vbenjs/vue-vben-admin/pulls?q=is%3Apr+author%3Azehuichan+is%3Amerged',
      desc: '上游社区贡献者 · 合入 5 个 PR（useDictStore 字典 Store、form-ui 分组与自动标签宽度、TableAction）'
    },
    {
      name: 'workbench',
      href: 'https://zehuichan.github.io/workbench/',
      desc: 'Vue 3 前端实验台 · 组件、Composables 与业务场景的可交互 Playground'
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
