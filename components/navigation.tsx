"use client"

import { useEffect, useState } from "react"
import { Download, Mail, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface NavigationProps {
  onMenuClick?: () => void
  isOpen?: boolean
}

export function Navigation({ onMenuClick, isOpen = false }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <nav
      id="site-navigation"
      aria-label="Primary"
      className={`fixed left-0 right-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-gray-800 bg-black/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2 sm:py-3">
          {/* Left side - Hamburger Menu (mobile and tablet) and Logo */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Button
              id="mobile-menu-button"
              type="button"
              variant="ghost"
              size="icon"
              className="h-11 w-11 text-white hover:bg-white/10 xl:hidden"
              onClick={onMenuClick}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              aria-controls={isOpen ? "mobile-navigation-drawer" : undefined}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </Button>
            <a
              href="#hero"
              aria-label="Edwin Ng — back to top"
              className="inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-lg font-bold text-white sm:text-xl"
            >
              <Image
                src="/images/logo.png"
                alt=""
                width={32}
                height={32}
                className="h-6 w-6 rounded-full sm:h-8 sm:w-8"
                priority
                quality={90}
              />
              <span aria-hidden="true">Edwin</span>
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-11 border-gray-600 bg-transparent px-3 text-xs text-white hover:bg-white hover:text-black sm:px-4 sm:text-sm"
            >
              <a
                href="/Edwin-Ng-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download
                  className="h-3 w-3 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
                <span className="hidden sm:inline" aria-hidden="true">
                  Download CV
                </span>
                <span className="sm:hidden" aria-hidden="true">
                  CV
                </span>
                <span className="sr-only">
                  Download CV (PDF, opens in new tab)
                </span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-11 border-gray-600 bg-transparent px-3 text-xs text-white hover:bg-white hover:text-black sm:px-4 sm:text-sm"
            >
              <a href="#contact">
                <Mail
                  className="h-3 w-3 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
                <span className="hidden xs:inline">Get in Touch</span>
                <span className="xs:hidden">Contact</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
