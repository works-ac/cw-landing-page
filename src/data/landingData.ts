export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  accentColor: "navy" | "saffron" | "green";
  highlights: string[];
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  liveUrl?: string;
  accentColor: "navy" | "saffron" | "green";
  metrics: { label: string; value: string }[];
  features: string[];
  techStack: string[];
  codeLink?: string;
}

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
];

export const heroStats: StatItem[] = [
  { value: "5+", label: "Projects Delivered" },
  { value: "99.9%", label: "Uptime Focus" },
  { value: "100%", label: "VAPT Audit Pass" },
];

export const services: ServiceItem[] = [
  {
    id: "web-engineering",
    title: "Full-Stack Web Apps",
    description:
      "Fast, accessible, and scalable React, TypeScript, and Node.js applications engineered for modern businesses.",
    tag: "Engineering",
    accentColor: "navy",
    highlights: [
      "React & TypeScript",
      "REST & GraphQL APIs",
      "Performance Optimization",
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & Architecture",
    description:
      "Resilient cloud infrastructure, CI/CD pipelines, and hardened deployments engineered to pass VAPT security audits.",
    tag: "Infrastructure",
    accentColor: "saffron",
    highlights: [
      "Docker & Containers",
      "CI/CD Automation",
      "VAPT Audit-Ready Security",
    ],
  },
  {
    id: "coding-mentorship",
    title: "Coding Cohorts & Training",
    description:
      "Hands-on project-based learning programs designed to turn aspiring coders into production-ready engineers.",
    tag: "Education",
    accentColor: "green",
    highlights: [
      "Live Code Reviews",
      "Real-World Projects",
      "Interview Preparation",
    ],
  },
  {
    id: "ui-systems",
    title: "Product UI & Design Systems",
    description:
      "Consistent, responsive user interfaces crafted with Material UI and reusable component libraries.",
    tag: "Design Systems",
    accentColor: "navy",
    highlights: ["MUI Component Kits", "Mobile-First Layouts", "Accessible UX"],
  },
];

export const techStack: string[] = [
  "React 19",
  "TypeScript",
  "Material UI",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Docker",
  "AWS",
  "Next.js",
  "Nest.js",
  "Springboot",
  "MongoDB",
  "JavaScript",
  "TailwindCSS",
  "HTML5",
];

export const whyChooseUs: string[] = [
  "Security-first engineering—our code is written to pass VAPT audits and OWASP checks.",
  "Clean, maintainable codebases backed by modern TypeScript and automated checks.",
  "Transparent weekly milestones with live staging previews from day one.",
  "Built in India with global engineering standards and practical mentorship.",
  "Dedicated post-launch support, documentation, and performance tuning.",
];

export const projects: ProjectItem[] = [
  {
    id: "job-notifier",
    title: "Job Notifier",
    category: "Job Portal",
    description:
      "A web-based job portal where users can log into their accounts, discover verified opportunities across Government, Private, and Freelance sectors, and apply seamlessly.",
    liveUrl: "https://thejobnotifier.in",
    accentColor: "saffron",
    metrics: [
      { value: "300+", label: "Social Media Followers" },
      { value: "20+", label: "Daily Active Users" },
    ],
    features: [
      "Government, Private & Freelance job listings",
      "Account login & personalized job applications",
      "Fast search & category-based job discovery",
      "Support for job application tracking",
      "Customizable notice section",
    ],
    techStack: [
      "React.js",
      "Material UI",
      "Axios",
      "Redux Toolkit",
      "Java 17",
      "Springboot",
      "Nest.js",
      "PostgreSQL",
      "PgBouncer",
      "Springboot API Gateway",
      "Redis",
      "JavaScript",
      "TypeScript",
      "Docker",
      "Nginx",
      "Microservice Architecture",
      "API Gateway",
    ],
    codeLink: "https://github.com/works-ac/jnotifier-frontend",
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    category: "Personal Finance",
    description:
      "A web-based personal expense management application where users can create an account and keep an accurate record of every single penny spent.",
    liveUrl: "https://expense-tracker.codingworks.in",
    accentColor: "green",
    metrics: [
      { value: "100%", label: "Account-Synced Logs" },
      { value: "₹0.01", label: "Precision Tracking" },
    ],
    features: [
      "Secure user account registration & login",
      "Support multi-factor authentication",
      "Track every single expense & transaction",
      "Clear financial visibility across categories",
      "Debts management",
      "Detailed financial reports",
    ],
    techStack: [
      "React.js",
      "Axios",
      "Redux Toolkit",
      "Material UI",
      "Apache E-Charts",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "PgBouncer",
      "API Gateway",
      "Redis",
      "JavaScript",
      "TypeScript",
      "Docker",
      "Nginx",
      "Nest.js",
      "Backend for Frontend (BFF) Architecture",
      "Microservice Architecture",
    ],
    codeLink: "https://github.com/sahityagaurav4210/cw-expense-manager",
  },
  {
    id: "conversation",
    title: "Conversation",
    category: "Real-Time Chat",
    description:
      "An encrypted, real-time messaging and file-sharing platform built for internal local networks where popular chat applications like WhatsApp and Google Chat are restricted.",
    accentColor: "navy",
    metrics: [
      { value: "10+", label: "Active Network Users" },
      { value: "AES", label: "End-to-End Encrypted" },
    ],
    features: [
      "AES encrypted 1-on-1 messaging & secure file sharing",
      "Real-time Socket.IO chat with typing & read receipts",
      "Visual & Audio CAPTCHA with account lockout protection",
      "Singleton WebSocket architecture per authenticated user",
      "Code snippet & URL sharing modals with language support",
      "Admin dashboard for user control & system masters",
    ],
    techStack: [
      "React.js",
      "Vite",
      "Material UI",
      "material-react-table",
      "Socket.IO",
      "Axios",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Sequelize ORM",
      "JWT",
      "Multer",
      "Winston",
      "Docker",
      "Nginx",
    ],
    codeLink: "https://github.com/sahityagaurav4210/cw-conversation",
  },
];
