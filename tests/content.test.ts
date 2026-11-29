import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import * as pt from "../src/lib/i18n/pt.ts";
import * as en from "../src/lib/i18n/en.ts";

describe("i18n content schema and consistency", () => {
  it("PT and EN should have matching top-level exported keys", () => {
    const ptKeys = Object.keys(pt).sort();
    const enKeys = Object.keys(en).sort();
    assert.deepStrictEqual(ptKeys, enKeys);
  });

  it("siteContent has all required non-empty string fields", () => {
    for (const [lang, content] of [["pt", pt.siteContent], ["en", en.siteContent]] as const) {
      assert.ok(content.name?.trim(), `[${lang}] siteContent.name missing`);
      assert.ok(content.role?.trim(), `[${lang}] siteContent.role missing`);
      assert.ok(content.headline?.trim(), `[${lang}] siteContent.headline missing`);
      assert.ok(content.description?.trim(), `[${lang}] siteContent.description missing`);
      assert.ok(content.location?.trim(), `[${lang}] siteContent.location missing`);
      assert.ok(content.email?.includes("@"), `[${lang}] siteContent.email invalid: ${content.email}`);
    }
  });

  it("navLinks match in length, hrefs, and non-empty labels", () => {
    assert.strictEqual(pt.navLinks.length, en.navLinks.length);
    for (let i = 0; i < pt.navLinks.length; i++) {
      assert.strictEqual(pt.navLinks[i].href, en.navLinks[i].href);
      assert.ok(pt.navLinks[i].label.trim().length > 0);
      assert.ok(en.navLinks[i].label.trim().length > 0);
    }
  });

  it("highlights match in count and have non-empty values", () => {
    assert.strictEqual(pt.highlights.length, en.highlights.length);
    for (let i = 0; i < pt.highlights.length; i++) {
      assert.ok(pt.highlights[i].value.trim());
      assert.ok(pt.highlights[i].label.trim());
      assert.ok(en.highlights[i].value.trim());
      assert.ok(en.highlights[i].label.trim());
    }
  });

  it("hardSkills match in count and have non-empty names and descriptions", () => {
    assert.strictEqual(pt.hardSkills.length, en.hardSkills.length);
    for (let i = 0; i < pt.hardSkills.length; i++) {
      assert.ok(pt.hardSkills[i].name.trim(), `PT skill ${i} has empty name`);
      assert.ok(en.hardSkills[i].name.trim(), `EN skill ${i} has empty name`);
      assert.ok(pt.hardSkills[i].description.trim(), `PT skill ${i} has empty description`);
      assert.ok(en.hardSkills[i].description.trim(), `EN skill ${i} has empty description`);
    }
  });

  it("softSkills match in count and non-empty descriptions", () => {
    assert.strictEqual(pt.softSkills.length, en.softSkills.length);
    for (let i = 0; i < pt.softSkills.length; i++) {
      assert.ok(pt.softSkills[i].name.trim());
      assert.ok(pt.softSkills[i].description.trim());
      assert.ok(en.softSkills[i].name.trim());
      assert.ok(en.softSkills[i].description.trim());
    }
  });

  it("journey contains updated milestones (Pion G Plus, Nexus Flow Tech, Fiber NET, Anhanguera, Estácio)", () => {
    assert.strictEqual(pt.journey.length, en.journey.length);
    const expectedCompanies = ["Pion G Plus", "Nexus Flow Tech", "Telecom Fiber NET", "Fiber.net", "Anhanguera", "Estácio"];
    for (const company of expectedCompanies) {
      const ptFound = pt.journey.some((j) => j.title.includes(company));
      const enFound = en.journey.some((j) => j.title.includes(company));
      assert.ok(ptFound, `PT journey missing company: ${company}`);
      assert.ok(enFound, `EN journey missing company: ${company}`);
    }
  });

  it("projects contains exactly 4 updated projects and all referenced images exist in public/", () => {
    assert.strictEqual(pt.projects.length, 4, "Expected exactly 4 projects in PT");
    assert.strictEqual(en.projects.length, 4, "Expected exactly 4 projects in EN");

    const publicDir = path.resolve(process.cwd(), "public");

    for (let i = 0; i < pt.projects.length; i++) {
      const pPt = pt.projects[i];
      const pEn = en.projects[i];

      assert.ok(pPt.title.trim(), `PT project ${i} has empty title`);
      assert.ok(pEn.title.trim(), `EN project ${i} has empty title`);
      assert.ok(pPt.summary.trim(), `PT project ${i} has empty summary`);
      assert.ok(pEn.summary.trim(), `EN project ${i} has empty summary`);
      assert.ok(pPt.description.trim(), `PT project ${i} has empty description`);
      assert.ok(pEn.description.trim(), `EN project ${i} has empty description`);
      assert.ok(pPt.tech.length >= 2, `PT project ${i} has fewer than 2 tech items`);
      assert.ok(pEn.tech.length >= 2, `EN project ${i} has fewer than 2 tech items`);

      // Verify image exists on disk
      const imgPath = path.join(publicDir, pPt.image.replace(/^\//, ""));
      assert.ok(fs.existsSync(imgPath), `Project image does not exist: ${pPt.image} (${imgPath})`);
    }
  });

  it("contactLinks contains valid professional links", () => {
    assert.strictEqual(pt.contactLinks.length, en.contactLinks.length);
    for (const links of [pt.contactLinks, en.contactLinks]) {
      const labels = links.map((l) => l.label);
      assert.ok(labels.includes("LinkedIn"), "Missing LinkedIn in contactLinks");
      assert.ok(labels.includes("GitHub"), "Missing GitHub in contactLinks");
      assert.ok(labels.includes("Email"), "Missing Email in contactLinks");
    }
  });
});
