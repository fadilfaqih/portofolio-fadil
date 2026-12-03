export interface SkillItem {
  id: string;
  name: string;
  category: 'FRONTEND' | 'BACKEND' | 'DATABASE & CLOUD' | 'TOOLS & AI';
  level: number;
  rarity: 'LEGENDARY' | 'EPIC' | 'RARE';
  code: string;
  description: string;
  experience: string;
}

export interface DocumentationItem {
  id: string;
  code: string;
  title: string;
  caption: string;
  image: string;
  imagePosition?: string;
  tiltDeg?: number;
  category: string;
  date: string;
  location: string;
  summary: string;
  details: string[];
  tags: string[];
  visualType: 'architecture' | 'hackathon' | 'lab' | 'deployment' | 'workshop' | 'uiux';
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: 'WEB DEVELOPMENT' | 'AI & DATA' | 'FRONTEND HUD' | 'IOT & SYSTEM';
  status: 'DEPLOYED' | 'ACTIVE' | 'PROTOTYPE';
  year: string;
  description: string;
  highlights: string[];
  techStack: string[];
  demoUrl: string;
  repoUrl: string;
  metrics: string;
  previewImage?: string;
  previewCaption?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  rarity: 'LEGENDARY' | 'EPIC' | 'RARE' | 'UNCOMMON';
  status: 'ACHIEVED' | 'IN PROGRESS' | 'TODO';
  description: string;
  skills: string[];
  iconType: 'wing' | 'mask' | 'blade' | 'orb' | 'speed' | 'shield';
  badgeLabel?: string;
  fileUrl?: string;
  previewImage?: string;
}

export const PROFILE_DATA = {
  name: 'MUHAMMAD FADIL FAQIH',
  shortName: 'FADIL FAQIH',
  degree: 'S1 TEKNIK INFORMATIKA — UNIVERSITAS INDRAPRASTA PGRI',
  occupation: 'WEB DEVELOPER',
  corporation: 'UNIVERSITAS INDRAPRASTA PGRI (UNINDRA)',
  availability: 'OPEN FOR HIRE',
  level: 48,
  initialCoins: 1425,
  email: 'mfadilfaqih@gmail.com',
  location: 'JAKARTA, INDONESIA',
  github: 'https://github.com/muhammadfadilfaqih',
  linkedin: 'https://www.linkedin.com/in/muhammad-fadil-faqih/',
  instagram: 'https://www.instagram.com/fadilfqh/',
  motto:
    'MEMBANGUN SISTEM WEB YANG EFISIEN, TERSTRUKTUR, DAN BERDAMPAK NYATA MELALUI REKAYASA TEKNIK INFORMATIKA.',
  heroQuote:
    'LULUSAN S1 TEKNIK INFORMATIKA UNIVERSITAS INDRAPRASTA PGRI // MENGEMBANGKAN SOLUSI WEB MODERN TERMASUK SISTEM BOOKING RAPAT BIRO KEUANGAN & BMN KEMNAKER RI.',
  summary:
    'Saya Muhammad Fadil Faqih, lulusan S1 Teknik Informatika dari Universitas Indraprasta PGRI (UNINDRA). Berfokus pada pengembangan aplikasi web modern (Web Development & WordPress CMS), dengan karya nyata meliputi Web Booking Rapat untuk Biro Keuangan dan BMN di Kementerian Ketenagakerjaan (Kemnaker RI) serta Company Microsite untuk PT Kinerja Andalan Raqyat.',
  quickStats: [
    { label: 'PENDIDIKAN TERAKHIR', value: 'S1 TI — UNINDRA', code: 'EDU-01' },
    { label: 'PROJECT UNGGULAN', value: 'WEB BOOKING KEMNAKER', code: 'PRJ-01' },
    { label: 'FOKUS KEAHLIAN', value: 'WEB DEVELOPMENT', code: 'SKL-11' },
    { label: 'CERTIFIED INTERNSHIP', value: 'PT KAR (WORDPRESS)', code: 'CRT-01' },
  ],
};

