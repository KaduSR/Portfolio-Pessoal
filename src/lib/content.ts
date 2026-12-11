export interface Project {
  title: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  tech: string[];
  live?: string;
  github?: string;
  accent: string;
  ctaLabel?: string;
}

export const siteContent = {
  name: "Kadu Ribeiro",
  role: "AI Engineer | AI Integration | LLM Applications | RAG | Intelligent Systems",
  headline: "AI Engineering, integração de LLMs e desenvolvimento Full Stack para problemas reais de negócio.",
  description:
    "AI Engineer com base em Software Engineering e experiência em aplicações Full Stack, integração de APIs, bancos de dados e automação. Atuo na interseção entre inteligência artificial, desenvolvimento de software e operações de telecomunicações. Desenvolvi o Fiber.AI com Google Gemini API, recursos de autoatendimento, geração dinâmica de PDFs e consulta de status da rede. Trabalho com JavaScript, TypeScript, React, Next.js, Node.js, APIs REST, PostgreSQL, MongoDB, Docker, Git e CI/CD. Também aplico experiência em telecomunicações, CRM e processos operacionais para transformar necessidades de negócio em soluções digitais.",
  location: "Brasil",
  email: "kaduribeiro@kadudev.com",
};

export const navLinks = [
  { href: "/#sobre", label: "Sobre" },
  { href: "/#projetos", label: "Projetos" },
  { href: "/servicos", label: "Serviços" },
  { href: "/templates", label: "Templates" },
  { href: "/#certificacoes", label: "Formação" },
  { href: "/#contato", label: "Contato" },
];

export const highlights = [
  {
    value: "10+",
    label: "anos em telecom e operações",
  },
  {
    value: "Full Stack",
    label: "web e integrações",
  },
  {
    value: "IA + APIs",
    label: "integração de sistemas",
  },
];

export const hardSkills = [
  { name: "React", category: "Frontend", description: "Interfaces componentizadas e experiências interativas" },
  { name: "Next.js", category: "Frontend", description: "App Router, renderização e exportação estática" },
  { name: "TypeScript", category: "Frontend", description: "Aplicações tipadas, previsíveis e escaláveis" },
  { name: "Tailwind CSS", category: "Frontend", description: "Interfaces responsivas e sistemas visuais consistentes" },
  { name: "Node.js", category: "Backend", description: "APIs, automações e integração de serviços" },
  { name: "PostgreSQL", category: "Dados", description: "Modelagem relacional e persistência de dados" },
  { name: "Prisma ORM", category: "Dados", description: "Acesso tipado ao banco e modelagem de entidades" },
  { name: "Google Gemini API", category: "IA", description: "Integração de IA generativa em aplicações web" },
  { name: "jsPDF", category: "Integrações", description: "Geração dinâmica de documentos PDF" },
  { name: "APIs REST", category: "Backend", description: "Consumo e integração entre plataformas" },
  { name: "MongoDB", category: "Dados", description: "Banco de dados não relacional" },
  { name: "Automação", category: "Backend", description: "Otimização de processos e fluxos operacionais" },
  { name: "Git e GitHub", category: "Engenharia", description: "Versionamento e colaboração no desenvolvimento" },
  { name: "GitHub Actions", category: "Engenharia", description: "Integração, entrega e publicação contínuas" },
  { name: "Docker", category: "Engenharia", description: "Ambientes reproduzíveis e containerização" },
  { name: "Figma e UX/UI", category: "Produto", description: "Pesquisa, prototipação e design centrado nas pessoas" },
  { name: "Design Systems", category: "Produto", description: "Componentes, padrões visuais e consistência de produto" },
  { name: "Telecom e redes", category: "Domínio", description: "Operações, suporte técnico e fibra óptica" },
];

export const softSkills = [
  {
    name: "Resolução de problemas",
    description: "Investigo causas, conecto contexto técnico e operacional e proponho soluções viáveis.",
  },
  {
    name: "Comunicação técnica",
    description: "Traduzo decisões e necessidades entre equipes, negócio e pessoas usuárias.",
  },
  {
    name: "Liderança e colaboração",
    description: "Alinho prioridades, compartilho conhecimento e contribuo para entregas em equipe.",
  },
  {
    name: "Visão de negócio",
    description: "Avalio impacto, eficiência e valor antes de transformar demandas em produto.",
  },
  {
    name: "Pensamento crítico",
    description: "Questiono premissas, comparo alternativas e tomo decisões com base em evidências.",
  },
  {
    name: "Aprendizado contínuo",
    description: "Evoluo práticas de engenharia, automação, IA e experiência do usuário.",
  },
];

