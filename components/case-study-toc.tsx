"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface CaseStudyTocItem {
  id: string;
  label: string;
}

const ACTIVE_SECTION_OFFSET = 140;

function getActiveSectionId(items: CaseStudyTocItem[]) {
  const fallback = items[0]?.id ?? "";
  const documentElement = document.documentElement;
  const atBottom =
    window.innerHeight + window.scrollY >=
    documentElement.scrollHeight - 4;

  if (atBottom && items.length > 0) {
    return items[items.length - 1].id;
  }

  let currentId = fallback;
  for (const item of items) {
    const element = document.getElementById(item.id);
    if (!element) continue;
    if (element.getBoundingClientRect().top <= ACTIVE_SECTION_OFFSET) {
      currentId = item.id;
    }
  }
  return currentId;
}

/**
 * Desktop sticky table of contents with a lightweight scrollspy island.
 * Content stays server-rendered; this only tracks the active section anchor.
 */
export function CaseStudyToc({ items }: { items: CaseStudyTocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const updateActiveSection = () => {
      const nextId = getActiveSectionId(items);
      setActiveId((previous) => (previous === nextId ? previous : nextId));
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, [items]);

  return (
    <nav aria-label="On this page">
      <p className="mb-3 text-[13px] font-medium text-muted">On this page</p>
      <ul className="border-l border-line">
        {items.map((item) => {
          const isActive = item.id === activeId;

          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "-ml-px flex min-h-11 items-center border-l-2 py-2 pl-4 pr-2 text-[14px] leading-snug transition-colors",
                  isActive
                    ? "border-accent font-medium text-ink"
                    : "border-transparent text-muted hover:border-ink/30 hover:text-ink",
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
