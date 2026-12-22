export type InlineTextSegment =
  | { type: "text"; text: string }
  | { type: "link"; label: string; href: string };

const INLINE_LINK_PATTERN = /\[([^\]\n]+)\]\((https:\/\/[^\s)]+)\)/g;

/**
 * Parses explicit markdown-style links whose destination is an https URL.
 * Anything else stays plain text so case study copy never renders unsafe or
 * unexpected markup.
 */
export function parseInlineLinks(text: string): InlineTextSegment[] {
  const segments: InlineTextSegment[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(INLINE_LINK_PATTERN)) {
    const index = match.index ?? 0;
    const label = match[1].trim();
    const href = match[2].trim();

    if (index > lastIndex) {
      segments.push({ type: "text", text: text.slice(lastIndex, index) });
    }

    let isValid = label.length > 0;
    if (isValid) {
      try {
        const url = new URL(href);
        isValid = url.protocol === "https:";
      } catch {
        isValid = false;
      }
    }

    if (isValid) {
      segments.push({ type: "link", label, href });
    } else {
      segments.push({ type: "text", text: match[0] });
    }

    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) {
    segments.push({ type: "text", text: text.slice(lastIndex) });
  }

  return segments;
}
