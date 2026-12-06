/**
 * KONFIGURASI UTAMA PORTFOLIO TYA
 * -------------------------------------------------------------------------
 * File ini dirancang agar seluruh data profil, foto, email, media sosial,
 * navigasi, dan isi CV mudah diperbarui di satu tempat tanpa mengubah kode UI.
 */

import { bundledAssets } from '@/src/utils/assetUrl';

export interface SocialLink {
  id: 'instagram' | 'github' | 'email';
  label: string;
  handle: string;
  url: string;
}

export interface HighlightStat {
  value: string;
  label: string;
  detail: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export const navigationConfig: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const profileConfig = {
  brandMark: 'TYΛ',
  siteTitle: 'TYA – Personal Portfolio',
  greeting: "HELLO, I'M TYA",
  shortName: 'Tya',
  fullName: 'Neng Tia Fitria',
  roleHeadline: 'Informatics Student & Creative Enthusiast',
  typingRoles: [
    'Informatics Student & Creative Enthusiast',
    'Frontend Developer & UI/UX Designer',
    'Laravel & Web Application Builder',
    'Digital Product & Visual Storyteller',
  ],
  heroIntro:
    'Mahasiswa Informatika yang memadukan logika rekayasa perangkat lunak dengan kepekaan desain visual pastel yang bersih, intuitif, dan human-centered.',
  portraitUrl: bundledAssets.tyaProfilePortrait,
  portraitAlt: 'Foto profil studio Tya, Mahasiswa Informatika dan Creative Enthusiast',
  aboutPortraitUrl: bundledAssets.tyaAboutPortrait,
  education: {
    degree: 'Informatika',
    university: 'Universitas Islam Negeri Sultan Maulana Hasanuddin Banten',
    period: '2024 - Sekarang',
    gpa: '3.79 / 4.00',
    location: 'Serang, Banten, Indonesia',
  },
  aboutBio: [
    'Halo! Saya Tya, mahasiswi Program Studi Informatika yang memiliki ketertarikan mendalam pada bagaimana teknologi web dan desain antarmuka dapat menciptakan pengalaman digital yang menenangkan sekaligus fungsional.',
    'Di sela perkuliahan, saya aktif merancang prototipe UI/UX di Figma, membangun aplikasi web full-stack menggunakan Laravel dan JavaScript modern, serta mengeksplorasi arsitektur basis data MySQL yang rapi.',
  ],
  interests: [
    'Pengembangan Web Frontend & Interaktif',
    'Desain Antarmuka UI/UX Minimalis',
    'Sistem Informasi & Arsitektur Laravel',
    'Produktivitas Digital & Micro-Interactions',
  ],
  highlights: [
    {
      value: '4+',
      label: 'Proyek Terpublikasi',
      detail: 'Aplikasi web produktivitas, kampus, UMKM & kesehatan',
    },
    {
      value: '11',
      label: 'Teknologi Dikuasai',
      detail: 'Frontend, Laravel, MySQL, Java & Figma',
    },
    {
      value: '3.79',
      label: 'IPK Akademik',
      detail: 'Program Studi Informatika',
    },
    {
      value: '9+',
      label: 'Sertifikat & Pengalaman',
      detail: 'Dicoding, ID-Networkers, Jurnal JATI & Akademik',
    },
  ] as HighlightStat[],
};

export const contactConfig = {
  heading: "Let's Work Together",
  subheading:
    'Terbuka untuk kolaborasi proyek web, eksplorasi UI/UX, magang bidang informatika, maupun diskusi kreatif seputar teknologi.',
  email: 'nengtiafitria@gmail.com',
  location: 'Serang, Banten, Indonesia',
  availability: 'Tersedia untuk proyek freelance & kesempatan magang 2026',
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@_tyaaftriaa',
      url: 'https://instagram.com/_tyaaftriaa',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/tya-lucu',
      url: 'https://github.com/tya-lucu',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'nengtiafitria@gmail.com',
      url: 'mailto:nengtiafitria@gmail.com',
    },
  ] as SocialLink[],
};

export const cvConfig = {
  fileName: 'CV_Neng_Tia_Fitria_TYA.txt',
  summary:
    'Mahasiswi Teknik Informatika yang berfokus pada pengembangan antarmuka web modern, sistem informasi berbasis PHP/Laravel dan MySQL, serta perancangan pengalaman pengguna (UI/UX) menggunakan Figma. Terbiasa bekerja secara terstruktur, detail, dan kolaboratif dalam tim.',
  languages: [
    { name: 'Bahasa Indonesia', level: 'Penutur Asli' },
    { name: 'Bahasa Inggris', level: 'Profesional (Membaca & Teknis)' },
  ],
  coreCompetencies: [
    'Responsive Web Design (HTML5, CSS3, Tailwind CSS, JavaScript)',
    'Backend & REST Web App (PHP, Laravel, MySQL)',
    'Object-Oriented Programming (Java, NetBeans)',
    'UI/UX Prototyping & Design System (Figma)',
    'Version Control & Kolaborasi Tim (Git, GitHub, VS Code)',
  ],
};

export const footerConfig = {
  credit: 'Designed & Developed with Love by Tya',
  copyright: `© ${new Date().getFullYear()} TYA – Personal Portfolio. Seluruh hak cipta dilindungi.`,
};
