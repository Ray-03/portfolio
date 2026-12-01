import type { Dictionary } from "./en";
import { siteConfig } from "@/lib/site";

export const zh: Dictionary = {
  meta: {
    title: "Richard Rinaldy｜印尼 React / Next.js 工程师",
    description:
      "Richard Rinaldy 是常驻印度尼西亚丹格朗的 React 与 Next.js 工程师。查看房地产分析、多语言 SEO 和高交易量系统的案例。",
  },
  apps: {
    github: "GitHub",
  },
  about: {
    role: "全栈与前端软件工程师",
    lead: `我常驻丹格朗，自 ${siteConfig.careerStartYear} 年起与新加坡、台湾和印度尼西亚的团队合作。我用 React 和 Next.js 开发产品，扩展系统以应对高负载，并通过 SEO 实现可衡量的自然流量增长。`,
    hireKicker: "接受全职机会",
    contactEmail: "邮件",
    contactLinkedIn: "LinkedIn",
    skillsLabel: "技能",
    educationLabel: "教育",
    education: "计算机科学学士 · Binus University",
    skills: {
      frontend: {
        label: "前端",
        detail:
          "React · Next.js · TypeScript · Tailwind · Zustand · React Query",
      },
      seo: {
        label: "SEO 与 i18n",
        detail: "JSON-LD · Merchant Center · 多语言 · Lighthouse · GTM",
      },
      fullstack: {
        label: "全栈",
        detail: "Node.js · NestJS · Python · REST APIs",
      },
      systems: {
        label: "系统",
        detail: "PostgreSQL · Elasticsearch · Ceph · MySQL",
      },
      cloud: {
        label: "云",
        detail: "AWS · GCP · Docker · Cloud Run",
      },
    },
    credentials: [
      {
        label: "认证",
        value: "AWS Certified Cloud Practitioner · 有效期至 2029 年 2 月",
      },
      {
        label: "奖项",
        value: "冠军 — Start On: Hackathon 2021",
      },
    ],
  },
  chatbot: {
    title: "问问 AI",
    lead: "打开终端会话，像 ChatGPT 一样询问 Richard 的工作、技术栈或兴趣。",
    placeholder: "问问 Richard 的工作…",
    send: "enter",
    host: "visitor@richard-rinaldy",
    path: "~/ask",
    prompt: "visitor@richard:~$",
    boot: [
      "Ask AI v1.0 — Richard Rinaldy 的作品集助手",
      "回答仅基于已交付的作品数据。输入问题或运行建议命令。",
    ],
    suggestionsLabel: "# 建议命令",
    thinking: "思考中…",
    hint: "enter 发送 · esc 停止流式输出",
    suggestions: [
      "Richard 在前端方面的主要技能是什么？",
      "Richard 在 Trainge 是如何提升 SEO 的？",
      "Richard 编程之外的兴趣爱好有哪些？",
    ],
    error: "出了点问题，这个助手可能还没配置好。请直接通过邮件联系 Richard。",
    rateLimit: "来自此网络的提问过多。请稍等一分钟后再询问 Richard 的作品集。",
    rejected: "该请求已被拦截。请只询问 Richard 的工作、技术栈或背景。",
    disabled: "Ask AI 暂时关闭。仍可通过邮件或 LinkedIn 联系 Richard。",
    budget: "Ask AI 已达今日全站上限。请明天再试，或直接发邮件联系 Richard。",
  },
  portfolio: {
    title: "成果与项目案例",
    back: "主屏幕",
    stackLabel: "技术栈",
    sections: {
      problem: "问题",
      role: "职责",
      solution: "方案",
      result: "结果",
      additionalWork: "我在 Shopee 的其他项目",
      proof: "证明",
    },
    projects: [
      {
        name: "Market Capitalization View",
        company: "PropertyLimBrothers · 新加坡",
        achievement: "60 多万条房产交易记录",
        description:
          "我用 React 和 Next.js 搭建了房产分析仪表板，让分析师可以基于 60 多万条交易记录比较新加坡的房价和市场趋势。",
        impact: "将用户研究时间缩短约 30%。",
        stack: "React.js, Next.js, Data Analytics",
        problem:
          "分析师要在分散的视图里比较新加坡房价，研究耗时过长。市场视图必须在现有 React / Next.js 产品里保持快速。",
        role: "负责 Market Capitalization View：筛选、对比状态和分析师布局，并与新加坡团队一起定义指标。",
        solution:
          "我在同一个界面中整合了动态图表、多条件筛选和价格对比，并通过虚拟化渲染减少界面一次绘制的数据量。",
        result: "用户研究时间缩短最多 30%。",
        proof: "这是内部产品，没有公开链接。上面的数字是可以对外说明的结果。",
      },
      {
        name: "SEO 与 i18n 架构",
        company: "Trainge · 台湾",
        achievement: "1,400 → 3,500 件商品被收录",
        description:
          "我用 hreflang 和 JSON-LD 重构了 Next.js 网站的多语言 SEO，并将商品数据源接入 Google Merchant Center。",
        impact: "Google Merchant Center 收录的商品从约 1,400 件增至 3,500 件。",
        stack: "Next.js, JSON-LD, i18n, Tailwind CSS",
        problem:
          "跨语言的搜索和商品信息流很难被发现。Lighthouse SEO 只有 60，Merchant Center 只索引了约 1,400 个商品。",
        role: "负责 SEO 架构、JSON-LD 和 i18n 路由，并与产品团队一起做动态排期日历。",
        solution:
          "重建 metadata 与 hreflang，加入 JSON-LD，接入 Google Merchant Center，并用 Next.js 交付动态日历。",
        result:
          "Lighthouse SEO 从 60 升到 90。索引商品从约 1,400 增长到约 3,500。",
        proof: "这些是可以公开的测量结果。更多细节可以在交谈中说明。",
      },
      {
        name: "高并发交易系统与 SEO",
        additionalWork: "我还用 TypeScript 开发了 Treasure Chest 活动小游戏，通过优化渲染和资源加载，让界面达到 60 FPS。",
        company: "Shopee · 印尼",
        achievement: "60 FPS 活动小游戏",
        description:
          "我使用 Ceph 分布式存储提升了交易处理能力，并优化了同一产品的自然搜索表现。",
        impact: "日均处理约 14,000 次操作。自然流量在三个月内增长了 35%。",
        stack: "Node.js, Python, Ceph, PostgreSQL, Elasticsearch",
        problem:
          "每日交易必须在高体量下保持可靠，自然搜索也弱。Lighthouse SEO 的起点是 45。",
        role: "负责扩展交易链路，并在同一产品面上提升 SEO，与平台团队一起处理存储和搜索。",
        solution:
          "在 Ceph 分布式存储上扩展交易系统，按负载使用 PostgreSQL 和 Elasticsearch，并用同一套 SEO 方法拉高自然搜索。",
        result:
          "日均约 14,000 次操作保持可靠。SEO 从 45 升到 92，3 个月内自然流量增长 35%。",
        proof: "这项工作不是个人公开仓库。上面的数字是可以对外说明的结果。",
      },
    ],
  },
  notFound: {
    kicker: "HTTP 404",
    title: "Not Found",
    lead: "请求的 URL 在此服务器上不存在，没有匹配的路由。",
    home: "主页",
    pathLabel: "GET",
  },
  phonePreview: {
    title: "3D 手机预览",
    viewingAngle: "观察角度",
    front: "正面",
    side: "侧面",
    back: "背面",
    description: "从 {angle} 度角观察的 3D 手机和《反恐精英》角色。",
    loading: "正在加载角色…",
  },
  a11y: {
    switchToLight: "切换到浅色模式",
    switchToDark: "切换到深色模式",
    language: "语言",
    skipToContent: "跳到正文",
    phoneAnimation: "一部 3D 手机正在旋转。《反恐精英》角色从屏幕中探出，随后一枚弹丸向左移动。",
    sendQuestion: "发送问题（Enter）",
    stopResponse: "停止回复（Esc）",
  },
};
