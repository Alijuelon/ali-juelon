// TODO: konfirmasi D3/D4 — sesuai pilihan pengguna saat setup, menggunakan D3 Teknik Informatika.
export const features = {
  gravityHeadline: true,
  magneticType: true,
  liquidDistortion: true,
  infiniteZoom: true,
  particlePortrait: true,
  ditherExplosion: true,
  spotlightReveal: true,
  beforeAfterHero: true,
  explodedView: true,
  scrollChoreography: true,
} as const;

export type FeatureFlags = typeof features;

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  hki: string;
  category: "AI/ML + IoT" | "IoT Telemetry" | "Backend RBAC" | "Full-Stack IoT";
  summary: string;
  impact: string;
  stack: string[];
  image: string;
  featuredEffect?: "explodedView" | "beforeAfterHero";
}

export interface SkillGroup {
  id: string;
  label: string;
  code: string;
  items: string[];
}

export const siteContent = {
  person: {
    name: "ALI JUELON SINAGA",
    shortName: "Ali Juelon Sinaga",
    role: "Backend Developer · IoT Engineer · Laravel & Flutter",
    email: "alijuelonsinaga01@gmail.com",
    phone: "+62-813-7010-0466",
    phoneHref: "tel:+6281370100466",
    location: "Bengkalis",
    heroSummary:
      "Lulusan D3 Teknik Informatika IPK 3.75 yang membangun sistem backend Laravel, REST API Flutter, dan perangkat IoT teruji dengan 4 Hak Cipta.",
    aboutSummary:
      "Lulusan Teknik Informatika (D3 Teknik Informatika) dengan IPK 3.75 yang berpengalaman dalam pengembangan backend web & mobile (Laravel, Flutter, REST API), pengelolaan database MySQL, serta konfigurasi server Linux Ubuntu. Memiliki rekam jejak terbukti dalam publikasi Hak Cipta (HKI) perangkat lunak dan keahlian problem-solving yang kuat.",
    portraitUrl: "/images/portrait.jpg",
  },

  nav: [
    { id: "hero", code: "01", label: "HERO" },
    { id: "tentang", code: "02", label: "TENTANG" },
    { id: "pengalaman", code: "03", label: "PENGALAMAN" },
    { id: "proyek", code: "04", label: "PROYEK" },
    { id: "keahlian", code: "05", label: "KEAHLIAN" },
    { id: "pendidikan", code: "06", label: "PENDIDIKAN" },
    { id: "kontak", code: "07", label: "KONTAK" },
  ],

  stats: [
    { value: "3.75", unit: "/ 4.00", label: "IPK Lulusan", accent: "amber" as const },
    { value: "4", unit: "HKI", label: "Hak Cipta Resmi", accent: "cyan" as const },
    { value: "40%", unit: "LEBIH CEPAT", label: "Efisiensi SIMDA", accent: "amber" as const },
    { value: "2", unit: "MAGANG", label: "Pengalaman Industri", accent: "cyan" as const },
  ],

  experiences: [
    {
      id: "xtend",
      company: "PT XTEND INTEGRASI INDONESIA",
      role: "Junior Backend Developer Intern",
      period: "Juli 2025 – Agustus 2025",
      location: "Industri / Remote",
      bullets: [
        "Merancang dan mengembangkan sistem backend magang menggunakan framework Laravel.",
        "Membangun integrasi aplikasi Flutter real-time serta mengelola dan menguji REST API pada lingkungan server Ubuntu.",
      ],
      tags: ["Laravel", "Flutter", "REST API", "Ubuntu Server", "MySQL"],
    },
    {
      id: "del",
      company: "INSTITUT TEKNOLOGI DEL",
      role: "IT Support Intern",
      period: "Juli 2021 – Agustus 2021",
      location: "Laguboti",
      bullets: [
        "Mengonfigurasi server Ubuntu serta melakukan pemeliharaan dan perbaikan sistem secara berkala.",
        "Melakukan troubleshooting hardware, OS Windows, serta pengawasan dan optimalisasi topologi jaringan Wi-Fi kampus.",
      ],
      tags: ["Linux Ubuntu", "Hardware", "Windows OS", "Wi-Fi Topology"],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      id: "hydrofarm",
      code: "PRJ-01",
      title: "Hydrofarm IoT",
      hki: "HKI No. EC002026172164",
      category: "IoT Telemetry",
      summary:
        "Sistem telemetri Arduino untuk otomatisasi kendali aktuator dan monitoring hidroponik real-time via REST API.",
      impact: "Otomatisasi penuh siklus pompa nutrisi & aktuator jarak jauh.",
      stack: ["Arduino", "ESP8266", "REST API", "Relay", "Telemetry"],
      image: "/images/hydrofarm.png",
      featuredEffect: "explodedView",
    },
    {
      id: "simda",
      code: "PRJ-02",
      title: "SIMDA (Sistem Dokumen Akreditasi)",
      hki: "HKI No. EC002025186412",
      category: "Backend RBAC",
      summary:
        "Backend Laravel & MySQL dengan Role-Based Access Control (RBAC) terstruktur untuk manajemen arsip akreditasi institusi.",
      impact: "Memangkas waktu pencarian dokumen hingga 40%.",
      stack: ["Laravel", "MySQL", "RBAC", "REST API"],
      image: "/images/simda-after.png",
      featuredEffect: "beforeAfterHero",
    },
    {
      id: "virtual-sensor",
      code: "PRJ-03",
      title: "Virtual Sensor Dissolved Oxygen (AI/ML)",
      hki: "HKI No. EC002026172143",
      category: "AI/ML + IoT",
      summary:
        "Mengintegrasikan model Machine Learning untuk prediksi kadar oksigen terlarut tanpa sensor fisik pada ekosistem aquaponik IoT & REST API Android.",
      impact: "Mengeliminasi ketergantungan probe DO fisik berbiaya tinggi.",
      stack: ["Machine Learning", "IoT", "REST API", "Android"],
      image: "/images/project-virtual-sensor.png",
    },
    {
      id: "smart-aquaponic",
      code: "PRJ-04",
      title: "Smart Aquaponic",
      hki: "HKI No. EC002025169124",
      category: "Full-Stack IoT",
      summary:
        "Integrasi firmware Arduino, REST API backend, dan klien Android untuk pemantauan kualitas air & ekosistem aquaponik 24/7.",
      impact: "Monitoring kontinu 24/7 dengan sinkronisasi data real-time.",
      stack: ["Arduino", "REST API", "Android", "MySQL"],
      image: "/images/smart-aquaponic.png",
    },
  ] satisfies ProjectItem[],

  skillGroups: [
    {
      id: "lang",
      code: "SYS-01",
      label: "Bahasa & Framework",
      items: ["PHP", "JavaScript", "Laravel", "Vue.js", "Flutter"],
    },
    {
      id: "db",
      code: "SYS-02",
      label: "Database & Tools",
      items: ["MySQL", "REST API", "Postman", "Git"],
    },
    {
      id: "hw",
      code: "SYS-03",
      label: "Sistem & Hardware",
      items: ["Linux Ubuntu Server", "Arduino", "Jaringan Wi-Fi"],
    },
  ] satisfies SkillGroup[],

  certification: {
    title: "Junior Web Developer",
    issuer: "Komdigi (Kementerian Komunikasi dan Digital)",
    year: "2025",
    badge: "CERT-KOMDIGI-2025",
  },

  education: {
    institution: "POLITEKNIK NEGERI BENGKALIS",
    degree: "D3 Teknik Informatika",
    period: "2023 – 2026",
    gpa: "3.75",
    gpaScale: "4.00",
    location: "Bengkalis, Riau",
  },

  hydrofarmParts: [
    { id: "arduino", label: "Arduino", role: "MCU Controller", color: "#22D3EE" },
    { id: "sensor", label: "Sensor DO", role: "Telemetry Probe", color: "#38BDF8" },
    { id: "relay", label: "Relay", role: "Actuator Switch", color: "#F59E0B" },
    { id: "pompa", label: "Pompa", role: "Nutrient Flow", color: "#FBBF24" },
    { id: "esp", label: "ESP8266", role: "Wi-Fi REST Bridge", color: "#22D3EE" },
    { id: "power", label: "Power", role: "12V/5V Regulator", color: "#94A3B8" },
  ],
} as const;
