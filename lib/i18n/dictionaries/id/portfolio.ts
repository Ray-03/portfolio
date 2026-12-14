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
      'Saya bertanggung jawab atas frontend pemesanan berdasarkan ketersediaan dan membangun kalender yang mengikuti aturan pemesanan serta kapasitas tiap jenis fasilitas. Pekerjaan saya juga mencakup data kesehatan dari perangkat yang terhubung, pencatatan latihan, SEO multibahasa, dan standar pengembangan tim.',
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
          'Saya membangun frontend tampilan pasar, termasuk grafik tren historis dan heatmap, menggunakan data dari REST API yang sudah tersedia.',
          'Saya menyimpan filter di URL agar analis dapat berbagi tampilan dan membukanya kembali dengan pilihan yang sama. Saya menerapkan virtualisasi pada tabel hasil agar browser hanya merender baris di sekitar area yang terlihat saat analis menggulir.',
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
        'Saya membangun alur frontend untuk alat internal pinjaman dan escrow Shopee serta mengembangkan game kampanye Treasure Chest dengan Cocos Creator.',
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
          'Tim operasional Shopee memakai aplikasi internal untuk mengelola pinjaman pembeli, pinjaman penjual, dan escrow. Saya bergabung sebagai Junior Engineer, lalu menjadi Game Engineer, dan kemudian bekerja sebagai Full-Stack Engineer pada alat pinjaman dan escrow.',
        approach: [
          'Saya membangun dan memelihara fitur frontend yang dipakai tim operasional untuk pinjaman pembeli, pinjaman penjual, dan escrow.',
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
        'Saya merancang dan merilis aplikasi undangan dan RSVP personal. Tautan tiap tamu menampilkan sesi yang sesuai, dan semua respons dihimpun untuk merencanakan jumlah tamu.',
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
          'Saya merancang alur dari sampul undangan hingga detail acara dan RSVP. Tautan personal setiap tamu membuka undangan untuk sesi mereka.',
          'Saya memakai Cloud Firestore untuk menyimpan data tamu dan respons RSVP, sehingga saya bisa memeriksa konfirmasi kehadiran dan merencanakan jumlah tamu dari satu tempat.',
        ],
        outcome: [
          'Aplikasi ini mendukung sekitar 1.000 undangan. Saya menggunakan daftar respons untuk merencanakan jumlah tamu yang akan hadir.',
        ],
        testing:
          'Saya menguji alur dari pembukaan tautan personal hingga penyimpanan RSVP. Saya memakai AI untuk membantu penulisan kode selama dua minggu pengembangan dan pengujian.',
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
          'Saya menentukan arah visual dan memakai AI untuk membantu implementasi dan debugging di React Three Fiber dan Three.js. Progres scroll menentukan posisi dan rotasi ponsel, dan canvas merender sesuai kebutuhan. Kamera terpisah merender adegan di dalam layar ponsel agar perspektifnya mengikuti putaran ponsel.',
          'Saya memilih model GLB untuk mempertahankan perspektif saat ponsel berputar. Adegan desktop dimuat setelah konten pembuka tampil, kemudian model karakter dan gedung diunduh saat ponsel mulai berputar. Geometri Meshopt dan tekstur KTX2 menjaga ukuran GLB gedung di 993.612 byte.',
        ],
        outcome: [
          'Tiga GLB desktop berukuran total 2.727.672 byte. Pengunjung yang membuka portfolio di perangkat mobile dapat membaca konten tanpa mengunduh model 3D.',
        ],
        testing:
          'Chromium mencatat tiga request GLB pada 1440 px dan nol pada 390 px. Saya memeriksa perilaku scroll dan framing di browser. Tes regresi memeriksa akses tautan proyek saat model ponsel gagal dimuat serta URL kanonis, hreflang, dan entri sitemap pada build produksi. Saya memakai AI untuk membantu menulis dan menjalankan tes serta menjalankan Lighthouse untuk performa dan SEO.',
      },
    },
  },
}
