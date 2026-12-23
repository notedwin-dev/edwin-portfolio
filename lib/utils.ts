import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Sanitise third-party display text (for example GitHub repository
 * descriptions) so en/em dashes never appear in rendered copy.
 */
export function sanitizeDisplayText(text: string) {
  return text
    .replace(/\s*\u2014\s*/g, " · ")
    .replace(/\s*\u2013\s*/g, "-")
    .replace(/\s{2,}/g, " ")
    .trim()
}
