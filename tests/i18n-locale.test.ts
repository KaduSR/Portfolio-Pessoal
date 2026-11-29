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
