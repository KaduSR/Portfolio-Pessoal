import { describe, it } from "node:test";
import assert from "node:assert/strict";

function formatCommitDate(commitDate?: string): string | null {
  if (!commitDate) return null;
  try {
    const d = new Date(`${commitDate}T00:00:00Z`);
    return Number.isNaN(d.getTime())
      ? null
      : new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(d);
  } catch {
    return null;
  }
}

function getCommitAriaLabel(
  commitHash?: string,
  commitCount?: string,
  formattedDate?: string | null,
): string | null {
  if (!commitHash) return null;
  const count = commitCount || "0";
  const dateStr = formattedDate || "data indisponível";
  return `${count} commits publicados, revisão ${commitHash}, atualizada em ${dateStr}`;
}

describe("SiteFooter commit metadata logic and edge cases", () => {
  it("returns null when commitDate is undefined or empty", () => {
    assert.strictEqual(formatCommitDate(undefined), null);
    assert.strictEqual(formatCommitDate(""), null);
  });

  it("formats valid ISO date correctly in pt-BR UTC", () => {
    const formatted = formatCommitDate("2026-11-28");
    assert.strictEqual(formatted, "28/11/2026");
  });

  it("handles malformed date string gracefully without throwing", () => {
    assert.strictEqual(formatCommitDate("invalid-date-string"), null);
    assert.strictEqual(formatCommitDate("2026-99-99"), null);
  });

  it("omits commit metadata block when commitHash is undefined", () => {
    const label = getCommitAriaLabel(undefined, "42", "28/11/2026");
    assert.strictEqual(label, null);
  });

  it("uses fallback 0 when commitCount is undefined but commitHash is present", () => {
    const label = getCommitAriaLabel("a1b2c3d", undefined, "28/11/2026");
    assert.strictEqual(
      label,
      "0 commits publicados, revisão a1b2c3d, atualizada em 28/11/2026",
    );
  });

  it("uses fallback 'data indisponível' when formattedDate is null", () => {
    const label = getCommitAriaLabel("a1b2c3d", "15", null);
    assert.strictEqual(
      label,
      "15 commits publicados, revisão a1b2c3d, atualizada em data indisponível",
    );
  });
});
