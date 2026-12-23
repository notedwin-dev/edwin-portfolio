import { Fragment } from "react";
import { parseInlineLinks } from "@/lib/inline-links";

export function InlineText({ text }: { text: string }) {
  const segments = parseInlineLinks(text);

  return (
    <>
      {segments.map((segment, index) => {
        if (segment.type === "link") {
          return (
            <a
              key={`${segment.href}-${index}`}
              href={segment.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent underline decoration-accent/40 decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
            >
              {segment.label}
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          );
        }

        return <Fragment key={`text-${index}`}>{segment.text}</Fragment>;
      })}
    </>
  );
}