export const ABOUT_DATA = {
  bioTitle: 'PROFIL & LATAR BELAKANG // MUHAMMAD FADIL FAQIH',
  paragraphs: [
    'Halo! Saya Muhammad Fadil Faqih, lulusan S1 Teknik Informatika dari Universitas Indraprasta PGRI (UNINDRA). Saya memiliki ketertarikan mendalam pada pengembangan aplikasi web yang cepat, rapi, mudah digunakan, serta mampu menjawab kebutuhan digitalisasi instansi maupun perusahaan secara nyata.',
    'Saya berpengalaman membangun aplikasi web baik menggunakan framework modern maupun WordPress CMS—termasuk menghasilkan Web Booking Rapat untuk Biro Keuangan dan BMN di Kementerian Ketenagakerjaan (Kemnaker RI) serta merancang Company Microsite menggunakan WordPress saat menyelesaikan program magang di PT Kinerja Andalan Raqyat.',
  ],
  attributes: [
    { name: 'FULL-STACK WEB ARCHITECTURE', value: 94 },
    { name: 'ALGORITHMS & DATA STRUCTURES', value: 90 },
    { name: 'UI/UX & INTERACTIVE ANIMATION', value: 92 },
    { name: 'DATABASE & API ENGINEERING', value: 89 },
    { name: 'SYSTEM ANALYSIS & DEVOPS', value: 86 },
  ],
  timeline: [
    {
      period: 'PROJECT UTAMA // SAAT INI',
      role: 'WEB DEVELOPER — SISTEM WEB BOOKING RAPAT',
      org: 'BIRO KEUANGAN DAN BMN — KEMENTERIAN KETENAGAKERJAAN RI (KEMNAKER RI)',
      desc: 'Merancang dan membangun aplikasi Web Booking Ruang Rapat untuk divisi Biro Keuangan dan BMN di Kemnaker RI meliputi cek ketersediaan ruangan secara real-time, validasi anti-bentrok jadwal, alur pengajuan & persetujuan (approval), manajemen fasilitas ruang rapat, serta rekap agenda kegiatan.',
      badge: 'FEATURED PROJECT',
    },
    {
      period: 'INTERNSHIP // 1-MONTH PERIOD',
      role: 'WEB DEVELOPER INTERN — COMPANY MICROSITE (WORDPRESS)',
      org: 'PT KINERJA ANDALAN RAQYAT',
      desc: 'Menyelesaikan program magang satu bulan di PT Kinerja Andalan Raqyat dengan merancang dan membangun website Company Microsite menggunakan WordPress di bawah bimbingan Fildza (Internship Mentor) dan disahkan oleh Abi Rahadi (Company Director).',
      badge: 'CERTIFIED',
    },
    {
      period: 'LULUSAN S1 // TEKNIK INFORMATIKA',
      role: 'SARJANA KOMPUTER / S1 TEKNIK INFORMATIKA',
      org: 'UNIVERSITAS INDRAPRASTA PGRI (UNINDRA)',
      desc: 'Menyelesaikan pendidikan S1 Teknik Informatika di Universitas Indraprasta PGRI dengan pendalaman pada Rekayasa Perangkat Lunak, Pemrograman Web, Basis Data, Analisis & Perancangan Sistem Informasi, serta Struktur Data.',
      badge: 'GRADUATED',
    },
  ],
};

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'sk-1',
    name: 'REACT.JS & NEXT.JS',
    category: 'FRONTEND',
    level: 95,
    rarity: 'LEGENDARY',
    code: 'MOD-FE-01',
    description: 'Pengembangan SPA & SSR modern, Custom Hooks, State Management, dan animasi antarmuka tingkat lanjut.',
    experience: '3+ Tahun // Production Ready',
  },
  {
    id: 'sk-2',
    name: 'WORDPRESS & CMS MICROSITE',
    category: 'FRONTEND',
    level: 93,
    rarity: 'LEGENDARY',
    code: 'MOD-CMS-01',
    description: 'Pembuatan website perusahaan & company microsite menggunakan WordPress, kustomisasi tema, manajemen plugin, responsivitas mobile, dan optimasi performa.',
    experience: 'Verified // PT Kinerja Andalan Raqyat',
  },
  {
    id: 'sk-3',
    name: 'TYPESCRIPT & JAVASCRIPT (ES6+)',
    category: 'FRONTEND',
    level: 93,
    rarity: 'LEGENDARY',
    code: 'MOD-FE-02',
    description: 'Type-safe architecture, asynchronous programming, DOM manipulation, dan modular enterprise codebase.',
    experience: '3+ Tahun // Core Language',
  },
  {
    id: 'sk-5',
    name: 'NODE.JS & EXPRESS / NESTJS',
    category: 'BACKEND',
    level: 90,
    rarity: 'LEGENDARY',
    code: 'MOD-BE-01',
    description: 'RESTful API high-concurrency, JWT Authentication, WebSockets, dan integrasi layanan mikro.',
    experience: '2.5+ Tahun // Backend Core',
  },
  {
    id: 'sk-6',
    name: 'PHP & LARAVEL FRAMEWORK',
    category: 'BACKEND',
    level: 89,
    rarity: 'EPIC',
    code: 'MOD-BE-02',
    description: 'MVC Architecture, Eloquent ORM, Sistem Informasi Enterprise, RBAC security, dan API Backend.',
    experience: '3+ Tahun // Enterprise Web',
  },
  {
    id: 'sk-7',
    name: 'PYTHON (FASTAPI & DATA/AI)',
    category: 'BACKEND',
    level: 86,
    rarity: 'EPIC',
    code: 'MOD-BE-03',
    description: 'Komputasi algoritma Teknik Informatika, Machine Learning pipeline, otomasi skrip, dan FastAPI backend.',
    experience: '2.5+ Tahun // Informatics Core',
  },
  {
    id: 'sk-8',
    name: 'POSTGRESQL & MYSQL',
    category: 'DATABASE & CLOUD',
    level: 91,
    rarity: 'LEGENDARY',
    code: 'MOD-DB-01',
    description: 'Normalisasi basis data, indexing, query optimization, stored procedures, dan arsitektur relasional.',
    experience: '3+ Tahun // Data Engine',
  },
  {
    id: 'sk-11',
    name: 'FIGMA UI/UX & SYSTEM DESIGN',
    category: 'TOOLS & AI',
    level: 88,
    rarity: 'EPIC',
    code: 'MOD-TL-01',
    description: 'Wireframing, high-fidelity interactive prototyping, UML/ERD modeling, dan desain arsitektur perangkat lunak.',
    experience: '3+ Tahun // Design & Specs',
  },
];

