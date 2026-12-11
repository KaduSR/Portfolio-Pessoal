import type { Project } from "@/lib/content";

export const siteContent = {
  name: "Kadu Ribeiro",
  role: "AI Engineer | AI Integration | LLM Applications | RAG | Intelligent Systems",
  headline: "AI Engineering, LLM Integration and Full Stack development for real business problems.",
  description:
    "AI Engineer with a background in Software Engineering and experience in Full Stack applications, API integration, databases, and automation. I operate at the intersection of artificial intelligence, software development, and telecommunications operations. I developed Fiber.AI with Google Gemini API, self-service features, dynamic PDF generation, and network status lookup. I work with JavaScript, TypeScript, React, Next.js, Node.js, REST APIs, PostgreSQL, MongoDB, Docker, Git, and CI/CD. I also apply experience in telecommunications, CRM, and operational processes to transform business needs into digital solutions.",
  location: "Brazil",
  email: "kaduribeiro@kadudev.com",
};

export const navLinks = [
  { href: "/#sobre", label: "About" },
  { href: "/#projetos", label: "Projects" },
  { href: "/servicos", label: "Services" },
  { href: "/templates", label: "Templates" },
  { href: "/#certificacoes", label: "Education" },
  { href: "/#contato", label: "Contact" },
];

export const highlights = [
  {
    value: "10+",
    label: "years in telecom and ops",
  },
  {
    value: "Full Stack",
    label: "web and integrations",
  },
  {
    value: "AI + APIs",
    label: "system integration",
  },
];

export const hardSkills = [
  { name: "React", category: "Frontend", description: "Componentized interfaces and interactive experiences" },
  { name: "Next.js", category: "Frontend", description: "App Router, rendering and static export" },
  { name: "TypeScript", category: "Frontend", description: "Typed, predictable and scalable applications" },
  { name: "Tailwind CSS", category: "Frontend", description: "Responsive interfaces and consistent visual systems" },
  { name: "Node.js", category: "Backend", description: "APIs, automations and service integration" },
  { name: "PostgreSQL", category: "Data", description: "Relational modeling and data persistence" },
  { name: "Prisma ORM", category: "Data", description: "Typed database access and entity modeling" },
  { name: "Google Gemini API", category: "AI", description: "Generative AI integration in web applications" },
  { name: "jsPDF", category: "Integrations", description: "Dynamic PDF document generation" },
  { name: "REST APIs", category: "Backend", description: "Consumption and integration between platforms" },
  { name: "MongoDB", category: "Data", description: "Non-relational database" },
  { name: "Automation", category: "Backend", description: "Process optimization and operational workflows" },
  { name: "Git and GitHub", category: "Engineering", description: "Versioning and collaboration in development" },
  { name: "GitHub Actions", category: "Engineering", description: "Continuous integration, delivery, and publishing" },
  { name: "Docker", category: "Engineering", description: "Reproducible environments and containerization" },
  { name: "Figma and UX/UI", category: "Product", description: "Research, prototyping and user-centered design" },
  { name: "Design Systems", category: "Product", description: "Components, visual patterns and product consistency" },
  { name: "Telecom and networks", category: "Domain", description: "Operations, technical support and fiber optics" },
];

export const softSkills = [
  {
    name: "Problem solving",
    description: "I investigate causes, connect technical and operational context, and propose viable solutions.",
  },
  {
    name: "Technical communication",
    description: "I translate decisions and needs between teams, business, and end-users.",
  },
  {
    name: "Leadership and collaboration",
    description: "I align priorities, share knowledge, and contribute to team deliveries.",
  },
  {
    name: "Business vision",
    description: "I evaluate impact, efficiency, and value before transforming demands into products.",
  },
  {
    name: "Critical thinking",
    description: "I question assumptions, compare alternatives, and make evidence-based decisions.",
  },
  {
    name: "Continuous learning",
    description: "I evolve practices in engineering, automation, AI, and user experience.",
  },
];

