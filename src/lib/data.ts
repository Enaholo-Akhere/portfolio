// Site content. Keep in sync with my CV.

export const SITE_URL = "https://enaholo-akhere.netlify.app";

export const profile = {
  name: "Enaholo Desmond Akhere",
  shortName: "Enaholo Akhere",
  initials: "EA",
  role: "Full-Stack Software Engineer",
  stack: ["React", "TypeScript", "Node.js"],
  location: "Nigeria · Open to relocation",
  email: "enaholoa@gmail.com",
  linkedin: "https://www.linkedin.com/in/enaholo-akhere",
  github: "https://github.com/Enaholo-Akhere",
  summary:
    "Full-Stack Software Engineer with 7+ years of experience building scalable web and mobile applications with JavaScript, TypeScript, React, Next.js and Node.js. I design secure REST APIs and real-time systems (Socket.IO, WebRTC) on PostgreSQL and MongoDB, with a focus on performance, clean architecture and ACID-compliant data design.",
  current:
    "Currently delivering the frontend of Nigeria’s national emergency medical services platform (NEMSAS), with prior experience across healthcare, food delivery and digital identity products.",
} as const;

export const stats = [
  { value: 7, suffix: "+", label: "Years shipping software" },
  { value: 36, suffix: "", label: "States served by NEMSAS (+ FCT)" },
  { value: 70, suffix: "%", label: "Traffic growth from Next.js SEO" },
  { value: 60, suffix: "%", label: "Faster MVP release" },
] as const;

export type Job = {
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  points: string[];
};

export const experience: Job[] = [
  {
    role: "Frontend Consultant",
    company: "Sydani Group",
    period: "Nov 2026 – Present",
    location: "Abuja, Nigeria (Hybrid)",
    current: true,
    points: [
      "Own frontend delivery for NEMSAS (National Emergency Medical Service and Ambulance System), the Federal Government platform coordinating emergency medical services across all 36 states and the FCT.",
      "Build and maintain responsive, accessible React and TypeScript interfaces for emergency coordination workflows used by federal and state EMS teams.",
      "Translate requirements from NEMSAS programme stakeholders into reliable, user-friendly features, working closely with backend, data and product teams.",
      "Drive frontend quality through reusable component architecture, code reviews and performance optimisation for users on low-bandwidth connections nationwide.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Novamind Limited",
    period: "Oct 2024 – Nov 2026",
    location: "Nigeria",
    points: [
      "Led development of an admin dashboard for a food delivery platform using React and Tailwind CSS, improving usability and operational efficiency for the operations team.",
      "Partnered with backend engineers to define system architecture and API contracts, increasing team productivity by over 70%.",
      "Drove Agile delivery through sprint planning, code reviews and continuous delivery, releasing the MVP 60% faster than previous projects.",
    ],
  },
  {
    role: "Software Developer",
    company: "ECCL Enterprise",
    period: "Apr 2023 – Sep 2024",
    location: "United Kingdom (Remote)",
    points: [
      "Built scheduling, booking and role-based access control (RBAC) features for a multi-user web platform.",
      "Delivered features in a fast-paced Agile environment, boosting team productivity by over 50%.",
      "Strengthened application security by implementing JWT authentication and remediating vulnerabilities.",
    ],
  },
  {
    role: "Software Developer",
    company: "Topibro Technologies",
    period: "Aug 2021 – Mar 2023",
    location: "Nigeria",
    points: [
      "Reduced system redundancy by 55% by restructuring the architecture and applying proven design patterns.",
      "Increased website traffic by 70% by implementing SEO best practices with Next.js.",
      "Developed RESTful APIs with Node.js and Express backed by PostgreSQL and MongoDB.",
    ],
  },
  {
    role: "Software Developer",
    company: "WootLab Innovations",
    period: "Oct 2019 – Aug 2021",
    location: "Nigeria",
    points: [
      "Built a biometric (thumbprint) e-ID system for staff attendance, improving on-time resumption by over 80%.",
      "Built a URL shortener that increased engagement and conversions by 60%.",
      "Collaborated with cross-functional teams to debug, test and document software features.",
    ],
  },
];

export type Screenshot = {
  /** Base name in public/projects, without the width/extension suffix. */
  src: string;
  alt: string;
};

export type Project = {
  name: string;
  tagline: string;
  stack: string[];
  points: string[];
  /** My role, when it wasn't a solo project. */
  role?: string;
  screenshots?: Screenshot[];
  /** Public link, only when the project is live and shareable. */
  url?: string;
  /** Short status shown instead of a link, e.g. "Launching soon". */
  status?: string;
  privateCode?: boolean;
};

export const projects: Project[] = [
  {
    name: "CareConnect",
    tagline: "Full-stack healthcare appointment platform",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Socket.IO",
      "WebRTC",
      "Stripe",
      "Flutterwave",
    ],
    points: [
      "Connects patients with qualified doctors through live chat, audio and video consultations based on subscription tier.",
      "Real-time 1:1 patient–doctor messaging with Socket.IO and a MongoDB data model, secured by JWT socket middleware.",
      "Dual-provider payments — Stripe internationally, Flutterwave for Africa — with IP-based routing, currency conversion and webhooks.",
      "JWT RS256 auth with audience validation and silent token refresh; deployed on Netlify, Render and MongoDB Atlas.",
      "Free AI health assistant for general questions, grounded in MedlinePlus, that points patients to the right kind of doctor.",
    ],
    screenshots: [
      { src: "careconnect-home", alt: "CareConnect home page: “Expert Consultation Without Leaving Home” with booking call to action" },
      { src: "careconnect-services", alt: "CareConnect services page showing video and chat consultations, the AI health assistant and specialist search" },
    ],
    status: "Launching soon",
    privateCode: true,
  },
  {
    name: "Yummy You",
    tagline: "Food ordering & delivery website",
    role: "Frontend developer",
    stack: ["Next.js", "React", "Vercel"],
    points: [
      "Built the frontend of the marketing and ordering site for a food delivery service in Benin City and Ekpoma, Edo State.",
      "Responsive pages for the featured menu, delivery-coverage zones, a three-step ordering guide, FAQ and app downloads.",
      "Optimised images with next/image to keep a photo-heavy page fast.",
    ],
    screenshots: [
      { src: "yummyyou-home", alt: "Yummy You home page: “Your Favorite Meals Just The Way You Like Them” beside a plate of jollof rice and chicken" },
    ],
    url: "https://yummyyou-landing-page.vercel.app",
  },
  {
    name: "Cool Ride",
    tagline: "Full-stack e-hailing mobile application",
    stack: ["React Native", "Node.js", "Express", "PostgreSQL", "Google Maps API"],
    points: [
      "Location-based matching algorithm that pairs riders with nearby drivers using the Google Maps API.",
      "Responsive, user-friendly React Native app with a smooth booking experience.",
    ],
  },
];

