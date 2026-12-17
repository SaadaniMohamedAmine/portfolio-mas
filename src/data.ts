// ── Utils ─────────────────────────────────────────────────────────────────────
export const toSlug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// ── Types ────────────────────────────────────────────────────────────────────

export interface Stat {
  value: string;
  label: string;
}
export interface HeroData {
  greeting: string;
  name: string[];
  title: string;
  summary: string;
  stats: Stat[];
}

export interface DetailItem {
  icon: string;
  label: string;
  value: string;
  href: string | null;
}
export interface Language {
  name: string;
  level: string;
  highlight: boolean;
}
export interface AboutData {
  paragraphs: string[];
  details: DetailItem[];
  languages: Language[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface Capability {
  capability: string;
  what: string;
}

export interface GalleryImage {
  src: string;
  caption: string;
}
export interface ProjectDetails {
  longDescription: string;
  highlights: string[];
  status: "Live" | "In Progress" | "Completed";
  version?: string;
  github?: string;
  live?: string;
  videoEmbed?: string;
  playground?: string;
  docs?: string;
  statusPage?: string;
  capabilities?: Capability[];
  gallery?: GalleryImage[];
}

export interface ProjectItem {
  icon: string;
  title: string;
  description: string;
  metrics: string[];
  stack: string[];
  category: string;
  logoImage?: string;
  published?: boolean;
  details: ProjectDetails;
}

export interface PoweredByItem {
  icon: string;
  label: string;
}
export interface ProjectCategory {
  id: string;
  iconName: string;
  label: string;
  description: string;
  poweredBy: PoweredByItem[];
}

export interface SkillCategory {
  icon: string;
  category: string;
  items: string[];
}

export interface ContactData {
  email: string;
  linkedin: string;
  github: string;
  location: string;
}

export interface FooterData {
  text: string;
  subtext: string;
}

// ── Data ─────────────────────────────────────────────────────────────────────

export const nav: string[] = [
  "About",
  "Experience",
  "Projects",
  "Skills",
  "Chat",
  "Contact",
];

export const hero: HeroData = {
  greeting: "👋 Welcome to my portfolio",
  name: ["Mohamed Amine", "Saadani"],
  title:
    "Senior Front-End Engineer & Product Tech Manager · AI-Driven Web & Product Workflows",
  summary:
    "Building high-performance React & Next.js applications, shipping MVPs 30% faster through Agile product leadership, and integrating production AI workflows (Vercel AI SDK, LLM APIs & multi-agent automation) to turn complex product visions into reliable digital experiences.",
  stats: [
    { value: "4+", label: "Years Experience" },
    { value: "30%", label: "Core Web Vitals Improved" },
    { value: "8", label: "AI Products Shipped" },
  ],
};

export const about: AboutData = {
  paragraphs: [
    "I'm a Senior Front-End Developer and Product Tech Manager with 4 years of experience building high-performance web applications using modern JavaScript frameworks — primarily React.js and Next.js.",
    "My edge is bridging product strategy, front-end engineering, and applied AI—shipping AI-powered features and multi-agent workflows (n8n, Notion, LLM APIs) alongside clean React/Next.js interfaces to accelerate delivery and product discovery.",
    "I've worked across fast-paced startups... par : From full-stack platforms and real-time dashboards to AI code review tools and automated product workflows, I focus on measurable impact, maintainable architecture, and clear execution.",
  ],
  details: [
    { icon: "📍", label: "Location", value: "Tunis, Tunisia", href: null },
    {
      icon: "🎓",
      label: "Education",
      value: "Bachelor of Electronics · ISSAT Sousse\nFull Stack JS · GoMyCode",
      href: null,
    },
    {
      icon: "💼",
      label: "Latest Role",
      value: "Product Tech Manager @ WayConnect",
      href: null,
    },
    {
      icon: "✉️",
      label: "Email",
      value: "mohamedaminesaadani79@gmail.com",
      href: "mailto:mohamedaminesaadani79@gmail.com",
    },
    {
      icon: "🔗",
      label: "LinkedIn",
      value: "linkedin.com/in/mohamed-amine-saadani",
      href: "https://www.linkedin.com/in/mohamed-amine-saadani/",
    },
    {
      icon: "💻",
      label: "GitHub",
      value: "github.com/SaadaniMohamedAmine",
      href: "https://github.com/SaadaniMohamedAmine",
    },
  ],
  languages: [
    { name: "Arabic", level: "Native", highlight: true },
    { name: "French", level: "Fluent", highlight: true },
    { name: "English", level: "Fluent", highlight: true },
    { name: "German", level: "Basic", highlight: false },
  ],
};

export const experience: ExperienceItem[] = [
  {
    role: "Product Tech Manager",
    company: "WayConnect",
    location: "Sousse, Tunisia",
    period: "Oct 2023 – Dec 2025",
    bullets: [
      "Defined and executed Agile-driven product strategy across customer service, web dev, QA & UI/UX teams.",
      "Led product vision, roadmap planning and stakeholder alignment — translating business goals into actionable dev tasks.",
      "Facilitated Sprint Planning, Stand-ups and Retrospectives, accelerating cross-team feature delivery.",
      "Integrated AI-assisted workflows and structured product specs to accelerate discovery, sprint planning, and cross-functional execution.",
    ],
  },
  {
    role: "Senior Front-End Developer",
    company: "WayConnect",
    location: "Sousse, Tunisia",
    period: "Mar 2022 – Sep 2023",
    bullets: [
      "Built scalable, high-performance front-end game applications with React.js, TypeScript.",
      "Implemented modern UI/UX with Tailwind CSS and Material UI — consistent across all devices.",
      "Improved Core Web Vitals by 30% via lazy loading, code splitting and performance best practices.",
    ],
  },
  {
    role: "Full Stack JS Developer",
    company: "Pixelium",
    location: "Tunis, Tunisia",
    period: "Aug 2021 – Dec 2021",
    bullets: [
      "Built a job-worker matching platform for 5,000+ daily users using Meteor.js (React), Node.js, MongoDB.",
      "Developed React employer dashboard — reduced average hiring time by 65%.",
      "Engineered geolocation job search with MongoDB $geoNear, increasing worker engagement by 30%.",
      "Cut server response time by 50% through optimized Meteor publications and MongoDB queries.",
    ],
  },
  {
    role: "Full Stack JS Developer",
    company: "GoMyCode",
    location: "Tunis, Tunisia",
    period: "Aug 2020 – Dec 2020",
    bullets: [
      "Built a MERN-stack e-learning platform for 3,000+ students with 95% uptime.",
      "Reduced page load time by 40% with code-splitting and lazy loading in React.",
      "Designed RESTful APIs handling 50+ concurrent requests/sec for video streaming and quizzes.",
    ],
  },
  {
    role: "Senior Technician in Electronics",
    company: "PSZ-SARL Tunisia",
    location: "Monastir, Tunisia",
    period: "Aug 2020 – Dec 2020",
    bullets: [
      "Led preventive maintenance initiatives for electronic systems and equipment.",
      "Performed correlative interventions to maintain smooth operations and minimize system failures.",
      "Optimized electrical test modules, enhancing testing efficiency and accuracy.",
    ],
  },
];

export const projectCategories: ProjectCategory[] = [
  {
    id: "ai",
    iconName: "Bot",
    label: "AI-Powered",
    description:
      "Intelligent applications integrating LLMs, natural language processing and data pipelines — from code analysis to content generation to meeting transcription.",
    poweredBy: [
      { icon: "Brain", label: "LLM" },
      { icon: "Sparkles", label: "Gemini" },
      { icon: "MessageSquare", label: "NLP" },
      { icon: "Cpu", label: "AI API" },
    ],
  },
  {
    id: "frontend",
    iconName: "Zap",
    label: "Frontend Showcases",
    description:
      "High-performance UI experiences — design systems, interactive data visualizations, browser games and CSS animation libraries — all optimized for Core Web Vitals.",
    poweredBy: [
      { icon: "Layers", label: "React" },
      { icon: "Gauge", label: "Vite" },
      { icon: "Palette", label: "CSS3" },
      { icon: "BarChart2", label: "Charts" },
    ],
  },
  {
    id: "saas",
    iconName: "LayoutDashboard",
    label: "SaaS & Dashboards",
    description:
      "Full-featured SaaS platforms and analytics dashboards: CRM, e-learning, HR, e-commerce and marketing — built for scalability and conversion.",
    poweredBy: [
      { icon: "Database", label: "MongoDB" },
      { icon: "CreditCard", label: "Stripe" },
      { icon: "Users", label: "Auth" },
      { icon: "TrendingUp", label: "Analytics" },
    ],
  },
  {
    id: "realtime",
    iconName: "Radio",
    label: "Real-Time",
    description:
      "High-availability real-time applications — geolocated matching, multi-user collaboration, live price tracking — powered by WebSockets and Meteor.",
    poweredBy: [
      { icon: "Wifi", label: "WebSocket" },
      { icon: "MapPin", label: "Geo" },
      { icon: "Clock", label: "Live" },
      { icon: "Globe", label: "Meteor" },
    ],
  },
  {
    id: "devtools",
    iconName: "Wrench",
    label: "Developer Tools",
    description:
      "Tools built for developers: CLI scaffolding, mock API servers and snippet managers — to speed up workflow and standardize practices.",
    poweredBy: [
      { icon: "Terminal", label: "CLI" },
      { icon: "GitBranch", label: "Git" },
      { icon: "Package", label: "npm" },
      { icon: "Code2", label: "Node" },
    ],
  },
  {
    id: "product",
    iconName: "Package",
    label: "Product-Led",
    description:
      "Projects with measurable product impact — Agile strategy, SaaS billing, offline-first PWAs and onboarding funnels optimized for trial-to-paid conversion.",
    poweredBy: [
      { icon: "Target", label: "Agile" },
      { icon: "Smartphone", label: "PWA" },
      { icon: "Layers", label: "SaaS" },
      { icon: "Rocket", label: "MVP" },
    ],
  },
];

export const projects: ProjectItem[] = [
  // ── AI-POWERED ─────────────────────────────────────────────────────────────
  {
    icon: "Code2",
    title: "PulseAI",
    description:
      "Full-stack SaaS platform that puts a senior-level AI reviewer inside every pull request — dual-AI engine, one-click auto-fix, and a full production SaaS shell.",
    metrics: [
      "Dual-AI Engine",
      "41 API Routes",
      "4-Tier Billing",
      "Open REST API",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "Groq Llama 3.3",
      "Gemini 2.0",
      "Stripe",
      "Prisma",
      "Neon Postgres",
      "Upstash Redis",
      "NextAuth v5",
      "Tailwind v4",
      "Vitest",
      "Playwright",
    ],
    category: "ai",
    logoImage: "/ai-code-reviewer.svg",
    published: true,
    details: {
      longDescription:
        "PulseAI is an AI-Powered Code Review & Auto-Fix Platform built as a full production SaaS — not a portfolio prototype. It analyzes source code from a GitHub repository, an uploaded file, or a pasted snippet using two large language models in tandem (Groq Llama 3.3 70B and Google Gemini 2.0 Flash). It detects security, performance, correctness, and style issues, scores the codebase, and generates one-click fixes with confidence ratings — all wrapped in a commercial-grade SaaS shell: authentication, billing, team management, and observability.",
      highlights: [
        "Dual-AI reasoning — Groq Llama 3.3 70B primary with Gemini 2.0 Flash automatic fallback for resilience",
        "One-click AI auto-fix with before/after diff viewer and per-fix model confidence score",
        "Three input modes — GitHub URL, file upload, or direct paste — unified in one analysis pipeline",
        "In-context AI chat for conversational follow-up on any finding",
        "4-tier Stripe billing (Free · Pro · Team · Enterprise) with team seats and org roles",
        "Public REST API v1, CLI tool, GitHub Action, and embeddable README score badges",
        "Full CI/CD pipeline — lint, typecheck, Vitest unit + Playwright E2E on every push",
        "Sentry error monitoring, Vercel Analytics, UptimeRobot health polling, Upstash rate-limiting",
      ],
      status: "Live",
      live: "https://ai-code-reviewer-seven-sigma.vercel.app",
      github: "https://github.com/SaadaniMohamedAmine/ai-code-reviewer",
      playground: "https://ai-code-reviewer-seven-sigma.vercel.app/playground",
      docs: "https://ai-code-reviewer-seven-sigma.vercel.app/docs",
      statusPage: "https://ai-code-reviewer-seven-sigma.vercel.app/status",
      videoEmbed:
        "https://drive.google.com/file/d/1_kuJHVjvROlqgNzZubeIKg34Or9UXtXT/preview",
      capabilities: [
        {
          capability: "Multi-source analysis",
          what: "Analyze code via GitHub URL, file upload, or direct paste — three entry points, one pipeline.",
        },
        {
          capability: "AI Auto-Fix",
          what: "One-click remediation with a before/after diff viewer and a model confidence score per fix.",
        },
        {
          capability: "Dual-AI Reasoning",
          what: "Groq Llama 3.3 70B as primary engine with Google Gemini 2.0 Flash as automatic fallback.",
        },
        {
          capability: "In-context AI Chat",
          what: "Conversational follow-up on any analysis — ask the model to explain or extend a finding.",
        },
        {
          capability: "Developer Intelligence",
          what: "Analytics dashboard with score trends, issue distribution, and exportable PDF reports.",
        },
        {
          capability: "Public Playground",
          what: "No-signup code analysis for prospects, with usage-based conversion prompts.",
        },
        {
          capability: "Team Workspace",
          what: "Org roles, shared history, team-level analytics, and member invitations.",
        },
        {
          capability: "Integration Layer",
          what: "Native hooks for Jira and Linear to push findings directly into existing workflows.",
        },
        {
          capability: "Open Ecosystem",
          what: "Public REST API (v1), a CLI tool, a GitHub Action, and embeddable README score badges.",
        },
        {
          capability: "White-label Branding",
          what: "Custom logo and color theming for agencies and enterprise resale.",
        },
      ],
      gallery: [
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-2026-06-20-14_18_37.png",
          caption: "Landing Page",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-login-2026-06-20-14_18_59.png",
          caption: "Login",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-register-2026-06-20-14_19_15.png",
          caption: "Register",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-2026-06-20-14_19_32.png",
          caption: "Dashboard",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-repositories-2026-06-20-14_19_50.png",
          caption: "Repositories",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-history-2026-06-20-14_20_02.png",
          caption: "History",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-pull-requests-2026-06-20-14_20_12.png",
          caption: "Pull Requests",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-analytics-2026-06-20-14_20_24.png",
          caption: "Analytics",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-integrations-2026-06-20-14_20_33.png",
          caption: "Integrations",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-team-2026-06-20-14_20_41.png",
          caption: "Team",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-settings-2026-06-20-14_20_53.png",
          caption: "Settings",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-settings-2026-06-20-14_21_01.png",
          caption: "Settings — Theme",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-settings-2026-06-20-14_21_14.png",
          caption: "Settings — API",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-settings-2026-06-20-14_21_24.png",
          caption: "Settings — Billing",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-support-2026-06-20-14_21_33.png",
          caption: "Support",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-documentation-2026-06-20-14_21_42.png",
          caption: "Documentation",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-analyze-2026-06-20-14_22_21.png",
          caption: "Code Analyzer",
        },
        {
          src: "/projects/pulse-ai/screencapture-ai-code-reviewer-seven-sigma-vercel-app-dashboard-analysis-cmqgpgmfl001a1kw368gom0no-2026-06-20-14_22_46.png",
          caption: "Analysis Result",
        },
      ],
    },
  },
  {
    icon: "PenLine",
    title: "Verbio AI",
    description:
      "AI-powered writing assistant that transforms ideas into polished documents — with streaming generation, a token economy, and multi-language support out of the box.",
    metrics: [
      "SSE Streaming",
      "Stripe Billing",
      "FR / EN i18n",
      "Credit Ledger",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Stripe",
      "next-intl",
      "Vercel",
    ],
    category: "ai",
    logoImage: "/verbio-ai.svg",
    published: true,
    details: {
      longDescription:
        "Verbio AI is an AI-powered writing SaaS built as a full production application — not a portfolio prototype. It lets users generate, edit, and export professional documents through a real-time streaming editor. The platform combines a credit-based token economy, three subscription tiers (Starter, Pro, Agency), and full Stripe billing with webhook handling. The interface supports French and English seamlessly via cookie-based i18n with no URL changes. Every feature — from the collapsible AI drawer to the billing dashboard — is production-grade and deployed on Vercel.",
      highlights: [
        "Real-time SSE streaming — no loading spinners, words flow as the model generates",
        "Append-only CreditLedger for auditable token consumption history",
        "Stripe race-condition fix via polling endpoint /billing/status (2s interval)",
        "Cookie-based i18n with localePrefix: 'never' — zero URL disruption on language switch",
        "Monthly word allowance auto-reset on invoice.paid webhook",
        "Full Vercel deployment with environment-gated Stripe webhooks",
        "TypeScript strict mode throughout — zero any in production code",
        "Dark premium UI with Playfair Display headings and violet accent system (#7C3AED)",
        "Google Docs sidebar extension — generate and insert AI text without leaving the document",
      ],
      status: "Live",
      live: "https://verbio-ai.vercel.app/",
      github: "https://github.com/SaadaniMohamedAmine/verbio-ai",
      videoEmbed:
        "https://drive.google.com/file/d/1qGurlzlgYGf75uTqV8-dZKoZlfsB2o3X/preview",
      capabilities: [
        {
          capability: "AI Streaming Generation",
          what: "Real-time SSE streaming from LLM — words appear as they're generated, no waiting for full response.",
        },
        {
          capability: "Credit / Token System",
          what: "Append-only CreditLedger tracks consumption per generation; monthly reset tied to billing cycle.",
        },
        {
          capability: "3-Tier Subscription",
          what: "Starter / Pro / Agency plans with word allowances (10K / 100K / unlimited) via Stripe Checkout.",
        },
        {
          capability: "Stripe Webhook Engine",
          what: "Handles subscription.updated, invoice.paid, checkout.session.completed with race-condition protection.",
        },
        {
          capability: "Collapsible AI Drawer",
          what: "380px slide-in panel in the editor — keeps writing surface clean while AI is always one click away.",
        },
        {
          capability: "FR / EN i18n",
          what: "Cookie-based language switching (no URL changes), full translations across dashboard + homepage.",
        },
        {
          capability: "SEO & Open Graph",
          what: "Dynamic OG images, meta titles, structured sitemap — optimized for sharing and indexing.",
        },
        {
          capability: "Document Editor",
          what: "Full AppShell layout with persistent navbar, consistent padding, and responsive design.",
        },
        {
          capability: "Google Docs Extension",
          what: "Native Google Docs sidebar add-on — generate, preview, and insert AI text directly into the document, with generation history and a Ctrl+Enter shortcut.",
        },
      ],
      gallery: [
        {
          src: "/projects/verbio-ai/landing-en.png",
          caption: "Landing Page (EN)",
        },
        {
          src: "/projects/verbio-ai/landing-fr.png",
          caption: "Landing Page (FR)",
        },
        { src: "/projects/verbio-ai/login-en.png", caption: "Login (EN)" },
        {
          src: "/projects/verbio-ai/login-en-alt.png",
          caption: "Login (EN) — Alternate",
        },
        { src: "/projects/verbio-ai/login-fr.png", caption: "Login (FR)" },
        { src: "/projects/verbio-ai/pricing-en.png", caption: "Pricing (EN)" },
        { src: "/projects/verbio-ai/pricing-fr.png", caption: "Pricing (FR)" },
        {
          src: "/projects/verbio-ai/privacy-policy.png",
          caption: "Privacy Policy",
        },
        { src: "/projects/verbio-ai/terms.png", caption: "Terms of Use" },
        {
          src: "/projects/verbio-ai/workspaces.png",
          caption: "Workspaces Dashboard",
        },
        {
          src: "/projects/verbio-ai/onboarding-create-workspace.jpg",
          caption: "Onboarding — Create Workspace",
        },
        {
          src: "/projects/verbio-ai/onboarding-tour-1.jpg",
          caption: "Onboarding Tour — Step 1",
        },
        {
          src: "/projects/verbio-ai/onboarding-tour-2.jpg",
          caption: "Onboarding Tour — Step 2",
        },
        {
          src: "/projects/verbio-ai/onboarding-tour-3.jpg",
          caption: "Onboarding Tour — Step 3",
        },
        {
          src: "/projects/verbio-ai/onboarding-tour-4.jpg",
          caption: "Onboarding Tour — Step 4",
        },
        {
          src: "/projects/verbio-ai/editor-prompt.jpg",
          caption: "Document Editor — Prompt Mode",
        },
        {
          src: "/projects/verbio-ai/editor-generated.jpg",
          caption: "Document Editor — Generated Result",
        },
        {
          src: "/projects/verbio-ai/editor-templates.jpg",
          caption: "Document Editor — Template Library",
        },
        {
          src: "/projects/verbio-ai/editor-i18n.jpg",
          caption: "Document Editor — Language Switch",
        },
        {
          src: "/projects/verbio-ai/editor-saving.png",
          caption: "Document Editor — Saving",
        },
        {
          src: "/projects/verbio-ai/editor-landing-template.png",
          caption: "Document Editor — Landing Page Template",
        },
        {
          src: "/projects/verbio-ai/share-document-modal.jpg",
          caption: "Share Document — Modal",
        },
        {
          src: "/projects/verbio-ai/share-document.jpg",
          caption: "Share Document — Link Generated",
        },
        {
          src: "/projects/verbio-ai/demo-mode-workspaces.jpg",
          caption: "Demo Mode — Workspaces (FR)",
        },
        {
          src: "/projects/verbio-ai/demo-mode-workspaces-en.png",
          caption: "Demo Mode — Workspaces (EN)",
        },
        {
          src: "/projects/verbio-ai/demo-mode-projects.png",
          caption: "Demo Mode — Projects",
        },
        {
          src: "/projects/verbio-ai/demo-mode-documents.png",
          caption: "Demo Mode — Documents",
        },
        {
          src: "/projects/verbio-ai/demo-mode-generated-ad.png",
          caption: "Demo Mode — Generated Ad Copy",
        },
        { src: "/projects/verbio-ai/analytics.png", caption: "Analytics" },
        {
          src: "/projects/verbio-ai/billing-starter.png",
          caption: "Billing — Starter Plan",
        },
        {
          src: "/projects/verbio-ai/billing-upgrade.png",
          caption: "Billing — Plan Upgrade",
        },
        {
          src: "/projects/verbio-ai/marketplace.png",
          caption: "Template Marketplace",
        },
        { src: "/projects/verbio-ai/projects.png", caption: "Projects" },
        {
          src: "/projects/verbio-ai/command-palette.png",
          caption: "Command Palette",
        },
        {
          src: "/projects/verbio-ai/command-palette-search.png",
          caption: "Command Palette — Search",
        },
        {
          src: "/projects/verbio-ai/project-documents.png",
          caption: "Project Documents",
        },
        {
          src: "/projects/verbio-ai/integrations-wordpress.png",
          caption: "Integrations — WordPress",
        },
        {
          src: "/projects/verbio-ai/integrations.png",
          caption: "Integrations — Ayrshare",
        },
        {
          src: "/projects/verbio-ai/integrations-buffer.png",
          caption: "Integrations — Buffer",
        },
        {
          src: "/projects/verbio-ai/stripe-checkout.png",
          caption: "Stripe Checkout",
        },
        {
          src: "/projects/verbio-ai/stripe-billing-portal.png",
          caption: "Stripe Billing Portal",
        },
        {
          src: "/projects/verbio-ai/mobile-landing.png",
          caption: "Mobile — Landing Page",
        },
        {
          src: "/projects/verbio-ai/mobile-editor.png",
          caption: "Mobile — Document Editor",
        },
        { src: "/projects/verbio-ai/pdf-export.png", caption: "PDF Export" },
        {
          src: "/projects/verbio-ai/google-docs-extension.jpg",
          caption: "Google Docs Extension",
        },
      ],
    },
  },
  {
    icon: "KanbanSquare",
    title: "Axiom",
    description:
      "Enterprise Kanban platform built as a full-production SaaS application — real-time collaboration, AI-powered task intelligence, sprint analytics, and a complete multi-tenant billing shell deployed on Vercel.",
    metrics: [
      "Realtime Collab",
      "Dual-AI Engine",
      "Sprint Analytics",
      "PWA-Ready",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Pusher Channels",
      "Groq",
      "Gemini",
      "Prisma 7",
      "Neon PostgreSQL",
      "Stripe",
      "Better Auth",
      "Framer Motion v12",
      "next-intl",
      "Resend",
      "Vercel",
      "Sentry",
    ],
    category: "ai",
    logoImage: "/axiom-icon.png",
    published: true,
    details: {
      longDescription:
        'Axiom is an enterprise-grade project management platform engineered as a production SaaS — a portfolio cornerstone that demonstrates senior full-stack architecture at scale. The platform combines a WebSocket-powered Kanban engine with "Axiom Intelligence" (Groq primary / Gemini fallback), a complete sprint lifecycle manager with velocity analytics, and a battle-tested multi-tenant shell featuring role-based access control, Stripe billing with hard plan enforcement, a webhooks & public REST API, immutable audit logging, PWA installability, and full FR/EN internationalization — from database schema to UI copy.',
      highlights: [
        "Real-time first — any task move, status change, or board update propagates instantly to all connected clients via Pusher Channels",
        "Dual-AI fallback architecture — Groq as primary LLM, Gemini as automatic failover, with per-workspace daily quota enforcement based on plan",
        "Production-grade multi-tenancy — full workspace isolation, RBAC on every server action, audit trail written on every state-changing operation",
        "Complete Stripe integration — Checkout Sessions, Customer Portal, webhook handler with subscription sync, and client-side upgrade gates",
        "Framer Motion throughout — centralized MOTION token system drives every animation: modals, kanban drags, sidebar collapse, onboarding tour",
        "Type-safe full-stack — Next.js 16 App Router, Prisma 7, TypeScript strict mode, Zod validation on every server action input",
        "PWA-ready — passes Lighthouse PWA audit, installable on desktop and mobile, offline fallback page",
        "Observability built-in — Sentry error monitoring, @vercel/analytics + Speed Insights, structured audit logs in PostgreSQL",
      ],
      status: "Live",
      live: "https://axiom-kanban-board.vercel.app/",
      github: "https://github.com/SaadaniMohamedAmine/axiom-kanban-board",
      videoEmbed:
        "https://drive.google.com/file/d/1jS0ooxhvekF5n7s31TcZ0puQPONd1vz7/preview",
      capabilities: [
        {
          capability: "Realtime Kanban Engine",
          what: "Pusher Channels WebSocket — zero-latency drag-and-drop, live task updates across all connected clients simultaneously.",
        },
        {
          capability: "Axiom Intelligence",
          what: "Dual-AI engine with Groq primary and Gemini fallback — AI task descriptions, priority suggestions, sprint insights, plan-gated with daily quota.",
        },
        {
          capability: "Sprint Management",
          what: "Full sprint lifecycle (create → start → close) with velocity tracking, burndown data, and an analytics dashboard per board.",
        },
        {
          capability: "Multi-Workspace Architecture",
          what: "True multi-tenant — workspace isolation, role-based access (Owner / Admin / Member / Viewer), workspace switching from sidebar.",
        },
        {
          capability: "Stripe Billing & Plan Gates",
          what: "3-tier system (Free / Pro / Team) — Stripe Checkout + Customer Portal + webhook sync + hard client-side upgrade modals on limit hits.",
        },
        {
          capability: "Webhooks & Public API",
          what: "REST API with API key auth (HMAC-SHA256 signed), webhook dispatch on task events, developer portal with public docs.",
        },
        {
          capability: "Audit Log",
          what: "Immutable event log — 20 action types, actor + target tracking, filter by action/date/actor, CSV export, retention based on plan.",
        },
        {
          capability: "PWA & Offline",
          what: "Installable as native app via @ducanh2912/next-pwa — offline fallback page, service worker asset caching.",
        },
        {
          capability: "FR / EN i18n",
          what: "Full internationalization with next-intl — all UI strings translated, locale preference persisted per user in database.",
        },
        {
          capability: "Motion Design System",
          what: "Framer Motion v12 with centralized motion tokens — every modal, transition, and drag interaction is orchestrated.",
        },
      ],
      gallery: [
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-2026-07-20-12_53_31.png",
          caption: "Landing Page",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-login-2026-07-20-12_53_42.png",
          caption: "Login",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-sign-up-2026-07-20-12_53_51.png",
          caption: "Sign Up",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-dashboard-2026-07-20-14_41_33.png",
          caption: "Dashboard — Overview",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-pricing-2026-07-20-12_54_04.png",
          caption: "Pricing",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-changelog-2026-07-20-12_54_12.png",
          caption: "Changelog",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-roadmap-2026-07-20-12_54_20.png",
          caption: "Public Roadmap",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-terms-2026-07-20-12_54_30.png",
          caption: "Terms of Service",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-privacy-2026-07-20-12_54_40.png",
          caption: "Privacy Policy",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-workspaces-2026-07-20-14_12_42.png",
          caption: "Workspaces — Multi-Tenant Overview",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-workspaces-new-2026-07-20-13_01_04.png",
          caption: "Create Workspace",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-workspaces-new-2026-07-20-13_45_06.png",
          caption: "Workspace Limit — Upgrade Gate",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-meridian-labs-2026-07-20-13_32_22.png",
          caption: "Workspace Overview — Empty State",
        },
        {
          src: "/projects/axiom-ai/workspace-overview-empty-alt.jpg",
          caption: "Workspace Overview — Empty State (Alt)",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-meridian-labs-2026-07-20-13_38_01.png",
          caption: "Workspace Overview — 2 Boards",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-meridian-labs-2026-07-20-14_12_55.png",
          caption: "Workspace Overview — 3 Boards, Pro Plan",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-meridian-labs-boards-cmrt5g6mv000en4w39bt64ib8-2026-07-20-13_45_21.png",
          caption: "Kanban Board — Product Roadmap",
        },
        {
          src: "/projects/axiom-ai/kanban-board-product-roadmap-alt.jpg",
          caption: "Kanban Board — Product Roadmap (Alt)",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-meridian-labs-boards-cmrt5g6mv000en4w39bt64ib8-2026-07-20-13_45_37.png",
          caption: "Create Task",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-meridian-labs-boards-cmrt5g6mv000en4w39bt64ib8-2026-07-20-13_45_56.png",
          caption: "Task Detail — Axiom Intelligence",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-meridian-labs-boards-cmrt5g6mv000en4w39bt64ib8-2026-07-20-13_46_37.png",
          caption: "Axiom Search — Command Palette",
        },
        {
          src: "/projects/axiom-ai/command-palette-alt.jpg",
          caption: "Axiom Search — Command Palette (Alt)",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-meridian-labs-boards-cmrt5g6mv000en4w39bt64ib8-analytics-2026-07-20-13_53_08.png",
          caption: "Sprint Analytics — Product Roadmap",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-meridian-labs-boards-cmrt5g7dg000jn4w3p2szpu9p-2026-07-20-14_13_10.png",
          caption: "Scrum Board — Engineering Sprint",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-solace-analytics-boards-cmrt6nuez000wjww3xuregfgs-2026-07-20-14_14_14.png",
          caption: "Kanban Board — Core Platform (Solace Analytics)",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-solace-analytics-boards-cmrt6nuez000wjww3xuregfgs-analytics-2026-07-20-14_15_16.png",
          caption: "Sprint Analytics — Core Platform",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-meridian-labs-team-2026-07-20-13_38_13.png",
          caption: "Team Members & Roles",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-meridian-labs-settings-2026-07-20-13_39_33.png",
          caption: "Workspace Settings",
        },
        {
          src: "/projects/axiom-ai/settings-developers-alt.jpg",
          caption: "Workspace Settings — Developers",
        },
        {
          src: "/projects/axiom-ai/settings-developers-alt-2.jpg",
          caption: "Workspace Settings — Developers (Alt)",
        },
        {
          src: "/projects/axiom-ai/developer-api-keys-webhooks.jpg",
          caption: "Developer API Keys & Webhooks",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-meridian-labs-audit-log-2026-07-20-13_42_57.png",
          caption: "Audit Log",
        },
        {
          src: "/projects/axiom-ai/audit-log-export.jpg",
          caption: "Audit Log Export",
        },
        {
          src: "/projects/axiom-ai/audit-log-csv-export.jpg",
          caption: "Audit Log CSV Export",
        },
        {
          src: "/projects/axiom-ai/screencapture-axiom-kanban-board-vercel-app-meridian-labs-settings-billing-2026-07-20-13_53_47.png",
          caption: "Billing & Subscription — Free Plan",
        },
        {
          src: "/projects/axiom-ai/billing-pro-plan.jpg",
          caption: "Billing & Subscription — Pro Plan",
        },
        {
          src: "/projects/axiom-ai/webhook-delivery-testing.jpg",
          caption: "Webhook Delivery Testing",
        },
        {
          src: "/projects/axiom-ai/screencapture-checkout-stripe-c-pay-cs-test-a1bB1GwLi5Ot6ZLiGZNOfshty9y6gJmuDDRc8c7hQhY0Bcg7PU5px6fq8z-2026-07-20-14_02_48.png",
          caption: "Stripe Checkout",
        },
        {
          src: "/projects/axiom-ai/screencapture-file-C-Users-MSI-Downloads-Invoice-MLJNI4I1-0001-pdf-2026-07-20-14_03_59.png",
          caption: "Invoice PDF",
        },
        {
          src: "/projects/axiom-ai/invoice-pdf-alt.jpg",
          caption: "Invoice PDF (Alt)",
        },
        {
          src: "/projects/axiom-ai/axiom-loader.jpg",
          caption: "Branded Loading Screen",
        },
      ],
    },
  },
  {
    icon: "FileSearch",
    title: "Résona",
    description:
      "AI-powered resume and job-match platform — semantic scoring via real vector embeddings (pgvector), AI section rewriting, tailored cover letters, and a kanban application tracker, with a public no-signup demo and full FR/EN support.",
    metrics: [
      "pgvector Search",
      "Dual-AI Engine",
      "Stripe Billing",
      "No-Signup Demo",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Groq Llama 3.3",
      "HuggingFace",
      "Neon PostgreSQL",
      "pgvector",
      "Prisma",
      "NextAuth v5",
      "Stripe",
      "Upstash Redis",
      "UploadThing",
      "next-intl",
      "Sentry",
    ],
    category: "ai",
    logoImage: "/resona-icon.png",
    published: true,
    details: {
      longDescription:
        "Résona is an AI-powered resume and job-match analysis platform — a portfolio project demonstrating end-to-end product and engineering ownership, from vector search infrastructure to billing to a fully bilingual UI. The platform pairs a Groq-powered language model for match scoring, gap detection, resume rewriting, and cover letter generation with a dedicated HuggingFace embeddings pipeline stored natively in Postgres via pgvector — a real semantic similarity layer, not a keyword match. A complete Stripe-gated Free/Pro billing system, a kanban application tracker, and a public no-signup demo round out the product.",
      highlights: [
        "Real vector search, not a keyword match — resume and job embeddings computed independently, compared via pgvector cosine similarity",
        "Dual-AI architecture — generation (Groq) and embeddings (HuggingFace) are deliberately separate services",
        "Production-grade billing — real Stripe Checkout, Customer Portal, webhook-driven plan sync",
        "Try it without an account — a public demo runs the real pipeline, no signup, no database writes",
        "Type-safe full-stack — Next.js App Router, Prisma, TypeScript, Zod validation on every route",
        "Rate-limited by design — Upstash Redis, correct under Vercel's stateless functions",
        "Observability built-in — Sentry error monitoring",
      ],
      status: "Live",
      live: "https://resona-job-match.vercel.app/",
      github: "https://github.com/SaadaniMohamedAmine/resona-job-match",
      videoEmbed:
        "https://drive.google.com/file/d/19Z6bOI6G_TpjPRKLUerog-rUdvbiPe7g/preview",
      capabilities: [
        {
          capability: "Semantic Match Engine",
          what: "Groq (Llama 3.3 70B) analysis + HuggingFace embeddings stored as pgvector columns — a true vector similarity score shown alongside the AI's language-based match score.",
        },
        {
          capability: "Gap Detection & Rewrite",
          what: "Matching/missing skills extraction, section-by-section AI rewrite with before/after comparison, grounded strictly in the original resume.",
        },
        {
          capability: "Cover Letter Generation",
          what: "One-click, tailored to the specific role and company.",
        },
        {
          capability: "Application Tracker",
          what: "Kanban board (Applied → Interview → Offer → Rejected), drag-and-drop via dnd-kit, optimistic updates.",
        },
        {
          capability: "Stripe Billing & Plan Gates",
          what: "Free (3 analyses/30 days) / Pro (200/30 days, unlimited rewrite & cover letter) — Checkout, Customer Portal, server-side gating on every AI route.",
        },
        {
          capability: "Rate Limiting",
          what: "Upstash Redis sliding-window limiter, per-user quotas plus a separate anonymous per-IP limiter for the public demo.",
        },
        {
          capability: "Public Demo",
          what: "Run a real analysis with zero signup — sample profiles, live Groq + embeddings call, no database writes.",
        },
        {
          capability: "Command Palette",
          what: "⌘K instant navigation and actions, anywhere in the app.",
        },
        {
          capability: "FR / EN i18n",
          what: "Full internationalization with next-intl, locale-aware routing.",
        },
      ],
      gallery: [
        {
          src: "/projects/resona-ai/screencapture-localhost-3000-2026-07-23-01_15_13.png",
          caption: "Landing Page",
        },
        {
          src: "/projects/resona-ai/screencapture-localhost-3000-login-2026-07-23-01_17_21.png",
          caption: "Login",
        },
        {
          src: "/projects/resona-ai/screencapture-localhost-3000-sign-up-2026-07-23-01_17_29.png",
          caption: "Sign Up",
        },
        {
          src: "/projects/resona-ai/screencapture-localhost-3000-pricing-2026-07-23-01_15_33.png",
          caption: "Pricing",
        },
        {
          src: "/projects/resona-ai/screencapture-localhost-3000-pricing-2026-07-23-01_15_44.png",
          caption: "Pricing — Command Palette",
        },
        {
          src: "/projects/resona-ai/screencapture-localhost-3000-built-with-2026-07-23-01_16_03.png",
          caption: "Built With",
        },
        {
          src: "/projects/resona-ai/screencapture-localhost-3000-built-with-2026-07-22-13_16_20.png",
          caption: "Built With — Alt",
        },
        {
          src: "/projects/resona-ai/screencapture-localhost-3000-fr-built-with-2026-07-22-13_16_45.png",
          caption: "Built With (FR)",
        },
        {
          src: "/projects/resona-ai/screencapture-localhost-3000-terms-2026-07-23-01_16_20.png",
          caption: "Terms of Service",
        },
        {
          src: "/projects/resona-ai/screencapture-localhost-3000-privacy-2026-07-23-01_16_11.png",
          caption: "Privacy Policy",
        },
        {
          src: "/projects/resona-ai/screencapture-localhost-3000-demo-2026-07-23-01_16_38.png",
          caption: "Live Demo — Sample Profiles",
        },
        {
          src: "/projects/resona-ai/screencapture-localhost-3000-demo-2026-07-23-01_16_54.png",
          caption: "Live Demo — Search Filter",
        },
        {
          src: "/projects/resona-ai/screencapture-localhost-3000-demo-2026-07-23-01_17_11.png",
          caption: "Live Demo — Match Result",
        },
        {
          src: "/projects/resona-ai/Capture d’écran 2026-07-23 012515.jpg",
          caption: "Command Palette",
        },
        {
          src: "/projects/resona-ai/Capture d’écran 2026-07-23 012415.jpg",
          caption: "Branded Loading Screen",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-dashboard-2026-07-23-03_21_57.png",
          caption: "Dashboard",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-fr-dashboard-2026-07-23-01_25_33.png",
          caption: "Dashboard (FR) — Empty State",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-upload-2026-07-23-02_05_18.png",
          caption: "Upload — Free Plan",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-upload-2026-07-23-03_39_36.png",
          caption: "Upload — Pro Plan",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-upload-2026-07-23-02_27_00.png",
          caption: "Upload — Quota Reached (Upgrade Gate)",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-fr-upload-2026-07-23-01_26_05.png",
          caption: "Upload (FR)",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-fr-upload-2026-07-23-01_27_45.png",
          caption: "Upload (FR) — Resume Attached",
        },
        {
          src: "/projects/resona-ai/Capture d’écran 2026-07-23 023657.jpg",
          caption: "Analyzing Profile — Progress",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-results-cmrwrsqmr0004jj04pyx7fioe-2026-07-23-02_25_48.png",
          caption: "Results — Room to Sharpen (40%)",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-results-cmrwsq9240004ky04c4m0fjuh-2026-07-23-02_51_50.png",
          caption: "Results — Low Match (10%)",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-results-cmrwsq9240004ky04c4m0fjuh-rewrite-2026-07-23-02_52_18.png",
          caption: "Rewrite Analysis",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-results-cmrwstk7g000bky04fsoorx53-rewrite-2026-07-23-02_57_57.png",
          caption: "Rewrite — Summary (Draft)",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-results-cmrwstk7g000bky04fsoorx53-rewrite-2026-07-23-02_58_11.png",
          caption: "Rewrite — Skills (Draft)",
        },
        {
          src: "/projects/resona-ai/Capture d’écran 2026-07-23 025842.jpg",
          caption: "Rewrite — Skills (Optimized)",
        },
        {
          src: "/projects/resona-ai/Capture d’écran 2026-07-23 025858.jpg",
          caption: "Rewrite — Skills (Applied)",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-results-cmrwsq9240004ky04c4m0fjuh-cover-letter-2026-07-23-02_52_04.png",
          caption: "Cover Letter — Upgrade Gate",
        },
        {
          src: "/projects/resona-ai/Capture d’écran 2026-07-23 025433.jpg",
          caption: "Cover Letter — Generated",
        },
        {
          src: "/projects/resona-ai/Capture d’écran 2026-07-23 025521.jpg",
          caption: "Cover Letter — Downloaded",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-tracker-2026-07-23-02_04_46.png",
          caption: "Application Tracker — Empty State",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-tracker-2026-07-23-03_22_34.png",
          caption: "Application Tracker",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-resumes-2026-07-23-02_04_37.png",
          caption: "History — Empty State",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-resumes-2026-07-23-03_22_12.png",
          caption: "History",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-settings-account-2026-07-23-02_04_56.png",
          caption: "Settings — Account",
        },
        {
          src: "/projects/resona-ai/screencapture-resona-job-match-vercel-app-settings-billing-2026-07-23-02_05_08.png",
          caption: "Settings — Billing (Free Plan)",
        },
        {
          src: "/projects/resona-ai/Capture d’écran 2026-07-23 025344.jpg",
          caption: "Billing — Upgraded to Pro",
        },
        {
          src: "/projects/resona-ai/screencapture-checkout-stripe-c-pay-cs-test-a1qgdUxnPBq6bAWgjcD9ZcQOovyZOhtjUspjRSbqsd116nuyAZMsduiMPe-2026-07-23-02_52_53.png",
          caption: "Stripe Checkout",
        },
      ],
    },
  },
  {
    icon: "ScanEye",
    title: "Poisik",
    description:
      "AI-powered UX/UI design audit platform that turns any screenshot into a scored, actionable critique report — built as a production-grade SaaS, not a demo.",
    metrics: [
      "Dual-AI Engine",
      "Vision-Based Audit",
      "Stripe Billing",
      "Compare Mode",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Prisma 7",
      "Neon Postgres",
      "NextAuth v5",
      "Groq Llama 3.3",
      "Gemini",
      "Stripe",
      "next-intl",
      "Playwright",
      "UploadThing",
      "Sentry",
      "Vitest",
    ],
    category: "ai",
    logoImage: "/poisik-icon.png",
    published: true,
    details: {
      longDescription:
        "Poisik is an AI-powered UX/UI design audit platform engineered as a production-grade SaaS. It combines a dual-AI critique engine (Groq Llama 3.3 primary, Gemini fallback with automatic failover) that scores any uploaded screenshot against real usability and accessibility heuristics, project-based history with real before/after comparison, Stripe billing with server-enforced plan gates (Free / Pro / Enterprise), a full notification and onboarding system, and complete FR/EN internationalization — all backed by a Neon Postgres schema.",
      highlights: [
        "Dual-AI failover — Groq primary, Gemini fallback, automatic switch on error, with a real WCAG contrast re-check layered on top of the AI's raw score",
        'Compare mode with computed deltas — real score-lift %, category-delta table, AI-generated "key improvements," not templated copy',
        "Production-grade billing — Stripe Checkout + Customer Portal, server-enforced plan limits, refund-on-failure usage credits",
        "Public API + CLI — script audits outside the browser via API key or the poisik CLI",
        "FR / EN i18n across the entire authenticated app",
        "Full onboarding system — guided tour, notification center, getting-started checklist",
        "Zod-validated AI output, sanitized error messages on failure",
      ],
      status: "Live",
      version: "1.0",
      live: "https://poisik-design-critic.vercel.app/en",
      github: "https://github.com/SaadaniMohamedAmine/poisik-design-critic",
      videoEmbed:
        "https://drive.google.com/file/d/19gMRcJtcI9p_Drw9bCcqfr6BSkXiD9EE/preview",
      capabilities: [
        {
          capability: "Screenshot-to-Report Pipeline",
          what: 'Upload a screenshot, get a structured critique: overall score, per-category breakdown, annotated issues with severity, and one-click "fix in code" snippets.',
        },
        {
          capability: "Dual-AI Critique Engine",
          what: "Groq Llama 3.3 (vision) primary, Gemini fallback with automatic failover; Zod-validated output schema plus a real WCAG contrast re-check layered on top of the AI's own accessibility read.",
        },
        {
          capability: "Projects & History",
          what: "Every analysis grouped by project, with real thumbnails, scores, and issue counts — no synthetic placeholders.",
        },
        {
          capability: "Compare Mode",
          what: 'Side-by-side before/after audits with a computed score-lift percentage, category-delta table, and an AI-generated "key improvements" summary.',
        },
        {
          capability: "Public Sharing & PDF Export",
          what: "Toggle any report to a public read-only link, or export a branded PDF, without exposing the owner's authenticated shell.",
        },
        {
          capability: "Stripe Billing & Plan Gates",
          what: "Free / Pro / Enterprise tiers enforced server-side, Customer Portal for self-serve cancellation, real usage-limit modal instead of a dead paywall.",
        },
        {
          capability: "Notifications & Onboarding",
          what: "Persistent notification center, toast layer, a 4-step guided product tour with live DOM spotlighting, and a getting-started checklist, all state-tracked per user.",
        },
        {
          capability: "Public API & CLI",
          what: "POST /api/v1/analyze with API-key auth, plus a poisik analyze <file|url> CLI with --json/--open flags.",
        },
        {
          capability: "Command Palette",
          what: "Cmd+K palette with auth-aware actions, different command sets for signed-in vs. anonymous visitors.",
        },
        {
          capability: "FR / EN i18n",
          what: "Full next-intl locale routing and translated transactional copy across the whole authenticated app, not just marketing pages.",
        },
      ],
      gallery: [
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-2026-08-01-12_04_07.png",
          caption: "Landing Page",
        },
        {
          src: "/projects/poisik-ai/Capture d’écran 2026-08-01 120651.jpg",
          caption: "Mobile Navigation Menu",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-sign-up-2026-08-01-12_06_28.png",
          caption: "Sign Up",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-sign-in-2026-08-01-12_06_22.png",
          caption: "Sign In",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-01-12_07_49.png",
          caption: "Onboarding — Welcome",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-01-12_08_52.png",
          caption: "Dashboard — Get Started",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-02-04_37_43.png",
          caption: "Dashboard — Overview",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-2026-08-01-12_09_05.png",
          caption: "Projects — Get Started",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-2026-08-02-04_37_52.png",
          caption: "Projects — All Projects",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsawnyv000009gw3ye4wc9t0-2026-08-02-04_39_12.png",
          caption: "Project Detail — Meridian Ops",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsawnzvz00089gw3k7mwhav7-2026-08-01-23_58_05.png",
          caption: "Project Detail — First Analysis",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsaxagsa0002o0w3bj7qnxdx-analyze-2026-08-02-00_19_14.png",
          caption: "Analyze — Upload Screenshot",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsaxagsa0002o0w3bj7qnxdx-analyze-2026-08-02-00_21_12.png",
          caption: "Analyze — Running AI Audit",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-report-cmsawnyz500019gw39bwyi4te-2026-08-01-23_59_29.png",
          caption: "Audit Report — Overview",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-report-cmsaxam90000oo0w3chovt5d2-2026-08-02-00_17_40.png",
          caption: "Audit Report — Design Score",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-report-cmsawo00m00099gw3bauyz3at-2026-08-02-00_00_07.png",
          caption: "Audit Report — Issue Fix",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-report-cmsaxah1g0004o0w34pjag6dr-2026-08-02-00_18_01.png",
          caption: "Audit Report — Accessibility Fix",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsawnyv000009gw3ye4wc9t0-compare-2026-08-02-04_42_11.png",
          caption: "Compare Mode — Select Audits",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsawnyv000009gw3ye4wc9t0-compare-2026-08-02-04_42_48.png",
          caption: "Compare Mode — Before & After",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-settings-2026-08-01-12_09_39.png",
          caption: "Settings — Profile",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-settings-2026-08-01-12_09_46.png",
          caption: "Settings — Billing",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-settings-2026-08-02-00_01_11.png",
          caption: "Settings — Upgrade to Pro",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-settings-2026-08-01-12_09_51.png",
          caption: "Settings — Danger Zone",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-audit-logs-2026-08-01-12_09_14.png",
          caption: "Audit Logs — Empty State",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-audit-logs-2026-08-02-04_37_59.png",
          caption: "Audit Logs — History",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-pricing-2026-08-01-12_04_29.png",
          caption: "Pricing",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-about-2026-08-01-12_04_55.png",
          caption: "About",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-api-docs-2026-08-01-12_04_46.png",
          caption: "API Docs",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-demo-2026-08-01-12_04_37.png",
          caption: "Live Demo",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-knowledge-base-2026-08-01-12_09_27.png",
          caption: "Knowledge Base",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-blog-2026-08-01-12_05_02.png",
          caption: "Blog",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-careers-2026-08-01-12_05_09.png",
          caption: "Careers",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-support-2026-08-01-12_10_27.png",
          caption: "Support",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-terms-of-service-2026-08-01-12_05_23.png",
          caption: "Terms of Service",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-privacy-policy-2026-08-01-12_05_16.png",
          caption: "Privacy Policy",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-cookie-policy-2026-08-01-12_05_28.png",
          caption: "Cookie Policy",
        },
        {
          src: "/projects/poisik-ai/screencapture-checkout-stripe-c-pay-cs-test-a1EqHaQEyEKPaLfsiIv2FHsLfZk9T11UWrToJqLNRyQqA5UvJtrVtCR4Sl-2026-08-02-00_01_54.png",
          caption: "Stripe Checkout",
        },
        {
          src: "/projects/poisik-ai/Capture d’écran 2026-08-01 120557.jpg",
          caption: "Landing Page — Command Palette",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-2026-08-01-12_06_59.png",
          caption: "Landing Page — Full Page Scroll",
        },
        {
          src: "/projects/poisik-ai/Capture d’écran 2026-08-01 120736.jpg",
          caption: "Sign In — Welcome Back",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-01-12_07_56.png",
          caption: "Onboarding — Three Steps",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-01-12_08_02.png",
          caption: "Onboarding — You're All Set",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-01-12_08_12.png",
          caption: "Dashboard — Tour Step 1",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-01-12_08_18.png",
          caption: "Dashboard — Tour Step 2",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-01-12_08_26.png",
          caption: "Dashboard — Tour Step 3",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-01-12_08_34.png",
          caption: "Dashboard — Tour Step 4",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-01-23_45_46.png",
          caption: "Dashboard — Create Project Form",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-01-23_56_05.png",
          caption: "Dashboard — Out of Credits",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-01-23_57_14.png",
          caption: "Dashboard — Projects Expanded",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-02-00_02_45.png",
          caption: "Dashboard — Fully Set Up",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-dashboard-2026-08-02-00_16_20.png",
          caption: "Dashboard — 14 Analyses",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-2026-08-01-23_46_21.png",
          caption: "Projects — Create First Project",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-2026-08-01-23_57_26.png",
          caption: "Projects — Quota Exhausted",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-2026-08-02-00_16_36.png",
          caption: "Projects — Five Projects",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsawnyv000009gw3ye4wc9t0-2026-08-02-04_40_20.png",
          caption: "Project Detail — Notifications Open",
        },
        {
          src: "/projects/poisik-ai/Capture d’écran 2026-08-02 044156.jpg",
          caption: "Project Detail — Compare Highlighted",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsawnyv000009gw3ye4wc9t0-compare-2026-08-02-04_42_03.png",
          caption: "Compare Mode — None Selected",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsawnzcj00049gw33d8c854f-2026-08-02-04_39_03.png",
          caption: "Project Detail — Aurora Cloud",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsawnzvz00089gw3k7mwhav7-2026-08-02-04_38_55.png",
          caption: "Project Detail — Lumen Studio",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsaxageg0000o0w3szl7kzor-2026-08-02-00_17_24.png",
          caption: "Project Detail — Northfield Notes",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsaxageg0000o0w3szl7kzor-2026-08-02-04_38_49.png",
          caption: "Project Detail — Northfield Notes (2)",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsaxagsa0002o0w3bj7qnxdx-2026-08-02-04_38_14.png",
          caption: "Project Detail — Orbit Deploy",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsaxagsa0002o0w3bj7qnxdx-analyze-2026-08-02-01_18_06.png",
          caption: "Analyze — Screenshot Ready (2)",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-projects-cmsaxagsa0002o0w3bj7qnxdx-analyze-2026-08-02-04_34_50.png",
          caption: "Analyze — Screenshot Ready (1)",
        },
        {
          src: "/projects/poisik-ai/Capture d’écran 2026-08-01 121009.jpg",
          caption: "Settings — Quick Actions",
        },
        {
          src: "/projects/poisik-ai/Capture d’écran 2026-08-02 000941.jpg",
          caption: "Dashboard — Pro Plan Active",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-report-cmsawnzgs00059gw3s1ilk4bk-2026-08-01-23_58_45.png",
          caption: "Audit Report — Score 64",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-report-cmsawo00m00099gw3bauyz3at-2026-08-01-23_58_59.png",
          caption: "Audit Report — Framer Overview",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-report-cmsawo00m00099gw3bauyz3at-2026-08-01-23_59_48.png",
          caption: "Audit Report — All Issues",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-report-cmsawo00m00099gw3bauyz3at-2026-08-02-00_00_00.png",
          caption: "Audit Report — Font Fix Diff",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-report-cmsaxajzj000go0w3775o8fdn-2026-08-02-00_18_19.png",
          caption: "Audit Report — Agentic Infrastructure",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-report-cmsaxakcc000io0w3gfjqwjmy-2026-08-02-04_43_00.png",
          caption: "Audit Report — Score 93",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-report-cmsb6tr42000104lavgl4fffp-2026-08-02-04_35_45.png",
          caption: "Audit Report — All Issues (6)",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-report-cmsb6tr42000104lavgl4fffp-2026-08-02-04_35_59.png",
          caption: "Audit Report — Spacing Suggestion",
        },
        {
          src: "/projects/poisik-ai/Capture d’écran 2026-08-02 043524.jpg",
          caption: "Audit Report — Annotated Callouts",
        },
        {
          src: "/projects/poisik-ai/Capture d’écran 2026-08-02 043638.jpg",
          caption: "Audit Report — Export & Copy Link",
        },
        {
          src: "/projects/poisik-ai/Capture d’écran 2026-08-02 043712.jpg",
          caption: "Audit Report — French Locale",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-settings-2026-08-01-23_57_49.png",
          caption: "Settings — Billing (Out of Credits)",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-settings-2026-08-02-04_40_31.png",
          caption: "Settings — Payments & Invoices",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-audit-logs-2026-08-01-23_46_27.png",
          caption: "Audit Logs — No Audits (Free Plan)",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-audit-logs-2026-08-01-23_57_35.png",
          caption: "Audit Logs — 3 Audits (All Warnings)",
        },
        {
          src: "/projects/poisik-ai/screencapture-poisik-design-critic-vercel-app-en-audit-logs-2026-08-02-00_16_42.png",
          caption: "Audit Logs — 14 Audits (Pro Plan)",
        },
      ],
    },
  },
  {
    icon: "Mic",
    title: "Linqis",
    description:
      "AI-powered meeting summarizer that turns raw recordings into structured decisions, action items, and searchable knowledge — built as a production-grade SaaS, not a demo.",
    metrics: [
      "Dual-AI Engine",
      "RAG Chat Search",
      "5+ Integrations",
      "BullMQ Queue",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Express",
      "Prisma 7",
      "Neon Postgres",
      "BullMQ",
      "Upstash Redis",
      "NextAuth v5",
      "Groq",
      "Gemini",
      "Stripe",
      "Tailwind CSS",
      "Playwright",
      "Vitest",
    ],
    category: "ai",
    logoImage: "/linqis-icon.png",
    published: true,
    details: {
      longDescription:
        "Linqis is an AI-powered meeting summarizer engineered as a production-grade SaaS. It combines a dual-AI transcription and analysis engine (Groq primary, Gemini fallback with automatic failover) that turns any recording into structured decisions, action items, mood, and flagged disagreements, a full-text and semantic RAG chat layer across your entire meeting history, native Zoom, Google Calendar, Slack, and Notion integrations, Stripe billing with server-enforced plan tiers, and complete FR/EN internationalization — all backed by a Neon Postgres schema and a BullMQ/Redis processing pipeline.",
      highlights: [
        "Dual-AI failover — Groq primary, Gemini fallback, automatic retry-with-correction on malformed JSON output",
        "RAG-powered chat — natural-language Q&A grounded in real transcript context across every past meeting",
        "Automatic chunking + diarization — handles long recordings past the raw model's size limit without losing accuracy",
        "Production-grade billing — Stripe Checkout + Customer Portal, server-enforced plan limits",
        "5 native integrations — Zoom import, Google Calendar linking, Slack export, Notion export, PDF export",
        "Background job pipeline — BullMQ + Redis queue with live progress streaming during processing",
        "FR / EN i18n across the entire authenticated app",
      ],
      status: "Live",
      version: "1.0",
      live: "https://linqis.vercel.app/",
      github: "https://github.com/SaadaniMohamedAmine/linqis",
      videoEmbed:
        "https://drive.google.com/file/d/12QZVs86VFXAj2lB7NNCE0lVWXWqwJlOQ/preview",
      capabilities: [
        {
          capability: "Recording-to-Insight Pipeline",
          what: "Upload a recording or link an upcoming calendar event, get a structured breakdown: executive summary, decisions, action items, mood, and flagged disagreements.",
        },
        {
          capability: "Dual-AI Analysis Engine",
          what: "Groq primary (fast structured extraction), Gemini fallback with automatic failover; a retry-with-correction loop keeps JSON output schema-valid even on malformed model responses.",
        },
        {
          capability: "Speaker Diarization & Chunking",
          what: "Long recordings are automatically chunked and diarized, keeping accuracy and cost in check well past the raw model's file-size limit.",
        },
        {
          capability: "Semantic Search & RAG Chat",
          what: "Ask questions across your entire meeting history in natural language; answers are grounded in retrieved transcript context, not guesses.",
        },
        {
          capability: "Calendar-Aware Uploads",
          what: "Link any upload to an upcoming Google Calendar event; the meeting record inherits the event title and time automatically.",
        },
        {
          capability: "Integrations Hub",
          what: "One-click export to Notion, post summaries to Slack, and import recordings straight from Zoom Cloud Recordings.",
        },
        {
          capability: "Sharing & Export",
          what: "Toggle any meeting to a public read-only share link, or export a branded PDF, without exposing the owner's authenticated dashboard.",
        },
        {
          capability: "Stripe Billing & Plan Gates",
          what: "Free / Pro tiers enforced server-side, with meeting-count and duration limits tied to plan; Stripe Checkout + Customer Portal for self-serve upgrades.",
        },
        {
          capability: "Action Items Manager",
          what: "Every extracted action item is tracked with an owner, deadline, and a Todo/Done status, updatable directly from the dashboard.",
        },
        {
          capability: "FR / EN i18n",
          what: "Fully localized UI and transactional copy across the entire authenticated app, not just marketing pages.",
        },
      ],
      gallery: [
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-2026-08-20-20_56_16.png",
          caption: "Landing Page",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-20 205704.jpg",
          caption: "Landing Page — Command Palette",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-sign-in-2026-08-20-20_57_24.png",
          caption: "Sign In",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-sign-up-2026-08-20-20_57_31.png",
          caption: "Sign Up",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-forgot-password-2026-08-20-20_57_56.png",
          caption: "Reset Password",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-privacy-2026-08-20-20_58_06.png",
          caption: "Privacy Policy",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-terms-2026-08-20-20_58_16.png",
          caption: "Terms of Service",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-contact-2026-08-20-20_58_21.png",
          caption: "Contact",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-2026-08-20-20_59_10.png",
          caption: "Landing Page — Mobile",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-2026-08-20-20_59_23.png",
          caption: "Landing Page (FR)",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-onboarding-2026-08-20-21_15_11.png",
          caption: "Onboarding — What's Your Role",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-onboarding-2026-08-20-21_15_18.png",
          caption: "Onboarding — Team Size",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-onboarding-2026-08-20-21_15_39.png",
          caption: "Onboarding — Use Case",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-2026-08-20-21_17_26.png",
          caption: "Dashboard — Empty State",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-20 211916.jpg",
          caption: "Dashboard — Command Palette",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-meetings-2026-08-20-21_17_36.png",
          caption: "Meetings — Empty State",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-action-items-2026-08-20-21_17_44.png",
          caption: "Action Items — Empty State",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-team-2026-08-20-21_17_52.png",
          caption: "Team",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-integrations-2026-08-20-21_18_00.png",
          caption: "Integrations Hub",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-analytics-2026-08-20-21_18_09.png",
          caption: "Analytics — Pro Upgrade Gate",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-settings-2026-08-20-21_18_21.png",
          caption: "Settings — Profile",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-settings-2026-08-20-21_18_29.png",
          caption: "Settings — Preferences",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-settings-2026-08-20-21_18_35.png",
          caption: "Settings — API Keys",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-settings-2026-08-20-21_18_40.png",
          caption: "Settings — Billing (Free Plan)",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-developers-2026-08-20-21_18_48.png",
          caption: "Developers — API Keys & Webhooks",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-developers-2026-08-20-21_18_54.png",
          caption: "Developers — Ask Your Meetings",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-2026-08-21-18_08_28.png",
          caption: "Dashboard — Fully Populated",
        },
        {
          src: "/projects/linqis-ai/screencapture-localhost-3000-dashboard-2026-08-21-17_26_31.png",
          caption: "Guided Tour — Upload a Meeting",
        },
        {
          src: "/projects/linqis-ai/screencapture-localhost-3000-dashboard-2026-08-21-17_26_37.png",
          caption: "Guided Tour — Your Meetings",
        },
        {
          src: "/projects/linqis-ai/screencapture-localhost-3000-dashboard-2026-08-21-17_26_44.png",
          caption: "Guided Tour — Action Items",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-2026-08-21-17_56_54.png",
          caption: "Guided Tour — Export Anywhere",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-20 233114.jpg",
          caption: "Upload — Link Calendar Event",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-upload-2026-08-20-21_39_17.png",
          caption: "Upload — Select File",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-upload-2026-08-20-23_32_56.png",
          caption: "Upload — Extracting Decisions",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-upload-2026-08-21-17_58_15.png",
          caption: "Upload — Monthly Limit Reached",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-meetings-2026-08-21-19_24_25.png",
          caption: "Meetings — All Processed",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-meetings-cmt22463y00002af1mveogp3l-2026-08-20-23_54_59.png",
          caption: "Meeting Detail — Full Transcript",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 181332.jpg",
          caption: "Meeting Detail — Transcript with Audio Player",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-meetings-cmt22463y00002af1mveogp3l-2026-08-20-23_55_12.png",
          caption: "Meeting Detail — Summary",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-meetings-cmt22463y00002af1mveogp3l-2026-08-20-23_55_24.png",
          caption: "Meeting Detail — Action Items",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-meetings-cmt22463y00002af1mveogp3l-2026-08-20-23_55_31.png",
          caption: "Meeting Detail — Analysis & Mood",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-20 235607.jpg",
          caption: "Share — Public Link Generated",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-20 235628.jpg",
          caption: "Public Share Page — No Login Required",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-action-items-2026-08-21-18_08_02.png",
          caption: "Action Items — 28 Tasks Aggregated",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-action-items-2026-08-21-18_08_19.png",
          caption: "Action Items — Marked Done",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-analytics-2026-08-21-18_07_45.png",
          caption: "Analytics — Pro Charts",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-settings-2026-08-21-18_00_49.png",
          caption: "Settings — Billing (Pro Plan)",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-settings-2026-08-21-18_12_03.png",
          caption: "Settings — Slack Integration",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-settings-2026-08-21-19_04_49.png",
          caption: "Settings — Integrations Connected",
        },
        {
          src: "/projects/linqis-ai/screencapture-api-slack-apps-2026-08-21-18_09_42.png",
          caption: "Slack App Configuration",
        },
        {
          src: "/projects/linqis-ai/screencapture-app-slack-client-T02GR802ST0-C02GR8039K8-2026-08-21-18_14_06.png",
          caption: "Slack — Integration Added",
        },
        {
          src: "/projects/linqis-ai/screencapture-app-slack-client-T02GR802ST0-C02GR8039K8-2026-08-21-18_14_58.png",
          caption: "Slack — Meeting Summary Posted",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 181444.jpg",
          caption: "Export — Email Recap",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 190106.jpg",
          caption: "Export — Success Notification",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 190341.jpg",
          caption: "Notion — Export Destination",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 190913.jpg",
          caption: "Notion Export — Meeting Summary",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 190941.jpg",
          caption: "Notification Center",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 191015.jpg",
          caption: "Command Palette — Search Across Meetings",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 191148.jpg",
          caption: "Ask Your Meetings — RAG Answer with Sources",
        },
        {
          src: "/projects/linqis-ai/screencapture-checkout-stripe-c-pay-cs-test-a1vVk8cMgg2hLeX1saFsPFnrb8CHmZ6mBqU0rJ3sFrKfN4k2X0Te9znNgE-2026-08-21-18_00_22.png",
          caption: "Stripe Checkout — Upgrade to Pro",
        },
        {
          src: "/projects/linqis-ai/screencapture-file-C-Users-MSI-Downloads-videoplayback-3-m4a-pdf-2026-08-21-18_07_34.png",
          caption: "PDF Export — Meeting Summary",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-20 235818.jpg",
          caption: "PDF Export — Pro Gate",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-pricing-2026-08-21-17_59_47.png",
          caption: "Pricing Page",
        },
        {
          src: "/projects/linqis-ai/screencapture-webhook-site-2026-08-21-19_24_40.png",
          caption: "Webhook Delivery — meeting.completed",
        },
        {
          src: "/projects/linqis-ai/screencapture-mail-google-mail-u-0-2026-08-21-19_01_56.png",
          caption: "Email Notification — Meeting Summary",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-20 235554.jpg",
          caption: "Share — Public Link Toggle",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-20 235703.jpg",
          caption: "Share — Public Link Panel",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-20 235724.jpg",
          caption: "Public Share — Link Disabled",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 180704.jpg",
          caption: "Browser Downloads Panel",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 181526.jpg",
          caption: "Export — Email Recap (Alt)",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 185012.jpg",
          caption: "Export — Email Recap (Alt 2)",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 190237.jpg",
          caption: "Notion Integration Setup",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 190418.jpg",
          caption: "Notion — Installed Connections",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 191035.jpg",
          caption: "Command Palette — Search Results",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 191102.jpg",
          caption: "Command Palette — No Results",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 191135.jpg",
          caption: "Ask Your Meetings — Chat Response",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 191400.jpg",
          caption: "Ask Your Meetings — Grounded Refusal",
        },
        {
          src: "/projects/linqis-ai/Capture d’écran 2026-08-21 191706.jpg",
          caption: "Webhook Delivery — Detail View",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-2026-08-20-23_58_38.png",
          caption: "Dashboard — In Progress",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-analytics-2026-08-21-17_58_30.png",
          caption: "Analytics — Free Plan Data",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-integrations-2026-08-21-18_09_00.png",
          caption: "Integrations Hub (Pro)",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-meetings-2026-08-21-13_21_14.png",
          caption: "Meetings — Free Plan (5/5)",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-meetings-2026-08-21-18_06_33.png",
          caption: "Meetings — Pro Plan (Unlimited)",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-settings-2026-08-21-18_09_11.png",
          caption: "Settings — API Keys (Not Configured)",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-settings-2026-08-21-18_09_18.png",
          caption: "Settings — Slack Integration (Empty)",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-upload-2026-08-20-23_31_30.png",
          caption: "Upload — Connected to Pipeline",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-upload-2026-08-20-23_53_05.png",
          caption: "Upload — Connected to Pipeline (Alt)",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-upload-2026-08-20-23_54_23.png",
          caption: "Upload — Saving Results",
        },
        {
          src: "/projects/linqis-ai/jkhjkhjk.jpg",
          caption: "Notion Integration — Configured",
        },
        {
          src: "/projects/linqis-ai/screencapture-api-slack-apps-A0BLM11BEMB-incoming-webhooks-2026-08-21-18_10_42.png",
          caption: "Slack — Incoming Webhooks",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-developers-2026-08-21-19_16_29.png",
          caption: "Developers — API Keys Issued",
        },
        {
          src: "/projects/linqis-ai/screencapture-linqis-vercel-app-dashboard-developers-2026-08-21-19_17_37.png",
          caption: "Developers — API Keys & Webhook Active",
        },
      ],
    },
  },
  {
    icon: "BookOpen",
    title: "Excerpta",
    description:
      "Document intelligence platform that turns any PDF, Word file, spreadsheet, or codebase into a citation-grounded conversation — every answer traceable to the exact page and passage it came from, with always-assigned Collections for cross-document conversations.",
    metrics: [
      "Dual-AI Engine",
      "Cited RAG Chat",
      "3-Tier Billing",
      "Inline Collections",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Prisma 7",
      "Neon PostgreSQL",
      "Upstash Vector",
      "Vercel Blob",
      "Groq Llama 3.3",
      "Gemini 2.0",
      "Better Auth",
      "Stripe",
      "react-pdf",
      "LangChain.js",
      "Vercel AI SDK",
    ],
    category: "ai",
    logoImage: "/excerpta-icon.png",
    published: true,
    details: {
      longDescription:
        "Excerpta is a citation-grounded RAG platform engineered as a production SaaS — a portfolio cornerstone that demonstrates retrieval-augmented generation done right: every answer is anchored to a clickable citation tag that jumps straight to the exact page and highlighted passage it was drawn from. The platform combines a dual-AI orchestrator (Groq primary, Gemini fallback) for chat and embeddings, a multi-format ingestion pipeline (PDF, DOCX, CSV, code) with per-page / per-row / per-line citation tracking, always-assigned Collections for cross-document conversations, and a complete 3-tier Stripe billing stack (Free / Pro / Team) with quota enforcement — from database schema to UI polish.",
      highlights: [
        "Citation-first RAG — every claim is traceable to a highlighted excerpt, not just a source list",
        "Dual-AI fallback architecture — Groq primary with automatic Gemini fallback for generation and embeddings",
        "Collections built into the upload flow — assignment happens inline, non-blocking, not a separate feature users have to discover",
        "Format-aware citations — page number for PDF, row number for CSV, line number for code, through one shared citation component",
        "Complete Stripe integration — Checkout Sessions, Customer Portal, webhook-synced plan state, quota enforced pre-upload",
        "Type-safe full stack — Next.js App Router, Prisma, TypeScript, direct-to-Blob client uploads with a dedicated finalize step",
        "Design system discipline — Citation Gold reserved exclusively for citation highlights, enforced across every phase",
        'Light/dark theme parity — full "Ink & Citation Gold" design system implemented consistently in both',
      ],
      status: "Live",
      version: "1.0",
      live: "https://excerpta-chatbot-document.vercel.app/",
      github:
        "https://github.com/SaadaniMohamedAmine/excerpta-chatbot-document",
      videoEmbed:
        "https://drive.google.com/file/d/1tNzee-lB2CQyA42orI65p1UXjuoRN-UL/preview",
      capabilities: [
        {
          capability: "Citation-Grounded RAG Chat",
          what: "Every assistant response streams with page-level citations; clicking a tag scrolls the PDF/CSV/code viewer to the exact passage and highlights it in gold.",
        },
        {
          capability: "Dual-AI Orchestrator",
          what: "Groq (Llama 3.3) primary for chat and embeddings, Gemini as automatic fallback — LangChain.js retrieval chain + Vercel AI SDK streaming.",
        },
        {
          capability: "Multi-Format Ingestion",
          what: "PDF, DOCX, CSV, and source code, with per-page (PDF), per-row (CSV), and per-line (code) extraction, chunking, and vector indexing.",
        },
        {
          capability: "Collections, Always Assigned",
          what: "Every document belongs to exactly one collection, auto-assigned on upload with a non-blocking popup to rename or move it; unified chat across a collection's documents.",
        },
        {
          capability: "Stripe Billing & Plan Gates",
          what: "3-tier system (Free / Pro / Team) — Checkout, Customer Portal, webhook sync, monthly upload quota enforced before storage is even touched.",
        },
        {
          capability: "PDF / CSV / Code Viewer",
          what: "Split-pane viewer with citation highlight overlay for PDFs; dedicated table viewer for CSV; syntax-highlighted, line-numbered viewer for code.",
        },
        {
          capability: "Export & Sharing",
          what: "Export any conversation to PDF or DOCX, generate a public read-only share link.",
        },
        {
          capability: "Onboarding & Demo Document",
          what: 'Auto-seeded "Getting Started" PDF on first visit, guided tour walking through upload → ask → cite.',
        },
      ],
      gallery: [
        {
          src: "/projects/excerpta-ai/Capture d’écran 2026-09-04 181623.jpg",
          caption: "Loading Screen",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-2026-09-04-18_14_32.png",
          caption: "Landing Page",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-2026-09-04-18_18_04.png",
          caption: "Landing Page — Light Mode",
        },
        {
          src: "/projects/excerpta-ai/screencapture-localhost-3000-2026-09-04-18_23_59.png",
          caption: "Landing Page (FR)",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-sign-in-2026-09-04-18_14_51.png",
          caption: "Sign In",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-sign-up-2026-09-04-18_15_02.png",
          caption: "Sign Up",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-forgot-password-2026-09-04-18_15_11.png",
          caption: "Reset Password",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-pricing-2026-09-04-18_15_21.png",
          caption: "Pricing Page",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-privacy-2026-09-04-18_15_49.png",
          caption: "Privacy Policy",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-terms-2026-09-04-18_15_40.png",
          caption: "Terms of Service",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-privacyiop-2026-09-04-18_16_02.png",
          caption: "404 — Page Not Found",
        },
        {
          src: "/projects/excerpta-ai/screencapture-localhost-3000-2026-09-04-18_31_21.png",
          caption: "Landing Page — Mobile",
        },
        {
          src: "/projects/excerpta-ai/screencapture-localhost-3000-sign-in-2026-09-04-18_31_45.png",
          caption: "Sign In — Mobile",
        },
        {
          src: "/projects/excerpta-ai/screencapture-localhost-3000-sign-up-2026-09-04-18_31_38.png",
          caption: "Sign Up — Mobile",
        },
        {
          src: "/projects/excerpta-ai/screencapture-localhost-3000-forgot-password-2026-09-04-18_31_52.png",
          caption: "Reset Password — Mobile",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-dashboard-2026-09-04-18_51_04.png",
          caption: "Dashboard",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-dashboard-2026-09-04-18_52_14.png",
          caption: "Dashboard — Collapsed Sidebar",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-dashboard-2026-09-04-18_52_31.png",
          caption: "Command Palette",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-dashboard-2026-09-04-18_52_56.png",
          caption: "Command Palette — Search Results",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-dashboard-2026-09-04-19_24_07.png",
          caption: "Dashboard — Signed In",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-2026-09-04-18_50_21.png",
          caption: "Documents — My Documents",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-2026-09-04-18_50_28.png",
          caption: "Guided Tour — Your Workspace",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-2026-09-04-18_50_34.png",
          caption: "Guided Tour — Upload a Document",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-2026-09-04-18_50_42.png",
          caption: "Guided Tour — Ask a Question",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-2026-09-04-22_57_23.png",
          caption: "Documents — 1 Conversation",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-2026-09-04-23_05_12.png",
          caption: "Upload Document Modal",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-2026-09-05-00_20_17.png",
          caption: "Documents — 3 Files",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-2026-09-05-00_23_42.png",
          caption: "Upload Limit Reached",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-cmtn6vvy0000104l8mjzreew3-2026-09-04-18_53_28.png",
          caption: "Reading Document — Processing",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-cmtnfpuwy000104l15or76r6n-2026-09-04-22_57_39.png",
          caption: "Document Chat — Ask a Question",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-cmtnfpuwy000104l15or76r6n-2026-09-04-22_58_30.png",
          caption: "Document Chat — Cited Answer",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-cmtnfpuwy000104l15or76r6n-2026-09-04-22_58_59.png",
          caption: "Document Chat — Follow-up Citation",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-cmtnfpuwy000104l15or76r6n-2026-09-04-22_59_32.png",
          caption: "Document Chat — Summarized Answer",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-cmtngnqw3000005l2667kp86p-2026-09-04-23_23_44.png",
          caption: "Name Your First Collection",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-cmtngvgmc000105l2o8js5ivw-2026-09-04-23_32_18.png",
          caption: "Document Chat — Multi-Turn with Citations",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-cmtnip9lz000704kv0ih4y6j4-2026-09-05-00_21_07.png",
          caption: "Add to Collection — Auto-Assigned",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-cmtnip9lz000704kv0ih4y6j4-2026-09-05-00_21_26.png",
          caption: "Add to Collection — Create New",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-cmtnip9lz000704kv0ih4y6j4-2026-09-05-00_21_46.png",
          caption: "Document Chat — Priority Key Explained",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-cmtnip9lz000704kv0ih4y6j4-2026-09-05-00_22_05.png",
          caption: "Document Chat — GitHub Issue Citation",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-collections-2026-09-04-18_51_15.png",
          caption: "Collections — Empty State",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-collections-2026-09-04-22_59_53.png",
          caption: "Collections — Auto-Assigned",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-collections-2026-09-04-23_27_56.png",
          caption: "Collection Detail — Documents List",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-collections-2026-09-04-23_28_07.png",
          caption: "New Collection Created",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-collections-2026-09-04-23_30_28.png",
          caption: "Add Documents to Collection",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-collections-2026-09-04-23_30_38.png",
          caption: "Add Documents — Selected",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-collections-2026-09-05-00_22_55.png",
          caption: "Collections Overview",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-analytics-2026-09-04-18_51_29.png",
          caption: "Analytics — Empty State",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-analytics-2026-09-05-00_23_32.png",
          caption: "Analytics — Usage Over Time",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-history-2026-09-04-18_51_22.png",
          caption: "History — Empty State",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-history-2026-09-05-00_23_08.png",
          caption: "History — Conversation List",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-history-2026-09-05-00_23_23.png",
          caption: "History — Search Results",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-settings-2026-09-04-18_51_38.png",
          caption: "Settings — Profile",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-settings-2026-09-04-18_51_45.png",
          caption: "Settings — Appearance",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-settings-2026-09-04-18_51_49.png",
          caption: "Settings — Billing",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-settings-2026-09-04-18_51_57.png",
          caption: "Settings — Delete Account",
        },
        {
          src: "/projects/excerpta-ai/screencapture-accounts-google-v3-signin-accountchooser-2026-09-04-18_49_35.png",
          caption: "Google Sign-In — Account Chooser",
        },
        {
          src: "/projects/excerpta-ai/Capture d’écran 2026-09-04 232316.jpg",
          caption: "Document Chat — Parameter Explanation",
        },
        {
          src: "/projects/excerpta-ai/Capture d’écran 2026-09-04 232705.jpg",
          caption: "Document Chat — Scaffolding vs Substitution",
        },
        {
          src: "/projects/excerpta-ai/Capture d’écran 2026-09-05 002007.jpg",
          caption: "Document Chat — Insufficient Evidence Response",
        },
        {
          src: "/projects/excerpta-ai/Capture d’écran 2026-09-05 002245.jpg",
          caption: "Document Chat — Framework Attribution",
        },
        {
          src: "/projects/excerpta-ai/Capture d’écran 2026-09-05 011553.jpg",
          caption: "Analytics — Pro Plan Usage",
        },
        {
          src: "/projects/excerpta-ai/screencapture-checkout-stripe-c-pay-cs-test-a1Ow8EN1fLeAbg9yU8HN60AZ1WPJq8kZ05KabDFWEbj2Oxga3ecJtaCtDf-2026-09-05-00_55_01.png",
          caption: "Stripe Checkout — Upgrade to Pro",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-analytics-2026-09-05-01_15_16.png",
          caption: "Analytics — Documents Per Week Detail",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-collections-2026-09-05-01_14_40.png",
          caption: "Collections — 15 Collections",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-dashboard-2026-09-05-00_55_59.png",
          caption: "Dashboard — Free Plan",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-dashboard-2026-09-05-01_14_13.png",
          caption: "Dashboard — Pro Plan",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-2026-09-05-01_14_22.png",
          caption: "Documents — Page 1 of 6",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-documents-2026-09-05-01_14_33.png",
          caption: "Documents — Page 5 of 6",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-history-2026-09-05-01_14_46.png",
          caption: "History — Page 1 of 12",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-history-2026-09-05-01_14_54.png",
          caption: "History — Page 2 of 12",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-history-2026-09-05-01_15_03.png",
          caption: "History — Page 12 of 12",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-settings-2026-09-05-00_54_20.png",
          caption: "Settings — Billing (Limit Reached)",
        },
        {
          src: "/projects/excerpta-ai/screencapture-excerpta-chatbot-document-vercel-app-settings-2026-09-05-00_55_17.png",
          caption: "Settings — Billing (Pro Plan)",
        },
      ],
    },
  },
  {
    icon: "ShieldCheck",
    title: "Sigilla",
    description:
      "No-code AI support agents trained on your docs and embedded on any site in one line — every answer sealed by its source, with live human handoff, conversation analytics, and a full multi-tenant SaaS shell.",
    metrics: [
      "Dual-AI Engine",
      "Cited RAG Answers",
      "<5 KB Widget",
      "Human Handoff",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Prisma 7",
      "Neon Postgres",
      "pgvector",
      "Better Auth",
      "Groq",
      "Gemini",
      "Stripe",
      "Vercel Blob",
      "Cheerio",
      "Notion API",
      "next-intl",
      "Vitest",
      "Playwright",
    ],
    category: "ai",
    logoImage: "/sigilla-icon.svg",
    published: true,
    details: {
      longDescription:
        "Sigilla is a multi-tenant RAG support platform engineered as a production SaaS — a portfolio cornerstone that shows how to ship AI support that stays honest. Businesses connect their PDFs, website or Notion workspace, shape an agent's tone and boundaries, and embed it anywhere with a single script tag. Every answer is grounded in retrieved sources and sealed with clickable citations; when the similarity score falls below a threshold the business controls, the agent declines instead of guessing and hands the conversation to a human. Around that core: a dependency-free widget under 5 KB, a live conversation inbox, analytics that surface knowledge gaps, a public REST API, and 3-tier Stripe billing — all running on a $0, zero-maintenance stack.",
      highlights: [
        "Citation-first RAG — every claim points to its source, and the agent declines rather than guesses",
        "Sub-5 KB embeddable widget — Shadow DOM isolated, dependency-free, budget enforced in CI",
        "Dual-AI fallback architecture — Groq primary with automatic Gemini fallback, model names in config",
        "Human-in-the-loop by design — automatic escalation after two unanswered questions, live takeover from the inbox",
        "Zero-maintenance $0 stack — no cron, no services that pause, quotas and rate limits stored in Postgres",
        "Security hardened — SSRF-guarded crawler, HMAC-signed jobs, origin allowlist, CSP, read-only demo enforced at the auth layer",
        "Release-gated quality — unit and Playwright end-to-end suites plus a 216-test campaign run on production before launch",
        "Accessible and bilingual — WCAG 2.1 AA checks, full keyboard support, English and French throughout",
        'Design system discipline — "Noir Bordeaux" palette with bordeaux reserved for fills and citation seals, in dark and light',
      ],
      status: "Live",
      version: "1.0",
      live: "https://siguilla-customer-bot.vercel.app/",
      playground: "https://siguilla-customer-bot.vercel.app/demo",
      github: "https://github.com/SaadaniMohamedAmine/siguilla-customer-bot",
      videoEmbed:
        "https://drive.google.com/file/d/1VNEOZFZN4byt3u2kB57oZ2dSedsww0i3/preview",
      capabilities: [
        {
          capability: "Cited RAG Answers",
          what: 'Every response streams with numbered citation seals; each seal links to the exact page or URL it was drawn from, listed under a "Sealed by N sources" line.',
        },
        {
          capability: "Dual-AI Orchestrator",
          what: "Groq primary for generation, Gemini as automatic fallback before the first token streams — Gemini embeddings (768d) searched with pgvector HNSW.",
        },
        {
          capability: "Embeddable Widget",
          what: "Vanilla TypeScript, zero dependencies, Shadow DOM isolation, SSE streaming — under 5 KB gzip, enforced in CI, with an origin allowlist and per-IP rate limiting.",
        },
        {
          capability: "Multi-Source Ingestion",
          what: "PDF uploads, a polite website crawler (sitemap, robots.txt, same-domain, up to 100 pages) and Notion OAuth — processed in HMAC-signed chained batches with incremental re-sync.",
        },
        {
          capability: "Honest Fallback & Human Handoff",
          what: "Below the similarity threshold the agent declines without calling the LLM; after two misses the conversation is escalated, and a teammate takes over live from the inbox.",
        },
        {
          capability: "Conversation Inbox & Analytics",
          what: "Filterable inbox with retrieval details per answer; analytics for resolution rate, satisfaction, fallback rate, most-cited sources and unanswered questions.",
        },
        {
          capability: "Widget Designer",
          what: "Colors with automatic contrast, theme, position, avatar, welcome message and suggestions — previewed live on desktop and mobile before publishing.",
        },
        {
          capability: "Multi-Tenant SaaS Shell",
          what: "Better Auth organizations with roles and invite links, plan-aware limits, Stripe 3-tier billing (Free / Pro / Team) with monthly quotas reset without cron.",
        },
        {
          capability: "Public REST API",
          what: "Organization-scoped API keys shown once, streaming or JSON chat endpoint, conversation export, normalized errors and per-key rate limits.",
        },
        {
          capability: "One-Click Live Demo",
          what: 'A seeded "Maison Démo" workspace with 90 days of realistic data, read-only by design, plus two illustrative client sites running the real widget.',
        },
      ],
      gallery: [
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-2026-10-30-18_14_55.png",
          caption: "Landing Page",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-2026-10-30-18_16_48.png",
          caption: "Landing Page — Full Scroll (FR)",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-2026-10-30-18_18_25.png",
          caption: "Landing Page — Mobile",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-design-system-2026-10-30-18_17_43.png",
          caption: "Design System",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-pricing-2026-10-30-18_15_15.png",
          caption: "Pricing",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-atelier-lune-2026-10-30-18_24_17.png",
          caption: "Atelier Lune — Client Site with Concierge Teaser",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-atelier-lune-2026-10-30-21_04_32.png",
          caption: "Widget — Shipping Times, Cited Answer",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-atelier-lune-2026-10-30-21_04_45.png",
          caption: 'Widget — "Sealed by 1 source" Citation',
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-atelier-lune-collections-2026-10-30-18_24_40.png",
          caption: "Atelier Lune — Collections",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-atelier-lune-shipping-2026-10-30-21_05_04.png",
          caption: "Atelier Lune — Shipping Policy",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-ledgerline-2026-10-30-18_25_01.png",
          caption: "Ledgerline — Help Center Client Site",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-ledgerline-2026-10-30-18_25_26.png",
          caption: "Ledgerline — Help Center, Second View",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-widget-preview-2026-10-30-18_23_51.png",
          caption: "Widget Preview — Welcome & Suggestions",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-widget-preview-2026-10-30-18_24_02.png",
          caption: "Widget Preview — Conversation",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-widget-preview-2026-10-30-21_14_09.png",
          caption: 'Widget Preview — Fallback & "Talk to a human"',
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-widget-preview-2026-10-30-21_17_17.png",
          caption: "Widget Preview — Human Handoff",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 195306.jpg",
          caption: "Agents — Empty State",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 195653.jpg",
          caption: "Create Agent — Identity",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 195719.jpg",
          caption: "Add a Source — PDF, Website, Notion",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 195746.jpg",
          caption: "Sources — Crawl Queued",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 195805.jpg",
          caption: "Sources — Crawling 16/23",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 195815.jpg",
          caption: "Sources — Ready (18 Pages, 25 Chunks)",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 195826.jpg",
          caption: "Embed — One-Line Script",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-2026-10-30-18_21_24.png",
          caption: "Agents — List",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-2026-10-30-20_30_53.png",
          caption: "Agents — List (2 Agents)",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-2026-10-30-20_59_28.png",
          caption: "Agents — List (3 Agents)",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmv82kpum0002b0w3c5oxot91-2026-10-30-18_22_47.png",
          caption: "Agent — Overview",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmv82kpum0002b0w3c5oxot91-playground-2026-10-30-18_23_01.png",
          caption: "Agent — Playground",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmv82kpum0002b0w3c5oxot91-settings-2026-10-30-18_23_19.png",
          caption: "Agent — Settings",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmv82kpum0002b0w3c5oxot91-sources-2026-10-30-18_22_52.png",
          caption: "Agent — Sources",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmv82kpum0002b0w3c5oxot91-widget-2026-10-30-18_23_09.png",
          caption: "Agent — Widget Designer",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmv82kpqj0001b0w3ii1ofbww-2026-10-30-18_25_50.png",
          caption: "Agent — Overview",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmv82kpqj0001b0w3ii1ofbww-widget-2026-10-30-18_26_02.png",
          caption: "Agent — Widget Designer",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmvvc35mi000108lgxtmp8j4u-2026-10-30-19_58_39.png",
          caption: "Agent — Overview",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmvvc35mi000108lgxtmp8j4u-widget-2026-10-30-20_00_55.png",
          caption: "Agent — Widget Designer",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmvvce0ux0000row3rhvqydws-2026-10-30-20_31_02.png",
          caption: "Agent — Overview",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmvvce0ux0000row3rhvqydws-playground-2026-10-30-20_31_41.png",
          caption: "Agent — Playground",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmvvce0ux0000row3rhvqydws-sources-2026-10-30-20_31_09.png",
          caption: "Agent — Sources",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmvvce0ux0000row3rhvqydws-widget-2026-10-30-20_32_01.png",
          caption: "Agent — Widget Designer",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-agents-cmvvdkt5m00gg5kw3tg1f5mmd-widget-2026-10-30-21_01_24.png",
          caption: "Agent — Widget Designer",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 212010.jpg",
          caption: "Playground — Retrieval Inspector & Matched Sources",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 182150.jpg",
          caption: "Conversations — Demo Workspace",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 203222.jpg",
          caption: "Conversations — Inbox",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 203241.jpg",
          caption: "Conversations — Needs Human, Knowledge Gap Detected",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 203306.jpg",
          caption: "Conversations — Human Joined",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 205953.jpg",
          caption: "Conversations — Pro Plan Inbox",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 210021.jpg",
          caption: "Conversation — Cited Answer (83% Match)",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 211537.jpg",
          caption: "Conversations — Klarna Handoff Requested",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 211626.jpg",
          caption: "Conversations — Human Takes Over",
        },
        {
          src: "/projects/sigilla-ai/Capture d’écran 2026-10-30 211712.jpg",
          caption: "Conversations — Human Reply",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-analytics-2026-10-30-18_21_57.png",
          caption: "Analytics — Demo Workspace",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-analytics-2026-10-30-20_33_18.png",
          caption: "Analytics — Free Plan",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-analytics-2026-10-30-20_59_37.png",
          caption: "Analytics — Pro Plan",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-settings-2026-10-30-18_22_06.png",
          caption: "Settings — Profile",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-settings-2026-10-30-18_22_13.png",
          caption: "Settings — Organization & Members",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-settings-2026-10-30-18_22_19.png",
          caption: "Settings — Billing (Pro Usage)",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-settings-2026-10-30-18_22_25.png",
          caption: "Settings — API Keys",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-settings-2026-10-30-18_22_31.png",
          caption: "Settings — Integrations",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-settings-2026-10-30-20_33_30.png",
          caption: "Billing — Free Plan Limits",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-settings-2026-10-30-20_33_48.png",
          caption: "API Keys — Locked on Free",
        },
        {
          src: "/projects/sigilla-ai/screencapture-checkout-stripe-c-pay-cs-test-a1zrU8yVLcZ3BMzP75WetIpo87G7UuxNLzXQoBss9pIhmAGjWOqyCC5nqw-2026-10-30-20_34_43.png",
          caption: "Stripe Checkout (Test Mode)",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-settings-2026-10-30-20_35_01.png",
          caption: "Billing — Pro Plan After Upgrade",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-settings-2026-10-30-21_00_41.png",
          caption: "Settings — Organization Members",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-settings-2026-10-30-21_01_04.png",
          caption: "Billing — Pro Plan Usage",
        },
        {
          src: "/projects/sigilla-ai/screencapture-app-notion-install-integration-2026-10-30-21_20_30.png",
          caption: "Notion — Authorize Integration",
        },
        {
          src: "/projects/sigilla-ai/screencapture-app-notion-install-integration-2026-10-30-21_20_47.png",
          caption: "Notion — Select Pages",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-settings-2026-10-30-21_20_59.png",
          caption: "Integrations — Notion Connected",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-docs-2026-10-30-18_15_33.png",
          caption: "Docs",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-docs-sources-2026-10-30-18_15_51.png",
          caption: "Docs — Sources",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-docs-embed-2026-10-30-18_16_01.png",
          caption: "Docs — Embed",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-docs-api-2026-10-30-18_16_18.png",
          caption: "Docs — API",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-docs-plans-2026-10-30-18_16_32.png",
          caption: "Docs — Plans",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-privacy-2026-10-30-18_17_20.png",
          caption: "Privacy Policy",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-terms-2026-10-30-18_17_27.png",
          caption: "Terms of Service",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-sign-in-2026-10-30-18_18_56.png",
          caption: "Sign In",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-sign-up-2026-10-30-18_19_07.png",
          caption: "Sign Up",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-sign-up-2026-10-30-18_20_06.png",
          caption: "Sign Up (Alt)",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-forgot-password-2026-10-30-18_19_19.png",
          caption: "Reset Password",
        },
        {
          src: "/projects/sigilla-ai/screencapture-siguilla-customer-bot-vercel-app-hihi-2026-10-30-21_02_29.png",
          caption: "404 — Page Not Found",
        },
      ],
    },
  },
  {
    icon: "FileText",
    title: "AI Resume Analyzer",
    description:
      "Upload a CV and a job description — AI scores the match, highlights gaps, and rewrites weak sections to boost application success.",
    metrics: ["+35% match rate", "ATS-optimized", "3s analysis"],
    stack: ["Next.js", "OpenAI API", "PDF.js", "Tailwind CSS"],
    category: "ai",
    details: {
      longDescription:
        "Candidates upload their resume and a target job description. The AI engine scores keyword alignment, identifies missing skills, and rewrites underperforming bullet points using industry-standard phrasing.",
      highlights: [
        "ATS keyword scoring against job postings",
        "AI-powered bullet point rewriter",
        "Skills gap heatmap visualization",
        "Export optimized resume as PDF",
      ],
      status: "Completed",
    },
  },
  {
    icon: "PenTool",
    title: "AI Content Generator",
    description:
      "SaaS platform generating SEO-optimized blog posts, social copy, and product descriptions from a simple prompt.",
    metrics: ["10K+ outputs/mo", "8 content types", "SEO scoring"],
    stack: ["React", "GPT-4o", "Express.js", "MongoDB"],
    category: "ai",
    details: {
      longDescription:
        "A multi-format content generation SaaS. Users provide a topic and tone, and the platform produces ready-to-publish blog articles, LinkedIn posts, email newsletters, and product descriptions — each scored for SEO quality.",
      highlights: [
        "8 content formats supported",
        "Built-in Flesch readability score",
        "Bulk generation mode (up to 50 pieces)",
        "Stripe billing with usage-based pricing",
      ],
      status: "Completed",
    },
  },
  {
    icon: "MessageSquare",
    title: "AI Chat Support Bot",
    description:
      "Conversational AI agent handling multi-intent customer support — trained on product docs and escalating to human when needed.",
    metrics: ["−60% ticket volume", "92% resolution rate", "24/7 uptime"],
    stack: ["React", "Claude API", "Node.js", "Firebase"],
    category: "ai",
    details: {
      longDescription:
        "An intelligent customer support chatbot trained on company documentation. It resolves common queries autonomously, detects frustrated users, and seamlessly escalates to a human agent with full conversation context.",
      highlights: [
        "RAG-powered knowledge base from product docs",
        "Sentiment analysis for escalation triggers",
        "Live agent handoff with full history",
        "Dashboard tracking resolution metrics",
      ],
      status: "Live",
    },
  },
  {
    icon: "Mic",
    title: "AI Meeting Transcriber",
    description:
      "Upload or record meetings — AI transcribes, identifies speakers, and extracts action items and key decisions automatically.",
    metrics: ["95% accuracy", "Speaker detection", "Auto summaries"],
    stack: ["React", "Whisper API", "GPT-4o", "Node.js"],
    category: "ai",
    details: {
      longDescription:
        "Drop in a meeting recording and receive a structured summary within seconds. Speaker diarization identifies who said what, while GPT-4o extracts decisions, action items, and deadlines into a shareable document.",
      highlights: [
        "Speaker diarization for up to 10 participants",
        "Action item extraction with assignee tagging",
        "Supports MP3, MP4, WAV formats",
        "Notion & Slack export integration",
      ],
      status: "Completed",
    },
  },
  {
    icon: "Briefcase",
    title: "AI Job Matcher",
    description:
      "Embedding-based matching engine that scores candidate profiles against job descriptions for precision recruitment.",
    metrics: ["+45% hire quality", "3x faster screening", "Bias detection"],
    stack: ["Next.js", "OpenAI Embeddings", "PostgreSQL", "Python"],
    category: "ai",
    details: {
      longDescription:
        "A B2B recruitment tool that vectorizes both candidate CVs and job descriptions using OpenAI embeddings, then ranks candidates by semantic similarity. Includes a bias detection layer to flag potentially discriminatory criteria.",
      highlights: [
        "Semantic match score (0–100) per candidate",
        "Bulk screening of 500+ CVs in under 60s",
        "Bias detection on job description language",
        "ATS integration via REST API",
      ],
      status: "Completed",
    },
  },
  {
    icon: "LayoutTemplate",
    title: "AI UI Generator",
    description:
      "Describe a UI in plain text — receive production-ready React components with Tailwind CSS in seconds.",
    metrics: ["React output", "Tailwind CSS", "Copy-paste ready"],
    stack: ["Next.js", "Claude API", "TypeScript", "Tailwind CSS"],
    category: "ai",
    details: {
      longDescription:
        'Type a description like "a login form with Google OAuth and a forgot password link" and receive a fully functional React + Tailwind component. Supports dark mode, responsive variants, and accessibility attributes.',
      highlights: [
        "Natural language → React component in <5s",
        "Dark mode & responsive variants auto-included",
        "ARIA attributes for accessibility compliance",
        "Component history and favorites library",
      ],
      status: "In Progress",
    },
  },
  {
    icon: "Gauge",
    title: "AI Performance Auditor",
    description:
      "Paste a URL — AI runs Lighthouse, interprets the results, and outputs a prioritized fix plan with code snippets.",
    metrics: ["LCP · FID · CLS", "Auto fix plan", "Before/after diff"],
    stack: ["React", "Lighthouse API", "Claude API", "Node.js"],
    category: "ai",
    details: {
      longDescription:
        "Combines Google Lighthouse with AI interpretation. Instead of reading raw metrics, users receive a plain-English diagnosis and a prioritized list of fixes ranked by impact — each with a ready-to-apply code snippet.",
      highlights: [
        "Full Core Web Vitals analysis",
        "AI-ranked fix list by ROI",
        "Code snippets for each recommendation",
        "Historical score tracking over time",
      ],
      status: "Completed",
    },
  },
  {
    icon: "Map",
    title: "AI Roadmap Planner",
    description:
      "Input business goals and team capacity — AI generates a prioritized product roadmap with effort estimates and dependencies.",
    metrics: ["MoSCoW scoring", "Dependency graph", "Export to Jira"],
    stack: ["React", "Claude API", "D3.js", "Node.js"],
    category: "ai",
    details: {
      longDescription:
        "Product managers input objectives, available team capacity, and existing backlog items. The AI applies MoSCoW prioritization, estimates story points, identifies blockers, and outputs a quarter-by-quarter roadmap with a dependency graph.",
      highlights: [
        "MoSCoW + RICE scoring framework",
        "Interactive dependency graph (D3.js)",
        "Capacity planning by team role",
        "Export to Jira, Notion, and CSV",
      ],
      status: "Completed",
    },
  },
  {
    icon: "FlaskConical",
    title: "AI Test Case Generator",
    description:
      "Paste a React component — AI generates comprehensive Jest + RTL test cases covering happy paths, edge cases, and accessibility.",
    metrics: ["80%+ coverage", "RTL best practices", "A11y checks"],
    stack: ["React", "Claude API", "Jest", "Testing Library"],
    category: "ai",
    details: {
      longDescription:
        "Paste any React component and receive a full Jest + React Testing Library test suite. The AI identifies all interactive states, error boundaries, and accessibility requirements — outputting copy-paste-ready test files.",
      highlights: [
        "Covers happy path, edge cases, and error states",
        "Accessibility assertions (ARIA, keyboard nav)",
        "Mock generation for API calls and context",
        "Coverage report estimation before running",
      ],
      status: "In Progress",
    },
  },

  // ── FRONTEND SHOWCASES ──────────────────────────────────────────────────────
  {
    icon: "Globe",
    title: "Personal Portfolio v3",
    description:
      "This very site — a high-performance portfolio built with React and Vite, featuring a custom design system, animations, and an embedded AI chat.",
    metrics: ["100 Lighthouse score", "Custom CSS system", "Embedded AI chat"],
    stack: ["React", "Vite", "TypeScript", "Custom CSS"],
    category: "frontend",
    details: {
      longDescription:
        "A handcrafted portfolio built without UI libraries — every animation, layout, and component is custom CSS. Features a hexagonal hero photo, scroll-driven fade-ins, a splash loader, and an embedded Claude AI chat widget.",
      highlights: [
        "Zero UI framework — 100% custom CSS",
        "Scroll-driven Intersection Observer animations",
        "Embedded Claude AI chat with streaming",
        "Perfect Lighthouse score (Performance · A11y · SEO)",
      ],
      status: "Live",
    },
  },
  {
    icon: "Layers",
    title: "Design System Library",
    description:
      "A reusable component library with 40+ fully documented React components, design tokens, and Storybook integration.",
    metrics: ["40+ components", "Storybook docs", "TypeScript-first"],
    stack: ["React", "TypeScript", "Storybook", "CSS Modules"],
    category: "frontend",
    details: {
      longDescription:
        "An enterprise-grade design system built for a SaaS product team. Covers atoms (buttons, inputs, badges) through organisms (modals, data tables, command palettes) with full Storybook documentation and accessibility compliance.",
      highlights: [
        "Design tokens synced from Figma via plugin",
        "Full WCAG 2.1 AA compliance",
        "Theming support (light, dark, brand)",
        "Rollup bundle with tree-shaking support",
      ],
      status: "Completed",
    },
  },
  {
    icon: "TrendingUp",
    title: "Interactive Data Viz Dashboard",
    description:
      "A browser-based analytics dashboard with 12 chart types, drill-down filters, and real-time WebSocket data feeds.",
    metrics: ["12 chart types", "Real-time feeds", "Drill-down filters"],
    stack: ["React", "D3.js", "Chart.js", "WebSockets"],
    category: "frontend",
    details: {
      longDescription:
        "An interactive analytics dashboard for visualizing large datasets in the browser. Users can switch between 12 chart types, apply cross-filter drill-downs, and watch data update live via WebSocket feeds — all with smooth 60fps transitions.",
      highlights: [
        "D3.js custom force-directed graph",
        "Cross-filter brush selection across charts",
        "CSV / JSON data import",
        "Export to PNG, SVG, and PDF",
      ],
      status: "Completed",
    },
  },
  {
    icon: "Gamepad2",
    title: "Front-End Game Applications",
    description:
      "Scalable, high-performance browser-based game applications with seamless API integration, optimized for Core Web Vitals.",
    metrics: ["+40% CWV score", "Smooth 60fps", "Mobile-ready"],
    stack: ["React.js", "REST APIs", "Tailwind CSS", "Material UI"],
    category: "frontend",
    details: {
      longDescription:
        "A suite of browser-based game applications for a gaming SaaS platform. Engineered with React.js for component reusability, these apps deliver smooth 60fps interactions, real-time leaderboards, and responsive layouts across all screen sizes.",
      highlights: [
        "60fps animations via requestAnimationFrame",
        "40% improvement in Core Web Vitals scores",
        "Real-time leaderboard via REST polling",
        "Fully responsive down to 320px viewports",
      ],
      status: "Live",
    },
  },
  {
    icon: "Sparkles",
    title: "CSS Animation Kit",
    description:
      "60+ production-ready CSS animation presets packaged as a lightweight utility library with zero JavaScript dependencies.",
    metrics: ["60+ animations", "< 4KB gzipped", "Zero dependencies"],
    stack: ["CSS3", "JavaScript", "Rollup", "PostCSS"],
    category: "frontend",
    details: {
      longDescription:
        "A plug-and-play animation library covering entrance effects, loaders, micro-interactions, and scroll-triggered transitions. Available as a CDN drop-in or npm package, with utility class naming inspired by Animate.css but built from scratch.",
      highlights: [
        "60+ animations across 8 categories",
        "Under 4KB gzipped with tree-shaking",
        "CSS custom property overrides for duration/easing",
        "Interactive demo playground with live preview",
      ],
      status: "Completed",
    },
  },

  // ── SAAS & DASHBOARDS ───────────────────────────────────────────────────────
  {
    icon: "GraduationCap",
    title: "E-Learning Platform",
    description:
      "Full-stack learning platform enabling 3,000+ students to access courses with real-time progress tracking, video streaming, and quiz submissions.",
    metrics: ["3K+ students", "95% uptime", "−40% load time"],
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    category: "saas",
    details: {
      longDescription:
        "A MERN-stack e-learning platform built during a GoMyCode bootcamp internship. Supports course enrollment, video streaming with progress tracking, multi-step quizzes, and instructor dashboards — handling 50+ concurrent requests per second.",
      highlights: [
        "Video streaming with adaptive bitrate",
        "Real-time quiz scoring and feedback",
        "RESTful API handling 50+ req/s",
        "40% faster load times via code splitting",
      ],
      status: "Completed",
    },
  },
  {
    icon: "BarChart3",
    title: "CRM Analytics Dashboard",
    description:
      "Sales team CRM with pipeline visualization, KPI tracking, and AI-powered deal probability scoring.",
    metrics: ["Pipeline viz", "AI deal scoring", "−30% lost deals"],
    stack: ["React", "Next.js", "Chart.js", "PostgreSQL"],
    category: "saas",
    details: {
      longDescription:
        "A CRM built for a B2B sales team managing a complex multi-stage pipeline. Features Kanban-style deal boards, revenue forecasting charts, activity timelines, and an AI model scoring each deal's close probability based on historical patterns.",
      highlights: [
        "Drag-and-drop Kanban pipeline board",
        "AI deal probability score (ML model)",
        "Revenue forecasting with confidence intervals",
        "Email sequence automation triggers",
      ],
      status: "Completed",
    },
  },
  {
    icon: "ShoppingCart",
    title: "E-Commerce Admin Panel",
    description:
      "Back-office dashboard for managing inventory, orders, discounts, and customer analytics in a single workspace.",
    metrics: ["Real-time orders", "500K SKU support", "Multi-warehouse"],
    stack: ["React", "Redux Toolkit", "Node.js", "MongoDB"],
    category: "saas",
    details: {
      longDescription:
        "An admin panel for a mid-size e-commerce brand. Manages products across multiple warehouses, tracks order fulfillment in real time, handles promotional rules, and surfaces customer LTV analytics — built to replace a slow legacy dashboard.",
      highlights: [
        "Real-time order status with WebSocket push",
        "Multi-warehouse inventory sync",
        "Bulk product import via CSV (500K+ SKUs)",
        "Customer LTV and cohort analysis charts",
      ],
      status: "Live",
    },
  },
  {
    icon: "Users",
    title: "HR Management System",
    description:
      "End-to-end HR platform covering onboarding, leave management, performance reviews, and payroll reporting.",
    metrics: ["−70% HR admin time", "200+ employees", "Payroll export"],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    category: "saas",
    details: {
      longDescription:
        "A comprehensive HR platform for a company of 200+ employees. Automates onboarding checklists, handles leave request workflows, runs 360° performance review cycles, and generates payroll reports — replacing a stack of spreadsheets.",
      highlights: [
        "Automated onboarding task workflows",
        "Leave balance engine with policy enforcement",
        "360° performance review module",
        "Payroll report export to Excel & PDF",
      ],
      status: "Completed",
    },
  },
  {
    icon: "Megaphone",
    title: "Marketing Analytics Platform",
    description:
      "UTM-based campaign tracker with attribution modeling, funnel visualization, and conversion optimization suggestions.",
    metrics: ["+28% ROAS", "Multi-touch attribution", "Funnel viz"],
    stack: ["React", "Node.js", "BigQuery", "Chart.js"],
    category: "saas",
    details: {
      longDescription:
        "A marketing analytics tool for performance teams managing multi-channel campaigns. Tracks UTM sources through the full funnel, applies linear and last-touch attribution models, and surfaces anomalies and optimization opportunities.",
      highlights: [
        "UTM tracking across 10+ channels",
        "Linear, last-touch, and data-driven attribution",
        "Anomaly detection with Slack alerts",
        "A/B test significance calculator built-in",
      ],
      status: "Live",
    },
  },

  // ── REAL-TIME ───────────────────────────────────────────────────────────────
  {
    icon: "Link",
    title: "Job-Worker Matching Platform",
    description:
      "High-traffic platform connecting workers with local opportunities in real-time using geolocation matching, serving 5K+ daily users.",
    metrics: ["5K+ daily users", "−65% hire time", "−50% server response"],
    stack: ["Meteor.js", "React", "Node.js", "MongoDB"],
    category: "realtime",
    details: {
      longDescription:
        "A real-time job matching platform built for Pixelium, matching skilled workers to local employers using geolocation. Features live job feed updates, employer dashboards, and geospatial search — scaling to 5,000 daily active users.",
      highlights: [
        "MongoDB $geoNear geolocation job search",
        "Real-time job feed via Meteor publications",
        "Employer dashboard reducing hire time by 65%",
        "50% server response improvement via query optimization",
      ],
      status: "Completed",
    },
  },
  {
    icon: "PenLine",
    title: "Live Collaboration Whiteboard",
    description:
      "Figma-inspired real-time whiteboard where multiple users draw, drop shapes, and edit together with zero latency.",
    metrics: ["<50ms latency", "10 users/room", "Conflict resolution"],
    stack: ["React", "Socket.io", "Konva.js", "Node.js"],
    category: "realtime",
    details: {
      longDescription:
        "A browser-based collaborative whiteboard supporting up to 10 simultaneous users per room. Built with Konva.js for canvas rendering and Socket.io for real-time sync, with CRDT-inspired conflict resolution to prevent edit collisions.",
      highlights: [
        "<50ms update latency via optimistic UI",
        "CRDT conflict resolution for concurrent edits",
        "Sticky notes, shapes, arrows, freehand draw",
        "Session replay and export to PNG",
      ],
      status: "Completed",
    },
  },
  {
    icon: "TrendingDown",
    title: "Real-Time Crypto Tracker",
    description:
      "WebSocket-powered price dashboard tracking 100+ cryptocurrencies with live alerts, sparklines, and portfolio P&L.",
    metrics: ["100+ coins", "Live WebSocket", "Portfolio P&L"],
    stack: ["React", "WebSockets", "Chart.js", "Node.js"],
    category: "realtime",
    details: {
      longDescription:
        "A real-time cryptocurrency dashboard consuming live WebSocket feeds from exchange APIs. Displays price tickers, 24h sparklines, market cap rankings, and personal portfolio P&L — updating every 500ms with smooth transitions.",
      highlights: [
        "WebSocket feeds from Binance & CoinGecko",
        "500ms price update cycle with smooth animation",
        "Portfolio tracker with cost basis & P&L",
        "Price alert notifications via browser push",
      ],
      status: "Live",
    },
  },

  // ── DEVELOPER TOOLS ─────────────────────────────────────────────────────────
  {
    icon: "Terminal",
    title: "React DevKit CLI",
    description:
      "CLI scaffolding tool that generates a production-ready React project with ESLint, Prettier, Husky, testing, and CI baked in.",
    metrics: ["< 30s setup", "Best practices", "7 templates"],
    stack: ["Node.js", "Commander.js", "Inquirer", "Plop"],
    category: "devtools",
    details: {
      longDescription:
        'A CLI tool answering "how should I start a React project?" — runs an interactive prompt, then scaffolds a fully configured repo with TypeScript, ESLint, Prettier, Husky pre-commit hooks, Vitest, and a GitHub Actions CI pipeline.',
      highlights: [
        "7 project templates (CRA-free, Next.js, Vite...)",
        "Husky + lint-staged pre-commit hooks",
        "GitHub Actions CI workflow included",
        "Path aliases, env validation, and Docker config",
      ],
      status: "Completed",
    },
  },
  {
    icon: "Server",
    title: "API Mock Server",
    description:
      "Drop a JSON schema file — get a fully working REST mock server with CRUD, filtering, and latency simulation in seconds.",
    metrics: ["Zero config", "CRUD auto-gen", "Latency sim"],
    stack: ["Node.js", "Express.js", "JSON Schema", "TypeScript"],
    category: "devtools",
    details: {
      longDescription:
        "A developer tool for frontend teams waiting on backend APIs. Define your data shape in a JSON schema file, run one command, and get a fully functional REST server with CRUD endpoints, query filtering, pagination, and configurable latency — ideal for parallel development.",
      highlights: [
        "Auto-generates CRUD from JSON schema",
        "Query params: filter, sort, paginate",
        "Configurable latency & error rate simulation",
        "Hot-reload on schema file changes",
      ],
      status: "Completed",
    },
  },
  {
    icon: "ClipboardList",
    title: "Code Snippet Manager",
    description:
      "A personal code library app with syntax highlighting, tag-based search, and a browser extension for one-click saving.",
    metrics: ["50+ languages", "Tag search", "Browser ext."],
    stack: ["React", "Electron", "CodeMirror", "SQLite"],
    category: "devtools",
    details: {
      longDescription:
        "A desktop + browser app for saving and retrieving code snippets. Supports 50+ languages with CodeMirror syntax highlighting, full-text and tag-based search, snippet groups, and a browser extension that saves selected code in one click.",
      highlights: [
        "50+ languages with CodeMirror v6",
        "Full-text + tag search with instant results",
        "Browser extension for one-click saving",
        "iCloud / GitHub Gist sync for backup",
      ],
      status: "Live",
    },
  },

  // ── PRODUCT-LED ─────────────────────────────────────────────────────────────
  {
    icon: "Rocket",
    title: "WayConnect Product Strategy",
    description:
      "Led full product lifecycle for a SaaS platform — roadmap planning, sprint facilitation, and cross-team alignment across QA, web dev, and UX.",
    metrics: ["30% faster MVPs", "Multi-team alignment", "4 squads led"],
    stack: ["Scrum", "Figma", "KPIs", "OKRs"],
    category: "product",
    details: {
      longDescription:
        "As Product Tech Manager at WayConnect, I owned the full product lifecycle: defining OKRs with leadership, translating them into sprint-ready backlog items, facilitating ceremonies across 4 cross-functional squads, and tracking delivery velocity — reducing MVP cycle time by 30%.",
      highlights: [
        "Defined quarterly OKRs with C-level stakeholders",
        "Ran Sprint Planning, Standups & Retros for 4 squads",
        "Reduced MVP delivery cycle time by 30%",
        "Coordinated QA, UX, and engineering releases",
      ],
      status: "Completed",
    },
  },
  {
    icon: "CreditCard",
    title: "SaaS Subscription Manager",
    description:
      "Billing and subscription management platform with Stripe integration, plan upgrades, usage metering, and churn prediction.",
    metrics: ["Stripe billing", "Churn −18%", "Usage metering"],
    stack: ["Next.js", "Stripe", "Prisma", "PostgreSQL"],
    category: "product",
    details: {
      longDescription:
        "A full-featured billing backend and customer portal for a B2B SaaS. Handles plan subscriptions, proration on upgrades/downgrades, usage-based billing, invoice generation, and an ML-based churn prediction model that flags at-risk accounts.",
      highlights: [
        "Stripe Webhooks for real-time billing events",
        "Usage metering with per-seat and API-call models",
        "Churn prediction model (18% reduction)",
        "Self-serve customer portal for plan changes",
      ],
      status: "Live",
    },
  },
  {
    icon: "Smartphone",
    title: "Mobile-First PWA",
    description:
      "Offline-ready progressive web app with push notifications, background sync, and a 98 Lighthouse PWA score.",
    metrics: ["98 PWA score", "Offline-ready", "Push notifications"],
    stack: ["React", "Service Workers", "IndexedDB", "Workbox"],
    category: "product",
    details: {
      longDescription:
        "A progressive web app engineered for reliability in low-connectivity environments. Built with Workbox for caching strategy, IndexedDB for offline data persistence, and Web Push for engagement — achieving a perfect PWA score on Lighthouse.",
      highlights: [
        "Stale-while-revalidate caching strategy via Workbox",
        "IndexedDB offline queue with background sync",
        "Web Push notifications (opt-in flow)",
        "98/100 Lighthouse PWA score",
      ],
      status: "Completed",
    },
  },
  {
    icon: "Target",
    title: "B2B Onboarding Flow",
    description:
      "Multi-step onboarding funnel with progress tracking, contextual tooltips, and A/B tested activation triggers — lifting trial-to-paid conversion.",
    metrics: ["+42% activation", "A/B tested", "7-step funnel"],
    stack: ["React", "TypeScript", "Segment", "Mixpanel"],
    category: "product",
    details: {
      longDescription:
        "A product-led onboarding experience for a B2B SaaS targeting SMB companies. The 7-step funnel guides users from signup to their first value moment, with contextual tooltips, checklist gamification, and Mixpanel-tracked A/B tests on CTAs and copy — increasing trial-to-paid conversion by 42%.",
      highlights: [
        "7-step guided onboarding with progress bar",
        "Contextual tooltips tied to user actions",
        "A/B tested CTAs with Mixpanel funnel tracking",
        "42% lift in trial-to-paid activation rate",
      ],
      status: "Live",
    },
  },
];

