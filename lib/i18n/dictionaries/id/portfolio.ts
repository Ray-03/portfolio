import type { Dictionary } from '../en'

export const portfolio: Dictionary['portfolio'] = {
  closeScreenshotLabel: 'Tutup screenshot',
  originalImageLabel: 'Lihat screenshot ukuran asli',
  contentsLabel: 'Kontribusi',
  detailLabels: {
    role: 'Peran',
    industry: 'Industri',
    focus: 'Fokus',
    platform: 'Platform',
    dataset: 'Dataset',
    projectType: 'Jenis Proyek',
    scale: 'Skala',
    development: 'Pengembangan & Pengujian',
    lendingVolume: 'Operasi lending harian yang dilaporkan',
    gameFrameRate: 'Frame rate Treasure Chest yang dilaporkan',
    desktopAssets: 'Aset GLB desktop',
    buildingAsset: 'GLB gedung',
    mobileRequests: 'Permintaan GLB saat uji mobile',
  },
  productLinks: {
    trainge: {
      label: 'Kunjungi Trainge',
      note: 'Situs resmi Trainge Taiwan (aksara Tionghoa tradisional).',
    },
    'wedding-rsvp': {
      label: 'Buka situs undangan',
      note: 'Alur RSVP lengkap memerlukan tautan undangan personal.',
    },
  },
  traingeWork: {
    name: 'Pengembangan Produk & SEO Teknis di Trainge',
    description:
      'Mengembangkan fitur pelanggan untuk platform kebugaran dan kesehatan, termasuk booking berdasarkan ketersediaan, penjadwalan fasilitas, integrasi data kesehatan, dan pencatatan latihan. Saya juga memperbaiki SEO teknis untuk pencarian multibahasa dan memperkenalkan standar pengembangan bersama.',
    details: {
      role: 'Frontend Engineer',
      industry: 'Kebugaran & Kesehatan',
      focus: 'Pengembangan Produk & SEO Teknis',
      platform: 'Aplikasi Web',
    },
    calendarLink: 'Buka Kalender Trainge',
    selfTrainingLink: 'Buka fitur Latihan Mandiri di Trainge',
    bookingEvidence:
      'Kedua tangkapan layar menggunakan data contoh. Keduanya memperlihatkan alur pemesanan kelas sebelumnya dan contoh alur pemesanan venue yang diperbarui.',
    contributions: {
      'venue-booking': {
        heading: 'Booking Berdasarkan Ketersediaan',
        navLabel: 'Ketersediaan Booking',
        problem:
          'Pelanggan bisa memilih kelas, pelatih, atau venue yang sudah terisi dan baru mengetahui bentroknya saat checkout. Mereka harus mengulang pilihan dari awal.',
        approach: [
          'Saya bertanggung jawab atas implementasi frontend yang menampilkan ketersediaan saat pemesanan. Saya membuat MVP, menyempurnakannya melalui peninjauan teknis dan desain, serta mengoordinasikan kebutuhan API dengan tim backend.',
          'Saya menonaktifkan slot yang sudah terisi dan menambahkan pemilihan beberapa slot untuk pemesanan kelas.',
        ],
        outcome: [
          'Pelanggan bisa melihat slot yang tersedia dan memilih beberapa sesi langsung dari jadwal sebelum checkout.',
        ],
        testing:
          'Saya menguji alur pemesanan dengan pengujian end-to-end Cypress sebelum deployment.',
      },
      'room-calendar': {
        heading: 'Penjadwalan Fasilitas & Kalender',
        navLabel: 'Jadwal Fasilitas',
        problem:
          'Pelatih, pelanggan, dan pengelola belum memiliki satu tampilan jadwal bersama. Setiap fasilitas juga memiliki batas kapasitas dan aturan pemesanan yang berbeda.',
        approach: [
          'Saya membuat tampilan kalender bulanan, mingguan, harian, dan agenda dengan aturan per fasilitas.',
          'Saya menerapkan batas ketersediaan untuk fasilitas yang hanya bisa dipakai satu pemesan, seperti lapangan padel, dan aturan kapasitas untuk ruang yang bisa dipakai bersama, seperti studio yoga.',
        ],
        outcome: [
          'Pelanggan dan staf dapat melihat jadwal serta ketersediaan di satu tempat sesuai aturan pemesanan tiap fasilitas.',
        ],
      },
      'body-composition': {
        heading: 'Integrasi & Visualisasi Data Kesehatan',
        navLabel: 'Data Kesehatan',
        problem:
          'Pelanggan membutuhkan cara praktis untuk memantau komposisi tubuh tanpa memasukkan setiap pengukuran secara manual.',
        approach: [
          'Saya mengintegrasikan hasil pengukuran dari timbangan terhubung melalui API yang sudah tersedia, lalu menyajikan riwayat berat badan, massa otot, dan metrik komposisi tubuh lainnya dalam bentuk grafik.',
        ],
        outcome: [
          'Pelanggan bisa meninjau riwayat pengukuran dan melihat perubahan komposisi tubuh dari waktu ke waktu.',
        ],
      },
      'self-training': {
        heading: 'Pemilihan Gerakan Interaktif & Pencatatan Latihan',
        navLabel: 'Gerakan & Catatan Latihan',
        problem:
          'Pengguna yang berlatih mandiri membutuhkan cara untuk mencari gerakan yang sesuai, menyesuaikan rencana latihan, dan menyimpan catatan setiap sesi.',
        approach: [
          'Saya bertanggung jawab atas alur frontend dari pencarian gerakan hingga pencatatan latihan.',
          'Saya membuat peta anatomi interaktif untuk menyaring gerakan berdasarkan kelompok otot, antarmuka pemilihan gerakan, dan formulir untuk mencatat set, repetisi, dan beban.',
        ],
        outcome: [
          'Pengguna bisa mencari gerakan sesuai otot sasaran, menyesuaikan rencana, dan mencatat latihan dalam satu alur.',
        ],
      },
      'technical-seo': {
        heading: 'SEO Teknis & Internasionalisasi',
        navLabel: 'SEO Teknis',
        problem:
          'Struktur heading yang tidak konsisten, data terstruktur yang belum lengkap, dan masalah lokalisasi menyulitkan penemuan layanan lewat pencarian dalam beberapa bahasa.',
        approach: [
          'Saya memperbaiki hierarki heading, data terstruktur JSON-LD, URL lokal, anotasi hreflang, tautan internal, aturan robots, sitemap XML, dan feed Google Merchant Center.',
        ],
        outcome: [
          'Perubahan ini memperkuat fondasi teknis untuk pencarian multibahasa.',
          'Dampak jangka panjang terhadap traffic organik dan peringkat pencarian belum bisa diverifikasi secara independen.',
        ],
        testing:
          'Saya memvalidasi perubahan teknis dengan tes Cypress dan pemeriksaan di staging sebelum rilis.',
      },
      'developer-experience': {
        heading: 'Alur Kerja Developer & Kualitas Kode',
        navLabel: 'Alur Kerja Developer',
        problem:
          'Format yang tidak konsisten menambah perubahan yang tidak relevan di pull request. Pemeriksaan lokal yang terbatas juga membuat kegagalan build berpotensi terbawa ke branch bersama.',
        approach: [
          'Saya memperkenalkan konfigurasi Prettier bersama, aturan lint, dan validasi build otomatis sebelum push dengan Husky.',
          'Alur ini menyeragamkan format kode dan memblokir push ketika pemeriksaan build lokal gagal pada konfigurasi tersebut.',
        ],
        outcome: [
          'Perbedaan format lebih jarang muncul saat review, dan developer bisa menemukan kegagalan build lebih awal.',
        ],
      },
    },
  },
  media: {
    traingeVenue: {
      alt: 'Jadwal venue dengan pemilih tanggal, tabel slot yang bisa dipesan, dan dua slot terpilih di keranjang.',
      caption:
        'Venue Booking Trainge dengan data contoh. Pengguna bisa membandingkan ketersediaan venue dan memilih slot sebelum checkout.',
    },
    traingeCourse: {
      label: 'Alur booking kelas sebelumnya',
      alt: 'Jadwal kelas Trainge dengan pemilih tanggal dan tombol Book untuk sesi privat.',
      caption:
        'Pengguna baru mengetahui slot tidak tersedia setelah memasukkannya ke keranjang dan mencoba checkout.',
    },
    traingeVenueAfter: {
      label: 'Contoh alur booking venue yang diperbarui',
      alt: 'Tabel booking venue Trainge dengan slot yang tersedia dan dua slot terpilih di keranjang.',
      caption:
        'Contoh jadwal venue menampilkan ketersediaan sebelum pengguna memilih slot dan melanjutkan ke checkout. Gambar memakai data contoh.',
    },
    traingeRoom: {
      label: 'Tampilan ruangan',
      alt: 'Kalender Ruangan Trainge menampilkan blok booking berdampingan pada kisi waktu yang sama.',
      caption: 'Tampilan harian Kalender Ruangan dengan data booking contoh.',
    },
    traingeAgenda: {
      label: 'Tampilan agenda',
      alt: 'Kalender Trainge dengan pemilih tanggal serta agenda kelas dan waktu libur yang dikelompokkan per hari.',
      caption:
        'Agenda menampilkan booking dan waktu yang diblokir berdasarkan tanggal.',
    },
    traingeSelfTrainingSelection: {
      label: 'Pemilihan gerakan',
      alt: 'Ilustrasi tubuh tampak depan dan belakang dengan punggung atas disorot dan daftar otot yang dilatih oleh gerakan terpilih.',
      caption:
        'Ketuk kelompok otot untuk menyaring gerakan dan melihat otot yang dilatih oleh setiap gerakan.',
    },
    traingeSelfTrainingPlan: {
      label: 'Rencana latihan',
      alt: 'Rencana latihan dengan daftar gerakan, kolom beban dan repetisi, serta tombol tambah set.',
      caption:
        'Tambahkan set dan catat beban serta repetisi untuk setiap gerakan sebelum menyimpan sesi latihan.',
    },
    plbMarket: {
      alt: 'Tabel dashboard properti historis berisi harga per distrik, indikator permintaan, dan garis tren.',
      caption:
        'Arsip Market Capitalization View. Kolomnya membandingkan harga, permintaan, dan tren per distrik di Singapura.',
    },
    portfolio3d: {
      alt: 'Spider-Man keluar dari HP 3D yang miring dengan Empire State Building terlihat di layar.',
      caption:
        'Adegan desktop direkam di Chromium menjelang akhir rotasi yang mengikuti scroll.',
    },
    weddingHero: {
      alt: 'Bagian The Couple dengan potret berlabel John Doe dan Jane Doe.',
      caption: 'Perkenalan pasangan di versi demo undangan.',
    },
    weddingStory: {
      alt: 'Bab The Promise di bagian Our Love Story, dengan foto cincin pernikahan.',
      caption: 'Kisah pasangan yang diceritakan dalam beberapa bab.',
    },
    weddingCalendar: {
      alt: 'Bagian The Celebration menampilkan tanggal pernikahan dan hitung mundur dalam hari, jam, menit, dan detik.',
      caption: 'Tanggal pernikahan dan hitung mundur menuju acara.',
    },
  },
  selectedWork: 'Karya pilihan',
  workLoadingLabel: 'Memuat studi kasus…',
  stackLabel: 'Teknologi',
  sections: {
    problem: 'Masalah',
    context: 'Konteks',
    approach: 'Pendekatan Teknis',
    outcome: 'Hasil',
    testing: 'Pengujian & Validasi',
    availability: 'Ketersediaan Proyek',
    demo: 'Demo Publik',
  },
  projects: {
    'propertylimbrothers-market-view': {
      name: 'Dashboard Analitik Properti Singapura',
      company: 'PropertyLimBrothers · Singapura',
      description:
        'Membangun frontend dashboard analitik properti yang memungkinkan analis membandingkan wilayah di Singapura, menelusuri tren pasar historis, dan membagikan tampilan hasil filter berdasarkan dataset lebih dari 600.000 transaksi properti.',
      stack:
        'React, TypeScript, Next.js (SSR/ISR), Tailwind CSS, integrasi REST API',
      featuredMetric: {
        label: 'Catatan transaksi properti',
        value: '600 ribu+',
      },
      details: {
        role: 'Full-Stack Engineer',
        industry: 'Real Estat & Analitik Properti',
        focus: 'Visualisasi Data & Performa Frontend',
        dataset: '600.000+ transaksi properti',
      },
      narrative: {
        heading: 'Market Capitalization View',
        problem:
          'Analis properti membutuhkan satu tampilan untuk membandingkan harga, permintaan, dan tren pasar historis di berbagai wilayah Singapura.',
        approach: [
          'Saya bertanggung jawab atas pengembangan frontend untuk tampilan ini, termasuk grafik tren interaktif dan heatmap. Saya mengintegrasikan REST API yang sudah ada dan berkontribusi pada pengembangan backend sesuai kebutuhan.',
          'Saya menyimpan status filter dalam parameter URL Next.js agar analis bisa membagikan dan membuka kembali tampilan yang sama. Saya menerapkan virtualisasi tabel untuk merender baris di sekitar area yang terlihat saat pengguna menggulir.',
        ],
        outcome: [
          'Analis dapat membandingkan kondisi pasar dalam satu antarmuka dan membuka kembali tampilan riset melalui tautan. Angka transaksi mengacu pada total dataset platform.',
        ],
        availability:
          'Dashboard asli sudah tidak beroperasi. Tangkapan layar arsip memperlihatkan antarmuka yang digunakan untuk membandingkan pasar.',
      },
    },
    trainge: {
      name: 'Booking & Penjadwalan di Trainge',
      company: 'Trainge · Taiwan',
      description:
        'Saya membuat fitur untuk mengecek ketersediaan sebelum checkout dan memperbaiki SEO teknis Trainge untuk pencarian layanan dalam beberapa bahasa di Taiwan.',
      stack:
        'React, Next.js, TypeScript, i18next, Zustand, JSON-LD, Bitbucket Pipelines, Jest, Cypress',
    },
    'shopee-scale-and-seo': {
      name: 'Operasional Lending & Pengalaman Interaktif di Shopee',
      company: 'Shopee · Indonesia',
      description:
        'Berkontribusi pada aplikasi internal lending dan escrow serta mengembangkan pengalaman kampanye interaktif di aplikasi Shopee. Peran saya berkembang dari Junior Engineer menjadi Game Engineer, lalu Full-Stack Engineer.',
      stack: 'JavaScript, TypeScript, Cocos Creator, MySQL, NestJS',
      featuredMetric: {
        label: 'Cakupan operasional',
        value: 'Lending & escrow',
      },
      details: {
        role: 'Junior Engineer → Game Engineer → Full-Stack Engineer',
        industry: 'E-commerce & Teknologi Finansial',
        focus: 'Operasional Lending & Pengalaman Interaktif',
        lendingVolume: 'Sekitar 14.000',
        gameFrameRate: '60 FPS',
      },
      narrative: {
        heading: 'Operasional Lending & Escrow',
        navLabel: 'Lending & Escrow',
        context:
          'Tim operasional Shopee mengandalkan aplikasi internal untuk mengelola pinjaman pembeli, pinjaman penjual, dan escrow.',
        approach: [
          'Saya mengembangkan dan memelihara fitur frontend yang digunakan tim untuk menjalankan proses lending dan escrow, serta berkontribusi pada pekerjaan backend sesuai kebutuhan.',
        ],
        outcome: [
          'Aplikasi ini mendukung pekerjaan harian tim. Volume yang dilaporkan untuk sistem lending secara keseluruhan sekitar 14.000 operasi per hari.',
        ],
        availability: 'Akses aplikasi ini khusus untuk tim internal Shopee.',
      },
      treasureChest: {
        heading: 'Treasure Chest, Mini-game Kampanye di Aplikasi',
        navLabel: 'Treasure Chest',
        context:
          'Treasure Chest merupakan mini-game kampanye di aplikasi Shopee.',
        approach: [
          'Sebagai Game Engineer, saya membuat Treasure Chest dengan Cocos Creator dan mengoptimalkan proses rendering serta pemuatan aset.',
        ],
        outcome: [
          'Shopee merilis game ini sebagai bagian dari kampanye di aplikasinya. Frame rate yang dilaporkan adalah 60 FPS.',
        ],
      },
    },
    'wedding-rsvp': {
      name: 'Platform Undangan Pernikahan Personal & RSVP',
      company: 'Proyek pribadi',
      description:
        'Merancang dan mengembangkan aplikasi undangan pernikahan dan RSVP dengan tautan khusus untuk tiap tamu, detail acara sesuai sesi, dan pengelolaan respons kehadiran dalam satu tempat.',
      stack:
        'React, Tailwind CSS, Firebase Authentication, Cloud Firestore, Vercel',
      details: {
        role: 'Desainer & Developer',
        projectType: 'Proyek Pribadi',
        focus: 'Undangan Personal & Pengelolaan RSVP',
        scale: 'Sekitar 1.000 undangan',
        development: '2 minggu',
      },
      narrative: {
        heading: 'Undangan Personal & Pengelolaan RSVP',
        navLabel: 'Undangan & RSVP',
        problem:
          'Kelompok tamu yang berbeda diundang ke sesi pagi dan malam. Saya perlu menampilkan detail acara yang sesuai untuk tiap tamu serta mengelola semua respons kehadiran dalam satu tempat.',
        approach: [
          'Saya merancang sampul undangan dengan monogram dan satu tombol menuju detail acara. Tautan khusus yang diterima setiap tamu membuka undangan untuk sesi mereka.',
          'Saya menggunakan Cloud Firestore untuk mengelola data tamu dan respons RSVP secara terpusat. AI membantu penulisan kode selama dua minggu pengembangan dan pengujian.',
        ],
        outcome: [
          'Aplikasi ini mendukung sekitar 1.000 undangan. Saya menggunakan daftar respons untuk merencanakan jumlah tamu yang akan hadir.',
        ],
        testing:
          'Saya menguji alurnya dari awal hingga akhir, mulai dari membuka tautan undangan personal sampai menyimpan respons RSVP.',
        demo: 'Demo publik menggunakan identitas contoh. Data dan respons RSVP tamu asli bersifat privat.',
      },
    },
    'portfolio-3d': {
      name: 'Pengembangan Portfolio 3D Berbasis Scroll',
      company: 'Proyek pribadi',
      description:
        'Membangun adegan 3D yang bergerak saat halaman digulir, dengan ponsel yang berputar, karakter yang muncul dari layar, dan pemuatan lebih ringan di perangkat mobile.',
      stack:
        'Next.js, React Three Fiber, Three.js, Framer Motion, Meshopt, KTX2',
      referenceLabel: 'Lihat referensi visual di TikTok',
      details: {
        desktopAssets: '2,73 MB',
        buildingAsset: '0,99 MB',
        mobileRequests: '0',
      },
      narrative: {
        heading: 'Adegan 3D Berbasis Scroll',
        context:
          'Saya ingin ponsel berputar saat halaman digulir agar kedalaman adegan terlihat. Sebuah video memberi saya ide untuk membuat karakter muncul melewati bidang layar.',
        approach: [
          'Saya menentukan arah visual dan menggunakan AI untuk membantu implementasi, review kode, dan debugging di React Three Fiber dan Three.js. Saya menyesuaikan posisi ponsel, karakter, dan framing kamera sampai karakter bisa muncul dari layar saat ponsel berputar.',
          'Saya memilih model GLB agar perspektif berubah mengikuti putaran ponsel. Geometri Meshopt dan tekstur KTX2 menghasilkan GLB gedung berukuran 993.612 byte. Adegan 3D hanya dimuat di desktop agar komposisinya punya ruang yang cukup dan perangkat mobile tidak perlu mengunduh model.',
        ],
        outcome: [
          'Tiga GLB desktop berukuran total 2.727.672 byte. Pengunjung yang membuka portfolio di perangkat mobile dapat membaca konten tanpa mengunduh model 3D.',
        ],
        testing:
          'Chromium mencatat tiga permintaan GLB pada lebar 1440 px dan nol pada 390 px. Saya memeriksa interaksi scroll serta framing di browser, mengecek performa dan SEO dengan Lighthouse, dan menggunakan AI untuk membantu menulis dan menjalankan tes regresi.',
      },
    },
  },
}
