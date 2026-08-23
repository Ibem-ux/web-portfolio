export interface ProjectLink {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
  teamProject: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export interface ContactChannel {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export const bio =
  "I'm Ibem, a full-stack developer who builds dependable software end to end — Flutter apps for Android, React and Next.js frontends, and Express backends backed by PostgreSQL, Prisma, and JWT auth, shipped with Docker. I've led BITS, a biometric timekeeping system built with a team, created ArcaneTyper, and craft native tools like Mimic.";

export const projects: Project[] = [
  {
    id: "mimic",
    title: "Mimic",
    subtitle: "Android privacy vault",
    description:
      "A privacy-focused vault app for Android — sensitive files and notes sealed behind PIN and biometric protection with encrypted local storage.",
    stack: ["Flutter", "Dart", "Android"],
    links: [
      {
        label: "Download APK",
        href: "https://github.com/Ibem-ux/mimic/releases/latest",
        variant: "primary",
      },
      {
        label: "View repo",
        href: "https://github.com/Ibem-ux/mimic",
        variant: "secondary",
      },
    ],
    teamProject: false,
  },
  {
    id: "arcanetyper",
    title: "ArcaneTyper",
    subtitle: "Full-stack typing app",
    description:
      "A typing application built across the stack with JavaScript — a responsive frontend backed by a custom server, deployed and live on the web.",
    stack: ["JavaScript", "Node.js", "Vercel"],
    links: [
      {
        label: "Live demo",
        href: "https://arcane-typer.vercel.app",
        variant: "primary",
      },
      {
        label: "View repo",
        href: "https://github.com/Ibem-ux/ArcaneTyper",
        variant: "secondary",
      },
    ],
    teamProject: false,
  },
  {
    id: "bits",
    title: "BITS",
    subtitle: "Biometric Integrated Timekeeping System",
    description:
      "A full-stack timekeeping platform that turns ZKTeco biometric device data into reliable attendance records — JWT-secured Express APIs, PostgreSQL through Prisma, and Dockerized deployment.",
    stack: ["Next.js", "Express", "PostgreSQL", "Prisma", "Docker"],
    links: [
      {
        label: "View repo",
        href: "https://github.com/avegabros/bits",
        variant: "secondary",
      },
    ],
    teamProject: true,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "mobile",
    title: "Mobile",
    skills: ["Flutter", "Dart"],
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Radix UI / shadcn",
      "Vite",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: ["Node.js", "Express", "Prisma ORM", "Zod"],
  },
  {
    id: "data-security",
    title: "Data & Security",
    skills: ["PostgreSQL", "JWT (access + refresh)", "bcrypt"],
  },
  {
    id: "integrations-devops",
    title: "Integrations & DevOps",
    skills: [
      "ZKTeco SDKs",
      "Nodemailer / SMTP",
      "Docker",
      "Docker Compose",
      "Swagger / OpenAPI",
    ],
  },
];

export const contactChannels: ContactChannel[] = [
  {
    id: "email",
    label: "Email",
    handle: "mananti4444@gmail.com",
    href: "mailto:mananti4444@gmail.com",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "@Ibem-ux",
    href: "https://github.com/Ibem-ux",
  },
];
