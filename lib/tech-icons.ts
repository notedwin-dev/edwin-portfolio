import type { TechBrandIconKey } from "@/lib/tech-brand-icons";

export const TECH_FALLBACK_ICON_KEYS = [
  "lock",
  "key-round",
  "shield-check",
  "hash",
  "smartphone",
  "radio",
  "usb",
  "layers",
] as const;

export type TechFallbackIconKey = (typeof TECH_FALLBACK_ICON_KEYS)[number];

export type TechIconSpec =
  | { kind: "brand"; id: TechBrandIconKey }
  | { kind: "fallback"; id: TechFallbackIconKey };

const TECH_ICON_RULES: ReadonlyArray<{
  pattern: RegExp;
  spec: TechIconSpec;
}> = [
  { pattern: /^next\.js(?:\s|$)/i, spec: { kind: "brand", id: "nextdotjs" } },
  { pattern: /^react router$/i, spec: { kind: "brand", id: "reactrouter" } },
  { pattern: /^react(?:\s|$)/i, spec: { kind: "brand", id: "react" } },
  { pattern: /^vite$/i, spec: { kind: "brand", id: "vite" } },
  { pattern: /^typescript$/i, spec: { kind: "brand", id: "typescript" } },
  { pattern: /^javascript$/i, spec: { kind: "brand", id: "javascript" } },
  { pattern: /^tailwind\s?css(?:\s|$)/i, spec: { kind: "brand", id: "tailwindcss" } },
  { pattern: /^google sheets/i, spec: { kind: "brand", id: "googlesheets" } },
  { pattern: /^google drive/i, spec: { kind: "brand", id: "googledrive" } },
  { pattern: /^google oauth/i, spec: { kind: "brand", id: "google" } },
  { pattern: /^(?:google )?gemini(?: api)?$/i, spec: { kind: "brand", id: "googlegemini" } },
  { pattern: /^express(?:\.js)?(?:\s|$)/i, spec: { kind: "brand", id: "express" } },
  { pattern: /^chart\.js$/i, spec: { kind: "brand", id: "chartdotjs" } },
  { pattern: /^vitest$/i, spec: { kind: "brand", id: "vitest" } },
  { pattern: /^postgresql(?:\s|$)/i, spec: { kind: "brand", id: "postgresql" } },
  { pattern: /^prisma(?:\s|$)/i, spec: { kind: "brand", id: "prisma" } },
  { pattern: /^livekit(?:\s+agents)?$/i, spec: { kind: "brand", id: "livekit" } },
  { pattern: /^vercel ai sdk$/i, spec: { kind: "brand", id: "vercel" } },
  { pattern: /^vercel$/i, spec: { kind: "brand", id: "vercel" } },
  { pattern: /^docker(?:\s+compose)?$/i, spec: { kind: "brand", id: "docker" } },
  { pattern: /^zod(?:\s|$)/i, spec: { kind: "brand", id: "zod" } },
  { pattern: /^vue\.js$/i, spec: { kind: "brand", id: "vuedotjs" } },
  { pattern: /^bootstrap$/i, spec: { kind: "brand", id: "bootstrap" } },
  { pattern: /^node\.js$/i, spec: { kind: "brand", id: "nodedotjs" } },
  { pattern: /^redis$/i, spec: { kind: "brand", id: "redis" } },
  { pattern: /^github$/i, spec: { kind: "brand", id: "github" } },
  { pattern: /^git$/i, spec: { kind: "brand", id: "git" } },
  { pattern: /^discord\.js$/i, spec: { kind: "brand", id: "discorddotjs" } },
  { pattern: /^aws s3$/i, spec: { kind: "brand", id: "amazons3" } },
  { pattern: /^aws lightsail$/i, spec: { kind: "brand", id: "amazonaws" } },
  { pattern: /^auth\.js(?:\s|$)/i, spec: { kind: "fallback", id: "shield-check" } },
  { pattern: /^argon2id$/i, spec: { kind: "fallback", id: "hash" } },
  { pattern: /^web crypto(?: api)?$/i, spec: { kind: "fallback", id: "lock" } },
  { pattern: /^webauthn|^passkeys?$/i, spec: { kind: "fallback", id: "key-round" } },
  { pattern: /^pwa$|^progressive web app$/i, spec: { kind: "fallback", id: "smartphone" } },
  { pattern: /^webrtc$/i, spec: { kind: "fallback", id: "radio" } },
  { pattern: /^aes(?:-\d+)?-gcm$|^encryption$/i, spec: { kind: "fallback", id: "lock" } },
  { pattern: /^lovense api$/i, spec: { kind: "fallback", id: "usb" } },
];

const DEFAULT_TECH_ICON: TechIconSpec = {
  kind: "fallback",
  id: "layers",
};

/**
 * Resolves a technology label to a local brand mark when a matching Simple
 * Icons path exists, or to a representative Lucide icon for generic terms.
 */
export function getTechIcon(technology: string): TechIconSpec {
  const value = technology.trim();
  for (const rule of TECH_ICON_RULES) {
    if (rule.pattern.test(value)) return rule.spec;
  }
  return DEFAULT_TECH_ICON;
}
