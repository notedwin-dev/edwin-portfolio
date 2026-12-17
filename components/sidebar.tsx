"use client";

import { useEffect, useRef, useState } from "react";
import {
  X,
  Home,
  User,
  Code,
  GraduationCap,
  Briefcase,
  FolderOpen,
  Mail,
  Pin,
  PinOff,
  Stars,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const NAVIGATION_ITEMS = [
  {
    id: "hero",
    label: "Home",
    description: "Welcome section",
    icon: Home,
  },
  {
    id: "about",
    label: "About",
    description: "Learn about me",
    icon: User,
  },
  {
    id: "skills",
    label: "Skills",
    description: "Technical expertise",
    icon: Code,
  },
  {
    id: "experience",
    label: "Experience",
    description: "Work history",
    icon: Briefcase,
  },
  {
    id: "recommendations",
    label: "Recommendations",
    description: "Client testimonials",
    icon: Stars,
  },
  {
    id: "education",
    label: "Education",
    description: "Academic background",
    icon: GraduationCap,
  },
  {
    id: "projects",
    label: "Featured Projects",
    description: "Featured work",
    icon: FolderOpen,
  },
  {
    id: "contact",
    label: "Contact",
    description: "Get in touch",
    icon: Mail,
  },
] as const;

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function scrollToElement(id: string) {
  const element = document.getElementById(id);
  if (!element) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const rect = element.getBoundingClientRect();
  const elementTop = window.scrollY + rect.top;
  const targetPosition = Math.max(0, elementTop - 20);

  window.scrollTo({
    top: targetPosition,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [isPinned, setIsPinned] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const pendingScrollIdRef = useRef<string | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const scrollToSection = (id: string, closeDrawer = false) => {
    setActiveSection(id);

    if (closeDrawer) {
      // Scroll after the drawer unmounts and releases the body scroll lock.
      pendingScrollIdRef.current = id;
      onCloseRef.current();
    } else {
      scrollToElement(id);
    }
  };

  // Detect which section is currently in view
  useEffect(() => {
    const handleScroll = () => {
      const sections = NAVIGATION_ITEMS.map((item) => item.id);
      const windowHeight = window.innerHeight;

      let currentSection: string = sections[0];

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (!element) continue;

        const rect = element.getBoundingClientRect();

        if (rect.top <= windowHeight * 0.6 && rect.bottom > 0) {
          currentSection = sectionId;
        }
      }

      setActiveSection(currentSection);
    };

    let scrollTimeout: ReturnType<typeof setTimeout>;
    const debouncedHandleScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(handleScroll, 10);
    };

    window.addEventListener("scroll", debouncedHandleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", debouncedHandleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  // Modal drawer behavior: initial focus, focus trap, Escape, scroll lock, inert background, focus return
  useEffect(() => {
    if (!isOpen) return;

    const drawer = drawerRef.current;
    if (!drawer) return;

    openerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const backgroundElements = [
      document.getElementById("site-navigation"),
      document.getElementById("main-content"),
      document.querySelector("footer"),
    ].filter((element): element is HTMLElement => element instanceof HTMLElement);
    const previousInertStates = backgroundElements.map((element) =>
      element.hasAttribute("inert")
    );
    backgroundElements.forEach((element) => element.setAttribute("inert", ""));

    const getFocusableElements = () =>
      Array.from(
        drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter(
        (element) =>
          !element.hasAttribute("disabled") &&
          element.getAttribute("aria-hidden") !== "true" &&
          (element.offsetWidth > 0 ||
            element.offsetHeight > 0 ||
            element.getClientRects().length > 0)
      );

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      if (focusableElements.length === 0) {
        event.preventDefault();
        drawer.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (
          activeElement === firstElement ||
          !drawer.contains(activeElement)
        ) {
          event.preventDefault();
          lastElement.focus();
        }
      } else if (
        activeElement === lastElement ||
        !drawer.contains(activeElement)
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      backgroundElements.forEach((element, index) => {
        if (!previousInertStates[index]) {
          element.removeAttribute("inert");
        }
      });

      const opener = openerRef.current;
      const fallbackOpener = document.getElementById("mobile-menu-button");
      const hasValidOpener =
        opener &&
        opener.isConnected &&
        opener !== document.body &&
        opener !== document.documentElement;
      const focusTarget = hasValidOpener ? opener : fallbackOpener;
      if (focusTarget instanceof HTMLElement) {
        focusTarget.focus();
      }

      const pendingScrollId = pendingScrollIdRef.current;
      if (pendingScrollId) {
        pendingScrollIdRef.current = null;
        scrollToElement(pendingScrollId);
      }
    };
  }, [isOpen]);

  const togglePin = () => {
    setIsPinned((previous) => !previous);
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm"
          onClick={() => onCloseRef.current()}
          aria-hidden="true"
        />
      )}

      {/* Navigation Drawer (modal) */}
      {isOpen && (
        <div
          id="mobile-navigation-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-navigation-title"
          tabIndex={-1}
          className="fixed inset-y-0 left-0 z-[70] flex h-full w-80 max-w-[85vw] flex-col border-r border-gray-800 bg-black/95 shadow-2xl backdrop-blur-md focus:outline-none"
        >
          <div className="flex h-full flex-col">
            {/* Header */}
            <div className="border-b border-gray-800/50 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2
                    id="mobile-navigation-title"
                    className="text-xl font-bold text-white"
                  >
                    Navigation
                  </h2>
                  <p className="mt-1 text-sm text-gray-400">
                    Quick access to all sections
                  </p>
                </div>
                <Button
                  ref={closeButtonRef}
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => onCloseRef.current()}
                  aria-label="Close navigation menu"
                  className="h-11 w-11 shrink-0 text-gray-300 hover:bg-gray-800 hover:text-white"
                >
                  <X className="!h-5 !w-5" aria-hidden="true" />
                </Button>
              </div>
            </div>

            {/* Navigation Items */}
            <div className="flex-1 overflow-y-auto p-6">
              <nav aria-label="Mobile section navigation">
                <ul className="space-y-2">
                  {NAVIGATION_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;

                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={(event) => {
                            event.preventDefault();
                            scrollToSection(item.id, true);
                          }}
                          aria-current={isActive ? "location" : undefined}
                          className={`group flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition-colors ${
                            isActive
                              ? "border-gray-700/60 bg-gray-800/80 text-white"
                              : "border-transparent text-gray-300 hover:border-gray-700/30 hover:bg-gray-800/60 hover:text-white"
                          }`}
                        >
                          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gray-800/70 text-gray-200 transition-colors group-hover:bg-gray-700/70">
                            <item.icon
                              className="h-5 w-5"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="flex-1">
                            <span className="block text-base font-medium">
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-xs text-gray-400">
                              {item.description}
                            </span>
                          </span>
                          {isActive && (
                            <span
                              className="h-2 w-2 rounded-full bg-blue-400"
                              aria-hidden="true"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            {/* Footer */}
            <div className="space-y-4 border-t border-gray-800/50 p-6">
              <Button
                asChild
                className="h-11 w-full border-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white transition-colors hover:from-blue-700 hover:to-purple-700"
                size="sm"
              >
                <a
                  href="/Edwin-Ng-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onCloseRef.current()}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                  <span className="sr-only"> (PDF, opens in new tab)</span>
                </a>
              </Button>
              <p className="text-center text-sm text-gray-400">
                Tap anywhere outside to close
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Timeline Sidebar - Hidden on medium, visible on large screens */}
      <div className="fixed left-6 top-32 z-30 hidden xl:block">
        <div className="group rounded-xl border border-gray-800 bg-black/90 shadow-2xl backdrop-blur-md">
          <nav aria-label="Section navigation" className="p-1">
            {/* Pin/Unpin Button - Integrated at top */}
            <div className="mb-1 flex justify-start border-b border-gray-700/30 px-0.5 py-1">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={togglePin}
                aria-label={
                  isPinned
                    ? "Unpin section navigation labels"
                    : "Pin section navigation labels"
                }
                aria-pressed={isPinned}
                title={isPinned ? "Unpin sidebar" : "Pin sidebar"}
                className="h-11 w-11 rounded border border-gray-600/50 bg-gray-800/50 p-0 text-gray-400 hover:bg-gray-700 hover:text-white"
              >
                {isPinned ? (
                  <PinOff className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Pin className="h-3 w-3" aria-hidden="true" />
                )}
              </Button>
            </div>
            {NAVIGATION_ITEMS.map((item, index) => {
              const isActive = activeSection === item.id;

              return (
                <div key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(item.id);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={`group/item relative my-1 flex h-12 w-full items-center overflow-hidden rounded-lg px-3 transition-colors ${
                      isActive
                        ? "bg-gray-800/90 text-white shadow-lg"
                        : "text-gray-400 hover:bg-gray-800/80 hover:text-white"
                    }`}
                  >
                    {/* Icon container */}
                    <span className="flex w-6 flex-shrink-0 justify-center">
                      <item.icon
                        className={`h-5 w-5 transition-transform ${
                          isActive
                            ? "scale-110"
                            : "group-hover/item:scale-110"
                        }`}
                        aria-hidden="true"
                      />
                    </span>

                    {/* Expandable text label with staggered animation */}
                    <span
                      className={`overflow-hidden whitespace-nowrap transition-all duration-300 ease-out ${
                        isPinned
                          ? "ml-4 w-32 opacity-100"
                          : "ml-0 w-0 opacity-0 group-hover/item:ml-4 group-hover/item:w-32 group-hover/item:opacity-100 group-hover/item:delay-150 group-focus-visible/item:ml-4 group-focus-visible/item:w-32 group-focus-visible/item:opacity-100"
                      }`}
                    >
                      <span className="text-sm font-medium">{item.label}</span>
                    </span>

                    {/* Active indicator */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-1/2 w-1 -translate-y-1/2 rounded-r transition-all ${
                        isActive
                          ? "h-8 bg-white"
                          : "h-0 bg-white group-hover/item:h-6"
                      }`}
                    />
                  </a>

                  {/* Timeline connector line */}
                  {index < NAVIGATION_ITEMS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-6 top-12 h-3 w-px transition-colors ${
                        isActive ? "bg-gray-600" : "bg-gray-700/50"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Expansion hint - only show when not pinned */}
          {!isPinned && (
            <span
              aria-hidden="true"
              className="absolute -right-2 top-1/2 h-8 w-1 -translate-y-1/2 rounded-full bg-gray-600/30 opacity-0 transition-opacity group-hover:opacity-100"
            />
          )}
        </div>
      </div>
    </>
  );
}
