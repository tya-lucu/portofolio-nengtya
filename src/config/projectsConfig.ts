export type ProjectCategory = 'Semua' | 'Web App' | 'Full-Stack' | 'UI/UX';

export interface ProjectItem {
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  year: string;
  role: string;
  duration: string;
  thumbnail: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  challenge: string;
  solution: string;
  features: string[];
  technologies: string[];
  metrics: string;
  demoScreens: {
    title: string;
    subtitle: string;
    items: { label: string; value: string; status: string }[];
  };
  repoUrl: string;
  paperUrl?: string;
}

export const projectsConfig: ProjectItem[] = [
  {
    slug: 'notecalendar',
    title: 'NoteCalendar',
    category: 'Web App',
    year: '2026',
    role: 'UI/UX & Frontend Developer',
    duration: '6 Minggu',
    thumbnail: '/src/assets/images/regenerated_image_1796572128630.png',
    tagline: 'Aplikasi pengelolaan catatan dan jadwal terpadu',
    shortDescription:
      'Aplikasi web produktivitas untuk mencatat materi kuliah, menyusun jadwal harian, dan menandai prioritas tugas dalam tampilan kalender yang tenang.',
    fullDescription:
      'NoteCalendar lahir dari kebutuhan mahasiswa untuk menyatukan catatan ringkas dan kalender akademik dalam satu layar tanpa gangguan visual. Pengguna dapat mengelompokkan agenda berdasarkan warna prioritas pastel dan menautkan catatan langsung ke tanggal tertentu.',
    challenge:
      'Banyak aplikasi pencatatan terasa terlalu padat ketika digabungkan dengan tampilan kalender bulanan di layar laptop maupun ponsel.',
    solution:
      'Merancang tata letak dua kolom adaptif dengan sistem kartu minimalis, pencarian catatan instan, dan penanda tenggat waktu yang jelas.',
    features: [
      'Kalender bulanan dan mingguan dengan penanda warna prioritas',
      'Editor catatan cepat lengkap dengan kategori mata kuliah',
      'Pengingat tugas mendekati tenggat waktu secara visual',
      'Mode tampilan ringkas dan responsif di perangkat mobile',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Figma'],
    metrics: 'Digunakan sebagai studi kasus produktivitas mahasiswa dengan 4 modul inti',
    demoScreens: {
      title: 'Pratinjau Workspace NoteCalendar',
      subtitle: 'Ringkasan jadwal & catatan aktif hari ini',
      items: [
        { label: 'Presentasi Basis Data', value: '09:30 WIB', status: 'Prioritas Tinggi' },
        { label: 'Review Prototipe UI/UX', value: '13:00 WIB', status: 'Terjadwal' },
        { label: 'Catatan Algoritma Graf', value: '3 Halaman', status: 'Tersimpan' },
      ],
    },
    repoUrl: 'https://github.com/tya-lucu/notecalendar',
  },
  {
    slug: 'skincare-management',
    title: 'Skincare Management',
    category: 'Full-Stack',
    year: '2025',
    role: 'Full-Stack Developer',
    duration: '8 Minggu',
    thumbnail: '/src/assets/images/project_skincare_1796567920717.jpg',
    tagline: 'Aplikasi manajemen rutinitas dan inventaris skincare',
    shortDescription:
      'Platform personal untuk menjadwalkan rutinitas perawatan kulit pagi dan malam, memantau tanggal kedaluwarsa, serta mencatat kecocokan kandungan aktif.',
    fullDescription:
      'Skincare Management membantu pengguna menjaga konsistensi perawatan kulit sekaligus menghindari pemakaian produk yang sudah melewati masa Period After Opening (PAO). Dilengkapi jurnal reaksi kulit dan pengingat kombinasi bahan aktif.',
    challenge:
      'Pengguna sering lupa kapan produk pertama kali dibuka atau mencampur bahan aktif yang tidak dianjurkan dipakai bersamaan.',
    solution:
      'Membangun basis data produk berbasis Laravel dan MySQL dengan kalkulator tanggal buka kemasan otomatis serta peringatan konflik kandungan.',
    features: [
      'Penjadwalan rutinitas AM & PM berbasis checklist harian',
      'Pelacakan masa kedaluwarsa dan Period After Opening (PAO)',
      'Catatan riwayat kecocokan kulit dan sensitivitas bahan',
      'Dashboard ringkas kategori produk (Cleanser, Serum, Sunscreen)',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'CSS', 'JavaScript'],
    metrics: 'Mendukung 6 kategori perawatan kulit dan kalkulasi PAO otomatis',
    demoScreens: {
      title: 'Pratinjau Rutinitas Harian',
      subtitle: 'Jadwal perawatan pagi & status stok produk',
      items: [
        { label: 'Gentle Gel Cleanser', value: '07:00 WIB', status: 'Selesai' },
        { label: 'Hydrating Hyaluronic Serum', value: 'Sisa 65%', status: 'Aktif' },
        { label: 'UV Daily Sunscreen SPF 50', value: 'PAO 8 Bulan', status: 'Aman' },
      ],
    },
    repoUrl: 'https://github.com/tya-lucu/skincare-management',
  },
  {
    slug: 'spp-kampus',
    title: 'SPP Kampus',
    category: 'Full-Stack',
    year: '2026',
    role: 'Full-Stack Laravel Developer',
    duration: 'Proyek UAS Pemrograman Web',
    thumbnail: '/assets/images/spp_kampus_showcase.png',
    paperUrl: '/assets/aistudio/Laporan_Akhir_Praktikum__Neng_Tia_Fitria_241730051_62c37ea0.pdf',
    tagline: 'Sistem Informasi Pembayaran SPP Kampus Berbasis Web (Laravel 11)',
    shortDescription:
      'Aplikasi manajemen pembayaran SPP mahasiswa multi-role (Admin & Mahasiswa) berbasis Laravel 11 dan MySQL dengan grafik statistik real-time, CRUD mahasiswa, serta laporan bulanan.',
    fullDescription:
      'Dikembangkan sebagai proyek akhir Mata Kuliah Pemrograman Web Lanjutan di Prodi Informatika UIN Sultan Maulana Hasanuddin Banten. Sistem ini mendigitalkan pencatatan dan pelaporan SPP mahasiswa menggunakan pola arsitektur MVC Laravel, Laravel Breeze untuk autentikasi, middleware berbasis role, Eloquent ORM, serta antarmuka responsif Blade & Tailwind CSS.',
    challenge:
      'Pencatatan pembayaran SPP secara manual rentan terjadi kesalahan rekap, sulit dipantau mahasiswa secara mandiri, dan memperlambat pembuatan laporan bulanan maupun tahunan.',
    solution:
      'Membangun sistem informasi multi-role terstruktur: Admin mengelola CRUD data mahasiswa, entri pembayaran, kelola akun user, grafik statistik lunas/belum lunas, dan filter laporan; sedangkan Mahasiswa dapat login untuk memantau tagihan serta status SPP bulanan secara langsung.',
    features: [
      'Autentikasi Laravel Breeze (Login, Register, Logout) & proteksi RoleMiddleware',
      'Dashboard Admin dengan kartu statistik real-time dan grafik pembayaran SPP 2026',
      'CRUD Data Mahasiswa (pencarian nama, NIM, jurusan) & CRUD Pembayaran SPP',
      'Dashboard Mahasiswa menampilkan status SPP Jan–Des, riwayat transaksi, dan edit profil',
    ],
    technologies: ['Laravel 11', 'PHP 8.3', 'MySQL', 'Blade', 'Tailwind CSS', 'Bootstrap'],
    metrics: '10 fitur utama teruji lulus 100% (Multi-role Auth, CRUD, Grafik & Laporan SPP)',
    demoScreens: {
      title: 'Pratinjau Status SPP Mahasiswa',
      subtitle: 'Ringkasan tagihan & riwayat pembayaran tahun 2026',
      items: [
        {
          label: 'Januari — Maret 2026 (Neng Tia Fitria · 241730051)',
          value: 'Rp 3.000.000 / bulan',
          status: 'Lunas',
        },
        {
          label: 'April 2026 — Tagihan Semester Genap',
          value: 'Rp 3.000.000 · Menunggu Pembayaran',
          status: 'Belum Lunas',
        },
        {
          label: 'Rekap Dashboard Admin (2026)',
          value: '13 Mahasiswa · 37 Lunas · 17 Belum',
          status: 'Aktif',
        },
      ],
    },
    repoUrl: 'https://github.com/tya-lucu/spp-kampus',
  },
  {
    slug: 'cireng-sales-app',
    title: 'Cireng - Mobile Sales',
    category: 'UI/UX',
    year: '2025',
    role: 'UI/UX Researcher & Prototype Designer',
    duration: 'Studi Kasus UCD',
    thumbnail: '/assets/images/cireng_ui_showcase.png',
    paperUrl:
      '/assets/aistudio/Interface_Design_for_a_Mobile-Based_Cireng_Sales_Application_Using_the_User-Centered_Design_Method__1__b4f1deae.pdf',
    tagline: 'Perancangan Antarmuka Aplikasi Penjualan Cireng Berbasis Mobile (Metode UCD)',
    shortDescription:
      'Desain antarmuka aplikasi pemesanan cireng UMKM berbasis mobile menggunakan metode User-Centered Design (UCD) dan evaluasi Cognitive Walkthrough hingga seluruh alur pemesanan lulus 100%.',
    fullDescription:
      'Proyek riset dan perancangan antarmuka oleh Neng Tia Fitria bersama tim di Prodi Informatika UIN Sultan Maulana Hasanuddin Banten. Menggunakan kerangka ISO 9241-210 (Understand Context of Use, Specify User Requirements, Design Solutions, Evaluate Design) untuk menghasilkan 6 layar prototipe interaktif Figma bernuansa merah kuliner (#C0392B) yang ramah bagi pelanggan UMKM.',
    challenge:
      'Pemesanan cireng melalui WhatsApp atau datang langsung sering memicu miskomunikasi varian isi/bumbu dan antrean. Pada evaluasi Cognitive Walkthrough sesi 1, ditemukan 3 kendala: pemilih opsi kurang jelas, kolom promo kurang menonjol, serta indikator tahap checkout belum berlabel.',
    solution:
      'Melakukan iterasi desain Figma dengan memperjelas label pemilih varian & kuah, menegaskan kartu kode promo di keranjang, menambahkan label langkah pada checkout step indicator, lalu memvalidasi ulang lewat Cognitive Walkthrough sesi 2 hingga 6 skenario tugas berhasil tanpa hambatan.',
    features: [
      '6 Layar Prototipe Figma: Home, Menu Detail, Cart, Checkout, Order Confirmation, dan User Profile',
      'Katalog terstruktur untuk Cireng Isi, Cireng Kuah, dan Cireng Bumbu dengan pemilih level pedas',
      'Alur keranjang belanja lengkap dengan kolom promo yang jelas dan ringkasan biaya otomatis',
      'Checkout bertahap berlabel (Alamat, Pengiriman, Pembayaran) serta pelacakan status pesanan',
    ],
    technologies: ['Figma', 'User-Centered Design (UCD)', 'Cognitive Walkthrough', 'Mobile UI/UX'],
    metrics: '6/6 skenario tugas Cognitive Walkthrough lulus 100% setelah iterasi desain sesi 2',
    demoScreens: {
      title: 'Pratinjau Menu & Alur Cireng Mobile',
      subtitle: 'Varian menu tervalidasi dari studi kasus UCD',
      items: [
        { label: 'Cireng Isi Ayam Suwir & Sosis', value: 'Rp 2.000 – Rp 2.500', status: 'Terlaris' },
        { label: 'Cireng Kuah Keju Creamy / Pedas', value: 'Rp 13.000', status: 'Favorit' },
        { label: 'Cireng Bumbu Rujak / Kacang', value: 'Rp 5.000 · Promo Aktif', status: 'Lulus Uji 100%' },
      ],
    },
    repoUrl: 'https://github.com/tya-lucu/cireng-mobile-sales',
  },
  {
    slug: 'healthcare-booking',
    title: 'Healthcare Booking',
    category: 'Web App',
    year: '2026',
    role: 'Full-Stack & UI Designer',
    duration: '8 Minggu',
    thumbnail: '/src/assets/images/regenerated_image_1796570420657.png',
    tagline: 'Website booking layanan kesehatan dan janji temu dokter',
    shortDescription:
      'Sistem pemesanan layanan klinik yang memudahkan pasien memilih poli spesialisasi, melihat slot waktu praktik dokter, dan menerima tiket antrean digital.',
    fullDescription:
      'Healthcare Booking menyederhanakan proses reservasi klinik tanpa harus mengantre lama di tempat. Pasien dapat mencari dokter berdasarkan spesialisasi, memilih jadwal konsultasi tatap muka atau telemedis, serta memantau status antrean secara langsung.',
    challenge:
      'Pasien sering mengalami kebingungan jadwal praktik dokter yang berubah dan antrean pendaftaran manual di meja resepsionis.',
    solution:
      'Mengembangkan antarmuka booking bertahap yang tenang dengan kalender slot real-time dan tiket konfirmasi kunjungan terintegrasi database.',
    features: [
      'Direktori dokter berdasarkan spesialisasi dan jadwal praktik',
      'Pemilihan slot waktu konsultasi langsung tanpa bentrok jadwal',
      'Tiket janji temu digital dengan kode reservasi unik',
      'Riwayat kunjungan pasien dan catatan pengingat kontrol',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Figma'],
    metrics: 'Memangkas langkah pemesanan janji temu menjadi 3 langkah sederhana',
    demoScreens: {
      title: 'Pratinjau Reservasi Klinik',
      subtitle: 'Jadwal konsultasi & antrean poli aktif',
      items: [
        { label: 'Poli Umum — dr. Nadia Putri', value: '10:00 WIB', status: 'Slot Tersedia' },
        { label: 'Poli Gigi — drg. Arya Pratama', value: '14:30 WIB', status: 'Slot Tersedia' },
        { label: 'Tiket Reservasi #HC-819', value: 'Ruang Konsultasi 2', status: 'Terkonfirmasi' },
      ],
    },
    repoUrl: 'https://github.com/tya-lucu/healthcare-booking',
  },
];
