import type { Project } from "@/lib/content";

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
    ctaLabel: "Ver projeto",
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
    title: "Dashboard de Automação de CRM",
    category: "Full Stack · Backend & IA",
    year: "2026",
    summary: "Dashboard para automação e gestão de leads",
    description:
      "Dashboard administrativo para gestão de leads, automação de fluxos de qualificação com integração de LLMs e integração direta com CRM via APIs REST, desenvolvido com Next.js, TypeScript e PostgreSQL.",
    image: "/images/prompts.png",
    imageAlt: "Tela do Dashboard de Automação de CRM",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "APIs REST", "IA"],
    accent: "from-cyan-500/20 via-sky-500/10 to-transparent",
  },
  {
    title: "AI Integration Consultant",
    category: "Consultoria · AI",
    year: "2026",
    summary: "Consultoria e implementação de soluções com IA",
    description:
      "Consultoria especializada na estruturação de fluxos de trabalho apoiados por IA, integração de LLMs e otimização de processos operacionais utilizando as tecnologias mais avançadas do mercado.",
    image: "/images/nexus-flow-tech.png",
    imageAlt: "Logotipo da Nexus Flow Tech",
    tech: ["AI Engineering", "LLMs", "Consultoria", "Automação"],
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
    title: "Navegação com Expo Router — React Native",
    issuer: "LinkedIn Learning",
    workload: "",
    type: "Curso",
    category: "Desenvolvimento mobile",
  },
];

