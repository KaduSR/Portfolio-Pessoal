# Auditoria técnica e SEO — Kadu Dev

**Data:** 22 de dezembro de 2026  
**Projeto:** [kadudev.com](https://kadudev.com)  
**Repositório:** [KaduSR/Portfolio-Pessoal](https://github.com/KaduSR/Portfolio-Pessoal)

## Posicionamento

O portfólio apresenta Kadu Ribeiro como desenvolvedor Full Stack, com ênfase em APIs, automação, integração de sistemas e IA aplicada. A experiência em telecomunicações e gestão é um diferencial de domínio: ajuda a contextualizar os problemas operacionais que motivam as soluções desenvolvidas.

O conteúdo deve priorizar projetos demonstráveis, contribuição individual e tecnologias realmente utilizadas. Métricas, clientes, resultados financeiros ou funcionalidades não devem ser publicados sem evidência.

## Arquitetura verificada

- Next.js 16 com App Router e exportação estática.
- React 19, TypeScript 5.9 e Tailwind CSS 4.
- Conteúdo localizado em português e inglês por meio de `src/lib/i18n/`.
- Saída estática em `out/`.
- Publicação pelo GitHub Pages via `.github/workflows/deploy-pages.yml`.
- Validação por lint, testes e build em `.github/workflows/validate-portfolio.yml`.

## SEO on-page

- Metadados globais em `src/app/layout.tsx`, com título, descrição, canonical, Open Graph, Twitter Card e diretivas de indexação.
- Dados estruturados `ProfilePage`, `Person` e `WebSite` na página inicial.
- Sitemap gerado a partir das rotas estáticas e do catálogo de templates.
- `robots.txt` gerado por `src/app/robots.ts`.
- Metadados próprios para serviços, catálogo de templates e páginas de demonstração.

## Conteúdo e credibilidade

- Os projetos são apresentados sem métricas de impacto não comprovadas.
- Projetos sem demonstração pública ou repositório verificável não recebem links inventados.
- A seção de formação mantém os itens presentes nos dados atuais do currículo.
- O conteúdo em português e inglês deve preservar o mesmo histórico, tecnologias e nível de responsabilidade.

## Internacionalização: limitação conhecida

A alternância de idioma atualiza o conteúdo no cliente e armazena a preferência em `localStorage`. Não há rotas independentes como `/en` ou `/en/services`; portanto, os mecanismos de busca não recebem páginas inglesas distintas com metadata e canonical próprios. Para SEO internacional, a próxima evolução deve criar rotas indexáveis em inglês antes de adicionar `hreflang`.

## Validação de build

Em 22/12/2026, o commit `4a8fd5548158c467d290866523f29ad579af09ae` concluiu com sucesso os workflows de validação e publicação do GitHub Pages. Essa verificação confirma lint, testes, build estático e execução do deploy naquele commit; não substitui medições de experiência em navegadores reais.

## Itens ainda não medidos

1. Lighthouse em mobile e desktop, incluindo Core Web Vitals.
2. Auditoria automatizada de acessibilidade e navegação completa por teclado.
3. Verificação funcional de cada link externo e formulário no navegador.
4. Verificação pós-cache do domínio personalizado após a publicação.

Não atribuir notas de performance ou acessibilidade sem executar essas medições.
