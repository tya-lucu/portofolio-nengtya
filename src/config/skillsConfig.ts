export interface SkillItem {
  name: string;
  level: number;
  summary: string;
  iconKey:
    | 'html'
    | 'css'
    | 'javascript'
    | 'php'
    | 'laravel'
    | 'mysql'
    | 'java'
    | 'figma'
    | 'vscode'
    | 'netbeans'
    | 'github';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'pink' | 'blue' | 'lavender';
  skills: SkillItem[];
}

export const skillsConfig: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Membangun antarmuka web responsif, bersih, dan interaktif.',
    accent: 'pink',
    skills: [
      {
        name: 'HTML',
        level: 94,
        summary: 'Struktur semantik, aksesibilitas, dan fondasi SEO halaman web.',
        iconKey: 'html',
      },
      {
        name: 'CSS',
        level: 91,
        summary: 'Layout Grid, Flexbox, efek glassmorphism, dan animasi modern.',
        iconKey: 'css',
      },
      {
        name: 'JavaScript',
        level: 86,
        summary: 'Manipulasi DOM, logika aplikasi interaktif, dan integrasi API.',
        iconKey: 'javascript',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Arsitektur server yang terstruktur, aman, dan mudah dirawat.',
    accent: 'blue',
    skills: [
      {
        name: 'PHP',
        level: 84,
        summary: 'Pemrosesan sisi server, autentikasi pengguna, dan validasi data.',
        iconKey: 'php',
      },
      {
        name: 'Laravel',
        level: 82,
        summary: 'Pola MVC, Eloquent ORM, Blade templating, dan routing terstruktur.',
        iconKey: 'laravel',
      },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Perancangan skema relasional dan efisiensi kueri data.',
    accent: 'lavender',
    skills: [
      {
        name: 'MySQL',
        level: 87,
        summary: 'Normalisasi tabel, relasi foreign key, dan optimalisasi kueri.',
        iconKey: 'mysql',
      },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Fondasi pemrograman berorientasi objek dan algoritma.',
    accent: 'blue',
    skills: [
      {
        name: 'Java',
        level: 83,
        summary: 'Pemrograman OOP, struktur data, dan pengembangan aplikasi desktop.',
        iconKey: 'java',
      },
    ],
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    subtitle: 'Merancang pengalaman digital yang ramah dan estetis.',
    accent: 'pink',
    skills: [
      {
        name: 'Figma',
        level: 92,
        summary: 'Wireframing, komponen sistem desain, dan prototipe interaktif.',
        iconKey: 'figma',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    subtitle: 'Ekosistem kerja sehari-hari untuk kolaborasi dan produktivitas.',
    accent: 'lavender',
    skills: [
      {
        name: 'Visual Studio Code',
        level: 95,
        summary: 'Editor kode utama dengan alur kerja ekstensi dan debugging cepat.',
        iconKey: 'vscode',
      },
      {
        name: 'NetBeans',
        level: 82,
        summary: 'Lingkungan pengembangan terintegrasi untuk proyek berbasis Java.',
        iconKey: 'netbeans',
      },
      {
        name: 'GitHub',
        level: 89,
        summary: 'Manajemen repositori, branching, dan kolaborasi kode tim.',
        iconKey: 'github',
      },
    ],
  },
];
