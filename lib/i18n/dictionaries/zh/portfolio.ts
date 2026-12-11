import type { Dictionary } from "../en";

export const portfolio: Dictionary["portfolio"] = {
  closeScreenshotLabel: "关闭截图",
  originalImageLabel: "查看原尺寸截图",
  contentsLabel: "项目贡献",
  proofLabels: {
    "wedding-rsvp": "邀请函预览",
  },
  productLinks: {
    trainge: {
      label: "访问 Trainge 官网",
      note: "台湾官方网站，使用繁体中文。",
    },
    "wedding-rsvp": {
      label: "打开邀请网站",
      note: "完整的 RSVP 流程需要个人邀请链接。",
    },
  },
  traingeWork: {
    name: "为 Trainge 打造更好的健身体验",
    description:
      "我的前端工作涵盖预约与排期、健身数据追踪、多语言搜索和开发流程。主要工作包括技术 SEO、前端性能优化，以及开发服务于健身与健康场景的产品功能。",
    labels: {
      problem: "问题",
      approach: "工程方案",
      outcome: "成果",
      testing: "测试与验证",
    },
    details: {
      role: { label: "职责", value: "前端工程师" },
      industry: { label: "行业", value: "健身与健康" },
      focus: { label: "工作重点", value: "产品工程与技术 SEO" },
      platform: { label: "平台", value: "Web 应用" },
    },
    calendarLink: "打开 Trainge 日历",
    selfTrainingLink: "打开 Trainge 自助训练",
    bookingEvidence:
      "两张截图均使用示例数据，分别展示旧版课程预约流程和更新后的场地预约示例。",
    contributions: {
      "venue-booking": {
        heading: "预约可用性与结账",
        problem:
          "客户可能选中已经约满的课程、教练或场地，直到结账时才发现冲突，只能重新选择。",
        approach: [
          "我负责实现显示可预约时段的前端流程。我搭建了 MVP，根据工程和设计评审的反馈迭代，并与后端团队协调 API 需求。",
          "我禁用了不可预约的时段，并让客户一次选择多个课程时段。",
        ],
        outcome: [
          "客户可以直接在日程中查看空闲时段，并在结账前选好多节课程。",
        ],
        testing:
          "部署前，我用 Cypress 对预约流程进行了端到端测试。",
      },
      "room-calendar": {
        heading: "日历与资源排期",
        problem:
          "教练、客户和管理员缺少统一的排期视图。不同类型的场地还需要各自的容量限制和预约规则。",
        approach: [
          "我开发了月、周、日和日程列表视图，并按资源配置排期规则。",
          "我为板式网球场等独占设施实现了时段限制，也为瑜伽室等共享空间实现了按容量安排课程的规则。",
        ],
        outcome: [
          "客户和员工可以在同一个日历中按各项资源的预约规则查看可用时段。",
        ],
      },
      "body-composition": {
        heading: "联网体重秤数据与可视化",
        navLabel: "联网体重秤数据",
        problem:
          "客户希望方便地追踪体成分变化，省去手动记录每次测量值的步骤。",
        approach: [
          "我通过现有 API 接入联网体重秤的测量数据，并把体重、肌肉量等体成分指标的历史读数转化为图表。",
        ],
        outcome: [
          "客户可以查看历史测量结果，了解体成分随时间的变化。",
        ],
      },
      "self-training": {
        heading: "交互式训练动作选择与记录",
        navLabel: "训练动作选择与记录",
        problem:
          "独立训练的用户需要找到合适的动作、调整训练计划，并记录每次训练。",
        approach: [
          "我负责从查找训练动作到记录训练的前端流程。",
          "我制作了用于按肌群筛选的交互式人体图、动作选择界面，以及记录组数、次数和重量的表单。",
        ],
        outcome: [
          "用户可以在同一流程中查找针对目标肌群的动作、调整计划并记录训练。",
        ],
      },
      "technical-seo": {
        heading: "技术 SEO 与国际化",
        problem:
          "标题结构不一致、结构化数据不完整和本地化问题给多语言搜索带来了技术障碍。",
        approach: [
          "我改进了标题语义、JSON-LD 结构化数据、本地化 URL、hreflang 标注、内部链接、robots 指令、XML 站点地图和 Google Merchant Center 商品数据源。",
          "发布前，我用 Cypress 测试并在预发布环境验证了技术改动。",
        ],
        outcome: [
          "这些改动完善了多语言搜索所需的技术基础。",
          "长期自然搜索流量和排名变化无法独立核实。",
        ],
      },
      "developer-experience": {
        heading: "开发体验与代码质量",
        problem:
          "格式不一致给拉取请求带来了无关的改动。本地验证不足也可能让构建错误进入共享分支。",
        approach: [
          "我引入了团队共享的 Prettier 配置、lint 规则，并借助 Husky 在推送前自动验证构建。",
          "这套流程统一了代码格式，并在按该配置执行的本地构建失败时阻止推送。",
        ],
        outcome: [
          "仅涉及格式的评审改动减少了，开发者也能更早发现构建错误。",
        ],
      },
    },
  },
  media: {
    traingeVenue: {
      alt: "场地排程界面包含日期选择器、可预约时段网格和购物车里的两个已选时段。",
      caption:
        "Trainge 场地预约界面，使用示例数据。用户可对比各场地的空闲时段，并在结账前选择合适的时段。",
    },
    traingeCourse: {
      label: "改进前 · 课程预约",
      alt: "Trainge 课程排程界面，包含日期选择器和私人课程的预约控件。",
      caption: "用户将时段加入购物车并尝试结账后，才会知道该时段无法预约。",
    },
    traingeVenueAfter: {
      label: "改进后 · 场地预约",
      alt: "Trainge 场地预约表格显示可预约时段和购物车中已选的两个时段。",
      caption:
        "场地排程示例会在用户选择时段并结账前显示可预约时间。图中使用示例数据。",
    },
    traingeRoom: {
      label: "场地视图",
      alt: "Trainge 场地日历在同一时间网格中并排显示预约。",
      caption: "使用示例预约数据的场地日历日视图。",
    },
    traingeAgenda: {
      label: "议程视图",
      alt: "Trainge 日历包含日期选择器，以及按天组织的课程和休假记录。",
      caption: "议程按日期展示预约和不可用时段。",
    },
    traingeSelfTrainingSelection: {
      label: "选择训练动作",
      alt: "人体正面和背面示意图，背部上方高亮，并列出所选动作锻炼到的肌肉。",
      caption: "点击目标肌群筛选动作，并查看每个动作锻炼到的肌肉。",
    },
    traingeSelfTrainingPlan: {
      label: "训练计划",
      alt: "训练计划包含动作列表、重量和次数输入框，以及添加训练组的按钮。",
      caption: "保存训练前，可以为每个动作添加训练组，记录每组的重量和次数。",
    },
    plbMarket: {
      alt: "历史房产仪表板的表格显示各区价格、需求指标和趋势线。",
      caption:
        "Market Capitalization View 的存档截图。各列对比新加坡各区的价格、需求和趋势。",
    },
    portfolio3d: {
      alt: "蜘蛛侠从倾斜的 3D 手机中跃出，屏幕里可见帝国大厦。",
      caption: "在 Chromium 中截取的桌面场景，接近滚动驱动旋转的尾段。",
    },
    weddingHero: {
      alt: "婚礼邀请首页，画面呈现粉色花束和结婚戒指，配文 'She said yes.'",
      caption: "Love Story — 数字婚礼邀请中的 The Promise 章节。",
    },
    weddingCouple: {
      alt: "新人介绍页面，展示新郎 John Doe 和新娘 Jane Doe 的个人肖像照。",
      caption: "通过照片和家庭介绍呈现新人。",
    },
    weddingGallery1: {
      alt: "婚前写真：两只手捧着婚捧花的特写。",
      caption: "婚前写真 — 婚捧花特写。",
    },
    weddingGallery2: {
      alt: "婚前写真：新人在鹅卵石海滩拥抱。",
      caption: "婚前写真 — 海边新人。",
    },
    weddingGallery3: {
      alt: "婚前写真：新人手牵手的特写。",
      caption: "婚前写真 — 手牵手。",
    },
    weddingGallery4: {
      alt: "婚前写真：新人在伴娘簇拥下走过撒有彩纸的道路。",
      caption: "婚前写真 — 彩纸庆典。",
    },
    weddingGallery5: {
      alt: "婚前写真：一名制服军官陪新娘步行。",
      caption: "婚前写真 — 婚礼队列。",
    },
    weddingGallery6: {
      alt: "婚前写真：新人在面纱下，背景是建筑物。",
      caption: "婚前写真 — 面纱人像。",
    },
    weddingCountdown: {
      alt: "倒计时器显示距离婚礼的天数、小时、分钟和秒数。",
      caption: "The Celebration — 倒计时至大日。",
    },
    weddingLocation: {
      alt: "活动地点页面，显示直播和位于 Ayana Bali 的接待细节。",
      caption: "活动地点 — 直播和仪式场地。",
    },
    weddingGuestbook: {
      alt: "数字留言簿，包含姓名、留言和 RSVP 出席确认选项。",
      caption: "留言簿 — RSVP 确认和留言表单。",
    },
  },
  selectedWork: "精选作品",
  stackLabel: "技术栈：",
  sections: {
    problem:
      "情境",
    role:
      "任务",
    solution:
      "行动",
    result:
      "结果",
    proof:
      "证据",
  },
  projects: {
    "propertylimbrothers-market-view": {
      name: "新加坡房产数据分析仪表板",
      company: "PropertyLimBrothers · 新加坡",
      featuredMetric: { label: "房产交易记录", value: "60 万+" },
      tabLabel: "Market Capitalization View",
      description:
        "我搭建了房地产分析看板的前端，让分析师基于 60 多万条交易记录比较新加坡各区，并分享筛选后的视图。",
      stack:
        "React, TypeScript, Next.js (SSR/ISR), Tailwind CSS, REST API 集成",
      metrics: [],
      problem:
        "房地产分析师需要在同一个看板中比较新加坡各区的房价、需求和历史走势。",
      role:
        "在 PropertyLimBrothers 工作的五个月里，我负责交互图表、可分享的筛选条件和浏览器性能，也接入了现有 REST API，并协助处理部分后端工作。",
      solution:
        "我制作了趋势图和热力图，将筛选条件写入 Next.js 的 URL 查询参数，并使用表格虚拟化，只渲染可见的行。",
      result:
        "分析师可以在同一个看板中比较各区，并通过链接重新打开筛选结果。平台的数据集包含 60 多万条房地产交易记录。",
      proof:
        "该看板已下线。存档截图展示了原来的对比表格。",
    },
    trainge: {
      name: "Trainge 的预约与排程",
      company: "Trainge · 台湾",
      description:
        "我让 Trainge 的客户能在结账前查看可预约时段，也改善了网站的技术 SEO，支持在台湾用多种语言搜索服务。",
      stack:
        "React, Next.js, TypeScript, i18next, Zustand, JSON-LD, Bitbucket Pipelines, Jest, Cypress",
    },
    "shopee-scale-and-seo": {
      name: "贷款后台工具与活动小游戏",
      company: "Shopee · 印度尼西亚",
      featuredMetric: { label: "业务范围", value: "贷款与托管" },
      tabLabel: "贷款与托管",
      description:
        "我开发并维护了 Shopee 的内部贷款与托管界面，也开发了应用内的 Treasure Chest 小游戏，其报告帧率为 60 FPS。",
      stack: "JavaScript, TypeScript, Cocos Creator, MySQL",
      metrics: [
        { label: "报告的贷款系统日处理量", value: "约 14,000" },
        { label: "报告的 Treasure Chest 帧率", value: "60 FPS" },
      ],
      problem:
        "Shopee 运营团队使用内部管理工具处理买家贷款、卖家贷款和快速托管。",
      role:
        "我先后担任初级工程师、游戏工程师和全栈工程师。在贷款项目中，我主要负责前端，也参与了部分后端工作。",
      solution:
        "我开发并维护了运营团队处理贷款和托管业务时使用的管理功能。",
      result:
        "这些工具支持了团队的日常工作。据报告，整个贷款系统每天处理约 14,000 次操作。",
      proof:
        "这些管理工具仅供 Shopee 内部使用。",
      treasureChest: {
        label: "Treasure Chest",
        story: {
          situation:
            "Shopee 在应用内推出了活动小游戏 Treasure Chest。",
          task:
            "作为游戏工程师，我负责实现游戏，并优化渲染和资源加载。",
          action:
            "我使用 Cocos Creator 开发了 Treasure Chest，并优化渲染和资源加载。",
          result:
            "Treasure Chest 在 Shopee 应用内运行，报告帧率为 60 FPS。",
        },
        proof: "用户在活动期间可以从 Shopee 应用内进入游戏。",
      },
    },
    "wedding-rsvp": {
      name: "婚礼邀请与 RSVP",
      company: "个人项目",
      tabLabel: "邀请函与出席确认",
      description:
        "我用两周搭建了自己的婚礼邀请网站。客人通过专属链接打开对应场次的邀请函，我用一份出席回复列表来规划人数。",
      stack:
        "React, Tailwind CSS, Firebase Authentication, Cloud Firestore, Vercel",
      metrics: [],
      problem:
        "我们给上午场和晚间场邀请了不同的宾客。我没有找到合适的供应商，而这种定制通常需要额外付费。",
      role:
        "婚礼日期已确定。我给自己两周时间搭建并验证完整流程，从打开对应的邀请函到保存宾客的出席回复。",
      solution:
        "我按宾客所属场次生成专属链接，并用 Cloud Firestore 保存名单和回复。我用 AI 辅助生成代码，亲自审核功能，并从宾客角度进行黑盒测试。",
      result:
        "我可以在同一份列表中查看谁确认出席、谁无法到场，并据此规划婚礼人数。",
      proof:
        "预览展示了邀请函设计。宾客名单和出席回复均为私人信息。",
    },
    "portfolio-3d": {
      name: "我是如何构建这个作品集的",
      company: "个人项目",
      featuredMetric: { label: "桌面端 GLB 文件", value: "2.73 MB" },
      tabLabel: "滚动驱动的 3D 场景",
      description:
        "我为这个作品集制作了随滚动变化的 3D 场景。桌面端模型共 2.73 MB，移动端浏览器测试中的 GLB 请求数为零。",
      stack:
        "Next.js, React Three Fiber, Three.js, Framer Motion, Meshopt, KTX2",
      metrics: [
        { label: "建筑 GLB", value: "0.99 MB" },
        { label: "移动端测试的 GLB 请求", value: "0" },
      ],
      problem:
        "手机转动时，屏幕里的建筑需要体现空间深度和视角变化。我试过的预渲染 WebP 体积小，但视角固定。",
      role:
        "我确定了建筑的透视和裁切要求，并决定移动端需要加载哪些 3D 资源。",
      solution:
        "我借助 AI 对比 WebP 和 GLB，并排查取景、体积和裁切问题。我选用了采用 Meshopt 压缩几何和 KTX2 纹理的 3D 模型。对于访问受限的 Trainge 和 PropertyLimBrothers 项目，我选择用截图和案例介绍。",
      result:
        "建筑模型为 993,612 字节，三个桌面端模型共 2,727,672 字节。移动端不加载实时 3D 场景。",
      proof:
        "我在 Chromium 中观察到 1440 px 宽度下有三次 GLB 请求，390 px 宽度下为零。我也用双向滚动录屏检查了取景。上述大小只计算模型文件。",
    },
  },
};
