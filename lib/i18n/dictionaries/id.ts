import type { Dictionary } from "./en";
import { siteConfig } from "@/lib/site";

export const id: Dictionary = {
  meta: {
    title: "Richard Rinaldy | Engineer React & Next.js, Indonesia",
    description:
      "Richard Rinaldy, engineer React dan Next.js di Tangerang. Lihat studi kasus analitik properti, SEO multibahasa, dan sistem transaksi volume tinggi.",
  },
  apps: {
    github: "GitHub",
  },
  about: {
    role: "Full-Stack & Front-End Software Engineer",
    lead: `Saya berbasis di Tangerang dan sejak ${siteConfig.careerStartYear} bekerja dengan tim di Singapura, Taiwan, dan Indonesia. Saya membangun produk dengan React dan Next.js, meningkatkan kapasitas sistem untuk menangani volume tinggi, dan menggunakan SEO untuk meningkatkan trafik organik secara terukur.`,
    hireKicker: "Terbuka untuk peran full-time",
    contactEmail: "Email",
    contactLinkedIn: "LinkedIn",
    skillsLabel: "Skill",
    educationLabel: "Pendidikan",
    education: "S1 Ilmu Komputer · Binus University",
    skills: {
      frontend: {
        label: "Front-End",
        detail:
          "React · Next.js · TypeScript · Tailwind · Zustand · React Query",
      },
      seo: {
        label: "SEO & i18n",
        detail: "JSON-LD · Merchant Center · locale · Lighthouse · GTM",
      },
      fullstack: {
        label: "Full-Stack",
        detail: "Node.js · NestJS · Python · REST APIs",
      },
      systems: {
        label: "Sistem",
        detail: "PostgreSQL · Elasticsearch · Ceph · MySQL",
      },
      cloud: {
        label: "Cloud",
        detail: "AWS · GCP · Docker · Cloud Run",
      },
    },
    credentials: [
      {
        label: "Sertifikasi",
        value: "AWS Certified Cloud Practitioner · valid s/d Feb 2029",
      },
      {
        label: "Penghargaan",
        value: "Juara 1 — Start On: Hackathon 2021",
      },
    ],
  },
  chatbot: {
    title: "Tanya AI",
    lead: "Buka sesi terminal dengan asisten Richard — tanya soal kerja, stack, atau hobinya seperti ChatGPT.",
    placeholder: "tanya soal kerja Richard…",
    send: "enter",
    host: "visitor@richard-rinaldy",
    path: "~/ask",
    prompt: "visitor@richard:~$",
    boot: [
      "Ask AI v1.0 — asisten portofolio Richard Rinaldy",
      "Jawaban berbasis data karya yang sudah di-ship. Ketik pertanyaan atau jalankan saran.",
    ],
    suggestionsLabel: "# perintah yang disarankan",
    thinking: "berpikir…",
    hint: "enter untuk kirim · esc untuk stop streaming",
    suggestions: [
      "Apa keahlian utama Richard di Front-End?",
      "Bagaimana Richard meningkatkan SEO di Trainge?",
      "Apa saja hobi dan minat Richard di luar koding?",
    ],
    error:
      "Ada yang tidak beres, mungkin asisten ini belum dikonfigurasi. Silakan hubungi Richard langsung lewat email.",
    rateLimit:
      "Terlalu banyak pertanyaan dari jaringan ini. Tunggu sebentar, lalu tanya lagi soal portofolio Richard.",
    rejected:
      "Permintaan ditolak. Tanya hanya soal kerja, stack, atau latar belakang Richard.",
    disabled:
      "Ask AI sedang dinonaktifkan. Email atau LinkedIn tetap bisa menghubungi Richard.",
    budget:
      "Ask AI sudah mencapai batas harian situs. Coba lagi besok, atau email Richard langsung.",
  },
  portfolio: {
    title: "Pencapaian dan bukti kerja",
    back: "Beranda",
    stackLabel: "Stack",
    sections: {
      problem: "Masalah",
      role: "Peran",
      solution: "Solusi",
      result: "Hasil",
      additionalWork: "Proyek lain di Shopee",
      proof: "Bukti",
    },
    projects: [
      {
        name: "Market Capitalization View",
        company: "PropertyLimBrothers · Singapura",
        achievement: "600 ribu+ data properti",
        description:
          "Saya membangun dashboard React dan Next.js untuk membandingkan harga dan tren properti Singapura dari lebih dari 600.000 catatan transaksi.",
        impact: "Memangkas waktu riset pengguna hingga 30%.",
        stack: "React.js, Next.js, Data Analytics",
        problem:
          "Analis membandingkan harga properti Singapura di banyak tampilan, jadi riset memakan waktu. Tampilan pasar harus tetap cepat di produk React dan Next.js yang sudah ada.",
        role: "Memegang Market Capitalization View: filter, state perbandingan, dan layout analis. Definisi metrik dikerjakan bersama tim Singapura.",
        solution:
          "Saya menggabungkan grafik dinamis, filter multikriteria, dan perbandingan harga dalam satu tampilan. Saya menggunakan virtualisasi agar antarmuka hanya merender data yang sedang terlihat.",
        result: "Waktu riset pengguna turun hingga 30%.",
        proof:
          "Produk internal ini tidak punya URL publik. Angka di atas adalah hasil yang boleh dibagikan.",
      },
      {
        name: "Arsitektur SEO & i18n",
        company: "Trainge · Taiwan",
        achievement: "1.400 → 3.500 produk terindeks",
        description:
          "Saya membangun ulang SEO multibahasa di Next.js dengan hreflang dan JSON-LD, lalu menghubungkan feed produk ke Google Merchant Center.",
        impact:
          "Jumlah produk terindeks di Google Merchant Center naik dari sekitar 1.400 menjadi 3.500.",
        stack: "Next.js, JSON-LD, i18n, Tailwind CSS",
        problem:
          "Pencarian dan feed produk sulit ditemukan lintas bahasa. Lighthouse SEO berada di 60, dan Merchant Center mengindeks sekitar 1.400 produk.",
        role: "Memegang arsitektur SEO, JSON-LD, dan routing i18n, serta mengerjakan kalender penjadwalan dinamis bersama tim produk.",
        solution:
          "Membangun ulang metadata dan hreflang, menambahkan JSON-LD, menghubungkan Google Merchant Center, dan mengirim kalender di Next.js.",
        result:
          "Lighthouse SEO naik dari 60 ke 90. Produk terindeks bertambah dari sekitar 1.400 menjadi sekitar 3.500.",
        proof:
          "Angka-angka ini adalah hasil terukur yang boleh dibagikan. Detail lebih lanjut ada dalam percakapan.",
      },
      {
        name: "Sistem Transaksi Skala Tinggi & SEO",
        additionalWork: "Saya juga membuat mini-game kampanye Treasure Chest dengan TypeScript dan mengoptimalkan rendering serta pemuatan aset hingga antarmukanya mencapai 60 FPS.",
        company: "Shopee · Indonesia",
        achievement: "Mini-game kampanye 60 FPS",
        description:
          "Saya meningkatkan kapasitas pemrosesan transaksi dengan penyimpanan terdistribusi Ceph dan memperbaiki performa pencarian organik produk yang sama.",
        impact:
          "Menangani sekitar 14.000 operasi per hari. Trafik organik naik 35% dalam tiga bulan.",
        stack: "Node.js, Python, Ceph, PostgreSQL, Elasticsearch",
        problem:
          "Transaksi harian harus andal pada volume tinggi, sementara pencarian organik lemah. Lighthouse SEO mulai di 45.",
        role: "Memegang penskalaan jalur transaksi dan perbaikan SEO di permukaan produk yang sama, bersama tim platform untuk storage dan search.",
        solution:
          "Menskalakan sistem transaksi di penyimpanan terdistribusi Ceph, memakai PostgreSQL dan Elasticsearch sesuai beban, lalu menerapkan praktik SEO yang sama di front end.",
        result:
          "Sekitar 14.000 operasi harian tetap andal. SEO naik dari 45 ke 92, dan traffic organik bertambah 35% dalam 3 bulan.",
        proof:
          "Pekerjaan ini bukan repositori publik pribadi. Angka di atas adalah hasil yang boleh dibagikan.",
      },
    ],
  },
  notFound: {
    kicker: "HTTP 404",
    title: "Not Found",
    lead: "URL yang diminta tidak ditemukan di server ini. Tidak ada route yang cocok.",
    home: "Beranda",
    pathLabel: "GET",
  },
  phonePreview: {
    title: "Pratinjau ponsel 3D",
    viewingAngle: "Sudut pandang",
    front: "Depan",
    side: "Samping",
    back: "Belakang",
    description: "Ponsel 3D dan karakter Counter-Strike dilihat dari sudut {angle} derajat.",
    loading: "Memuat karakter…",
  },
  a11y: {
    switchToLight: "Ganti ke mode terang",
    switchToDark: "Ganti ke mode gelap",
    language: "Bahasa",
    skipToContent: "Loncat ke konten",
    phoneAnimation: "Ponsel 3D berputar. Karakter Counter-Strike muncul dari layar, lalu proyektil bergerak ke kiri.",
    sendQuestion: "Kirim pertanyaan (Enter)",
    stopResponse: "Hentikan respons (Esc)",
  },
};
