import { describe, it } from "node:test";
import assert from "node:assert/strict";
import * as pt from "../src/lib/i18n/pt.ts";
import * as en from "../src/lib/i18n/en.ts";

function resolveLanguage(storedValue: string | null | undefined): "pt" | "en" {
  return storedValue === "en" ? "en" : "pt";
}

function getContent(lang: "pt" | "en") {
  return lang === "pt" ? pt : en;
}

describe("i18n language resolution and fallbacks", () => {
  it("defaults to 'pt' when storage is null or undefined", () => {
    assert.strictEqual(resolveLanguage(null), "pt");
    assert.strictEqual(resolveLanguage(undefined), "pt");
    assert.strictEqual(resolveLanguage(""), "pt");
  });

  it("resolves to 'en' when storage is 'en'", () => {
    assert.strictEqual(resolveLanguage("en"), "en");
  });

  it("safely falls back to 'pt' on invalid or unrecognized locale strings", () => {
    assert.strictEqual(resolveLanguage("es"), "pt");
    assert.strictEqual(resolveLanguage("fr"), "pt");
    assert.strictEqual(resolveLanguage("pt-BR"), "pt");
    assert.strictEqual(resolveLanguage("EN"), "pt");
  });

  it("getContent returns Portuguese content for 'pt' and English for 'en'", () => {
    const ptContent = getContent("pt");
    const enContent = getContent("en");

    assert.strictEqual(ptContent.navLinks[0].label, "Sobre");
    assert.strictEqual(enContent.navLinks[0].label, "About");

    assert.strictEqual(ptContent.navLinks[1].label, "Projetos");
    assert.strictEqual(enContent.navLinks[1].label, "Projects");
  });
});

type Shape = { [key: string]: Shape | true };

function shapeOf(value: unknown): Shape {
  const shape: Shape = {};
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    shape[key] =
      entry && typeof entry === "object" && !Array.isArray(entry) ? shapeOf(entry) : true;
  }
  return shape;
}

function collectStrings(value: unknown, path: string, out: Array<[string, string]>) {
  if (typeof value === "string") {
    out.push([path, value]);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((entry, index) => collectStrings(entry, `${path}[${index}]`, out));
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) {
      collectStrings(entry, path ? `${path}.${key}` : key, out);
    }
  }
}

describe("i18n dictionary parity", () => {
  it("the English ui dictionary has exactly the same keys as the Portuguese one", () => {
    assert.deepStrictEqual(shapeOf(en.ui), shapeOf(pt.ui));
  });

  it("translation-driven UI labels are not left in Portuguese in the English dictionary", () => {
    // Chaves que são nomes próprios, códigos ou rótulos iguais nos dois idiomas.
    const allowed = new Set([
      "templates.categories.Todos",
      "templates.categories.Landing page",
      "templates.categories.Site institucional",
      "templates.categories.Site profissional",
      "templates.categories.Portfólio",
      "templates.categories.E-commerce",
      "templates.categories.Aplicação web",
      "templates.categories.Blog e conteúdo",
      "templates.categories.IA e SaaS",
      "templates.categories.Educação",
      "templates.categories.Catálogo interativo",
      "templates.categories.Galeria digital",
      "templates.categories.Dashboard",
      "templates.catalogDetails.Lumina",
      "templates.catalogDetails.Aquarel",
      "templates.catalogDetails.Brasaul",
      "templates.catalogDetails.Nébora",
      "templates.catalogDetails.Ventor",
      "templates.catalogDetails.Maris",
    ]);

    const ptAcc: Array<[string, string]> = [];
    const enStrings: Array<[string, string]> = [];
    collectStrings(pt.ui, "", ptAcc);
    collectStrings(en.ui, "", enStrings);
    const ptStrings = new Map(ptAcc);

    const untranslated = enStrings.filter(([path, value]) => {
      if (allowed.has(path)) return false;
      if (path.startsWith("metadata.")) return false;
      const ptValue = ptStrings.get(path);
      if (!ptValue) return false;
      // Marcas, siglas e termos idênticos nos dois idiomas são aceitáveis;
      // o que importa é não repetir frases com marcas evidentes do português.
      return ptValue === value && /\b(de|do|da|para|com|em|ou|não|uma?)\b/i.test(value);
    });

    assert.deepStrictEqual(untranslated, []);
  });
});