export const DOCUMENTATION_DATA: DocumentationItem[] = [
  {
    id: 'doc-kar',
    code: 'DOC-KAR-01',
    title: 'Internship Documentation — PT Kinerja Andalan Raqyat',
    caption: 'Internship Documentation at PT Kinerja Andalan Raqyat',
    image: './doc-kar.jpg',
    imagePosition: '28% 50%',
    tiltDeg: -2,
    category: 'Internship',
    date: 'February - March 2025',
    location: 'PT Kinerja Andalan Raqyat',
    summary:
      'Team documentation during my one-month internship program at PT Kinerja Andalan Raqyat, where I designed and built the corporate microsite using WordPress.',
    details: [
      'Collaborated closely with the team and internship mentor (Fildza) to structure and build the WordPress Company Microsite.',
      'Customized theme layouts, typography, mobile responsiveness, and essential WordPress plugins.',
      'Successfully completed all internship deliverables and earned an official Certificate of Internship Completion.',
    ],
    tags: ['PT Kinerja Andalan Raqyat', 'WordPress', 'Company Microsite', 'Internship'],
    visualType: 'uiux',
  },
  {
    id: 'doc-kemnaker',
    code: 'DOC-KMN-02',
    title: 'Biro Keuangan & BMN — Ministry of Manpower RI (Kemnaker RI)',
    caption: 'Biro Keuangan & BMN Division — Ministry of Manpower RI',
    image: './doc-kemnaker.jpg',
    imagePosition: '50% 42%',
    tiltDeg: 1.8,
    category: 'Internship',
    date: 'September 2026 - March 2027',
    location: 'Biro Keuangan & BMN — Ministry of Manpower RI (Kemnaker RI)',
    summary:
      'On-site documentation at the Secretariat General of the Ministry of Manpower RI (Kemnaker RI) in the Biro Keuangan & BMN division during the Meeting Room Booking Web project.',
    details: [
      'Designed and developed the Meeting Room Booking Web Application tailored for Biro Keuangan & BMN operational workflows.',
      'Implemented real-time room availability checks, anti-conflict schedule validation, and an admin approval dashboard.',
      'Coordinated directly with division staff during requirements gathering and User Acceptance Testing (UAT).',
    ],
    tags: ['Biro Keuangan & BMN', 'Kemnaker RI', 'Meeting Booking Web', 'Web Development'],
    visualType: 'architecture',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'prj-1',
    code: 'PROJECT-01 // FEATURED',
    title: 'Meeting Room Booking Web — Biro Keuangan & BMN Kemnaker RI',
    subtitle: 'Meeting Room Reservation & Scheduling System for the Finance & State Assets Bureau',
    category: 'WEB DEVELOPMENT',
    status: 'DEPLOYED',
    year: '2026',
    description:
      'A web-based meeting room reservation and management application built for the Finance & State Assets Bureau (Biro Keuangan dan BMN) at the Ministry of Manpower of the Republic of Indonesia (Kemnaker RI). Enables staff to check room availability in real time, schedule meetings without conflicts, and monitor approvals and usage reports digitally.',
    highlights: [
      'Real-time room availability checking with automated time-slot conflict detection to prevent double bookings',
      'Streamlined booking submission flow and admin approval dashboard tailored for Biro Keuangan & BMN',
      'Daily and weekly meeting schedule calendar, room capacity & facility details, and automated usage recaps',
    ],
    techStack: ['HTML / CSS / JavaScript', 'Node.js / PHP', 'REST APIs', 'MySQL'],
    demoUrl: '#projects',
    repoUrl: 'https://github.com/muhammadfadilfaqih',
    metrics: 'Biro Keuangan & BMN // Kemnaker RI',
  },
  {
    id: 'prj-2',
    code: 'PROJECT-02 // CERTIFIED INTERNSHIP',
    title: 'Company Microsite — PT Kinerja Andalan Raqyat',
    subtitle: 'WordPress Corporate Microsite & Digital Company Profile',
    category: 'WEB DEVELOPMENT',
    status: 'DEPLOYED',
    year: 'INTERNSHIP',
    description:
      'A corporate microsite designed and built using WordPress during a one-month internship at PT Kinerja Andalan Raqyat to showcase company identity, core services, and public information with a clean, professional presence.',
    highlights: [
      'Built with WordPress featuring clean page architecture, theme customization, and easy admin content management',
      'Fully responsive layout across desktop and mobile devices with fast loading performance',
      'Officially recognized with a Certificate of Internship Completion from PT Kinerja Andalan Raqyat',
    ],
    techStack: ['WordPress', 'CMS Management', 'Custom Theme', 'Responsive Design', 'Figma'],
    demoUrl: '#certificate',
    repoUrl: 'https://github.com/muhammadfadilfaqih',
    metrics: 'PT Kinerja Andalan Raqyat',
    previewImage: './project-kar-microsite.jpg',
    previewCaption: 'influencermanagement.id — Live Website Preview',
  },
];

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: 'cert-kar',
    title: 'Certificate of Internship Completion — Company Microsite',
    issuer: 'PT Kinerja Andalan Raqyat (Mentor: Fildza // Director: Abi Rahadi)',
    date: 'Achieved // 1-Month Internship Completion',
    credentialId: 'CERT-KAR-WORDPRESS-MFF',
    rarity: 'LEGENDARY',
    status: 'ACHIEVED',
    description:
      'Officially presented to Muhammad Fadil Faqih for his work in creating the company microsite using WordPress during his one-month internship period at PT Kinerja Andalan Raqyat.',
    skills: ['WordPress', 'Company Microsite', 'CMS Development', 'Responsive Web Design'],
    iconType: 'wing',
    badgeLabel: 'Verified Internship Certificate',
    fileUrl: './sertifikat-magang-kar.pdf',
    previewImage: './sertifikat-magang-kar.jpg',
  },
  {
    id: 'cert-revou-da',
    title: 'Certificate of Completion — Intro to Data Analytics',
    issuer: 'RevoU — PT Revolusi Cita Edukasi (CEO & Co-founder: Matteo Sutto)',
    date: 'Issued // 3 February 2023',
    credentialId: 'CERT-REVOU-DA-MFF',
    rarity: 'EPIC',
    status: 'ACHIEVED',
    description:
      'Awarded to Fadil Faqih for completing Intro to Data Analytics, a 1-week certified online Mini Course offered by RevoU (PT Revolusi Cita Edukasi).',
    skills: ['Data Analytics', 'Data Interpretation', 'Analytical Thinking', 'RevoU Mini Course'],
    iconType: 'orb',
    badgeLabel: 'Verified Course Certificate',
    fileUrl: './sertifikat-revou-data-analytics.pdf',
    previewImage: './sertifikat-revou-data-analytics.png',
  },
];

