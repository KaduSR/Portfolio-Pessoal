import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  cleanMetadataValue,
  formatCommitDate,
  getCommitMetadata,
} from "../src/lib/commit-metadata.ts";

const valid = { count: "42", hash: "a1b2c3d", date: "2026-11-28" };

describe("cleanMetadataValue", () => {
  it("rejects empty, missing and placeholder values", () => {
    assert.strictEqual(cleanMetadataValue(undefined), null);
    assert.strictEqual(cleanMetadataValue(null), null);
    assert.strictEqual(cleanMetadataValue(""), null);
    assert.strictEqual(cleanMetadataValue("   "), null);
    assert.strictEqual(cleanMetadataValue("undefined"), null);
    assert.strictEqual(cleanMetadataValue("null"), null);
    assert.strictEqual(cleanMetadataValue("indisponível"), null);
    assert.strictEqual(cleanMetadataValue("Indisponível"), null);
  });

  it("returns trimmed real values", () => {
    assert.strictEqual(cleanMetadataValue("  a1b2c3d "), "a1b2c3d");
  });
});

describe("formatCommitDate", () => {
  it("formats a valid ISO date in pt-BR and en-US, in UTC", () => {
    assert.strictEqual(formatCommitDate("2026-11-28", "pt-BR"), "28/11/2026");
    assert.strictEqual(formatCommitDate("2026-11-28", "en-US"), "11/28/2026");
  });

  it("returns null for missing, malformed or impossible dates without throwing", () => {
    assert.strictEqual(formatCommitDate(undefined, "pt-BR"), null);
    assert.strictEqual(formatCommitDate("", "pt-BR"), null);
    assert.strictEqual(formatCommitDate("invalid-date-string", "pt-BR"), null);
    assert.strictEqual(formatCommitDate("2026-99-99", "pt-BR"), null);
    assert.strictEqual(formatCommitDate("undefined", "pt-BR"), null);
  });
});

describe("getCommitMetadata", () => {
  it("returns full metadata when count, hash and date are all valid", () => {
    assert.deepStrictEqual(getCommitMetadata(valid, "pt-BR"), {
      count: "42",
      hash: "a1b2c3d",
      formattedDate: "28/11/2026",
    });
  });

  it("omits the block (null) when every value is missing, as in a build without git", () => {
    assert.strictEqual(getCommitMetadata({ count: "", hash: "", date: "" }, "pt-BR"), null);
    assert.strictEqual(getCommitMetadata({}, "pt-BR"), null);
  });

  it("omits the block when the values are placeholders", () => {
    assert.strictEqual(
      getCommitMetadata({ count: "undefined", hash: "undefined", date: "undefined" }, "pt-BR"),
      null,
    );
    assert.strictEqual(
      getCommitMetadata({ ...valid, date: "indisponível" }, "pt-BR"),
      null,
    );
  });

  it("omits the block on partial data (any missing field hides the whole block)", () => {
    assert.strictEqual(getCommitMetadata({ ...valid, count: "" }, "pt-BR"), null);
    assert.strictEqual(getCommitMetadata({ ...valid, hash: undefined }, "pt-BR"), null);
    assert.strictEqual(getCommitMetadata({ ...valid, date: "2026-99-99" }, "pt-BR"), null);
  });

  it("rejects corrupted count or hash values", () => {
    assert.strictEqual(getCommitMetadata({ ...valid, count: "4x2" }, "pt-BR"), null);
    assert.strictEqual(getCommitMetadata({ ...valid, hash: "zzzzzzz" }, "pt-BR"), null);
    assert.strictEqual(getCommitMetadata({ ...valid, hash: "abc" }, "pt-BR"), null);
  });
});
