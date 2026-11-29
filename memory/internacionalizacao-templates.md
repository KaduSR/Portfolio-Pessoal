---
name: internacionalizacao-templates
description: Implementação de suporte bilíngue (PT/EN) para os dados dos templates no catálogo.
metadata:
  type: project
---
Os dados dos templates (títulos, descrições, categorias, etc.) em [[templates]] estão atualmente apenas em português ou com chaves de tradução incompletas. Preciso estender `src/lib/i18n/pt.ts` e `src/lib/i18n/en.ts` para conter as traduções completas de cada template, espelhando a estrutura necessária em `templateTranslations` ou ajustando `siteTemplates` para suportar i18n dinâmico.

**Por que:** O portfólio precisa ser 100% bilíngue.
**Como aplicar:**
1. Definir a estrutura de tradução para cada template em `pt.ts` e `en.ts`.
2. Criar um hook ou ajustar `useContent` para consumir essas traduções baseadas no `slug` do template.
3. Atualizar `TemplateCatalog` para usar o conteúdo traduzido.
