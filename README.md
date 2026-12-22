# Kadu Dev — Portfólio pessoal

Portfólio de Carlos Eduardo Ribeiro (Kadu), com foco em desenvolvimento Full Stack, integração de sistemas, automação e IA aplicada.

- **Site:** [kadudev.com](https://kadudev.com)
- **LinkedIn:** [linkedin.com/in/kaduesr](https://www.linkedin.com/in/kaduesr/)
- **GitHub:** [github.com/KaduSR](https://github.com/KaduSR)

## Stack

- **Framework:** Next.js 16 (App Router, exportação estática)
- **UI:** React 19, TypeScript 5.9 e Tailwind CSS 4
- **Componentes e animações:** lucide-react e Framer Motion
- **Publicação:** GitHub Pages, automatizada por GitHub Actions
- **Saída de produção:** diretório `out/`

## Executar localmente

Requer Node.js 20 ou superior.

```bash
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Verificações

```bash
npm run lint
npm test
npm run build
```

O workflow `.github/workflows/validate-portfolio.yml` executa lint, testes e build em pushes e pull requests. O workflow `.github/workflows/deploy-pages.yml` gera a versão estática e publica no GitHub Pages após alterações em `main`.

## Estrutura

- `src/app/`: rotas, metadados, sitemap e páginas legais.
- `src/components/`: componentes de interface e seções do portfólio.
- `src/lib/i18n/`: conteúdo em português e inglês.
- `src/lib/templates.ts`: catálogo de templates demonstrativos.
- `public/`: imagens, logos e recursos estáticos.
- `tests/`: testes de conteúdo, internacionalização e metadados.

---

## English

Personal portfolio for Carlos Eduardo Ribeiro (Kadu), focused on Full Stack development, system integration, automation and applied AI.

- **Website:** [kadudev.com](https://kadudev.com)
- **LinkedIn:** [linkedin.com/in/kaduesr](https://www.linkedin.com/in/kaduesr/)
- **GitHub:** [github.com/KaduSR](https://github.com/KaduSR)

### Stack

- **Framework:** Next.js 16 (App Router, static export)
- **UI:** React 19, TypeScript 5.9 and Tailwind CSS 4
- **Components and motion:** lucide-react and Framer Motion
- **Deployment:** GitHub Pages through GitHub Actions
- **Production output:** `out/`

### Local development

Requires Node.js 20 or newer.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Checks

```bash
npm run lint
npm test
npm run build
```

The validation workflow runs lint, tests and the production build on pushes and pull requests. The deployment workflow publishes the static export to GitHub Pages when changes reach `main`.
