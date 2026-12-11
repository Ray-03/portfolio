import type { Dictionary } from "./en";
import { about } from "./zh/about";
import { portfolio } from "./zh/portfolio";

export const zh: Dictionary = {
  meta: {
    title: "Richard Rinaldy | 全栈工程师 · React 与 Next.js",
    description:
      "Richard Rinaldy 的全栈工程师作品集，专注 React/Next.js 产品、API 集成和数据驱动流程，案例涵盖预约、贷款运营与房地产分析。",
  },
  apps: {
    github: "GitHub",
  },
  about,
  portfolio,
  notFound: {
    kicker: "HTTP 404",
    title: "Not Found",
    lead: "请求的 URL 在此服务器上不存在，没有匹配的路由。",
    home: "主页",
    pathLabel: "GET",
  },
  phonePreview: {
    loadingScene: "正在加载 3D 场景…",
    unavailable: "3D 场景暂时无法显示。",
    title: "3D 手机预览",
    viewingAngle: "观察角度",
    front: "正面",
    side: "侧面",
    back: "背面",
    description: "从 {angle} 度角观察的 3D 手机和蜘蛛侠。",
    loading: "正在加载角色…",
  },
  a11y: {
    switchToLight: "切换到浅色模式",
    switchToDark: "切换到深色模式",
    language: "语言",
    skipToContent: "跳到正文",
    phoneAnimation: "3D 手机旋转时，蜘蛛侠从屏幕中探出。",
  },
};