export const journey = [
  {
    title: "AI Engineer | Software Engineering — Pion G Plus",
    period: "Ago/2026 — Atualmente",
    description:
      "Desenvolvimento e evolução do sistema ERP, aplicações Full Stack com JavaScript, TypeScript, React.js e Node.js, APIs REST e persistência com PostgreSQL. Atuação com testes de software, code reviews, análise de requisitos, refatoração, Git e Docker.",
  },
  {
    title: "AI Engineer | AI Integration — Nexus Flow Tech",
    period: "Mai/2026 — Atualmente",
    description:
      "Estruturação técnica de soluções de Inteligência Artificial, pesquisa e avaliação de tecnologias de IA e LLMs, análise de oportunidades de automação industrial, consultoria técnica e contribuição para arquitetura de sistemas inteligentes.",
  },
  {
    title: "DevOps Consultant — Telecom Fiber NET LTDA",
    period: "Nov/2020 — Out/2026",
    description:
      "Desenvolvimento da plataforma digital com React, TypeScript e Vite; integração da Google Gemini API no Fiber.AI; autoatendimento, geração dinâmica de PDFs e monitoramento de rede. Experiência em infraestrutura de fibra óptica, BGP, CGNAT e BRAS, conectando software, automação e operação. O currículo registra indicação orgânica responsável por 90% das novas vendas.",
  },
  {
    title: "Técnico Instalador — Fiber.net",
    period: "Set/2015 — Out/2020",
    description:
      "Experiência técnica em telecomunicações e infraestrutura de fibra óptica.",
  },
  {
    title: "Bacharelado, Computer Software Engineering — Anhanguera Educacional",
    period: "Fev/2024 — Jun/2027 (cursando)",
    description:
      "Formação em Engenharia de Software em andamento.",
  },
  {
    title: "Bacharelado em Administração — Estácio",
    period: "Jan/2021 — Out/2024",
    description:
      "Formação em Administração concluída em 2024.",
  },
];

export const projects: Project[] = [
  {
    title: "Plataforma Digital Fiber-NET Telecom",
    category: "Full Stack + AI Integration",
    year: "2025–2026",
    summary: "Plataforma Full Stack com Fiber.AI e autoatendimento",
    description:
      "Plataforma digital desenvolvida ponta a ponta com React, TypeScript e Vite. Integra o Fiber.AI via Google Gemini API, funcionalidades de autoatendimento, segunda via de faturas, geração dinâmica de PDFs e consulta do status da rede em tempo real, com interfaces responsivas em Tailwind CSS.",
    image: "/images/fibernet.png",
    imageAlt: "Tela do site Fiber NET Telecom",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Google Gemini API", "jsPDF"],
    live: "https://fibernettelecom.com/",
    github: "https://github.com/KaduSR/Fiber-NET-Telecom-Web",
    accent: "from-amber-500/20 via-orange-500/10 to-transparent",
  },
  {
    title: "Aparatus Barbershop",
    category: "Projeto pessoal · Full Stack",
    year: "2025",
    summary: "Aplicação Full Stack para agendamentos e administração",
    description:
      "Aplicação Full Stack para gestão de agendamentos e operações, construída com Next.js, React e TypeScript. Utiliza Server Actions, Prisma ORM e PostgreSQL, autenticação e autorização com NextAuth.js, dashboard administrativo, rotinas de agendamento e integração de pagamentos via Stripe.",
    image: "/images/myflix.webp",
    imageAlt: "Imagem ilustrativa temporária para o projeto Aparatus Barbershop",
    tech: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "NextAuth.js", "Stripe"],
    accent: "from-violet-500/20 via-purple-500/10 to-transparent",
  },
  {
    title: "Aplicação Web",
    category: "Projeto pessoal · Frontend",
    year: "2025",
    summary: "Frontend responsivo com componentes reutilizáveis",
    description:
      "Aplicação web com interface responsiva desenvolvida em React e TypeScript, componentes reutilizáveis, integração com API externa e estilização com Tailwind CSS.",
    image: "/images/prompts.png",
    imageAlt: "Imagem ilustrativa temporária para o projeto Aplicação Web",
    tech: ["React", "TypeScript", "Tailwind CSS", "API REST"],
    accent: "from-cyan-500/20 via-sky-500/10 to-transparent",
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
];


export const certifications = [
  {
    title: "Navegação com Expo Router — React Native",
    issuer: "LinkedIn Learning",
    workload: "",
    type: "Curso",
    category: "Desenvolvimento mobile",
  },
];
