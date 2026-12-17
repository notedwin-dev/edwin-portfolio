"use client"

import { useCallback, useState, type ReactNode } from "react"
import { Navigation } from "@/components/navigation"
import { Sidebar } from "@/components/sidebar"

interface HomeShellProps {
  children: ReactNode
  footer: ReactNode
}

export function HomeShell({ children, footer }: HomeShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const openSidebar = useCallback(() => setSidebarOpen(true), [])
  const closeSidebar = useCallback(() => setSidebarOpen(false), [])

  return (
    <div className="min-h-screen bg-black text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to main content
      </a>
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
      <Navigation onMenuClick={openSidebar} isOpen={sidebarOpen} />
      <main
        id="main-content"
        tabIndex={-1}
        className="transition-all duration-300 focus:outline-none xl:ml-24"
      >
        {children}
      </main>
      {footer}
    </div>
  )
}
