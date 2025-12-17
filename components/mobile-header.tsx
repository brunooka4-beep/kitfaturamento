"use client"

import { Menu } from "lucide-react"

interface MobileHeaderProps {
  onMenuClick: () => void
}

export function MobileHeader({ onMenuClick }: MobileHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white shadow-sm lg:hidden">
      <div className="flex items-center justify-between px-4 py-4">
        <button onClick={onMenuClick} className="p-2 -ml-2 text-[#3C4650]">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </header>
  )
}
