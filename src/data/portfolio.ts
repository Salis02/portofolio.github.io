import type { Locale } from "./map";

export type DistrictSlugId =
  | "about"
  | "hospital"
  | "office"
  | "parking"
  | "lab"
  | "journey"
  | "workshop"
  | "contact";

export interface ProjectCase {
  id: string;
  title: string;
  category: "office" | "personal";
  problem?: string;
  role?: string;
  solution: string;
  stack?: string[];
  result?: string;
  /** Optional media fields — only rendered when present */
  demoUrl?: string;
  images?: string[];
  repoUrl?: string;
  extraRepos?: Array<{ label: string; url: string }>;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface DistrictCardInfo {
  districtId: string;
  title: string;
  summary: string;
  tags: string[];
  href: string;
}

export interface DistrictDetailContent {
  id: DistrictSlugId;
  mapDistrictId: string;
  title: string;
  subtitle: string;
  intro: string;
  projects?: ProjectCase[];
  otherProjects?: ProjectCase[];
  experiences?: ExperienceItem[];
  skillGroups?: SkillGroup[];
  aboutDetails?: {
    educationTitle: string;
    educationItems: string[];
    focusTitle: string;
    focusText: string;
  };
  contactDetails?: {
    email: string;
    phone?: string;
    location: string;
    linkedinUrl: string;
    linkedinLabel: string;
    githubUrl: string;
    githubLabel: string;
    /** Optional CV PDF path — CV button is hidden when undefined */
    cvUrl?: string;
  };
}

export interface UiLabels {
  backToMap: string;
  enterDistrict: string;
  closeCard: string;
  quickView: string;
  downloadCv: string;
  liveDemo: string;
  viewRepo: string;
  problemLabel: string;
  roleLabel: string;
  solutionLabel: string;
  stackLabel: string;
  resultLabel: string;
  mediaLabel: string;
  educationLabel: string;
  quickViewTitle: string;
  quickViewSubtitle: string;
  sections: {
    about: string;
    journey: string;
    officeProjects: string;
    personalProjects: string;
    otherProjects: string;
    skills: string;
    contact: string;
  };
}

export interface PortfolioData {
  profile: {
    name: string;
    role: string;
    location: string;
    summary: string;
  };
  ui: UiLabels;
  cards: Record<string, DistrictCardInfo>;
  details: Record<DistrictSlugId, DistrictDetailContent>;
}

export const PORTFOLIO_DATA: Record<Locale, PortfolioData> = {
  en: {
    profile: {
      name: "Salis Nizar Qomaruzaman",
      role: "Fullstack Engineer",
      location: "Yogyakarta, Indonesia",
      summary:
        "Fullstack Engineer with 2+ years (including internships) building and modernizing production systems across healthcare, fintech, and internal enterprise tools. Currently handling around 40 modules of a Hospital Information System (SIMRS) customized for two hospitals. Strong in Laravel, React/Next.js, and PostgreSQL, with hands-on ownership from database design to Docker-based deployment.",
    },
    ui: {
      backToMap: "Back to map",
      enterDistrict: "Enter",
      closeCard: "Close",
      quickView: "Quick view",
      downloadCv: "CV",
      liveDemo: "Live demo",
      viewRepo: "Repository",
      problemLabel: "Problem",
      roleLabel: "Role",
      solutionLabel: "Solution",
      stackLabel: "Stack",
      resultLabel: "Result",
      mediaLabel: "Media",
      educationLabel: "Education",
      quickViewTitle: "Quick View",
      quickViewSubtitle:
        "All portfolio sections in one readable page. Prefer exploring? Return to the city map anytime.",
      sections: {
        about: "About Me",
        journey: "Work Experience",
        officeProjects: "Company Systems (Redacted)",
        personalProjects: "Personal & Academic Projects",
        otherProjects: "Other Projects",
        skills: "Skills",
        contact: "Contact & Links",
      },
    },
    cards: {
      gate: {
        districtId: "gate",
        title: "City Gate",
        summary:
          "Welcome to Salis Nizar's Career City Map. Pick any district or drag the avatar to explore.",
        tags: ["Fullstack Engineer", "2+ Years Experience"],
        href: "/about",
      },
      city_hall: {
        districtId: "city_hall",
        title: "City Hall — About Me",
        summary:
          "Fullstack Engineer based in Yogyakarta, open to remote, onsite, relocation, and freelance opportunities.",
        tags: ["Laravel", "React / Next.js", "PostgreSQL", "Docker"],
        href: "/about",
      },
      hospital: {
        districtId: "hospital",
        title: "Hospital — SIMRS",
        summary:
          "Rebuilt and maintained ~40 SIMRS modules across two hospitals (50–100+ concurrent users) and optimized PostgreSQL-backed reports.",
        tags: ["PHP", "PostgreSQL", "Docker", "~40 Modules"],
        href: "/hospital",
      },
      office_park: {
        districtId: "office_park",
        title: "Office Park — HR & Multimedia",
        summary:
          "HR Information System (50+ applicants per opening with WhatsApp/Telegram alerts) and Multimedia dashboard (1,000+ updates).",
        tags: ["HR System", "Multimedia", "REST API"],
        href: "/office",
      },
      parking_area: {
        districtId: "parking_area",
        title: "Parking Area — MOC Park",
        summary:
          "Optimized parking gate response time to under 20 ms across 4 locations with active vehicle tracking and Excel export.",
        tags: ["< 20 ms Response", "4 Locations"],
        href: "/parking",
      },
      lab_campus: {
        districtId: "lab_campus",
        title: "Lab & Campus — Projects & Thesis",
        summary:
          "Personal builds and thesis: Fuzzy Logic KRS, TPA Al Muhajirin, testhub, olshop, and job_portal_api.",
        tags: ["Laravel", "React", "Express", "Go"],
        href: "/lab",
      },
      journey: {
        districtId: "journey",
        title: "Bus Route — Experience",
        summary:
          "Career stops from Soko Financial and Wesclic Indonesia to Merapi Online Corp and PT Indo Tekno Medic.",
        tags: ["Soko", "Wesclic", "Merapi", "Indo Tekno Medic"],
        href: "/journey",
      },
      workshop: {
        districtId: "workshop",
        title: "Workshop — Skills",
        summary:
          "Core stack across PHP/Laravel, React/Next.js, PostgreSQL/MySQL, and Docker/Linux deployments.",
        tags: ["PHP", "Laravel", "Next.js", "PostgreSQL", "Docker"],
        href: "/workshop",
      },
      post_office: {
        districtId: "post_office",
        title: "Post Office — Contact",
        summary:
          "Reach out via email, LinkedIn, or GitHub.",
        tags: ["Email", "LinkedIn", "GitHub"],
        href: "/contact",
      },
      bus_soko: {
        districtId: "bus_soko",
        title: "Bus Stop 1 — Soko Financial",
        summary:
          "Fullstack Developer Intern (Oct 2023 – Jan 2024): migrated company profile from WordPress to custom Laravel and implemented Figma designs.",
        tags: ["Oct 2023 – Jan 2024", "Laravel"],
        href: "/journey#soko",
      },
      bus_wesclic: {
        districtId: "bus_wesclic",
        title: "Bus Stop 2 — Wesclic Indonesia",
        summary:
          "Fullstack Developer Intern (Apr 2025 – Jun 2025): Tailwind/JS components, Laravel + MySQL MVC, and REST APIs with token auth.",
        tags: ["Apr – Jun 2025", "Laravel & MySQL"],
        href: "/journey#wesclic",
      },
      bus_merapi: {
        districtId: "bus_merapi",
        title: "Bus Stop 3 — Merapi Online Corp",
        summary:
          "Fullstack Developer, Project Based (Jun 2025 – Oct 2025): built internal/client web apps, improved legacy systems, and led deployments.",
        tags: ["Jun – Oct 2025", "Project Based"],
        href: "/journey#merapi",
      },
      bus_itm: {
        districtId: "bus_itm",
        title: "Bus Stop 4 — PT Indo Tekno Medic",
        summary:
          "Fullstack Engineer (Oct 2025 – Present): SIMRS (~40 modules), PostgreSQL optimization, ERM & billing digitization, and Docker releases.",
        tags: ["Oct 2025 – Present", "Fullstack Engineer"],
        href: "/journey#itm",
      },
    },
    details: {
      about: {
        id: "about",
        mapDistrictId: "city_hall",
        title: "City Hall — About Me",
        subtitle: "Salis Nizar Qomaruzaman · Fullstack Engineer",
        intro:
          "Fullstack Engineer with 2+ years (including internships) building and modernizing production systems across healthcare, fintech, and internal enterprise tools.",
        aboutDetails: {
          educationTitle: "Education",
          educationItems: [
            "Universitas Alma Ata (2020–2024) — Bachelor of Informatics, GPA 3.54/4.00",
          ],
          focusTitle: "Languages & Availability",
          focusText:
            "Languages: Indonesian (native), English (intermediate, conversational). Open to remote, onsite, relocation, and freelance opportunities.",
        },
      },
      hospital: {
        id: "hospital",
        mapDistrictId: "hospital",
        title: "Hospital — SIMRS",
        subtitle: "Hospital Information System & Performance Optimization",
        intro:
          "General overview without hospital names, internal code, or patient data.",
        projects: [
          {
            id: "simrs",
            title: "SIMRS Adaptation & Digitization (Two Hospitals)",
            category: "office",
            problem:
              "Each hospital has distinct clinical and administrative workflows requiring tailored modules, digitalized medical records (ERM), and billing processes to support accreditation readiness.",
            role: "Fullstack Engineer (PT Indo Tekno Medic)",
            solution:
              "Rebuilt and maintained around 40 SIMRS modules customized to each hospital's business processes, digitized ERM and billing workflows with healthcare staff, resolved critical production incidents, and managed Git and Docker production releases.",
            stack: ["PHP", "PostgreSQL", "Git", "Docker"],
            result:
              "Supported daily hospital operations for 50+ concurrent users at one hospital and 100+ concurrent users at the other.",
          },
          {
            id: "simrs-optimization",
            title: "SIMRS Report & Query Optimization",
            category: "office",
            problem:
              "High database load on PostgreSQL-backed reports caused by redundant loops and duplicate queries under concurrent hospital usage.",
            role: "Fullstack Engineer (PT Indo Tekno Medic)",
            solution:
              "Removed redundant loops and duplicate queries, and moved part of the processing into PHP.",
            stack: ["PHP", "PostgreSQL"],
            result: "Lowered database load during concurrent usage.",
          },
        ],
      },
      office: {
        id: "office",
        mapDistrictId: "office_park",
        title: "Office Park — HR & Multimedia",
        subtitle: "Internal Systems & Content Operations (Merapi Online Corp)",
        intro:
          "General overview without internal company code or sensitive assets.",
        projects: [
          {
            id: "hr-system",
            title: "HR Information System",
            category: "office",
            problem:
              "Applicants came in through Glints and were contacted one by one on WhatsApp.",
            role: "Fullstack Developer, Project Based (Merapi Online Corp)",
            solution:
              "Applicants are directed to a Google Form, which triggers an automatic WhatsApp message. HR reviews candidates in the system, invites them to interview, then records the follow-up decision. Upgraded from native PHP to Laravel.",
            stack: ["PHP", "Laravel", "WhatsApp API", "Google Forms", "Telegram"],
            result: "Handled 50+ applicants per job opening.",
          },
          {
            id: "multimedia",
            title: "Multimedia Management System",
            category: "office",
            role: "Fullstack Developer, Project Based (Merapi Online Corp)",
            solution:
              "Maintained and updated an existing dashboard for managing movies, series, and games, including content requests and reports.",
            stack: ["PHP (procedural)"],
            result: "1,000+ content updates over about 2 years of operation.",
          },
        ],
      },
      parking: {
        id: "parking",
        mapDistrictId: "parking_area",
        title: "Parking Area — MOC Park",
        subtitle: "Multi-location Parking Gate System (Merapi Online Corp)",
        intro:
          "General overview without internal code or proprietary details.",
        projects: [
          {
            id: "moc-park",
            title: "MOC Park",
            category: "office",
            problem:
              "The barrier gate's response to open triggers from the system needed to be faster.",
            role: "Fullstack Developer, Project Based (Merapi Online Corp)",
            solution:
              "Optimized parking gate response time and added active vehicle tracking, Excel export with filters, user registration integration, and a redesigned history page.",
            stack: ["Laravel", "C++ (barrier controller)"],
            result: "Gate response under 20 ms across 4 locations.",
          },
        ],
      },
      lab: {
        id: "lab",
        mapDistrictId: "lab_campus",
        title: "Lab & Campus — Projects & Thesis",
        subtitle: "Personal Builds & Academic Work",
        intro:
          "Selected personal and academic repositories. Optional media (demo links, screenshots, repo links) appears only when provided.",
        projects: [
          {
            id: "skripsi",
            title: "Course Recommendation System (Undergraduate Thesis)",
            category: "personal",
            problem:
              "Students need structured course (KRS) recommendations based on academic transcripts and available courses.",
            role: "Solo Developer (Undergraduate Thesis)",
            solution:
              "Built fuzzy logic course recommendations with role-based access for students, lecturers, and admins.",
            stack: ["Laravel", "Tailwind CSS"],
            result: "Completed undergraduate thesis project.",
            repoUrl: "https://github.com/Salis02/Skripsi.git",
          },
          {
            id: "tpa-almuhajirin",
            title: "TPA Al Muhajirin Management System (Prototype)",
            category: "personal",
            role: "Solo developer",
            solution:
              "Built a Laravel system with role-based authentication, santri & ustadz management, conflict-aware scheduling with calendar view, attendance, weighted assessment (60% academic, 40% character), document management, and PDF report cards via DomPDF.",
            stack: ["PHP", "Laravel", "Tailwind CSS", "Preline", "DomPDF", "Vite"],
            result: "Prototype.",
            repoUrl: "https://github.com/Salis02/tpa-almuhajirin",
          },
          {
            id: "testhub",
            title: "testhub",
            category: "personal",
            role: "Solo developer",
            solution:
              "Online tryout and assessment platform with timed test sessions, browser proctoring hooks, Google OAuth and JWT refresh authentication, rate limiting, scoring breakdown, leaderboard, QR-verifiable PDF certificates, subscription/payment modal, and admin management (test editor, spreadsheet question import, essay grading, AI assistant).",
            stack: [
              "Go",
              "Gin",
              "PostgreSQL",
              "Redis",
              "React",
              "TypeScript",
              "Vite",
              "Tailwind CSS",
              "React Query",
              "Zustand",
            ],
            result: "Not yet deployed.",
            repoUrl: "https://github.com/Salis02/testhub",
          },
          {
            id: "olshop",
            title: "olshop (Frontend & Backend)",
            category: "personal",
            role: "Solo developer",
            solution:
              "Multi-page e-commerce application with product catalog, variants/attributes, cart, wishlist, checkout, order history, seller and admin dashboards (products, shipments, events, coupons), Midtrans payment integration, Multer uploads, and email/WhatsApp notification routes.",
            stack: [
              "React",
              "React Router",
              "Tailwind CSS",
              "Axios",
              "Express",
              "Prisma",
              "PostgreSQL",
              "Midtrans",
              "Zod",
            ],
            result: "Not yet deployed.",
            extraRepos: [
              {
                label: "Frontend Repo",
                url: "https://github.com/Salis02/olshop-frontend-react",
              },
              {
                label: "Backend Repo",
                url: "https://github.com/Salis02/olshop-backend-express",
              },
            ],
          },
        ],
        otherProjects: [
          {
            id: "job-portal-api",
            title: "job_portal_api",
            category: "personal",
            role: "Solo developer",
            solution:
              "Go REST API foundation with CORS middleware, /health check endpoint, PostgreSQL migrations (users and refresh_tokens), and JWT authentication routes (register, login, refresh, logout, and protected /api/auth/me).",
            stack: ["Go", "httprouter", "PostgreSQL (pgx)", "JWT", "zerolog"],
            repoUrl: "https://github.com/Salis02/job_portal_api",
          },
        ],
      },
      journey: {
        id: "journey",
        mapDistrictId: "bus_soko",
        title: "Bus Route — Work Experience",
        subtitle: "Ordered from oldest stop to newest",
        intro: "Career journey along the southern Bus Route.",
        experiences: [
          {
            id: "soko",
            company: "Soko Financial",
            role: "Fullstack Developer Intern",
            period: "Oct 2023 – Jan 2024",
            highlights: [
              "Migrated a company profile site from WordPress to a custom Laravel application.",
              "Implemented Figma designs as responsive, interactive pages.",
              "Joined technology stack and project planning discussions.",
            ],
          },
          {
            id: "wesclic",
            company: "Wesclic Indonesia",
            role: "Fullstack Developer Intern",
            period: "Apr 2025 – Jun 2025",
            highlights: [
              "Converted UI/UX designs into responsive components using Tailwind and JavaScript.",
              "Built backend systems with Laravel and MySQL following MVC.",
              "Developed and documented REST APIs, including CORS and token-based authentication, tested with Postman.",
            ],
          },
          {
            id: "merapi",
            company: "Merapi Online Corp",
            role: "Fullstack Developer (Project Based)",
            period: "Jun 2025 – Oct 2025",
            highlights: [
              "Developed and deployed web applications for internal operations and client requirements.",
              "Improved legacy systems with new features and bug fixes.",
              "Designed system architecture with the division leader and technical team.",
              "Led deployments from development to production for time-sensitive projects.",
            ],
          },
          {
            id: "itm",
            company: "PT Indo Tekno Medic",
            role: "Fullstack Engineer",
            period: "Oct 2025 – Present",
            highlights: [
              "Rebuild and maintain around 40 SIMRS modules, customized to the business processes of two hospitals.",
              "Optimize PostgreSQL-backed reports by removing redundant loops and duplicate queries, and by moving part of the processing into PHP.",
              "Resolve critical production incidents to keep daily hospital operations stable.",
              "Digitize medical record (ERM) and billing workflows with healthcare staff, supporting accreditation readiness.",
              "Manage Git version control and Docker deployments for production releases.",
            ],
          },
        ],
      },
      workshop: {
        id: "workshop",
        mapDistrictId: "workshop",
        title: "Workshop — Skills",
        subtitle: "Core Stack, Infrastructure & Engineering Focus",
        intro: "Technical capabilities from production and project work.",
        skillGroups: [
          {
            id: "core-stack",
            label: "Core Stack",
            items: [
              "PHP (Laravel, CodeIgniter)",
              "JavaScript / TypeScript",
              "React",
              "Next.js",
              "Node.js / Express",
              "PostgreSQL",
              "MySQL",
            ],
          },
          {
            id: "infrastructure",
            label: "Infrastructure",
            items: ["Docker", "Git / GitHub", "Linux (VPS / SSH)", "Nginx / Apache", "CI/CD"],
          },
          {
            id: "focus",
            label: "Focus Areas",
            items: [
              "REST APIs",
              "Legacy Modernization",
              "Production Troubleshooting",
              "Performance Optimization",
            ],
          },
        ],
      },
      contact: {
        id: "contact",
        mapDistrictId: "post_office",
        title: "Post Office — Contact",
        subtitle: "Get in Touch",
        intro:
          "Open for remote, onsite, relocation, and freelance opportunities.",
        contactDetails: {
          email: "nizarsalis@gmail.com",
          location: "Yogyakarta, Indonesia",
          linkedinUrl: "https://www.linkedin.com/in/salis-nizar-qomaruzaman/",
          linkedinLabel: "linkedin/salis-nizar-qomaruzaman",
          githubUrl: "https://github.com/Salis02",
          githubLabel: "github.com/Salis02",
          cvUrl: "/media/CV_Salis_Nizar_Qomaruzaman.pdf",
        },
      },
    },
  },
  id: {
    profile: {
      name: "Salis Nizar Qomaruzaman",
      role: "Fullstack Engineer",
      location: "Yogyakarta, Indonesia",
      summary:
        "Fullstack Engineer dengan pengalaman lebih dari 2 tahun (termasuk magang) membangun dan memodernisasi sistem produksi di bidang kesehatan, fintech, dan sistem internal perusahaan. Saat ini menangani sekitar 40 modul Sistem Informasi Manajemen Rumah Sakit (SIMRS) yang disesuaikan untuk dua rumah sakit. Terbiasa dengan Laravel, React/Next.js, dan PostgreSQL, mulai dari perancangan database hingga deployment berbasis Docker.",
    },
    ui: {
      backToMap: "Kembali ke peta",
      enterDistrict: "Enter",
      closeCard: "Tutup",
      quickView: "Quick view",
      downloadCv: "CV",
      liveDemo: "Live demo",
      viewRepo: "Repositori",
      problemLabel: "Masalah",
      roleLabel: "Peran",
      solutionLabel: "Solusi",
      stackLabel: "Stack",
      resultLabel: "Hasil",
      mediaLabel: "Media",
      educationLabel: "Pendidikan",
      quickViewTitle: "Quick View",
      quickViewSubtitle:
        "Seluruh isi portofolio dalam satu halaman yang mudah dibaca. Ingin menjelajah? Kembali ke peta kapan saja.",
      sections: {
        about: "Tentang Saya",
        journey: "Pengalaman Kerja",
        officeProjects: "Project Kantor (Tersamar)",
        personalProjects: "Project Pribadi & Akademik",
        otherProjects: "Project Lainnya",
        skills: "Keahlian",
        contact: "Kontak & Tautan",
      },
    },
    cards: {
      gate: {
        districtId: "gate",
        title: "Gerbang Kota",
        summary:
          "Selamat datang di Peta Kota Karier Salis Nizar. Pilih distrik atau seret avatar untuk menjelajah.",
        tags: ["Fullstack Engineer", "Pengalaman 2+ Tahun"],
        href: "/id/about",
      },
      city_hall: {
        districtId: "city_hall",
        title: "Balai Kota — Tentang Saya",
        summary:
          "Fullstack Engineer berdomisili di Yogyakarta, terbuka untuk peluang remote, onsite, relokasi, dan freelance.",
        tags: ["Laravel", "React / Next.js", "PostgreSQL", "Docker"],
        href: "/id/about",
      },
      hospital: {
        districtId: "hospital",
        title: "Rumah Sakit — SIMRS",
        summary:
          "Membangun ulang dan memelihara ~40 modul SIMRS untuk dua RS (50–100+ pengguna bersamaan) serta mengoptimalkan laporan PostgreSQL.",
        tags: ["PHP", "PostgreSQL", "Docker", "~40 Modul"],
        href: "/id/hospital",
      },
      office_park: {
        districtId: "office_park",
        title: "Kawasan Kantor — HR & Multimedia",
        summary:
          "Sistem Informasi HR (50+ pelamar per lowongan dengan notifikasi WhatsApp/Telegram) dan dashboard Multimedia (1.000+ update).",
        tags: ["HR System", "Multimedia", "REST API"],
        href: "/id/office",
      },
      parking_area: {
        districtId: "parking_area",
        title: "Area Parkir — MOC Park",
        summary:
          "Optimasi respons gate parkir hingga di bawah 20 ms di 4 lokasi dengan pelacakan kendaraan aktif dan ekspor Excel.",
        tags: ["Respons < 20 ms", "4 Lokasi"],
        href: "/id/parking",
      },
      lab_campus: {
        districtId: "lab_campus",
        title: "Lab & Kampus — Project & Skripsi",
        summary:
          "Project pribadi & skripsi: Rekomendasi KRS Fuzzy, prototipe TPA Al Muhajirin, testhub, olshop, dan job_portal_api.",
        tags: ["Laravel", "React", "Express", "Go"],
        href: "/id/lab",
      },
      journey: {
        districtId: "journey",
        title: "Jalur Bus — Pengalaman",
        summary:
          "Perjalanan karier dari Soko Financial dan Wesclic Indonesia menuju Merapi Online Corp dan PT Indo Tekno Medic.",
        tags: ["Soko", "Wesclic", "Merapi", "Indo Tekno Medic"],
        href: "/id/journey",
      },
      workshop: {
        districtId: "workshop",
        title: "Bengkel — Skill",
        summary:
          "Stack utama di PHP/Laravel, React/Next.js, PostgreSQL/MySQL, serta deployment Docker dan Linux.",
        tags: ["PHP", "Laravel", "Next.js", "PostgreSQL", "Docker"],
        href: "/id/workshop",
      },
      post_office: {
        districtId: "post_office",
        title: "Kantor Pos — Kontak",
        summary:
          "Hubungi melalui email, LinkedIn, atau GitHub.",
        tags: ["Email", "LinkedIn", "GitHub"],
        href: "/id/contact",
      },
      bus_soko: {
        districtId: "bus_soko",
        title: "Halte 1 — Soko Financial",
        summary:
          "Fullstack Developer Intern (Okt 2023 – Jan 2024): migrasi situs profil perusahaan dari WordPress ke Laravel kustom dan implementasi desain Figma.",
        tags: ["Okt 2023 – Jan 2024", "Laravel"],
        href: "/id/journey#soko",
      },
      bus_wesclic: {
        districtId: "bus_wesclic",
        title: "Halte 2 — Wesclic Indonesia",
        summary:
          "Fullstack Developer Intern (Apr 2025 – Jun 2025): komponen Tailwind/JS, MVC Laravel + MySQL, dan REST API dengan autentikasi token.",
        tags: ["Apr – Jun 2025", "Laravel & MySQL"],
        href: "/id/journey#wesclic",
      },
      bus_merapi: {
        districtId: "bus_merapi",
        title: "Halte 3 — Merapi Online Corp",
        summary:
          "Fullstack Developer, Project Based (Jun 2025 – Okt 2025): membangun aplikasi operasional/klien, perbaikan sistem lama, dan memimpin deployment.",
        tags: ["Jun – Okt 2025", "Project Based"],
        href: "/id/journey#merapi",
      },
      bus_itm: {
        districtId: "bus_itm",
        title: "Halte 4 — PT Indo Tekno Medic",
        summary:
          "Fullstack Engineer (Okt 2025 – Sekarang): SIMRS (~40 modul), optimasi PostgreSQL, digitalisasi ERM & billing, serta rilis Docker.",
        tags: ["Okt 2025 – Sekarang", "Fullstack Engineer"],
        href: "/id/journey#itm",
      },
    },
    details: {
      about: {
        id: "about",
        mapDistrictId: "city_hall",
        title: "Balai Kota — Tentang Saya",
        subtitle: "Salis Nizar Qomaruzaman · Fullstack Engineer",
        intro:
          "Fullstack Engineer dengan pengalaman lebih dari 2 tahun (termasuk magang) membangun dan memodernisasi sistem produksi di bidang kesehatan, fintech, dan sistem internal perusahaan.",
        aboutDetails: {
          educationTitle: "Pendidikan",
          educationItems: [
            "Universitas Alma Ata (2020–2024) — S1 Informatika, IPK 3,54/4,00",
          ],
          focusTitle: "Bahasa & Ketersediaan",
          focusText:
            "Bahasa: Indonesia (native), Inggris (menengah, percakapan). Terbuka untuk peluang remote, onsite, relokasi, dan freelance.",
        },
      },
      hospital: {
        id: "hospital",
        mapDistrictId: "hospital",
        title: "Rumah Sakit — SIMRS",
        subtitle: "Sistem Informasi Manajemen Rumah Sakit & Optimasi",
        intro:
          "Cerita ditulis secara umum tanpa menyebut nama RS, kode kantor, atau data pasien.",
        projects: [
          {
            id: "simrs",
            title: "Penyesuaian & Digitalisasi SIMRS (Dua Rumah Sakit)",
            category: "office",
            problem:
              "Setiap rumah sakit memiliki alur klinis dan administratif yang berbeda sehingga memerlukan penyesuaian modul, digitalisasi rekam medis (ERM), serta alur billing untuk mendukung kesiapan akreditasi.",
            role: "Fullstack Engineer (PT Indo Tekno Medic)",
            solution:
              "Membangun ulang dan memelihara sekitar 40 modul SIMRS sesuai proses bisnis masing-masing RS, mendigitalisasi alur ERM dan billing bersama staf kesehatan, menangani insiden produksi kritis, serta mengelola Git dan deployment Docker.",
            stack: ["PHP", "PostgreSQL", "Git", "Docker"],
            result:
              "Mendukung operasional harian lebih dari 50 pengguna bersamaan di satu RS dan lebih dari 100 pengguna bersamaan di RS lainnya.",
          },
          {
            id: "simrs-optimization",
            title: "Optimasi Laporan & Query SIMRS",
            category: "office",
            problem:
              "Beban database tinggi pada laporan berbasis PostgreSQL akibat perulangan dan query ganda saat sistem dipakai bersamaan.",
            role: "Fullstack Engineer (PT Indo Tekno Medic)",
            solution:
              "Menghapus perulangan serta query ganda, dan memindahkan sebagian pemrosesan ke PHP.",
            stack: ["PHP", "PostgreSQL"],
            result: "Beban database turun saat penggunaan bersamaan.",
          },
        ],
      },
      office: {
        id: "office",
        mapDistrictId: "office_park",
        title: "Kawasan Kantor — HR & Multimedia",
        subtitle: "Sistem Internal & Operasional Konten (Merapi Online Corp)",
        intro:
          "Ringkasan umum tanpa kode internal maupun aset sensitif.",
        projects: [
          {
            id: "hr-system",
            title: "Sistem Informasi HR",
            category: "office",
            problem:
              "Pelamar masuk lewat Glints dan dihubungi satu per satu via WhatsApp.",
            role: "Fullstack Developer, Project Based (Merapi Online Corp)",
            solution:
              "Pelamar diarahkan ke Google Form yang memicu pesan WhatsApp otomatis. HR meninjau kandidat di sistem, mengundang interview, lalu menindaklanjuti diterima atau tidaknya. Di-upgrade dari PHP native ke Laravel.",
            stack: ["PHP", "Laravel", "WhatsApp API", "Google Forms", "Telegram"],
            result: "Menangani 50+ pelamar per lowongan.",
          },
          {
            id: "multimedia",
            title: "Sistem Manajemen Multimedia",
            category: "office",
            role: "Fullstack Developer, Project Based (Merapi Online Corp)",
            solution:
              "Memelihara dan memperbarui dashboard yang sudah ada untuk pengelolaan film, serial, dan game, termasuk permintaan konten dan laporan.",
            stack: ["PHP (prosedural)"],
            result:
              "1.000+ update konten selama sistem berjalan sekitar 2 tahun.",
          },
        ],
      },
      parking: {
        id: "parking",
        mapDistrictId: "parking_area",
        title: "Area Parkir — MOC Park",
        subtitle: "Sistem Gate Parkir Multi-lokasi (Merapi Online Corp)",
        intro:
          "Ringkasan umum tanpa kode internal maupun detail sensitif.",
        projects: [
          {
            id: "moc-park",
            title: "MOC Park",
            category: "office",
            problem:
              "Respons palang parkir saat dibuka lewat trigger dari sistem perlu dipercepat.",
            role: "Fullstack Developer, Project Based (Merapi Online Corp)",
            solution:
              "Mengoptimalkan waktu respons gate parkir serta menambahkan pelacakan kendaraan aktif, ekspor Excel dengan filter, integrasi registrasi pengguna, dan desain ulang halaman riwayat.",
            stack: ["Laravel", "C++ (pengontrol palang)"],
            result: "Respons gate di bawah 20 ms di 4 lokasi.",
          },
        ],
      },
      lab: {
        id: "lab",
        mapDistrictId: "lab_campus",
        title: "Lab & Kampus — Project & Skripsi",
        subtitle: "Project Pribadi & Akademik",
        intro:
          "Daftar project pribadi dan akademik. Media opsional (tautan demo, screenshot, repositori) hanya tampil jika tersedia.",
        projects: [
          {
            id: "skripsi",
            title: "Sistem Rekomendasi Mata Kuliah (Skripsi)",
            category: "personal",
            problem:
              "Mahasiswa membutuhkan rekomendasi mata kuliah (KRS) berdasarkan transkrip nilai dan mata kuliah tersedia.",
            role: "Pengembang Tunggal (Skripsi)",
            solution:
              "Membangun rekomendasi mata kuliah berbasis logika fuzzy dengan akses berbasis peran untuk mahasiswa, dosen, dan admin.",
            stack: ["Laravel", "Tailwind CSS"],
            result: "Project akademik selesai sebagai tugas akhir.",
            repoUrl: "https://github.com/Salis02/Skripsi.git",
          },
          {
            id: "tpa-almuhajirin",
            title: "Sistem Manajemen TPA Al Muhajirin (Prototipe)",
            category: "personal",
            role: "Dikerjakan sendiri",
            solution:
              "Sistem berbasis Laravel dengan autentikasi berbasis peran, manajemen santri & ustadz, penjadwalan anti-bentrok dengan tampilan kalender, absensi, penilaian berbobot (60% akademik, 40% karakter), manajemen dokumen, dan rapor PDF melalui DomPDF.",
            stack: ["PHP", "Laravel", "Tailwind CSS", "Preline", "DomPDF", "Vite"],
            result: "Prototipe.",
            repoUrl: "https://github.com/Salis02/tpa-almuhajirin",
          },
          {
            id: "testhub",
            title: "testhub",
            category: "personal",
            role: "Dikerjakan sendiri",
            solution:
              "Platform tryout dan asesmen online dengan sesi ujian berwaktu, pengawasan browser (proctoring), autentikasi Google OAuth dan refresh token JWT, rate limiting, rincian skor, papan peringkat, sertifikat PDF ber-QR, modal langganan/pembayaran, serta panel admin (editor soal, impor soal spreadsheet, penilaian esai, asisten AI).",
            stack: [
              "Go",
              "Gin",
              "PostgreSQL",
              "Redis",
              "React",
              "TypeScript",
              "Vite",
              "Tailwind CSS",
              "React Query",
              "Zustand",
            ],
            result: "Belum di-deploy.",
            repoUrl: "https://github.com/Salis02/testhub",
          },
          {
            id: "olshop",
            title: "olshop (Frontend & Backend)",
            category: "personal",
            role: "Dikerjakan sendiri",
            solution:
              "Aplikasi toko online multi-halaman dengan katalog produk, varian/atribut, keranjang, wishlist, checkout, riwayat pesanan, dashboard penjual dan admin (produk, pengiriman, event, kupon), integrasi pembayaran Midtrans, unggah file Multer, serta rute notifikasi email/WhatsApp.",
            stack: [
              "React",
              "React Router",
              "Tailwind CSS",
              "Axios",
              "Express",
              "Prisma",
              "PostgreSQL",
              "Midtrans",
              "Zod",
            ],
            result: "Belum di-deploy.",
            extraRepos: [
              {
                label: "Repo Frontend",
                url: "https://github.com/Salis02/olshop-frontend-react",
              },
              {
                label: "Repo Backend",
                url: "https://github.com/Salis02/olshop-backend-express",
              },
            ],
          },
        ],
        otherProjects: [
          {
            id: "job-portal-api",
            title: "job_portal_api",
            category: "personal",
            role: "Dikerjakan sendiri",
            solution:
              "Fondasi REST API berbahasa Go dengan middleware CORS, endpoint /health check, migrasi PostgreSQL (users dan refresh_tokens), serta rute autentikasi JWT (register, login, refresh, logout, dan /api/auth/me terproteksi).",
            stack: ["Go", "httprouter", "PostgreSQL (pgx)", "JWT", "zerolog"],
            repoUrl: "https://github.com/Salis02/job_portal_api",
          },
        ],
      },
      journey: {
        id: "journey",
        mapDistrictId: "bus_soko",
        title: "Jalur Bus — Pengalaman Kerja",
        subtitle: "Diurutkan dari pengalaman terlama ke terbaru",
        intro: "Perjalanan karier di sepanjang Jalur Bus di sisi selatan kota.",
        experiences: [
          {
            id: "soko",
            company: "Soko Financial",
            role: "Fullstack Developer Intern",
            period: "Okt 2023 – Jan 2024",
            highlights: [
              "Memigrasikan situs profil perusahaan dari WordPress ke aplikasi Laravel kustom.",
              "Mengimplementasikan desain Figma menjadi halaman responsif dan interaktif.",
              "Terlibat dalam diskusi pemilihan tech stack dan perencanaan proyek.",
            ],
          },
          {
            id: "wesclic",
            company: "Wesclic Indonesia",
            role: "Fullstack Developer Intern",
            period: "Apr 2025 – Jun 2025",
            highlights: [
              "Mengonversi desain UI/UX menjadi komponen responsif menggunakan Tailwind dan JavaScript.",
              "Membangun sistem backend dengan Laravel dan MySQL mengikuti pola MVC.",
              "Mengembangkan dan mendokumentasikan REST API, termasuk CORS dan autentikasi berbasis token, diuji dengan Postman.",
            ],
          },
          {
            id: "merapi",
            company: "Merapi Online Corp",
            role: "Fullstack Developer (Project Based)",
            period: "Jun 2025 – Okt 2025",
            highlights: [
              "Mengembangkan dan men-deploy aplikasi web untuk operasional internal dan kebutuhan klien.",
              "Memperbarui sistem lama dengan fitur baru dan perbaikan bug.",
              "Merancang arsitektur sistem bersama pimpinan divisi dan tim teknis.",
              "Memimpin deployment dari tahap pengembangan ke produksi untuk proyek dengan tenggat ketat.",
            ],
          },
          {
            id: "itm",
            company: "PT Indo Tekno Medic",
            role: "Fullstack Engineer",
            period: "Okt 2025 – Sekarang",
            highlights: [
              "Membangun ulang dan memelihara sekitar 40 modul SIMRS yang disesuaikan dengan proses bisnis dua rumah sakit.",
              "Mengoptimalkan laporan berbasis PostgreSQL dengan menghapus perulangan dan query ganda, serta memindahkan sebagian pemrosesan ke PHP.",
              "Menangani insiden produksi kritis untuk menjaga kelancaran operasional harian rumah sakit.",
              "Mendigitalisasi alur rekam medis (ERM) dan billing bersama staf kesehatan untuk mendukung kesiapan akreditasi.",
              "Mengelola kontrol versi Git dan deployment Docker untuk rilis produksi.",
            ],
          },
        ],
      },
      workshop: {
        id: "workshop",
        mapDistrictId: "workshop",
        title: "Bengkel — Skill",
        subtitle: "Stack Utama, Infrastruktur & Fokus Pengembangan",
        intro: "Kemampuan teknis dari pengalaman produksi dan proyek.",
        skillGroups: [
          {
            id: "core-stack",
            label: "Stack Utama",
            items: [
              "PHP (Laravel, CodeIgniter)",
              "JavaScript / TypeScript",
              "React",
              "Next.js",
              "Node.js / Express",
              "PostgreSQL",
              "MySQL",
            ],
          },
          {
            id: "infrastructure",
            label: "Infrastruktur",
            items: ["Docker", "Git / GitHub", "Linux (VPS / SSH)", "Nginx / Apache", "CI/CD"],
          },
          {
            id: "focus",
            label: "Fokus Keahlian",
            items: [
              "REST API",
              "Modernisasi Sistem Lama",
              "Troubleshooting Produksi",
              "Optimasi Performa",
            ],
          },
        ],
      },
      contact: {
        id: "contact",
        mapDistrictId: "post_office",
        title: "Kantor Pos — Kontak",
        subtitle: "Hubungi Saya",
        intro:
          "Terbuka untuk peluang kerja remote, onsite, relokasi, maupun freelance.",
        contactDetails: {
          email: "nizarsalis@gmail.com",
          location: "Yogyakarta, Indonesia",
          linkedinUrl: "https://www.linkedin.com/in/salis-nizar-qomaruzaman/",
          linkedinLabel: "linkedin/salis-nizar-qomaruzaman",
          githubUrl: "https://github.com/Salis02",
          githubLabel: "github.com/Salis02",
          cvUrl: "/media/CV_Salis_Nizar_Qomaruzaman.pdf",
        },
      },
    },
  },
};