export const templateTranslations: Record<string, { category?: string; tagline?: string; description?: string; features?: string[] }> = {
  "aurora-finance": {
    category: "Landing page",
    tagline: "Seu dinheiro, com mais clareza.",
    description: "Template de landing page para fintech ou produto financeiro, com proposta de valor clara, recursos, indicadores e chamadas para conversão.",
    features: ["Hero com CTA", "Bloco de benefícios", "Indicadores demonstrativos", "Perguntas frequentes"],
  },
  "nexo-facilities": {
    category: "Site institucional",
    tagline: "Ambientes bem cuidados. Operações eficientes.",
    description: "Site institucional para serviços de facilities, manutenção predial, limpeza técnica e gestão de espaços corporativos.",
    features: ["Serviços em destaque", "Diferenciais operacionais", "Atendimento comercial", "Formulário de contato demonstrativo"],
  },
  "clarear-psicologia": {
    category: "Site profissional",
    tagline: "Um espaço de escuta, cuidado e desenvolvimento.",
    description: "Template acolhedor para psicólogos e profissionais de atendimento, com apresentação, abordagens e caminhos de contato.",
    features: ["Perfil profissional", "Abordagens e serviços", "Perguntas frequentes", "CTA de agendamento"],
  },
  "axis-performance": {
    category: "Site profissional",
    tagline: "Treino inteligente. Evolução consistente.",
    description: "Página para personal trainer ou coach fitness, com planos de acompanhamento, metodologia e chamada para avaliação inicial.",
    features: ["Planos de acompanhamento", "Apresentação do coach", "Depoimentos fictícios identificados como exemplo", "CTA de avaliação"],
  },
  "lumen-creator": {
    category: "Portfólio",
    tagline: "Ideias que atravessam fronteiras.",
    description: "Template para criadores, consultores e profissionais independentes, com apresentação pessoal e estrutura preparada para conteúdo multilíngue.",
    features: ["Hero pessoal", "Projetos em destaque", "Seletor de idioma ilustrativo", "Links profissionais"],
  },
  "terrasul-maquinas": {
    category: "Site institucional",
    tagline: "Estrutura e movimento para grandes projetos.",
    description: "Site comercial para terraplanagem, locação de máquinas e obras de infraestrutura, com serviços e solicitação de orçamento.",
    features: ["Serviços e maquinário", "Áreas atendidas", "Diferenciais de operação", "Solicitação de orçamento demonstrativa"],
  },
  "vitrine-nova": {
    category: "E-commerce",
    tagline: "Escolhas que combinam com você.",
    description: "Template de loja online com vitrine de produtos fictícios, filtros, sacola local e resumo de pedido demonstrativo.",
    features: ["Catálogo de produtos", "Filtro por categoria", "Sacola interativa local", "Resumo de pedido de demonstração"],
  },
  "clinica-horizonte": {
    category: "Landing page",
    tagline: "Cuidado próximo em cada etapa.",
    description: "Landing page para clínicas e profissionais de saúde, com especialidades, estrutura, horários ilustrativos e CTA para contato.",
    features: ["Especialidades", "Apresentação da clínica", "Horários demonstrativos", "CTA para agendamento"],
  },
  "caderno-digital": {
    category: "Blog e conteúdo",
    tagline: "Conteúdo para pensar além.",
    description: "Modelo editorial de blog com categorias, artigos de exemplo e organização pronta para futura integração com CMS.",
    features: ["Cards editoriais", "Categorias", "Busca local de artigos", "Estrutura preparada para CMS"],
  },
  "prisma-ai": {
    category: "IA e SaaS",
    tagline: "Transforme informação em próximos passos.",
    description: "Landing page de produto SaaS com inteligência artificial, organizada em proposta de valor, capacidades, fluxo de uso e planos ilustrativos.",
    features: ["Apresentação do produto", "Fluxo em três etapas", "Planos fictícios", "CTA de demonstração"],
  },
  cambioclaro: {
    category: "Aplicação web",
    tagline: "Compare valores sem complicar.",
    description: "Miniaplicação de conversão de moedas com cotações estáticas claramente identificadas como dados de demonstração.",
    features: ["Conversor interativo", "Seleção de moedas", "Valor calculado localmente", "Aviso de cotação não atualizada"],
  },
  "fauna-atlas": {
    category: "Aplicação web",
    tagline: "Explore espécies de um universo imaginário.",
    description: "Catálogo interativo de criaturas fictícias, criado como demonstração de busca, filtros e visualização de detalhes sem usar marcas de terceiros.",
    features: ["Busca por nome", "Filtros por habitat", "Fichas de criaturas fictícias", "Estado vazio acessível"],
  },
  climavivo: {
    category: "Aplicação web",
    tagline: "Uma visão rápida do tempo.",
    description: "Dashboard meteorológico de demonstração com cidades e condições ilustrativas; pronto para receber uma API de clima real.",
    features: ["Resumo do clima", "Alternância de cidade", "Previsão ilustrativa", "Aviso de dados de demonstração"],
  },
  "investlab-academy": {
    category: "Educação",
    tagline: "Conhecimento antes da próxima decisão.",
    description: "Landing page para curso de educação financeira, com módulos, objetivos e apresentação comercial sem prometer ganhos ou resultados financeiros.",
    features: ["Programa do curso", "Módulos organizados", "Instrutor fictício", "CTA de matrícula demonstrativa"],
  },
  "orbit-files": {
    category: "Catálogo interativo",
    tagline: "Personagens, histórias e mundos originais.",
    description: "Diretório sci-fi com personagens ilustrativos e filtros locais, pensado para demonstrar navegação por catálogo e páginas de detalhe.",
    features: ["Grade de personagens fictícios", "Busca e filtro", "Detalhes em cartões", "Layout responsivo"],
  },
  nexalabs: {
    category: "Site institucional",
    tagline: "Tecnologia aplicada ao que vem depois.",
    description: "Site conceito para uma empresa fictícia de tecnologia, com áreas de atuação, capacidades digitais e apresentação institucional.",
    features: ["Hero corporativo", "Áreas de atuação", "Blocos de capacidade", "CTA comercial"],
  },
  "forma-digital": {
    category: "Galeria digital",
    tagline: "Colecionáveis digitais, em uma galeria curada.",
    description: "Interface de galeria de ativos digitais fictícios, com cartões colecionáveis e informações ilustrativas; sem conexão com carteira ou blockchain.",
    features: ["Galeria de peças", "Filtros de coleção", "Detalhes do ativo", "Aviso de protótipo sem transações"],
  },
  "trilha-academy": {
    category: "Educação",
    tagline: "Aprendizado organizado por objetivos.",
    description: "Dashboard conceitual de plataforma EAD, com cursos, progresso e módulos para demonstrar a experiência de uma área de aprendizagem.",
    features: ["Catálogo de cursos", "Progresso demonstrativo", "Módulos e aulas", "Área do aluno ilustrativa"],
  },
  tokenview: {
    category: "Dashboard",
    tagline: "Acompanhe dados de ativos em um só painel.",
    description: "Dashboard de criptoativos com indicadores simulados e gráficos conceituais. Não representa cotações em tempo real nem recomendação de investimento.",
    features: ["Tabela de ativos fictícios", "Variações simuladas", "Indicadores de resumo", "Aviso de dados ilustrativos"],
  },
  "pulse-industrial": {
    category: "Landing page",
    tagline: "Visibilidade operacional para decisões melhores.",
    description: "Página de produto industrial para monitoramento de ativos e manutenção, com indicadores conceituais e demonstração de interface.",
    features: ["Proposta de valor B2B", "Indicadores simulados", "Fluxo de monitoramento", "CTA para demonstração"],
  },
  "hola-profe": {
    category: "Site profissional",
    tagline: "Espanhol prático para a vida real.",
    description: "Site para professora de idiomas, com formatos de aula, trilhas de aprendizagem e apresentação de metodologia.",
    features: ["Formatos de aula", "Metodologia", "Planos ilustrativos", "CTA para aula experimental"],
  },
};

