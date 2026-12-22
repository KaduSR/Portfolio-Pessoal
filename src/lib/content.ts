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
  role: "Desenvolvedor Full Stack • Web, APIs e integrações",
  headline: "Desenvolvimento web e integrações para resolver problemas de negócio.",
  description: "Desenvolvo aplicações web, painéis administrativos e integrações entre sistemas. Trabalho com React, Next.js, TypeScript, Node.js e APIs REST. Minha experiência em telecomunicações e operações ajuda a transformar processos reais em requisitos claros e soluções práticas. Também aplico IA generativa quando existe um caso de uso concreto, como no Fiber.AI.",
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
  { value: "10+", label: "anos em telecom e operações" },
  { value: "React · Next.js", label: "aplicações web" },
  { value: "APIs · Automação", label: "integração de sistemas" },
];

export const hardSkills = [
  { name: "React", category: "Frontend", description: "Interfaces e componentes reutilizáveis" },
  { name: "Next.js", category: "Frontend", description: "Aplicações web e rotas" },
  { name: "TypeScript", category: "Frontend", description: "Tipagem e organização do código" },
  { name: "JavaScript", category: "Frontend", description: "Interações e lógica de aplicações" },
  { name: "Tailwind CSS", category: "Frontend", description: "Layouts responsivos e consistência visual" },
  { name: "Node.js", category: "Backend", description: "Serviços, APIs e automações" },
  { name: "APIs REST", category: "Integrações", description: "Comunicação entre sistemas" },
  { name: "PostgreSQL", category: "Dados", description: "Modelagem e consultas relacionais" },
  { name: "Firebase", category: "Dados", description: "Serviços gerenciados e integração" },
  { name: "Docker", category: "Engenharia", description: "Ambientes e publicação de aplicações" },
  { name: "Google Gemini API", category: "IA aplicada", description: "Integração de IA em funcionalidades específicas" },
  { name: "Git e GitHub", category: "Engenharia", description: "Versionamento e colaboração" },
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
    title: "Desenvolvedor de Software — Pion G Plus",
    period: "Ago/2026 — Atualmente",
    description: "Desenvolvimento e evolução de aplicações internas, módulos de gestão e integrações com JavaScript, TypeScript, React, Node.js, APIs REST e PostgreSQL. Atuação com análise de requisitos, testes, revisão de código e Docker.",
  },
  {
    title: "Tech Lead — Nexus Flow Tech",
    period: "Mai/2026 — Atualmente",
    description: "Liderança técnica e desenvolvimento de soluções digitais para automação de processos, integração de sistemas e dashboards.",
  },
  {
    title: "Consultor em Tecnologia — Telecom Fiber NET",
    period: "Ago/2020 — Out/2026",
    description: "Atuação em gestão e operação de provedor, desenvolvimento de ferramentas digitais, integração de serviços e automação. Experiência com FTTH, GPON, BGP, CGNAT e BRAS.",
  },
  {
    title: "Técnico em Telecomunicações — Fiber.net",
    period: "Nov/2015 — Ago/2020",
    description: "Instalação, manutenção e suporte técnico em redes de fibra óptica e atendimento a clientes.",
  },
];

export const projects: Project[] = [
  {
    title: "Fiber NET Telecom",
    category: "Full Stack · Telecom",
    year: "2025–2026",
    summary: "Plataforma digital para um provedor de internet",
    description: "Evolução da presença digital da Fiber NET, com apresentação de planos e serviços, canais de atendimento e funcionalidades de autoatendimento.",
    image: "/images/fibernet.png",
    imageAlt: "Captura de tela da plataforma digital Fiber NET Telecom",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Google Gemini API"],
    live: "https://fibernettelecom.com/",
    github: "https://github.com/KaduSR/Fiber-NET-Telecom-Web",
    accent: "from-amber-500/20 via-orange-500/10 to-transparent",
    ctaLabel: "Abrir site",
  },
  {
    title: "Nexus Flow Tech",
    category: "Site institucional · B2B",
    year: "2026",
    summary: "Site institucional para soluções de automação e integração",
    description: "Site institucional que apresenta a empresa, suas soluções e a metodologia de trabalho, com foco em explicar serviços técnicos e facilitar o contato comercial.",
    image: "/images/nexus-flow-tech.png",
    imageAlt: "Captura de tela do site institucional Nexus Flow Tech",
    tech: ["Desenvolvimento web", "UX/UI", "Conteúdo B2B", "Responsividade"],
    live: "https://nexusflowtech.com.br/",
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
    ctaLabel: "Abrir site",
  },
  {
    title: "MyFlix",
    category: "Projeto pessoal · Frontend",
    year: "2025",
    summary: "Catálogo de filmes e séries com dados da API TMDB",
    description: "Interface para explorar títulos populares, pesquisar filmes e séries e consultar informações de conteúdo, demonstrando consumo de API e construção de interfaces responsivas.",
    image: "/images/myflix.webp",
    imageAlt: "Captura de tela do catálogo de filmes e séries MyFlix",
    tech: ["React", "TypeScript", "Vite", "TMDB API", "CSS"],
    accent: "from-violet-500/20 via-purple-500/10 to-transparent",
  },
  {
    title: "Gerenciador de Prompts",
    category: "Ferramenta web · JavaScript",
    year: "2025",
    summary: "Organização de prompts reutilizáveis",
    description: "Ferramenta para criar, salvar e organizar prompts em um só lugar, demonstrando manipulação de dados no navegador e construção de interfaces interativas.",
    image: "/images/prompts.png",
    imageAlt: "Captura de tela do Gerenciador de Prompts",
    tech: ["HTML5", "CSS3", "JavaScript"],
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
  {
    label: "WhatsApp",
    href: "https://wa.me/5524981721736",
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