export const journey = [
  {
    title: "AI Engineer | Software Engineering — Pion G Plus",
    period: "Aug/2026 — Present",
    description:
      "Development and evolution of the ERP system, Full Stack applications with JavaScript, TypeScript, React.js and Node.js, REST APIs and persistence with PostgreSQL. Work with software testing, code reviews, requirements analysis, refactoring, Git and Docker.",
  },
  {
    title: "AI Engineer | AI Integration — Nexus Flow Tech",
    period: "May/2026 — Present",
    description:
      "Technical structuring of Artificial Intelligence solutions, research and evaluation of AI and LLM technologies, analysis of industrial automation opportunities, technical consulting, and contribution to intelligent system architecture.",
  },
  {
    title: "DevOps Consultant — Telecom Fiber NET LTDA",
    period: "Nov/2020 — Oct/2026",
    description:
      "Development of the digital platform with React, TypeScript and Vite; integration of Google Gemini API in Fiber.AI; self-service, dynamic PDF generation and network monitoring. Experience in fiber optic infrastructure, BGP, CGNAT and BRAS, connecting software, automation and operations. The resume registers organic referral responsible for 90% of new sales.",
  },
  {
    title: "Installer Technician — Fiber.net",
    period: "Sep/2015 — Oct/2020",
    description:
      "Technical experience in telecommunications and fiber optic infrastructure.",
  },
  {
    title: "Bachelor's, Computer Software Engineering — Anhanguera Educacional",
    period: "Feb/2024 — Jun/2027 (in progress)",
    description:
      "Software Engineering degree in progress.",
  },
  {
    title: "Bachelor's in Administration — Estácio",
    period: "Jan/2021 — Oct/2024",
    description:
      "Administration degree completed in 2024.",
  },
];

export const projects: Project[] = [
  {
    title: "Digital Platform Fiber-NET Telecom",
    category: "Full Stack + AI Integration",
    year: "2025–2026",
    summary: "Full Stack platform with Fiber.AI and self-service",
    description:
      "Digital platform developed end-to-end with React, TypeScript and Vite. Integrates Fiber.AI via Google Gemini API, self-service features, invoice second copy, dynamic PDF generation and real-time network status lookup, with responsive interfaces in Tailwind CSS.",
    image: "/images/fibernet.png",
    imageAlt: "Fiber NET Telecom website screen",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Google Gemini API", "jsPDF"],
    live: "https://fibernettelecom.com/",
    github: "https://github.com/KaduSR/Fiber-NET-Telecom-Web",
    accent: "from-amber-500/20 via-orange-500/10 to-transparent",
    ctaLabel: "View project",
  },
  {
    title: "Aparatus Barbershop",
    category: "Personal Project · Full Stack",
    year: "2025",
    summary: "Full Stack application for appointments and administration",
    description:
      "Full Stack application for appointment management and operations, built with Next.js, React and TypeScript. Uses Server Actions, Prisma ORM and PostgreSQL, authentication and authorization with NextAuth.js, administrative dashboard, scheduling routines and payment integration via Stripe.",
    image: "/images/myflix.webp",
    imageAlt: "Temporary illustrative image for the Aparatus Barbershop project",
    tech: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "NextAuth.js", "Stripe"],
    accent: "from-violet-500/20 via-purple-500/10 to-transparent",
  },
  {
    title: "CRM Automation Dashboard",
    category: "Full Stack · Backend & AI",
    year: "2026",
    summary: "Dashboard for lead management and automation",
    description:
      "Administrative dashboard for lead management, qualification flow automation with LLM integration, and direct CRM integration via REST APIs, developed with Next.js, TypeScript, and PostgreSQL.",
    image: "/images/prompts.png",
    imageAlt: "CRM Automation Dashboard screen",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "REST APIs", "AI"],
    accent: "from-cyan-500/20 via-sky-500/10 to-transparent",
  },
  {
    title: "AI Integration Consultant",
    category: "Consultancy · AI",
    year: "2026",
    summary: "Consulting and implementation of AI solutions",
    description:
      "Specialized consulting in structuring AI-powered workflows, integrating LLMs, and optimizing operational processes using the most advanced technologies in the market.",
    image: "/images/nexus-flow-tech.png",
    imageAlt: "Nexus Flow Tech Logo",
    tech: ["AI Engineering", "LLMs", "Consulting", "Automation"],
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
  },
];

export const contactLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kaduesr/",
  },
  {
    label: "GitHub",
    href: "https://github.com/KaduSR",
  },
  {
    label: "Email",
    href: "mailto:kaduribeiro@kadudev.com",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/5524981721736",
  },
];