export const ui = {
  language: {
    switchToEnglish: "Mudar para inglês",
    switchToPortuguese: "Mudar para português",
  },
  header: {
    homeAria: "Kadu Dev — início",
    logoAlt: "Kadu Dev — Soluções Digitais",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    themeToggle: "Alternar tema",
  },
  hero: {
    projectsCta: "Ver projetos e cases",
    contactCta: "Falar comigo",
    focusLabel: "Foco de atuação",
    focus: "AI Integration • LLMs • Full Stack • Automação",
    githubAria: "GitHub",
    linkedinAria: "LinkedIn",
    symbolAlt: "Símbolo Kadu Dev",
  },
  projectsSection: {
    eyebrow: "Projetos",
    title: "Produtos, automações e experiências digitais",
    description: "Projetos que conectam desenvolvimento Full Stack, APIs, fluxos apoiados por IA e decisões de UX orientadas a problemas reais.",
    softwareProject: "Projeto de software",
    code: "Código",
    allProjects: "Ver todos os projetos no GitHub",
    templates: "Explorar templates demonstrativos",
    viewProject: "Ver projeto",
  },
  aboutSection: {
    eyebrow: "Sobre mim",
    title: "Código, automação e UX conectados ao negócio.",
    description: "Atuo na interseção entre AI Engineering, integração de LLMs, desenvolvimento Full Stack e operações de telecomunicações. Desenvolvo aplicações, APIs e automações orientadas a dados, conectando necessidades operacionais e de negócio a soluções digitais.",
    education: "Formação",
    educationItems: ["Engenharia de Software • Anhanguera (2024–2027)", "Administração • Estácio (Concluído em 2024)"],
    experience: "Experiência",
    experienceItems: [
      "AI Engineer | Software Engineering • Pion G Plus • Ago/2026 — Atualmente",
      "AI Engineer | AI Integration • Nexus Flow Tech • Mai/2026 — Atualmente",
      "DevOps Consultant • Telecom Fiber NET LTDA • Nov/2020 — Out/2026",
      "Técnico Instalador • Fiber.net • Set/2015 — Out/2020",
    ],
    hardSkills: "Hard Skills",
    hardSkillsDescription: "Competências técnicas demonstradas na experiência em software, telecom, automação e produto.",
    softSkills: "Soft Skills",
    journey: "Trajetória",
    portraitAlt: "Retrato profissional de Kadu Ribeiro usando terno",
  },
  certificationsSection: {
    eyebrow: "Formação contínua",
    title: "Formação e certificações",
    description: "Curso complementar listado no currículo profissional.",
  },
  contactSection: {
    eyebrow: "Contato",
    title: "Vamos construir algo forte",
    description: "Aberto a projetos freelance, oportunidades full-time e colaborações com times que valorizam qualidade e clareza.",
    quickResponse: "Resposta rápida",
    international: "Disponível para projetos internacionais",
    formTitle: "Envie uma mensagem",
    formDescription: "Prefere algo direto? Envie um e-mail ou conecte no LinkedIn. Se o projeto pedir uma conversa, eu retorno com contexto e próxima etapa.",
  },
  form: {
    name: "Nome",
    namePlaceholder: "Seu nome",
    email: "E-mail",
    emailPlaceholder: "voce@empresa.com",
    message: "Mensagem",
    messagePlaceholder: "Conte sobre o projeto, objetivo ou vaga.",
    sending: "Enviando...",
    submit: "Enviar mensagem",
    success: "Mensagem enviada com sucesso.",
    error: "Não foi possível enviar agora. Tente novamente.",
    subject: "Contato do portfólio",
  },
  services: {
    eyebrow: "Serviços",
    title: "Agentes de IA para o seu negócio operar mais leve.",
    description:
      "Crio assistentes de WhatsApp, automações de follow-up e integrações com CRM que respondem, qualificam e mantêm o contato — sem tirar a atenção da operação.",
    ctaWhatsapp: "Solicitar diagnóstico",
    ctaProjects: "Ver projetos",
    services: [
      {
        title: "Atendimento no WhatsApp",
        description:
          "Um agente que responde dúvidas, orienta o próximo passo e passa para uma pessoa quando o caso exige.",
        points: ["Respostas rápidas", "Qualificação de lead", "Handoff claro"],
      },
      {
        title: "Follow-up e CRM",
        description:
          "Automação de lembretes, sequências e atualização do CRM para que nenhum contato escorregue.",
        points: ["Follow-up programado", "Integração por API", "Relatórios simples"],
      },
      {
        title: "Integração de IA",
        description:
          "Conexão de LLM, RAG e APIs com o seu sistema, com foco em usar a IA onde ela realmente resolve.",
        points: ["Integração customizada", "Dados e permissões", "Testes antes de publicar"],
      },
      {
        title: "Página de captação",
        description:
          "Uma landing page ou site para receber contato e transformar visita em conversa.",
        points: ["Estrutura de oferta", "Formulário e WhatsApp", "Rápida e responsiva"],
      },
    ],
    howItWorks: {
      eyebrow: "Como funciona",
      title: "Do diagnóstico à operação.",
      description:
        "Um caminho curto, com entregas claras e sem prometer o que não vai entregar.",
      steps: [
        {
          title: "Diagnóstico",
          description:
            "Você conta o processo; eu identifico onde a IA faz diferença e o que não vale automatizar.",
        },
        {
          title: "Proposta",
          description: "Escopo, prazo e entregas claros, sem surpresa.",
        },
        {
          title: "Protótipo",
          description:
            "Testamos o fluxo com dados reais ou de demonstração antes de ir para produção.",
        },
        {
          title: "Publicação",
          description:
            "Implemento, conecto e acompanho os primeiros resultados; ajusto o que não estiver funcionando.",
        },
      ],
    },
    forWho: {
      eyebrow: "Para quem",
      title: "Negócios que perdem tempo com o que pode ser automatizado.",
      description:
        "Se você já atende clientes, vende ou processa informações, provavelmente há um ponto para começar.",
      items: [
        {
          title: "Clínicas e consultorias",
          description: "Agendamento, dúvidas e follow-up de pacientes e clientes.",
        },
        {
          title: "Comércios e prestadores",
          description: "Orçamentos, prazos e manutenção do relacionamento.",
        },
        {
          title: "Times de vendas",
          description: "Qualificação, follow-up e organização do funil.",
        },
        {
          title: "Processos repetitivos",
          description:
            "Tarefas que consomem tempo e podem ser organizadas por automação.",
        },
      ],
    },
    proof: {
      eyebrow: "Prova",
      title: "Projetos com problema real.",
      description:
        "Desenvolvimentos que conectam IA, automação e operações reais — não apenas protótipos de demonstração.",
      link: "Ver o portfólio completo",
      note: "Cada projeto teve um objetivo operacional: resolver um problema específico.",
    },
    plans: {
      eyebrow: "Planos",
      title: "Comece pelo caminho mais curto.",
      description:
        "Todos os planos começam com um diagnóstico. O escopo é definido depois que entendemos o processo.",
      items: [
        {
          name: "Diagnóstico",
          price: "Sob medida",
          description:
            "Uma conversa e um mapa do processo. Você sai com prioridades e uma proposta.",
          points: ["Levantamento do processo", "Prioridades", "Proposta de escopo"],
          cta: "Solicitar diagnóstico",
        },
        {
          name: "Atendimento",
          price: "A partir de R$ 497/mês",
          description:
            "Um agente de WhatsApp para dúvidas, qualificação e agendamento.",
          points: ["Fluxo definido", "Respostas com seu conteúdo", "Handoff para humano"],
          cta: "Quero atendimento automatizado",
        },
        {
          name: "Automação completa",
          price: "Sob medida",
          description: "Follow-up, CRM e integrações em um fluxo conectado.",
          points: ["Processo mapeado", "Integrações", "Acompanhamento inicial"],
          cta: "Quero uma automação",
        },
      ],
      note: "Sem cobrança por simulação. O diagnóstico é o primeiro passo.",
    },
    faq: {
      eyebrow: "Dúvidas",
      title: "Perguntas comuns.",
      description:
        "Se ficar algo além destas respostas, me conte; ajustamos a proposta.",
      items: [
        {
          question: "Preciso ter um software novo?",
          answer:
            "Não. A maioria dos casos se encaixa no que você já usa — WhatsApp, CRM, planilhas e APIs. Quando faltar uma integração, ela é definida na proposta.",
        },
        {
          question: "Como funciona o atendimento pelo WhatsApp?",
          answer:
            "O agente responde dentro do seu número, usa seu conteúdo e diretrizes. Casos sensíveis vão para uma pessoa, com uma transferência clara.",
        },
        {
          question: "Quanto tempo leva?",
          answer:
            "O diagnóstico é rápido. O prazo da execução depende do escopo; a proposta traz prazo e entregas.",
        },
        {
          question: "Você substitui minha equipe?",
          answer:
            "Não. A automação reduz trabalho repetitivo e mantém a pessoa no que realmente importa.",
        },
        {
          question: "Meus dados ficam seguros?",
          answer:
            "Definimos a base, as permissões e o que será processado antes de conectar. A ideia é usar o mínimo necessário para a tarefa.",
        },
      ],
    },
    cta: {
      eyebrow: "Próximo passo",
      title: "Comece com um diagnóstico.",
      description:
        "Conte o processo e o que mais consome tempo. Você volta com o que faz sentido e o que não.",
      button: "Falar no WhatsApp",
      secondary: "Enviar e-mail",
    },
  },
  footer: {
    copyright: "© 2026 Kadu Ribeiro. Todos os direitos reservados.",
    privacy: "Política de Privacidade",
    terms: "Termos de Serviço",
    commits: "commits publicados",
    revision: "revisão",
    updated: "atualizado em",
    commitAria: (count: string, hash: string, date: string) => `${count} commits publicados, revisão ${hash}, atualizada em ${date}`,
  },
  metadata: {
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    inLanguage: "pt-BR",
    title: "Kadu Ribeiro | AI Engineer, AI Integration e Full Stack",
    description: "Portfólio de Kadu Ribeiro, AI Engineer especializado em integração de LLMs, RAG, aplicações Full Stack, APIs, automação e sistemas inteligentes.",
    knowsAbout: [
      "AI Engineering",
      "LLM Integration",
      "RAG Development",
      "Desenvolvimento Full Stack",
      "Inteligência Artificial aplicada",
      "Automação de processos",
      "Integração de sistemas",
      "UX Design",
    ],
  },
  templates: {
    labLabel: "Kadu Dev · Laboratório de templates",
    title: "Modelos digitais prontos para ganhar forma.",
    description: "Uma coleção de conceitos para sites institucionais, landing pages, lojas e aplicações web. Cada demonstração usa uma marca fictícia e serve como ponto de partida para um projeto sob medida.",
    concepts: "conceitos de template",
    demoData: "Marcas e dados demonstrativos",
    library: "Biblioteca",
    explore: "Explore os templates",
    exploreDescription: "Abra uma demonstração para ver a estrutura e as interações previstas para cada tipo de produto.",
    searchTemplates: "Buscar templates",
    searchPlaceholder: "Buscar por nome, categoria ou tecnologia...",
    filterByCategory: "Filtrar templates por categoria",
    foundOne: "template encontrado",
    foundMany: "templates encontrados",
    concept: "Conceito",
    preview: "Prévia",
    viewDemo: "Ver demonstração",
    emptyTitle: "Nenhum template encontrado",
    emptyDescription: "Tente outro termo ou selecione outra categoria.",
    clearFilters: "Limpar filtros",
    allTemplates: "Todos os templates",
    categories: {
      Todos: "Todos",
      "Landing page": "Landing page",
      "Site institucional": "Site institucional",
      "Site profissional": "Site profissional",
      Portfólio: "Portfólio",
      "E-commerce": "E-commerce",
      "Aplicação web": "Aplicação web",
      "Blog e conteúdo": "Blog e conteúdo",
      "IA e SaaS": "IA e SaaS",
      Educação: "Educação",
      "Catálogo interativo": "Catálogo interativo",
      "Galeria digital": "Galeria digital",
      Dashboard: "Dashboard",
    },
    conceptDemo: "Demonstração de conceito",
    requestProject: "Solicitar projeto",
    exploreDemo: "Explorar demo",
    howItWorks: "Como funciona",
    conceptualNotice: "Esta é uma demonstração conceitual. Nenhum pedido, cadastro ou mensagem foi enviado.",
    previewUi: "Prévia da interface",
    fictionalNotice: "Marca e conteúdo fictícios para demonstrar estrutura visual. Os dados não representam uma operação real.",
    insideTemplate: "Dentro do template",
    readyStructure: "Estrutura pronta para personalizar",
    structureDescription: "Esta página apresenta uma direção visual e algumas interações locais. Identidade, conteúdo, integrações e regras de negócio são ajustados conforme o projeto contratado.",
    indicativeTech: "Tecnologias indicativas",
    shopShowcase: "Vitrine demonstrativa",
    selectedProducts: "Produtos selecionados",
    items: "item(ns)",
    add: "Adicionar",
    demoTotal: "Total de demonstração",
    noRealOrder: "Não há pagamento ou pedido real nesta demonstração.",
    clearCart: "Limpar sacola",
    cartCleared: "Sacola demonstrativa limpa.",
    currencyConverter: "Conversor interativo",
    simulateConversion: "Simule uma conversão",
    value: "Valor",
    from: "De",
    to: "Para",
    approximateResult: "Resultado aproximado",
    fixedRates: "Taxas fixas ilustrativas. Não são cotações em tempo real nem orientação financeira.",
    weatherDemo: "Clima de demonstração",
    illustrativeConditions: "Condições ilustrativas",
    selectCity: "Selecionar cidade",
    partlyCloudy: "Parcialmente nublado · exemplo",
    today: "Hoje",
    tomorrow: "Amanhã",
    later: "Depois",
    fictionalWeather: "Condições e temperaturas fictícias. Conectar uma API é necessário para dados atuais.",
    editorialArea: "Área editorial",
    notesArticles: "Notas e artigos",
    searchArticle: "Buscar artigo...",
    all: "Todos",
    strategy: "Estratégia",
    design: "Design",
    content: "Conteúdo",
    technology: "Tecnologia",
    noArticles: "Nenhum artigo encontrado.",
    fictionalArticles: "Artigos fictícios. A integração com CMS não está ativa nesta demonstração.",
    interactiveCatalog: "Catálogo interativo",
    exploreRecords: "Explore os registros",
    searchName: "Buscar por nome...",
    forest: "Floresta",
    ocean: "Oceano",
    mountain: "Montanha",
    noRecords: "Nenhum registro encontrado.",
    fictionalRecords: "Registros fictícios para testar busca e filtros.",
    catalogDetails: {
      Lumina: "Espécie noturna · Nível 02",
      Aquarel: "Espécie costeira · Nível 04",
      Brasaul: "Espécie vulcânica · Nível 07",
      Nébora: "Espécie crepuscular · Nível 03",
      Ventor: "Espécie de altitude · Nível 06",
      Maris: "Espécie de águas profundas · Nível 05",
    },
    demoMetrics: {
      assets: "Ativos",
      assetsValue: "12",
      variation: "Variação",
      variationValue: "+2,4%",
      market: "Mercado",
      marketValue: "Simulado",
      equipment: "Equipamentos",
      equipmentValue: "24",
      availability: "Disponibilidade",
      availabilityValue: "98,2%",
      alerts: "Alertas",
      alertsValue: "03",
      courses: "Cursos",
      coursesValue: "08",
      progress: "Progresso",
      progressValue: "64%",
      hours: "Horas",
      hoursValue: "12 h",
    },
    demoPanel: "Painel de demonstração",
    overview: "Visão geral",
    demo: "Demo",
    recentActivity: "Atividade recente",
    simulatedIndicators: "Indicadores simulados. Sem integração com equipamentos, contas ou mercados reais.",
    pageContent: "Conteúdo da página",
    includedComponents: "Componentes incluídos",
    illustrativeBlock: "Bloco ilustrativo preparado para receber conteúdo e identidade visual personalizados.",
    functionalPreview: "Prévia funcional",
    externalNotice: "Os links e formulários externos são demonstrativos. Para uso real, definimos os destinos, integrações e conteúdo junto ao cliente.",
    nextStep: "Próximo passo",
    adaptConcept: "Adapte este conceito ao seu negócio.",
    nextStepDescription: "Identidade, conteúdo, responsividade e regras específicas são definidos para cada projeto.",
    discussProject: "Conversar sobre um projeto",
    close: "Fechar",
  },
};

