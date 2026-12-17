"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const PRIMARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects", id: "projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
] as const;

export function InnerSiteHeader({
  active = "projects",
}: {
  active?: "projects";
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const closeMenu = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) {
      triggerRef.current?.focus();
    }
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const firstLink = panelRef.current?.querySelector<HTMLElement>("a");
    firstLink?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const handleChange = () => {
      if (desktopQuery.matches) setOpen(false);
    };

    desktopQuery.addEventListener("change", handleChange);
    return () => desktopQuery.removeEventListener("change", handleChange);
  }, [open]);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 top-14 z-30 bg-black/60 md:hidden"
          aria-hidden="true"
          onClick={() => closeMenu()}
        />
      )}

      <header className="sticky top-0 z-40 h-14 border-b border-gray-800/80 bg-black/85 backdrop-blur-md">
        <div className="relative mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Edwin Ng — home"
            className="inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-md pr-2 text-base font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <Image
              src="/images/logo.png"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 rounded-full"
            />
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Edwin Ng
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {PRIMARY_LINKS.map((link) => {
              const isActive = "id" in link && link.id === active;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400",
                    isActive
                      ? "bg-gray-800/80 text-white"
                      : "text-gray-300 hover:bg-gray-900 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href="/Edwin-Ng-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex min-h-11 items-center gap-2 rounded-md border border-gray-700 px-3 text-sm font-medium text-white transition-colors hover:border-gray-500 hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume
              <span className="sr-only"> (PDF, opens in new tab)</span>
            </a>
          </nav>

          <button
            ref={triggerRef}
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gray-700 bg-gray-900/70 text-gray-100 transition-colors hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 md:hidden"
            aria-expanded={open}
            aria-controls={open ? "inner-mobile-nav" : undefined}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => {
              if (open) {
                closeMenu();
              } else {
                setOpen(true);
              }
            }}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          {open && (
            <div
              id="inner-mobile-nav"
              ref={panelRef}
              className="absolute inset-x-0 top-full z-10 border-b border-gray-800 bg-gray-950 px-4 pb-4 pt-2 shadow-2xl md:hidden"
            >
              <nav aria-label="Mobile primary">
                <ul className="flex flex-col">
                  {PRIMARY_LINKS.map((link) => {
                    const isActive = "id" in link && link.id === active;

                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => closeMenu(false)}
                          className={cn(
                            "flex min-h-12 items-center rounded-lg px-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400",
                            isActive
                              ? "bg-gray-800/80 text-white"
                              : "text-gray-200 hover:bg-gray-900 hover:text-white"
                          )}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                  <li className="mt-2 border-t border-gray-800 pt-2">
                    <a
                      href="/Edwin-Ng-Resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => closeMenu(false)}
                      className="flex min-h-12 items-center gap-2 rounded-lg px-3 text-base font-medium text-white transition-colors hover:bg-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      View resume
                      <span className="sr-only"> (PDF, opens in new tab)</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