export const skillGroups = [
  { label: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "SQL", "HTML5", "CSS3"] },
  {
    label: "Frontend",
    items: ["React", "Next.js", "React Native", "Tailwind CSS", "Material UI", "Framer Motion", "Responsive Design"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "RESTful APIs", "Socket.IO", "WebRTC", "JWT / RS256", "RBAC"],
  },
  { label: "Databases", items: ["PostgreSQL", "MongoDB", "MongoDB Atlas"] },
  { label: "Payments", items: ["Stripe", "Flutterwave", "Webhooks"] },
  {
    label: "Cloud & DevOps",
    items: ["Git", "GitHub", "GitHub Actions (CI/CD)", "Amazon S3", "Heroku", "Render", "Netlify"],
  },
  { label: "Testing & Tools", items: ["Jest", "Postman"] },
  {
    label: "Practices",
    items: ["Agile/Scrum", "Code Reviews", "System Design", "Clean Architecture", "Design Patterns", "SEO"],
  },
] as const;

export const marqueeSkills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Socket.IO",
  "WebRTC",
  "React Native",
  "Tailwind CSS",
  "Stripe",
  "Flutterwave",
  "GitHub Actions",
  "Jest",
  "Amazon S3",
];

export const education = {
  degree: "Higher National Diploma (HND), Computer Science",
  school: "Auchi Polytechnic, Nigeria",
  period: "2014 – 2019",
};

export const certification = {
  name: "Project Management Certificate",
  issuer: "SkillsEdge Consulting Ltd, Abuja",
  date: "Apr 2021",
};

export const languages = [
  { name: "English", level: "C1/C2 · Proficient" },
  { name: "French", level: "A1/A2 · Currently improving" },
];

export const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;