export const certifications = [
  {
    title: "Navigation with Expo Router — React Native",
    issuer: "LinkedIn Learning",
    workload: "",
    type: "Course",
    category: "Mobile development",
  },
];

export const templateTranslations: Record<string, { category?: string; tagline?: string; description?: string; features?: string[] }> = {
  "aurora-finance": {
    category: "Landing page",
    tagline: "Your money, with more clarity.",
    description: "Landing page template for fintech or financial products, with clear value proposition, features, indicators and conversion calls.",
    features: ["Hero with CTA", "Benefits block", "Demonstrative indicators", "Frequently asked questions"],
  },
  "nexo-facilities": {
    category: "Site institucional",
    tagline: "Well-kept environments. Efficient operations.",
    description: "Institutional website for facilities services, building maintenance, technical cleaning and corporate space management.",
    features: ["Featured services", "Operational differentiators", "Commercial service", "Demonstrative contact form"],
  },
  "clarear-psicologia": {
    category: "Site profissional",
    tagline: "A space for listening, care and development.",
    description: "Welcoming template for psychologists and service professionals, with presentation, approaches and contact paths.",
    features: ["Professional profile", "Approaches and services", "Frequently asked questions", "Booking CTA"],
  },
  "axis-performance": {
    category: "Site profissional",
    tagline: "Smart training. Consistent evolution.",
    description: "Page for personal trainer or fitness coach, with tracking plans, methodology and initial assessment call.",
    features: ["Tracking plans", "Coach presentation", "Example-identified fictional testimonials", "Evaluation CTA"],
  },
  "lumen-creator": {
    category: "Portfólio",
    tagline: "Ideas that cross borders.",
    description: "Template for creators, consultants and independent professionals, with personal presentation and structure prepared for multilingual content.",
    features: ["Personal hero", "Featured projects", "Illustrative language selector", "Professional links"],
  },
  "terrasul-maquinas": {
    category: "Site institucional",
    tagline: "Structure and movement for large projects.",
    description: "Commercial website for earthmoving, machinery rental and infrastructure works, with services and quote request.",
    features: ["Services and machinery", "Areas served", "Operational differentiators", "Demonstrative quote request"],
  },
  "vitrine-nova": {
    category: "E-commerce",
    tagline: "Choices that match you.",
    description: "Online store template with fictional product catalog, filters, local bag and demonstrative order summary.",
    features: ["Product catalog", "Category filter", "Interactive local bag", "Demonstrative order summary"],
  },
  "clinica-horizonte": {
    category: "Landing page",
    tagline: "Close care at every step.",
    description: "Landing page for clinics and health professionals, with specialties, structure, illustrative schedules and contact CTA.",
    features: ["Specialties", "Clinic presentation", "Illustrative hours", "Booking CTA"],
  },
  "caderno-digital": {
    category: "Blog e conteúdo",
    tagline: "Content to think beyond.",
    description: "Editorial blog model with categories, sample articles and organization ready for future CMS integration.",
    features: ["Editorial cards", "Categories", "Local article search", "CMS-ready structure"],
  },
  "prisma-ai": {
    category: "IA e SaaS",
    tagline: "Transform information into next steps.",
    description: "AI SaaS product landing page, organized into value proposition, capabilities, usage flow and illustrative plans.",
    features: ["Product presentation", "Three-step flow", "Illustrative plans", "Demo CTA"],
  },
  cambioclaro: {
    category: "Aplicação web",
    tagline: "Compare values without complication.",
    description: "Currency conversion mini-app with static rates clearly identified as demo data.",
    features: ["Interactive converter", "Currency selection", "Locally calculated value", "Non-updated rate notice"],
  },
  "fauna-atlas": {
    category: "Aplicação web",
    tagline: "Explore species from an imaginary universe.",
    description: "Interactive catalog of fictional creatures, created as a demonstration of search, filters and detail viewing without third-party brands.",
    features: ["Search by name", "Habitat filters", "Fictional creature cards", "Accessible empty state"],
  },
  climavivo: {
    category: "Aplicação web",
    tagline: "A quick view of the weather.",
    description: "Demo weather dashboard with cities and illustrative conditions; ready to receive a real weather API.",
    features: ["Weather summary", "City switching", "Illustrative forecast", "Demo data notice"],
  },
  "investlab-academy": {
    category: "Educação",
    tagline: "Knowledge before the next decision.",
    description: "Landing page for financial education course, with modules, objectives and commercial presentation without promising gains or financial results.",
    features: ["Course program", "Organized modules", "Fictional instructor", "Demonstrative enrollment CTA"],
  },
  "orbit-files": {
    category: "Catálogo interativo",
    tagline: "Characters, stories and original worlds.",
    description: "Sci-fi directory with illustrative characters and local filters, designed to demonstrate catalog navigation and detail pages.",
    features: ["Fictional character grid", "Search and filter", "Card details", "Responsive layout"],
  },
  nexalabs: {
    category: "Site institucional",
    tagline: "Technology applied to what comes next.",
    description: "Concept website for a fictional technology company, with areas of operation, digital capabilities and institutional presentation.",
    features: ["Corporate hero", "Areas of operation", "Capability blocks", "Commercial CTA"],
  },
  "forma-digital": {
    category: "Galeria digital",
    tagline: "Digital collectibles, in a curated gallery.",
    description: "Digital assets gallery interface with collectible cards and illustrative information; no wallet or blockchain connection.",
    features: ["Piece gallery", "Collection filters", "Asset details", "Prototype notice without transactions"],
  },
  "trilha-academy": {
    category: "Educação",
    tagline: "Learning organized by objectives.",
    description: "Conceptual EAD platform dashboard, with courses, progress and modules to demonstrate a learning area experience.",
    features: ["Course catalog", "Demo progress", "Modules and lessons", "Illustrative student area"],
  },
  tokenview: {
    category: "Dashboard",
    tagline: "Track asset data in a single panel.",
    description: "Cryptoasset dashboard with simulated indicators and conceptual charts. Does not represent real-time quotes or investment recommendation.",
    features: ["Fictional asset table", "Simulated variations", "Summary indicators", "Illustrative data notice"],
  },
  "pulse-industrial": {
    category: "Landing page",
    tagline: "Operational visibility for better decisions.",
    description: "Industrial product page for asset monitoring and maintenance, with conceptual indicators and interface demonstration.",
    features: ["B2B value proposition", "Simulated indicators", "Monitoring flow", "Demo CTA"],
  },
  "hola-profe": {
    category: "Site profissional",
    tagline: "Practical Spanish for real life.",
    description: "Website for a language teacher, with class formats, learning paths and methodology presentation.",
    features: ["Class formats", "Methodology", "Illustrative plans", "Trial class CTA"],
  },
};

