export type TimelineEntryType = 'education' | 'project' | 'organization' | 'certificate';

export interface TimelineEntry {
  id: string;
  type: TimelineEntryType;
  typeLabel: string;
  period: string;
  title: string;
  institution: string;
  description: string;
  highlights: string[];
  certificateUrl?: string;
  verifyUrl?: string;
}

export const experienceConfig: TimelineEntry[] = [
  {
    id: 'edu-s1',
    type: 'education',
    typeLabel: 'Pendidikan',
    period: '2024 - Sekarang',
    title: 'Informatika',
    institution: 'Universitas Islam Negeri Sultan Maulana Hasanuddin Banten',
    description:
      'Mendalami rekayasa perangkat lunak, struktur data, pemrograman berorientasi objek (Java), sistem basis data MySQL, serta interaksi manusia dan komputer.',
    highlights: ['IPK 3.79 / 4.00'],
  },
  {
    id: 'proj-fullstack',
    type: 'project',
    typeLabel: 'Pengalaman Project',
    period: '2025 – 2026',
    title: 'Pengembang Web & Desainer UI/UX Independen',
    institution: 'Portofolio Studi Kasus & Proyek Kolaborasi',
    description:
      'Merancang dan membangun berbagai aplikasi seperti NoteCalendar, Healthcare Booking, Skincare Management, SPP Kampus (Laravel), dan Cireng - Mobile Sales (UI/UX) dari riset Figma hingga implementasi Laravel & JavaScript.',
    highlights: ['5+ Aplikasi Web Fungsional', 'End-to-End Figma ke Kode'],
  },
  {
    id: 'cert-dicoding-frontend-2026',
    type: 'certificate',
    typeLabel: 'Sertifikat Kompetensi',
    period: '19 September 2026',
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    institution: 'Dicoding Indonesia',
    description:
      'Menyelesaikan kelas pengembangan front-end web interaktif meliputi manipulasi Browser Object Model (BOM) dan Document Object Model (DOM), penanganan event, penyimpanan data menggunakan Web Storage API, serta submission proyek akhir website.',
    highlights: ['ID: 07Z6Q84ORZQR', '45 Jam Belajar', 'Berlaku hingga 19 September 2029'],
    certificateUrl:
      '/assets/aistudio/sertifikat_Belajar_Front_and_Web_Untuk_Pemula_NengTiaFitria_0d3ffe50.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/07Z6Q84ORZQR',
  },
  {
    id: 'cert-dicoding-web-2026',
    type: 'certificate',
    typeLabel: 'Sertifikat Kompetensi',
    period: '18 September 2026',
    title: 'Belajar Dasar Pemrograman Web',
    institution: 'Dicoding Indonesia',
    description:
      'Menguasai fondasi pembuatan website sesuai standar industri menggunakan HTML semantik, styling CSS, box model, media query, serta tata letak responsif dengan Flexbox hingga penyelesaian tugas akhir website.',
    highlights: [
      'ID: KEXLMLJ5YZG2',
      '41 Jam Belajar',
      'Google Developers Authorized Training Partner',
    ],
    certificateUrl:
      '/assets/aistudio/sertifikat_Belajar_Pemrograman_Web_NengTiaFitria_ebd9fcbc.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/KEXLMLJ5YZG2',
  },
  {
    id: 'cert-dicoding-financial-2026',
    type: 'certificate',
    typeLabel: 'Sertifikat Kelulusan',
    period: '15 September 2026',
    title: 'Introduction to Financial Literacy',
    institution: 'Dicoding Indonesia · Coding Camp DBS Foundation 2026',
    description:
      'Menyelesaikan kelas literasi finansial bagi peserta Coding Camp powered by DBS Foundation 2026, mencakup pengelolaan keuangan harian, perencanaan masa depan, dasar investasi, dan manajemen pinjaman.',
    highlights: ['ID: 98XW8VJ20PM3', '6 Jam Belajar', 'Berlaku hingga 15 September 2029'],
    certificateUrl:
      '/assets/aistudio/sertifikat_Introduction_to_Financial_Literacy_NengTiaFitria_a9d57d64.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/98XW8VJ20PM3',
  },
  {
    id: 'cert-idn-dart-2026',
    type: 'certificate',
    typeLabel: 'Sertifikat Kelulusan',
    period: 'Mei 2026',
    title: 'Pemrograman Dart Dasar',
    institution: 'ID-Networkers (IDN.ID)',
    description:
      'Menyelesaikan kursus online Pemrograman Dart Dasar melalui platform LMS ID-Networkers sebagai fondasi pengembangan aplikasi multiplatform.',
    highlights: ['No. IDN-1779332491-4210-70939', 'Berlaku hingga 21 Mei 2029'],
    certificateUrl:
      '/assets/aistudio/Neng-Tia-Fitria-Pemrograman-Dart-Dasar-Sertifikat-Pemrograman-Dart-Dasar-LMS-ID-Networkers_6ac2cf36.pdf',
    verifyUrl: 'https://lms.idn.id/cert-verification',
  },
  {
    id: 'cert-dicoding-solid-2026',
    type: 'certificate',
    typeLabel: 'Sertifikat Kompetensi',
    period: '22 Mei 2026',
    title: 'Belajar Prinsip Pemrograman SOLID',
    institution: 'Dicoding Indonesia',
    description:
      'Mendalami paradigma Object-Oriented Programming (OOP), relasi antar objek, software design principle, serta penerapan lima prinsip SOLID (SRP, OCP, LSP, ISP, dan DIP).',
    highlights: ['ID: KEXLQMK24PG2', '15 Jam Belajar', 'Berlaku hingga 22 Mei 2029'],
    certificateUrl: '/assets/aistudio/sertifikat_course_NengTiaFitria_051_89eda41d.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/KEXLQMK24PG2',
  },
  {
    id: 'cert-dicoding-java-2026',
    type: 'certificate',
    typeLabel: 'Sertifikat Kompetensi',
    period: '22 Mei 2026',
    title: 'Memulai Pemrograman Dengan Java',
    institution: 'Dicoding Indonesia',
    description:
      'Mempelajari dasar bahasa pemrograman Java, control flow, collection type (list, set, map), konsep OOP, common class (generic, exception, date time), serta penyelesaian studi kasus.',
    highlights: ['ID: N9ZON0VM0XG5', '15 Jam Belajar', 'Berlaku hingga 22 Mei 2029'],
    certificateUrl: '/assets/aistudio/sertifikat_NengTiaFitria_051_3868d6f6.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/N9ZON0VM0XG5',
  },
  {
    id: 'cert-jati-loa-2026',
    type: 'certificate',
    typeLabel: 'Publikasi / LoA Jurnal',
    period: '13 Januari 2026',
    title: 'LoA Jurnal JATI: Strategi Pencegahan Kebocoran Data pada Platform E-Commerce di Indonesia',
    institution: 'JATI (Jurnal Mahasiswa Teknik Informatika) · ITN Malang',
    description:
      'Surat Penerimaan Naskah (Letter of Acceptance) artikel ilmiah berjudul "Strategi Pencegahan Kebocoran Data pada Platform E-Commerce di Indonesia" bersama tim penulis untuk publikasi Vol. 10 No. 1 Edisi Februari 2026.',
    highlights: ['No. ITN.101198/I/JATI/2026', 'e-ISSN: 2598-828X', 'Vol. 10 No. 1 (Februari 2026)'],
    certificateUrl: '/assets/aistudio/LOA_saemah_c55afb75.pdf',
    verifyUrl: 'https://ejournal.itn.ac.id/index.php/jati',
  },
];
