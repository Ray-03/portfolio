import type { Dictionary } from "../en";

export const portfolio: Dictionary["portfolio"] = {
  closeScreenshotLabel: "Tutup screenshot",
  originalImageLabel: "Lihat screenshot ukuran asli",
  contentsLabel: "Kontribusi",
  proofLabels: {
    "wedding-rsvp": "Pratinjau undangan",
  },
  productLinks: {
    trainge: {
      label: "Kunjungi Trainge",
      note: "Situs resmi Trainge Taiwan (aksara Tionghoa tradisional).",
    },
    "wedding-rsvp": {
      label: "Buka situs undangan",
      note: "Alur RSVP lengkap memerlukan tautan undangan personal.",
    },
  },
  traingeWork: {
    name: "Membangun Pengalaman Fitness yang Lebih Baik di Trainge",
    description:
      "Kontribusi saya di frontend mencakup pemesanan dan penjadwalan, pelacakan kebugaran, pencarian multibahasa, serta alur kerja developer. Saya berfokus pada SEO teknis, performa frontend, dan pengembangan fitur untuk mendukung pengalaman pengguna layanan kebugaran dan kesehatan.",
    labels: {
      problem: "Masalah",
      approach: "Pendekatan Teknis",
      outcome: "Hasil",
      testing: "Pengujian & Validasi",
    },
    details: {
      role: { label: "Peran", value: "Frontend Engineer" },
      industry: { label: "Industri", value: "Kebugaran & Kesehatan" },
      focus: { label: "Fokus", value: "Pengembangan Produk & SEO Teknis" },
      platform: { label: "Platform", value: "Aplikasi Web" },
    },
    calendarLink: "Buka Kalender Trainge",
    selfTrainingLink: "Buka fitur Latihan Mandiri di Trainge",
    bookingEvidence:
      "Kedua tangkapan layar menggunakan data contoh. Keduanya memperlihatkan alur pemesanan kelas sebelumnya dan contoh alur pemesanan venue yang diperbarui.",
    contributions: {
      "venue-booking": {
        heading: "Ketersediaan Jadwal & Checkout",
        problem:
          "Pelanggan bisa memilih kelas, pelatih, atau venue yang sudah terisi dan baru mengetahui bentroknya saat checkout. Mereka harus mengulang pilihan dari awal.",
        approach: [
          "Saya bertanggung jawab atas implementasi frontend yang menampilkan ketersediaan saat pemesanan. Saya membuat MVP, menyempurnakannya melalui peninjauan teknis dan desain, serta mengoordinasikan kebutuhan API dengan tim backend.",
          "Saya menonaktifkan slot yang sudah terisi dan menambahkan pemilihan beberapa slot untuk pemesanan kelas.",
        ],
        outcome: [
          "Pelanggan bisa melihat slot yang tersedia dan memilih beberapa sesi langsung dari jadwal sebelum checkout.",
        ],
        testing:
          "Saya menguji alur pemesanan dengan pengujian end-to-end Cypress sebelum deployment.",
      },
      "room-calendar": {
        heading: "Kalender & Jadwal Fasilitas",
        problem:
          "Pelatih, pelanggan, dan pengelola belum memiliki satu tampilan jadwal bersama. Setiap fasilitas juga memiliki batas kapasitas dan aturan pemesanan yang berbeda.",
        approach: [
          "Saya membuat tampilan kalender bulanan, mingguan, harian, dan agenda dengan aturan per fasilitas.",
          "Saya menerapkan batas ketersediaan untuk fasilitas yang hanya bisa dipakai satu pemesan, seperti lapangan padel, dan aturan kapasitas untuk ruang yang bisa dipakai bersama, seperti studio yoga.",
        ],
        outcome: [
          "Pelanggan dan staf dapat melihat jadwal serta ketersediaan di satu tempat sesuai aturan pemesanan tiap fasilitas.",
        ],
      },
      "body-composition": {
        heading: "Visualisasi Data dari Timbangan Terhubung",
        navLabel: "Data Timbangan Terhubung",
        problem:
          "Pelanggan membutuhkan cara praktis untuk memantau komposisi tubuh tanpa memasukkan setiap pengukuran secara manual.",
        approach: [
          "Saya mengintegrasikan hasil pengukuran dari timbangan terhubung melalui API yang sudah tersedia, lalu menyajikan riwayat berat badan, massa otot, dan metrik komposisi tubuh lainnya dalam bentuk grafik.",
        ],
        outcome: [
          "Pelanggan bisa meninjau riwayat pengukuran dan melihat perubahan komposisi tubuh dari waktu ke waktu.",
        ],
      },
      "self-training": {
        heading: "Pemilihan Gerakan Interaktif & Pencatatan Latihan",
        navLabel: "Pemilihan Gerakan & Catatan Latihan",
        problem:
          "Pengguna yang berlatih mandiri membutuhkan cara untuk mencari gerakan yang sesuai, menyesuaikan rencana latihan, dan menyimpan catatan setiap sesi.",
        approach: [
          "Saya bertanggung jawab atas alur frontend dari pencarian gerakan hingga pencatatan latihan.",
          "Saya membuat peta anatomi interaktif untuk menyaring gerakan berdasarkan kelompok otot, antarmuka pemilihan gerakan, dan formulir untuk mencatat set, repetisi, dan beban.",
        ],
        outcome: [
          "Pengguna bisa mencari gerakan sesuai otot sasaran, menyesuaikan rencana, dan mencatat latihan dalam satu alur.",
        ],
      },
      "technical-seo": {
        heading: "SEO Teknis & Internasionalisasi",
        problem:
          "Struktur heading yang tidak konsisten, data terstruktur yang belum lengkap, dan masalah lokalisasi menyulitkan penemuan layanan lewat pencarian dalam beberapa bahasa.",
        approach: [
          "Saya memperbaiki hierarki heading, data terstruktur JSON-LD, URL lokal, anotasi hreflang, tautan internal, aturan robots, sitemap XML, dan feed Google Merchant Center.",
          "Saya memvalidasi perubahan teknis dengan tes Cypress dan pemeriksaan di staging sebelum rilis.",
        ],
        outcome: [
          "Perubahan ini memperkuat fondasi teknis untuk pencarian multibahasa.",
          "Dampak jangka panjang terhadap traffic organik dan peringkat pencarian belum bisa diverifikasi secara independen.",
        ],
      },
      "developer-experience": {
        heading: "Alur Kerja Developer & Kualitas Kode",
        problem:
          "Format yang tidak konsisten menambah perubahan yang tidak relevan di pull request. Pemeriksaan lokal yang terbatas juga membuat kegagalan build berpotensi terbawa ke branch bersama.",
        approach: [
          "Saya memperkenalkan konfigurasi Prettier bersama, aturan lint, dan validasi build otomatis sebelum push dengan Husky.",
          "Alur ini menyeragamkan format kode dan memblokir push ketika pemeriksaan build lokal gagal pada konfigurasi tersebut.",
        ],
        outcome: [
          "Perbedaan format lebih jarang muncul saat review, dan developer bisa menemukan kegagalan build lebih awal.",
        ],
      },
    },
  },
  media: {
    traingeVenue: {
      alt: "Jadwal venue dengan pemilih tanggal, tabel slot yang bisa dipesan, dan dua slot terpilih di keranjang.",
      caption:
        "Venue Booking Trainge dengan data contoh. Pengguna bisa membandingkan ketersediaan venue dan memilih slot sebelum checkout.",
    },
    traingeCourse: {
      label: "Sebelum · Booking Kelas",
      alt: "Jadwal kelas Trainge dengan pemilih tanggal dan tombol Book untuk sesi privat.",
      caption:
        "Pengguna baru mengetahui slot tidak tersedia setelah memasukkannya ke keranjang dan mencoba checkout.",
    },
    traingeVenueAfter: {
      label: "Sesudah · Booking Venue",
      alt: "Tabel booking venue Trainge dengan slot yang tersedia dan dua slot terpilih di keranjang.",
      caption:
        "Contoh jadwal venue menampilkan ketersediaan sebelum pengguna memilih slot dan melanjutkan ke checkout. Gambar memakai data contoh.",
    },
    traingeRoom: {
      label: "Tampilan ruangan",
      alt: "Kalender Ruangan Trainge menampilkan blok booking berdampingan pada kisi waktu yang sama.",
      caption: "Tampilan harian Kalender Ruangan dengan data booking contoh.",
    },
    traingeAgenda: {
      label: "Tampilan agenda",
      alt: "Kalender Trainge dengan pemilih tanggal serta agenda kelas dan waktu libur yang dikelompokkan per hari.",
      caption:
        "Agenda menampilkan booking dan waktu yang diblokir berdasarkan tanggal.",
    },
    traingeSelfTrainingSelection: {
      label: "Pemilihan gerakan",
      alt: "Ilustrasi tubuh tampak depan dan belakang dengan punggung atas disorot dan daftar otot yang dilatih oleh gerakan terpilih.",
      caption: "Ketuk kelompok otot untuk menyaring gerakan dan melihat otot yang dilatih oleh setiap gerakan.",
    },
    traingeSelfTrainingPlan: {
      label: "Rencana latihan",
      alt: "Rencana latihan dengan daftar gerakan, kolom beban dan repetisi, serta tombol tambah set.",
      caption: "Tambahkan set dan catat beban serta repetisi untuk setiap gerakan sebelum menyimpan sesi latihan.",
    },
    plbMarket: {
      alt: "Tabel dashboard properti historis berisi harga per distrik, indikator permintaan, dan garis tren.",
      caption:
        "Arsip Market Capitalization View. Kolomnya membandingkan harga, permintaan, dan tren per distrik di Singapura.",
    },
    portfolio3d: {
      alt: "Spider-Man keluar dari HP 3D yang miring dengan Empire State Building terlihat di layar.",
      caption:
        "Adegan desktop direkam di Chromium menjelang akhir rotasi yang mengikuti scroll.",
    },
    weddingHero: {
      alt: "Bagian The Couple dengan potret berlabel John Doe dan Jane Doe.",
      caption: "Perkenalan pasangan di versi demo undangan.",
    },
    weddingStory: {
      alt: "Bab The Promise di bagian Our Love Story, dengan foto cincin pernikahan.",
      caption: "Kisah pasangan yang diceritakan dalam beberapa bab.",
    },
    weddingCalendar: {
      alt: "Bagian The Celebration menampilkan tanggal pernikahan dan hitung mundur dalam hari, jam, menit, dan detik.",
      caption: "Tanggal pernikahan dan hitung mundur menuju acara.",
    },
  },
  selectedWork: "Karya pilihan",
  stackLabel: "Stack:",
  sections: {
    problem:
      "Situasi",
    role:
      "Tugas",
    solution:
      "Tindakan",
    result:
      "Hasil",
    proof:
      "Bukti",
  },
  projects: {
    "propertylimbrothers-market-view": {
      name: "Dashboard Analitik Properti Singapura",
      company: "PropertyLimBrothers · Singapura",
      featuredMetric: {
        label: "Catatan transaksi properti",
        value: "600 ribu+",
      },
      tabLabel: "Market Capitalization View",
      description:
        "Saya membangun front end dashboard agar analis bisa membandingkan distrik di Singapura dan membagikan tampilan berfilter dari lebih dari 600.000 catatan transaksi properti.",
      stack:
        "React, TypeScript, Next.js (SSR/ISR), Tailwind CSS, integrasi REST API",
      metrics: [],
      problem:
        "Analis properti membutuhkan satu tempat untuk membandingkan harga, permintaan, dan tren historis antardistrik di Singapura.",
      role:
        "Selama lima bulan di PropertyLimBrothers, saya bertanggung jawab atas front end dashboard, termasuk grafik interaktif, filter yang bisa dibagikan, dan performa di browser. Saya mengintegrasikan REST API yang tersedia dan membantu sebagian pekerjaan backend.",
      solution:
        "Saya membuat grafik tren dan heatmap, menyimpan pilihan filter dalam parameter URL Next.js, serta memakai virtualisasi agar browser hanya merender baris yang terlihat.",
      result:
        "Analis bisa membandingkan distrik dalam satu dashboard dan membuka kembali tampilan berfilter dari tautan yang dibagikan. Data platform mencakup lebih dari 600.000 transaksi properti.",
      proof:
        "Dashboard sudah dinonaktifkan. Tangkapan layar arsip memperlihatkan tabel perbandingan aslinya.",
    },
    trainge: {
      name: "Booking & Penjadwalan di Trainge",
      company: "Trainge · Taiwan",
      description:
        "Saya membuat fitur untuk mengecek ketersediaan sebelum checkout dan memperbaiki SEO teknis Trainge untuk pencarian layanan dalam beberapa bahasa di Taiwan.",
      stack:
        "React, Next.js, TypeScript, i18next, Zustand, JSON-LD, Bitbucket Pipelines, Jest, Cypress",
    },
    "shopee-scale-and-seo": {
      name: "Alat Admin Lending & Game Kampanye",
      company: "Shopee · Indonesia",
      featuredMetric: {
        label: "Cakupan operasional",
        value: "Lending & escrow",
      },
      tabLabel: "Lending & Escrow",
      description:
        "Saya mengembangkan dan memelihara antarmuka internal lending dan escrow di Shopee, serta membuat mini-game Treasure Chest yang dilaporkan berjalan pada 60 FPS.",
      stack: "JavaScript, TypeScript, Cocos Creator, MySQL",
      metrics: [
        {
          label: "Operasi sistem lending per hari yang dilaporkan",
          value: "~14.000",
        },
        {
          label: "Frame rate Treasure Chest yang dilaporkan",
          value: "60 FPS",
        },
      ],
      problem:
        "Tim operasional Shopee menggunakan alat internal untuk menangani pinjaman pembeli, pinjaman penjual, dan fast escrow.",
      role:
        "Setelah bekerja sebagai Junior Engineer, lalu Game Engineer dan Full Stack Engineer, saya ikut mengembangkan alat admin lending. Fokus saya pada front end, dengan sebagian kontribusi backend.",
      solution:
        "Saya mengembangkan dan memelihara fitur admin yang dipakai tim operasional untuk menangani lending dan escrow.",
      result:
        "Alat admin mendukung pekerjaan harian tim. Sistem lending secara keseluruhan dilaporkan menangani sekitar 14.000 operasi per hari.",
      proof:
        "Alat admin ini digunakan secara internal di Shopee.",
      treasureChest: {
        label: "Treasure Chest",
        story: {
          situation:
            "Shopee menayangkan Treasure Chest sebagai mini-game kampanye di aplikasinya.",
          task:
            "Sebagai Game Engineer, saya bertanggung jawab membangun game dan mengoptimalkan rendering serta pemuatan asetnya.",
          action:
            "Saya membuat Treasure Chest dengan Cocos Creator, lalu mengoptimalkan rendering dan pemuatan aset.",
          result:
            "Treasure Chest berjalan di aplikasi Shopee dengan frame rate yang dilaporkan sebesar 60 FPS.",
        },
        proof: "Game tersedia di dalam aplikasi Shopee selama kampanye.",
      },
    },
    "wedding-rsvp": {
      name: "Undangan Pernikahan & RSVP",
      company: "Proyek pribadi",
      tabLabel: "Undangan & RSVP",
      description:
        "Untuk pernikahan dengan sekitar 1.000 undangan, saya merancang sendiri tampilan situs dan alur RSVP. Tautan personal mengarahkan tamu ke sesi pagi atau malam, lalu saya memakai rekap konfirmasi kehadiran untuk merencanakan jumlah tamu.",
      stack:
        "React, Tailwind CSS, Firebase Authentication, Cloud Firestore, Vercel",
      metrics: [],
      problem:
        "Kami mengundang kelompok tamu berbeda untuk sesi pagi dan malam. Saya butuh satu situs yang menampilkan detail acara sesuai sesi masing-masing tamu dan menghimpun semua jawaban RSVP.",
      role:
        "Saya merancang halaman pembuka dengan monogram dan satu tombol menuju detail acara. Saya membangun dan menguji situs dalam dua minggu, memakai AI untuk membantu menulis kode, lalu memeriksa sendiri alur dari membuka undangan sampai menyimpan jawaban RSVP.",
      solution:
        "Saya membuat tautan personal sesuai sesi masing-masing tamu. Saya menyimpan daftar tamu dan jawaban RSVP di Cloud Firestore agar keduanya bisa dikelola di satu tempat.",
      result:
        "Saya bisa melihat siapa yang hadir dan berhalangan dalam satu daftar, lalu memakai jawaban itu untuk merencanakan jumlah tamu.",
      proof:
        "Versi demo memakai nama contoh. Daftar tamu dan jawaban RSVP bersifat pribadi.",
    },
    "portfolio-3d": {
      name: "Cara Saya Membangun Portofolio Ini",
      company: "Proyek pribadi",
      featuredMetric: { label: "Aset GLB desktop", value: "2,73 MB" },
      tabLabel: "Adegan 3D saat halaman digulir",
      description:
        "Saya membuat adegan 3D yang bergerak saat portofolio digulir. Model desktop berukuran total 2,73 MB, dan pengujian browser di mobile mencatat nol permintaan GLB.",
      stack:
        "Next.js, React Three Fiber, Three.js, Framer Motion, Meshopt, KTX2",
      metrics: [
        { label: "GLB gedung", value: "0,99 MB" },
        { label: "Request GLB saat uji mobile", value: "0" },
      ],
      problem:
        "Gedung harus terlihat memiliki kedalaman dan berubah perspektif saat ponsel berputar. WebP hasil render yang saya coba berukuran kecil dan memiliki perspektif tetap.",
      role:
        "Saya menetapkan kebutuhan visual gedung, termasuk perspektif dan clipping, serta menentukan aset 3D yang perlu dimuat di mobile.",
      solution:
        "Saya memakai AI untuk membandingkan WebP dan GLB serta menyelidiki framing, ukuran aset, dan clipping. Saya memilih model 3D yang dikompresi dengan geometri Meshopt dan tekstur KTX2. Untuk pekerjaan dengan akses terbatas seperti Trainge dan PropertyLimBrothers, saya memilih tangkapan layar dan studi kasus.",
      result:
        "Model gedung berukuran 993.612 byte, dan ketiga model desktop berukuran total 2.727.672 byte. Adegan 3D interaktif tidak dimuat di perangkat mobile.",
      proof:
        "Di Chromium, saya melihat tiga permintaan GLB pada lebar 1440 px dan nol pada 390 px. Saya memeriksa framing saat menggulir ke dua arah. Ukuran tersebut hanya mencakup file model.",
    },
  },
};
