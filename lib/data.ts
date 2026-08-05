// ---------------------------------------------------------------------------
// Central content for the portfolio — copy matches the Figma file exactly.
// Edit values here to update the site.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Sudarshan Maurya",
  role: "UX/UI Designer",
  headlineLines: ["UX/UI & Vibe -", "coder"],
  greeting: "Welcome to my world!",
  bio: "I'm a passionate UI/UX designer and Framer developer focused on detail.",
  intro:
    "UX/UI & Web designer based in Surat, crafting premium product experiences across security tools, apps, and client work. I care about typography, motion, and prototypes that actually run.",
  location: "Surat, India",
  language: "English, Hindi",
  experienceYears: "3+ years of experience",
  email: "sudarshanmaurya23@gmail.com",
  phone: "+91 84870 89488",
  status: "Open to new work",
  cvUrl: "/cv/Sudarshan-Maurya-CV.pdf",
  statusBarNote: "Delivered 3 projects, tackled 2 challenges",
  socials: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Dribbble", href: "https://dribbble.com/" },
  ],
};

export const nav = [
  { id: "work", label: "Work" },
  { id: "about", label: "About me" },
  { id: "what-i-do", label: "What I do" },
  { id: "tech-stack", label: "Tech stack" },
  { id: "words", label: "Client's word" },
  { id: "contact", label: "Contact me" },
];

export const topNav = [
  { id: "hero", label: "sudarshan.info" },
  { id: "work", label: "work.done" },
  { id: "words", label: "blog.share" },
];

export type Project = {
  domain: string;
  image: string;
  alt: string;
  href: string;
};

export const projects: Project[] = [
  {
    domain: "myastralink.com",
    image: "/work/astralink.png",
    alt: "AstraLink — Where every bite tells a story",
    href: "https://myastralink.com",
  },
  {
    domain: "mytruckboss.com",
    image: "/work/truckboss.png",
    alt: "TruckBoss — Scroll-stopping video content",
    href: "https://mytruckboss.com",
  },
  {
    domain: "Haanaa.com",
    image: "/work/haanaa.png",
    alt: "Haanaa — Learn today, lead tomorrow",
    href: "https://haanaa.com",
  },
  {
    domain: "hoashare.com",
    image: "/work/hoashare.png",
    alt: "HoaShare — QuickBite food delivery app",
    href: "https://hoashare.com",
  },
];

export type Experience = {
  range: string;
  role: string;
  company: string;
};

export const experience: Experience[] = [
  { range: "2023 — 2026", role: "UX/UI Designer", company: "NEXtech" },
  { range: "2022 — 2023", role: "UI/UX Designer", company: "Artonest Technosys" },
  { range: "2022 — 2022", role: "Intern UI/UX Designer", company: "AppIntel" },
];

export type ServiceGroup = {
  index: string;
  title: string;
  items: string[];
};

export const services: ServiceGroup[] = [
  {
    index: "1",
    title: "UX/UI Design",
    items: [
      "Wireframes & mockups",
      "Interactive prototypes",
      "Design systems & style guides",
      "User flow diagrams",
      "Mobile-first & responsive design",
      "UX research and audits",
    ],
  },
  {
    index: "2",
    title: "Web Design",
    items: [
      "Landing pages & portfolios",
      "E-commerce UI design",
      "Framer website builds",
      "Responsive layouts",
      "Component design",
      "Cross-device optimization",
    ],
  },
  {
    index: "3",
    title: "Design to Code",
    items: [
      "Framer development",
      "Clean, scalable, maintainable code",
      "SEO-ready structure",
      "Mobile & tablet optimization",
      "Asset optimization for performance",
    ],
  },
];

export type Tool = {
  name: string;
  level: number; // 0-100, from the Figma file
  glyph: string;
  color: string;
};

// 6 × 2 grid, order and percentages exactly as in Figma
export const tools: Tool[] = [
  { name: "Figma", level: 90, glyph: "Fi", color: "#a259ff" },
  { name: "Adobe XD", level: 84, glyph: "Xd", color: "#ff61f6" },
  { name: "Framer", level: 15, glyph: "Fr", color: "#0099ff" },
  { name: "Rive", level: 62, glyph: "Ri", color: "#e5e7eb" },
  { name: "Lovable", level: 56, glyph: "Lo", color: "#ff6b8b" },
  { name: "Slack", level: 80, glyph: "Sl", color: "#e01e5a" },
  { name: "Claude", level: 75, glyph: "Cl", color: "#d97757" },
  { name: "Notion", level: 80, glyph: "No", color: "#e5e7eb" },
  { name: "Github", level: 50, glyph: "Gh", color: "#e5e7eb" },
];

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Working with Sudarshan was great. He responds well to feedback and turned our rough idea into a clean, high-converting site faster than we expected.",
    name: "Aarav Shah",
    title: "Founder, AstraLink",
  },
  {
    quote:
      "Pixel-perfect eye and genuinely easy to work with. The Framer build he handed over was tidy, fast, and simple for our team to maintain.",
    name: "Priya Nair",
    title: "Product Lead, TruckBoss",
  },
  {
    quote:
      "He thinks about the user first, not just the visuals. Our onboarding flow completion jumped after his redesign.",
    name: "Rohan Mehta",
    title: "CEO, HoaShare",
  },
];