export const ORDERED_SECTIONS = [
  {
    id: 'profile',
    order: '01',
    tabLabel: '01. PROFILE',
    fullTitle: '01 // PROFILE SINGKAT',
    subtitle: 'CHARACTER HUD & CORE IDENTITY',
    questName: 'INITIALIZE OPERATOR PROFILE',
    questGoal:
      'MENAMPILKAN IDENTITAS UTAMA MUHAMMAD FADIL FAQIH (S1 TEKNIK INFORMATIKA — UNINDRA), PROJECT KEMNAKER RI, DAN PENGALAMAN WORDPRESS.',
  },
  {
    id: 'about',
    order: '02',
    tabLabel: '02. ABOUT ME',
    fullTitle: '02 // ABOUT ME',
    subtitle: 'OPERATOR BIO & INFORMATICS JOURNEY',
    questName: 'DECRYPT OPERATOR LORE',
    questGoal:
      'MENELUSURI LATAR BELAKANG LULUSAN S1 TEKNIK INFORMATIKA UNIVERSITAS INDRAPRASTA PGRI DAN PENGALAMAN PROYEK.',
  },
  {
    id: 'skills',
    order: '03',
    tabLabel: '03. SKILLS',
    fullTitle: '03 // SKILL DAN TEKNOLOGI',
    subtitle: 'COMBAT TECH TREE & ARSENAL',
    questName: 'UPGRADE TECH ARSENAL',
    questGoal:
      'MENGANALISIS PENGUASAAN TEKNOLOGI FRONTEND, WORDPRESS CMS, BACKEND, DATABASE, DAN TOOLS PENGEMBANGAN.',
  },
  {
    id: 'documentation',
    order: '04',
    tabLabel: '04. DOKUMENTASI',
    fullTitle: '04 // DOKUMENTASI',
    subtitle: 'SYSTEM LOGS & FIELD ARCHIVES',
    questName: 'INSPECT FIELD LOGS',
    questGoal:
      'MENINJAU ARSIP DOKUMENTASI PENGEMBANGAN WEB BOOKING RAPAT KEMNAKER RI, MICROSITE WORDPRESS, DAN STUDI UNINDRA.',
  },
  {
    id: 'projects',
    order: '05',
    tabLabel: '05. PROJECT',
    fullTitle: '05 // PROJECT CREATIONS',
    subtitle: 'DEPLOYED SYSTEMS & MISSIONS',
    questName: 'DEPLOY SOFTWARE CREATIONS',
    questGoal:
      'MENGEKSPLORASI KARYA WEB BOOKING RAPAT KEMNAKER RI, COMPANY MICROSITE WORDPRESS, DAN APLIKASI WEB LAINNYA.',
  },
  {
    id: 'certificates',
    order: '06',
    tabLabel: '06. CERTIFICATE',
    fullTitle: '06 // CERTIFICATE & ACHIEVEMENTS',
    subtitle: 'UNLOCKED CREDENTIALS & TROPHIES',
    questName: 'UNLOCK ACHIEVEMENTS',
    questGoal:
      'MEMVERIFIKASI CERTIFICATE OF INTERNSHIP COMPLETION PT KINERJA ANDALAN RAQYAT DAN PENCAPAIAN TEKNIS LAINNYA.',
  },
  {
    id: 'contact',
    order: '07',
    tabLabel: '07. CONTACT',
    fullTitle: '07 // FOOTER & HUBUNGI EMAIL',
    subtitle: 'DIRECT TRANSMISSION & COMMS HUB',
    questName: 'ESTABLISH DIRECT CONNECTION',
    questGoal:
      'MENGIRIMKAN TRANSMISI EMAIL LANGSUNG KEPADA MUHAMMAD FADIL FAQIH UNTUK KOLABORASI PROYEK ATAU REKRUTMEN.',
  },
] as const;

export type SectionId = (typeof ORDERED_SECTIONS)[number]['id'];
