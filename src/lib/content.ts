export const site = {
  name: "Abuzar Khan",
  url: "https://abuzarkhan.vercel.app",
  email: "mrabuzar459@gmail.com",
  /** International format, digits only. */
  whatsapp: "923469900986",
  github: "https://github.com/abuzarkhanse",
  linkedin: "https://www.linkedin.com/in/abuzarkhan-pakistan/",
  resume: "/Abuzar-Khan-CV.pdf",
  researchCv: "/Abuzar-Khan-Research-CV.pdf",
  description:
    "Abuzar Khan is a software engineer in Pakistan who builds full-stack web apps, desktop software and security tooling.",
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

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
  /** Leave out when the code is private: the card is then shown without a link. */
  href?: string;
  visual: VisualKind;
};

export const featured: FeaturedProject[] = [
  {
    title: "EMAP",
    summary:
      "My final year project. It replaces the emails and spreadsheets universities use to run final year projects, thesis reviews and research publication with one platform.",
    tags: ["ASP.NET MVC", "C#", "Bootstrap"],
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
    href: "https://github.com/abuzarkhanse/GitHub-Code-Snippet-Search",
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
  { name: "Databases", items: ["SQL Server", "MySQL", "MongoDB", "SQLite", "Firebase"] },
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
    title: "Web Developer Intern",
    place: "Sabzland, Haripur",
    period: "Aug to Sep 2023",
    detail: "Learned front-end development by building a blog and two website replicas with HTML, CSS and JavaScript.",
    x: 0.21,
    h: 0.36,
  },
  {
    title: "Social Media Director",
    place: "AI Society, PAF-IAST",
    period: "Sep 2023 to Aug 2024",
    detail: "Ran campaigns and outreach for the student AI society and its events.",
    x: 0.36,
    h: 0.48,
  },
  {
    title: "Software Developer Intern",
    place: "Entechin, Islamabad",
    period: "Jul to Aug 2024",
    detail: "Built responsive web apps with HTML, CSS, JavaScript and PHP, from the interface to the server-side logic.",
    x: 0.51,
    h: 0.62,
  },
  {
    title: "Director of Public Relations",
    place: "Adventure Club, PAF-IAST",
    period: "Oct 2024 to Jun 2025",
    detail: "Promoted the club's events and outdoor activities across the university.",
    x: 0.66,
    h: 0.67,
  },
  {
    title: "Software Developer",
    place: "TechTribe, Islamabad",
    period: "Jul to Aug 2025",
    detail: "Built web apps with React and TypeScript, backed by C# and ASP.NET.",
    x: 0.79,
    h: 0.79,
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
