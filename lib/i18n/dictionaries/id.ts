import type { Dictionary } from "./en";
import { about } from "./id/about";
import { portfolio } from "./id/portfolio";

export const id: Dictionary = {
  meta: {
    title: "Richard Rinaldy | Full-Stack Product Engineer · Portofolio",
    description:
      "Richard Rinaldy membangun perangkat lunak untuk pemesanan, pinjaman, dan analitik properti dengan fokus pada arsitektur frontend dan alur kerja berbasis data.",
  },
  apps: {
    github: "GitHub",
  },
  about,
  portfolio,
  notFound: {
    kicker: "HTTP 404",
    title: "Not Found",
    lead: "URL yang diminta tidak ditemukan di server ini. Tidak ada route yang cocok.",
    home: "Beranda",
    pathLabel: "GET",
  },
  phonePreview: {
    loadingScene: "Memuat adegan 3D…",
    unavailable: "Adegan 3D tidak tersedia.",
    title: "Pratinjau ponsel 3D",
    viewingAngle: "Sudut pandang",
    front: "Depan",
    side: "Samping",
    back: "Belakang",
    description: "Ponsel 3D dan Spider-Man dilihat dari sudut {angle} derajat.",
    loading: "Memuat karakter…",
  },
  a11y: {
    switchToLight: "Ganti ke mode terang",
    switchToDark: "Ganti ke mode gelap",
    language: "Bahasa",
    skipToContent: "Loncat ke konten",
    phoneAnimation: "Ponsel 3D berputar saat Spider-Man muncul dari layarnya.",
  },
};
