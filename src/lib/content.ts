export const site = {
  name: "Abuzar Khan",
  url: "https://abuzarkhan.vercel.app",
  email: "mrabuzar459@gmail.com",
  github: "https://github.com/abuzarkhanse",
  linkedin: "https://www.linkedin.com/in/abuzarkhan-pakistan/",
  resume: "/AbuzarKhan_Resume%20J.pdf",
  description:
    "Abuzar Khan is a software engineer in Pakistan who builds full-stack web apps, desktop software and security tooling.",
};

export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export type VisualKind = "pipeline" | "scan" | "wave" | "honeycomb" | "installments";

export type FeaturedProject = {
  title: string;
  summary: string;
  tags: string[];
  href: string;
  visual: VisualKind;
};

export const featured: FeaturedProject[] = [
  {
    title: "EMAP",
    summary:
      "My final year project. It replaces the emails and spreadsheets universities use to run final year projects, thesis reviews and research publication with one platform.",
    tags: ["ASP.NET MVC", "C#", "Bootstrap"],
    href: "https://github.com/abuzarkhanse/EMAP",
    visual: "pipeline",
  },
  {
    title: "SCA Autopatch",
    summary:
      "A supply chain security pipeline. It lists every dependency, scans for known vulnerabilities, signs the evidence and opens a pull request with the safe versions.",
    tags: ["Python", "GitHub Actions", "Docker", "Sigstore"],
    href: "https://github.com/abuzarkhanse/sca-autopatch",
    visual: "scan",
  },
  {
    title: "Honeypot IDS",
    summary:
      "A decoy server that records suspicious connection attempts, looks up where they came from and shows them on a monitoring dashboard.",
    tags: ["Python", "Networking", "IP geolocation"],
    href: "https://github.com/abuzarkhanse/Honeypot-Intrusion-Detection-Sysytem",
    visual: "honeycomb",
  },
  {
    title: "EasyPay",
    summary:
      "An offline Windows app for shops that sell on installments, with secure logins, PDF receipts, data exports and a dashboard.",
    tags: ["PySide6", "SQLite", "pandas"],
    href: "https://github.com/abuzarkhanse/EasyPay",
    visual: "installments",
  },
  {
    title: "Aura AI",
    summary:
      "An AI application in active development, built as a TypeScript monorepo with its own local AI provider.",
    tags: ["TypeScript", "Prisma", "Docker"],
    href: "https://github.com/abuzarkhanse/aura_ai",
    visual: "wave",
  },
];

export const moreProjects = [
  {
    title: "GitHub Snippets Search Engine",
    summary: "Find reusable code in public repositories by keyword and language.",
    stack: "Java, MERN",
    href: "https://github.com/abuzarkhanse/Github-Snippets-Search-Engine-Java",
  },
  {
    title: "EarningInk",
    summary: "A blogging platform where writers can publish and earn.",
    stack: "PHP, MySQL, JavaScript",
    href: "https://earningink.netlify.app/",
  },
  {
    title: "World Peas",
    summary: "An online store for fresh vegetables with local delivery.",
    stack: "PHP, MySQL, Tailwind CSS",
    href: "https://github.com/abuzarkhanse/World-Peas",
  },
  {
    title: "OLX for PAF-IAST",
    summary: "A marketplace for students to buy and sell on campus.",
    stack: "PHP, MySQL, JavaScript",
    href: "https://github.com/abuzarkhanse/OLX-PAFIAST",
  },
  {
    title: "Grocery Management System",
    summary: "Admin and customer accounts, product management and invoices.",
    stack: "C++",
    href: "https://github.com/abuzarkhanse/-Online-Shopping-System-Grocery-System-",
  },
  {
    title: "Car Rental System",
    summary: "A console app for managing rental cars and bookings.",
    stack: "C++",
    href: "https://github.com/abuzarkhanse/Car-Rental-System",
  },
];

export const skillGroups = [
  { name: "Languages", items: ["TypeScript", "JavaScript", "C#", "C++", "Python", "Java", "PHP"] },
  { name: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "Bootstrap", "jQuery"] },
  { name: "Backend", items: ["Node.js", "Express", ".NET", "REST APIs", "Prisma"] },
  { name: "Databases", items: ["MySQL", "MongoDB", "SQLite", "Firebase"] },
  { name: "Tools", items: ["Git", "GitHub Actions", "Docker", "WordPress", "Packet Tracer", "Plesk"] },
];

export type Waypoint = {
  title: string;
  place: string;
  period: string;
  detail: string;
  /** Position along the route and height, both from 0 to 1. */
  x: number;
  h: number;
};

export const journey: Waypoint[] = [
  {
    title: "FSc Pre-Engineering",
    place: "Al-Azhar Institute, Swat",
    period: "2020 to 2022",
    detail: "Higher secondary certificate with a focus on mathematics and physics.",
    x: 0.06,
    h: 0.16,
  },
  {
    title: "Web Development Intern",
    place: "Sabzland, Haripur",
    period: "Aug to Oct 2023",
    detail: "Built and styled responsive pages with HTML, CSS and JavaScript.",
    x: 0.24,
    h: 0.36,
  },
  {
    title: "Social Media Director",
    place: "AI Society, PAF-IAST",
    period: "2023 to 2024",
    detail: "Ran campaigns and outreach for the student AI society and its events.",
    x: 0.41,
    h: 0.48,
  },
  {
    title: "Software and Web Development Intern",
    place: "Entechin, Islamabad",
    period: "Jul to Sep 2024",
    detail: "Worked in a team on software and web projects using C++, JavaScript and React.",
    x: 0.58,
    h: 0.62,
  },
  {
    title: "Modern Web Developer Intern",
    place: "TechTribe, Islamabad",
    period: "Jul to Aug 2025",
    detail: "Turned Figma designs into production code with Next.js and TypeScript, and built REST APIs with Firebase.",
    x: 0.75,
    h: 0.76,
  },
  {
    title: "BS Software Engineering",
    place: "PAF-IAST, Haripur",
    period: "Oct 2022 to Jun 2026",
    detail: "Graduated in June 2026. My final year project was EMAP, a platform for academic workflows.",
    x: 0.92,
    h: 0.95,
  },
];

export const article = {
  title: "Mastering Python: a guide to learning, scripting and real-world applications",
  date: "July 17, 2025",
  href: "https://medium.com/@abuzarkhanse/mastering-python-a-comprehensive-guide-to-learning-scripting-and-real-world-applications-3d8c1dd7c13c",
};
