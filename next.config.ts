import { execFileSync } from "node:child_process";
import type { NextConfig } from "next";

// Sem git disponível (ex.: clone raso ou ambiente de build sem .git), devolve "" em vez de
// quebrar o build. O rodapé trata valor vazio como indisponível e oculta o bloco de commit.
function readGitValue(args: string[]): string {
  try {
    return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
}

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  env: {
    NEXT_PUBLIC_BUILD_COMMIT_COUNT: readGitValue(["rev-list", "--count", "HEAD"]),
    NEXT_PUBLIC_BUILD_COMMIT_HASH: readGitValue(["rev-parse", "--short=7", "HEAD"]),
    NEXT_PUBLIC_BUILD_COMMIT_DATE: readGitValue(["show", "-s", "--format=%cs", "HEAD"]),
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
