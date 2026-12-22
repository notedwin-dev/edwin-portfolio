"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const MOBILE_MENU_ID = "site-mobile-menu"
const RESUME_HREF = "/Edwin-Ng-Resume.pdf"

const NAV_LINKS = [
  { label: "Work", href: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",")

function isProjectsRoute(pathname: string | null) {
  if (!pathname) return false
  return pathname === "/projects" || pathname.startsWith("/projects/")
}

/**
 * Shared sticky site header. Desktop navigation is always visible from `md`
 * up; below that the menu opens an accessible disclosure dialog with focus
 * trapping, background inertness, scroll lock, and Escape/backdrop dismissal.
 */
export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const previousPathnameRef = useRef(pathname)

  const closeMenu = useCallback((returnFocus = true) => {
    setOpen(false)
    if (returnFocus) {
      triggerRef.current?.focus({ preventScroll: true })
    }
  }, [])

  // Close when the route changes (including browser back/forward).
  useEffect(() => {
    if (previousPathnameRef.current === pathname) return
    previousPathnameRef.current = pathname
    setOpen(false)
  }, [pathname])

  // Close if the viewport grows into the desktop navigation while open.
  useEffect(() => {
    if (!open) return

    const desktopQuery = window.matchMedia("(min-width: 768px)")
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }

    desktopQuery.addEventListener("change", handleChange)
    return () => desktopQuery.removeEventListener("change", handleChange)
  }, [open])

  // Modal disclosure behavior: initial focus, focus trap, Escape close, body
  // scroll lock, inert background, and full restoration on close.
  useEffect(() => {
    if (!open) return

    const trigger = triggerRef.current
    const panel = panelRef.current
    if (!trigger || !panel) return

    const backgroundElements = Array.from(
      document.querySelectorAll<HTMLElement>(
        "#main-content, main, footer, [data-site-footer]",
      ),
    ).filter(
      (element) =>
        element !== panel &&
        !element.contains(panel) &&
        !element.contains(trigger),
    )
    // The header stays visible above the dialog, but only its menu trigger
    // belongs to the modal interaction. Make the logo and desktop navigation
    // inert too so they cannot be reached while the modal is open.
    const header = trigger.closest("header")
    const headerElements = header
      ? Array.from(header.querySelectorAll<HTMLElement>("a[href], nav")).filter(
          (element) =>
            element !== trigger &&
            !element.contains(trigger) &&
            !element.contains(panel) &&
            !panel.contains(element),
        )
      : []
    const inertElements = Array.from(
      new Set([...backgroundElements, ...headerElements]),
    )
    const previousInert = inertElements.map((element) => element.inert)
    inertElements.forEach((element) => {
      element.inert = true
    })

    const previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const firstLink = panel.querySelector<HTMLElement>("a[href]")
    const initialFocus = firstLink ?? panel
    initialFocus.focus({ preventScroll: true })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        setOpen(false)
        trigger.focus({ preventScroll: true })
        return
      }

      if (event.key !== "Tab") return

      const panelFocusables = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter(
        (element) =>
          element.getAttribute("aria-hidden") !== "true" &&
          element.tabIndex !== -1,
      )
      const focusables = [trigger, ...panelFocusables]
      if (focusables.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const activeElement = document.activeElement as HTMLElement | null
      const activeIsInside = activeElement
        ? focusables.includes(activeElement)
        : false

      if (event.shiftKey) {
        if (activeElement === first || !activeIsInside) {
          event.preventDefault()
          last.focus({ preventScroll: true })
        }
      } else if (activeElement === last || !activeIsInside) {
        event.preventDefault()
        first.focus({ preventScroll: true })
      }
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousBodyOverflow
      inertElements.forEach((element, index) => {
        element.inert = previousInert[index] ?? false
      })
    }
  }, [open])

  const workActive = isProjectsRoute(pathname)

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-canvas">
        <div className="site-container flex h-16 items-center justify-between gap-4 md:h-[72px]">
          <Link
            href="/"
            aria-label="Edwin Ng, home"
            className="-ml-2 inline-flex min-h-11 items-center rounded-control px-2 font-display text-[22px] font-normal leading-none tracking-[-0.02em] text-ink transition-colors hover:text-accent"
          >
            Edwin Ng
            <span aria-hidden="true" className="text-accent">
              .
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/projects" ? workActive : false

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-control px-3 text-[14px] font-medium transition-colors",
                    isActive
                      ? "text-ink underline decoration-accent decoration-2 underline-offset-[6px]"
                      : "text-muted hover:text-ink",
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
            <a
              href={RESUME_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex min-h-11 items-center rounded-control border border-ink/20 px-4 text-[14px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              Résumé
              <span className="sr-only"> (PDF, opens in new tab)</span>
            </a>
          </nav>

          <button
            ref={triggerRef}
            type="button"
            aria-expanded={open}
            aria-controls={open ? MOBILE_MENU_ID : undefined}
            aria-haspopup="dialog"
            aria-label={open ? "Close site menu" : "Open site menu"}
            onClick={() => {
              if (open) {
                closeMenu()
              } else {
                setOpen(true)
              }
            }}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control text-ink transition-colors hover:bg-stone md:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {open ? (
        <>
          <div
            className="fixed inset-0 z-30 bg-ink/30 md:hidden"
            aria-hidden="true"
            onClick={() => closeMenu()}
          />
          <div
            id={MOBILE_MENU_ID}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            tabIndex={-1}
            data-ink-section
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ink text-white outline-none md:hidden"
          >
            <div className="site-container flex min-h-full flex-col py-8">
              <nav aria-label="Mobile primary">
                <ul className="flex flex-col">
                  {NAV_LINKS.map((link, index) => {
                    const isActive =
                      link.href === "/projects" ? workActive : false

                    return (
                      <li
                        key={link.href}
                        className="border-b border-line-ink"
                      >
                        <Link
                          href={link.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => closeMenu(false)}
                          className={cn(
                            "flex min-h-16 items-center justify-between gap-4 rounded-control py-3 font-display text-[32px] font-normal leading-none tracking-[-0.02em] transition-colors",
                            isActive
                              ? "text-accent-ink"
                              : "text-white hover:text-accent-ink",
                          )}
                        >
                          <span>{link.label}</span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              "font-sans text-[11px] font-medium uppercase tracking-[0.14em]",
                              isActive ? "text-accent-ink/80" : "text-white/40",
                            )}
                          >
                            0{index + 1}
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </nav>
              <div className="mt-8">
                <a
                  href={RESUME_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => closeMenu()}
                  className="inline-flex min-h-12 items-center gap-2 rounded-control border border-white/25 px-5 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
                >
                  Résumé
                  <span className="text-white/50">PDF</span>
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </>
  )
}