export const skills: SkillCategory[] = [
  {
    icon: "🤖",
    category: "AI & PRODUCT ENGINEERING",
    items: [
      "Vercel AI SDK",
      "LLM APIs (Gemini, Groq)",
      "Multi-agant (n8n)",
      "Prompt & Evals",
      "Claude Code / Cursor",
      "PRDs & Roadmaps",
      "Agile / Scrum",
      "KPIs & OKRs",
    ],
  },
  {
    icon: "⚡",
    category: "FRONT-END & UI",
    items: [
      "React 19",
      "Next.js 16",
      "TypeScript",
      "Javascript ES6",
      "Tailwind CSS v4",
      "Framer Motion",
      "React Query / Redux",
      "Vitest & Playwright",
      "Figma-to-Code",
    ],
  },
  {
    icon: "🔧",
    category: "Backend & APIs",
    items: [
      "Node.js",
      "Express /NestJs",
      "RESTful APIs",
      "Prisma 7",
      "Neon PostgreSQL",
      "NextAuth v5",
      "Better Auth",
    ],
  },
  {
    icon: "📦",
    category: "Product & Agile",
    items: [
      "Scrum",
      "Kanban",
      "Product Roadmapping",
      "MVP Development",
      "Feature Prioritization",
      "KPIs / OKRs",
      "Figma",
    ],
  },
  {
    icon: "🛠",
    category: "DevOps & Tools",
    items: [
      "GitHub",
      "GitHub Actions",
      "Docker",
      "Vercel",
      "ESLint",
      "Prettier",
      "Vitest",
      "Playwright",
      "Google Analytics",
    ],
  },
];

export const contact: ContactData = {
  email: "mohamedaminesaadani79@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohamed-amine-saadani/",
  github: "https://github.com/SaadaniMohamedAmine",
  location: "Monastir, Tunisia",
};

export const footer: FooterData = {
  text: "© 2026 Mohamed Amine Saadani · Senior Front-End Developer & Product Tech Manager",
  subtext: "Built with passion & Next.js",
};

export const chatSuggestions: string[] = [
  "Tech stack?",
  "Open to work?",
  "Key achievements?",
  "Management experience?",
];
