// Metadados de commit do build (ver next.config.ts). Módulo puro, sem dependências
// de React ou do alias "@/", para que os testes em tests/ possam importá-lo direto.

export type RawCommitMetadata = {
  count?: string | null;
  hash?: string | null;
  date?: string | null;
};

export type CommitMetadata = {
  count: string;
  hash: string;
  formattedDate: string;
};

const COUNT_PATTERN = /^\d+$/;
const HASH_PATTERN = /^[0-9a-f]{7,40}$/i;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// Normaliza um valor vindo do ambiente de build. Devolve null para vazio, ausente
// ou para placeholders que nunca podem chegar à UI.
export function cleanMetadataValue(value: string | null | undefined): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  if (lower === "undefined" || lower === "null" || lower === "indisponível" || lower === "indisponivel") {
    return null;
  }
  return trimmed;
}

// Formata uma data ISO (AAAA-MM-DD) no locale pedido, em UTC. Devolve null se inválida.
export function formatCommitDate(value: string | null | undefined, locale: string): string | null {
  const iso = cleanMetadataValue(value);
  if (!iso || !ISO_DATE_PATTERN.test(iso)) return null;
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(locale, { timeZone: "UTC" }).format(date);
}

// Devolve os metadados só quando contagem, hash e data são todos válidos.
// Qualquer valor faltando ou corrompido resulta em null: o rodapé então oculta o bloco.
export function getCommitMetadata(raw: RawCommitMetadata, locale: string): CommitMetadata | null {
  const count = cleanMetadataValue(raw.count);
  const hash = cleanMetadataValue(raw.hash);
  if (!count || !COUNT_PATTERN.test(count)) return null;
  if (!hash || !HASH_PATTERN.test(hash)) return null;
  const formattedDate = formatCommitDate(raw.date, locale);
  if (!formattedDate) return null;
  return { count, hash, formattedDate };
}