export const ui = {
  language: {
    switchToEnglish: "Switch to English",
    switchToPortuguese: "Switch to Portuguese",
  },
  header: {
    homeAria: "Kadu Dev — home",
    logoAlt: "Kadu Dev — Digital Solutions",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    themeToggle: "Toggle theme",
  },
  hero: {
    projectsCta: "View projects and cases",
    contactCta: "Get in touch",
    focusLabel: "Focus areas",
    focus: "AI Integration • LLMs • Full Stack • Automation",
    githubAria: "GitHub",
    linkedinAria: "LinkedIn",
    symbolAlt: "Kadu Dev symbol",
  },
  projectsSection: {
    eyebrow: "Projects",
    title: "Products, automations and digital experiences",
    description: "Projects connecting Full Stack development, APIs, AI-powered workflows and UX decisions grounded in real-world problems.",
    softwareProject: "Software project",
    code: "Code",
    allProjects: "View all projects on GitHub",
    templates: "Explore demo templates",
    viewProject: "View project",
  },
  aboutSection: {
    eyebrow: "About me",
    title: "Code, automation and UX connected to business.",
    description: "I work at the intersection of AI Engineering, LLM integration, Full Stack development and telecommunications operations. I build data-driven applications, APIs and automations that connect operational and business needs to digital solutions.",
    education: "Education",
    educationItems: ["Software Engineering • Anhanguera (2024–2027)", "Business Administration • Estácio (Completed in 2024)"],
    experience: "Experience",
    experienceItems: [
      "AI Engineer | Software Engineering • Pion G Plus • Aug/2026 — Present",
      "AI Engineer | AI Integration • Nexus Flow Tech • May/2026 — Present",
      "DevOps Consultant • Telecom Fiber NET LTDA • Nov/2020 — Oct/2026",
      "Installer Technician • Fiber.net • Sep/2015 — Oct/2020",
    ],
    hardSkills: "Hard Skills",
    hardSkillsDescription: "Technical capabilities demonstrated through software, telecom, automation and product experience.",
    softSkills: "Soft Skills",
    journey: "Journey",
    portraitAlt: "Professional portrait of Kadu Ribeiro wearing a suit",
  },
  certificationsSection: {
    eyebrow: "Continuous learning",
    title: "Education and certifications",
    description: "Additional course listed in the professional resume.",
  },
  contactSection: {
    eyebrow: "Contact",
    title: "Let’s build something strong",
    description: "Open to freelance projects, full-time opportunities and collaborations with teams that value quality and clarity.",
    quickResponse: "Quick response",
    international: "Available for international projects",
    formTitle: "Send a message",
    formDescription: "Prefer something direct? Send an email or connect on LinkedIn. If the project calls for a conversation, I’ll reply with context and next steps.",
  },
  form: {
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@company.com",
    message: "Message",
    messagePlaceholder: "Tell me about the project, goal or role.",
    sending: "Sending...",
    submit: "Send message",
    success: "Message sent successfully.",
    error: "Unable to send right now. Please try again.",
    subject: "Portfolio contact",
  },
  services: {
    eyebrow: "Services",
    title: "AI agents that make your business run lighter.",
    description:
      "I build WhatsApp assistants, follow-up automations and CRM integrations that respond, qualify and keep the conversation — without pulling attention away from operations.",
    ctaWhatsapp: "Request a diagnostic",
    ctaProjects: "View projects",
    services: [
      {
        title: "WhatsApp support",
        description:
          "An agent that answers questions, guides the next step and hands off to a person when the case requires it.",
        points: ["Fast replies", "Lead qualification", "Clear handoff"],
      },
      {
        title: "Follow-up and CRM",
        description:
          "Automated reminders, sequences and CRM updates so no contact slips through the cracks.",
        points: ["Scheduled follow-up", "API integration", "Simple reports"],
      },
      {
        title: "AI integration",
        description:
          "Connect LLMs, RAG and APIs with your system, focusing on where AI genuinely solves the problem.",
        points: ["Custom integration", "Data and permissions", "Testing before launch"],
      },
      {
        title: "Capture page",
        description:
          "A landing page or website to receive inquiries and turn a visit into a conversation.",
        points: ["Offer structure", "Forms and WhatsApp", "Fast and responsive"],
      },
    ],
    howItWorks: {
      eyebrow: "How it works",
      title: "From diagnosis to operation.",
      description:
        "A short path with clear deliverables and no promises beyond what will be delivered.",
      steps: [
        {
          title: "Diagnosis",
          description:
            "You describe the process; I identify where AI makes a difference and what is not worth automating.",
        },
        {
          title: "Proposal",
          description: "Scope, timeline and deliverables, clearly defined.",
        },
        {
          title: "Prototype",
          description:
            "We test the flow with real or demo data before going to production.",
        },
        {
          title: "Launch",
          description:
            "I implement, connect and monitor the first results; I adjust what is not working.",
        },
      ],
    },
    forWho: {
      eyebrow: "Who it is for",
      title: "Businesses losing time on work that can be automated.",
      description:
        "If you already serve clients, sell or process information, there is probably a place to start.",
      items: [
        {
          title: "Clinics and consultancies",
          description: "Scheduling, questions and follow-up with patients and clients.",
        },
        {
          title: "Shops and freelancers",
          description: "Quotes, deadlines and relationship maintenance.",
        },
        {
          title: "Sales teams",
          description: "Qualification, follow-up and funnel organization.",
        },
        {
          title: "Repetitive processes",
          description:
            "Tasks that consume time and can be organized through automation.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof",
      title: "Projects with a real problem.",
      description:
        "Builds that connect AI, automation and real operations — not just demo prototypes.",
      link: "View the full portfolio",
      note: "Every project had an operational goal: solving a specific problem.",
    },
    plans: {
      eyebrow: "Plans",
      title: "Start with the shortest path.",
      description:
        "All plans start with a diagnosis. The scope is defined after we understand the process.",
      items: [
        {
          name: "Diagnosis",
          price: "Custom",
          description:
            "A conversation and a process map. You leave with priorities and a proposal.",
          points: ["Process discovery", "Priorities", "Scope proposal"],
          cta: "Request a diagnostic",
        },
        {
          name: "Support",
          price: "From R$ 497/month",
          description:
            "A WhatsApp agent for questions, qualification and scheduling.",
          points: ["Defined flow", "Answers with your content", "Human handoff"],
          cta: "I want automated support",
        },
        {
          name: "Complete automation",
          price: "Custom",
          description: "Follow-up, CRM and integrations in one connected flow.",
          points: ["Mapped process", "Integrations", "Initial support"],
          cta: "I want an automation",
        },
      ],
      note: "No charge for simulation. The diagnosis is the first step.",
    },
    faq: {
      eyebrow: "Questions",
      title: "Common questions.",
      description:
        "If something is not covered here, tell me; we will adjust the proposal.",
      items: [
        {
          question: "Do I need new software?",
          answer:
            "No. Most cases fit what you already use — WhatsApp, CRM, spreadsheets and APIs. When an integration is missing, it is defined in the proposal.",
        },
        {
          question: "How does WhatsApp support work?",
          answer:
            "The agent replies within your number, using your content and guidelines. Sensitive cases go to a person, with a clear transfer.",
        },
        {
          question: "How long does it take?",
          answer:
            "The diagnosis is quick. Delivery time depends on scope; the proposal includes timeline and deliverables.",
        },
        {
          question: "Do you replace my team?",
          answer:
            "No. Automation reduces repetitive work and keeps people focused on what really matters.",
        },
        {
          question: "Are my data safe?",
          answer:
            "We define the source, permissions and what will be processed before connecting. The goal is to use the minimum necessary for the task.",
        },
      ],
    },
    cta: {
      eyebrow: "Next step",
      title: "Start with a diagnostic.",
      description:
        "Tell me the process and what consumes the most time. You will come back with what makes sense and what does not.",
      button: "Chat on WhatsApp",
      secondary: "Send email",
    },
  },
  footer: {
    copyright: "© 2026 Kadu Ribeiro. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    commits: "published commits",
    revision: "revision",
    updated: "updated on",
    commitAria: (count: string, hash: string, date: string) => `${count} published commits, revision ${hash}, updated on ${date}`,
  },
  metadata: {
    htmlLang: "en-US",
    ogLocale: "en_US",
    inLanguage: "en-US",
    title: "Kadu Ribeiro | AI Engineer & Full Stack Developer",
    description: "Portfolio of Kadu Ribeiro, an AI Engineer focused on LLM integration, RAG, Full Stack applications, APIs, automation and intelligent systems.",
    knowsAbout: [
      "AI Engineering",
      "LLM Integration",
      "RAG Development",
      "Full Stack Development",
      "Applied Artificial Intelligence",
      "Process automation",
      "Systems integration",
      "UX Design",
    ],
  },
  templates: {
    labLabel: "Kadu Dev · Template Lab",
    title: "Digital models ready to take shape.",
    description: "A collection of concepts for institutional websites, landing pages, stores and web applications. Each demo uses a fictional brand and serves as a starting point for a custom project.",
    concepts: "template concepts",
    demoData: "Demo brands and data",
    library: "Library",
    explore: "Explore the templates",
    exploreDescription: "Open a demo to see the structure and interactions planned for each product type.",
    searchTemplates: "Search templates",
    searchPlaceholder: "Search by name, category or technology...",
    filterByCategory: "Filter templates by category",
    foundOne: "template found",
    foundMany: "templates found",
    concept: "Concept",
    preview: "Preview",
    viewDemo: "View demo",
    emptyTitle: "No template found",
    emptyDescription: "Try another term or select another category.",
    clearFilters: "Clear filters",
    allTemplates: "All templates",
    categories: {
      Todos: "All",
      "Landing page": "Landing page",
      "Site institucional": "Institutional website",
      "Site profissional": "Professional website",
      Portfólio: "Portfolio",
      "E-commerce": "E-commerce",
      "Aplicação web": "Web application",
      "Blog e conteúdo": "Blog & content",
      "IA e SaaS": "AI & SaaS",
      Educação: "Education",
      "Catálogo interativo": "Interactive catalog",
      "Galeria digital": "Digital gallery",
      Dashboard: "Dashboard",
    },
    conceptDemo: "Concept demonstration",
    requestProject: "Request a project",
    exploreDemo: "Explore demo",
    howItWorks: "How it works",
    conceptualNotice: "This is a conceptual demonstration. No order, registration or message was submitted.",
    previewUi: "UI preview",
    fictionalNotice: "Fictional brand and content used to demonstrate visual structure. The data does not represent a real operation.",
    insideTemplate: "Inside the template",
    readyStructure: "Structure ready to customize",
    structureDescription: "This page presents a visual direction and some local interactions. Identity, content, integrations and business rules are adjusted according to the contracted project.",
    indicativeTech: "Indicative technologies",
    shopShowcase: "Demo storefront",
    selectedProducts: "Selected products",
    items: "item(s)",
    add: "Add",
    demoTotal: "Demo total",
    noRealOrder: "There is no payment or real order in this demonstration.",
    clearCart: "Clear cart",
    cartCleared: "Demo cart cleared.",
    currencyConverter: "Interactive converter",
    simulateConversion: "Simulate a conversion",
    value: "Value",
    from: "From",
    to: "To",
    approximateResult: "Approximate result",
    fixedRates: "Illustrative fixed rates. These are not real-time quotes or financial advice.",
    weatherDemo: "Demo weather",
    illustrativeConditions: "Illustrative conditions",
    selectCity: "Select city",
    partlyCloudy: "Partly cloudy · example",
    today: "Today",
    tomorrow: "Tomorrow",
    later: "Later",
    fictionalWeather: "Fictional conditions and temperatures. Connect a weather API for current data.",
    editorialArea: "Editorial area",
    notesArticles: "Notes and articles",
    searchArticle: "Search articles...",
    all: "All",
    strategy: "Strategy",
    design: "Design",
    content: "Content",
    technology: "Technology",
    noArticles: "No articles found.",
    fictionalArticles: "Fictional articles. CMS integration is not active in this demonstration.",
    interactiveCatalog: "Interactive catalog",
    exploreRecords: "Explore records",
    searchName: "Search by name...",
    forest: "Forest",
    ocean: "Ocean",
    mountain: "Mountain",
    noRecords: "No records found.",
    fictionalRecords: "Fictional records for testing search and filters.",
    catalogDetails: {
      Lumina: "Nocturnal species · Level 02",
      Aquarel: "Coastal species · Level 04",
      Brasaul: "Volcanic species · Level 07",
      Nébora: "Crepuscular species · Level 03",
      Ventor: "Highland species · Level 06",
      Maris: "Deep-water species · Level 05",
    },
    demoMetrics: {
      assets: "Assets",
      assetsValue: "12",
      variation: "Change",
      variationValue: "+2.4%",
      market: "Market",
      marketValue: "Simulated",
      equipment: "Equipment",
      equipmentValue: "24",
      availability: "Availability",
      availabilityValue: "98.2%",
      alerts: "Alerts",
      alertsValue: "03",
      courses: "Courses",
      coursesValue: "08",
      progress: "Progress",
      progressValue: "64%",
      hours: "Hours",
      hoursValue: "12 h",
    },
    demoPanel: "Demo panel",
    overview: "Overview",
    demo: "Demo",
    recentActivity: "Recent activity",
    simulatedIndicators: "Simulated indicators. No integration with equipment, accounts or real markets.",
    pageContent: "Page content",
    includedComponents: "Included components",
    illustrativeBlock: "Illustrative block prepared to receive custom content and visual identity.",
    functionalPreview: "Functional preview",
    externalNotice: "External links and forms are demonstrative. For real use, destinations, integrations and content are defined together with the client.",
    nextStep: "Next step",
    adaptConcept: "Adapt this concept to your business.",
    nextStepDescription: "Identity, content, responsiveness and specific rules are defined for each project.",
    discussProject: "Discuss a project",
    close: "Close",
  },
};

