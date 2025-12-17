"use client"

import { Home, BookOpen, GlassWater, Gift, Star, X } from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  activeModule: string
  onModuleChange: (module: string) => void
}

const menuItems = [
  { label: "Comece Aqui", icon: Home },
  { label: "Módulo 1: Clássicos Festivos", icon: BookOpen },
  { label: "Módulo 2: Sobremesas de Taça", icon: GlassWater },
  { label: "Módulo 3: Lembrancinhas Lucrativas", icon: Gift },
  { label: "Bônus Exclusivos", icon: Star },
]

export function Sidebar({ isOpen, onClose, activeModule, onModuleChange }: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex flex-col h-full p-6">
          {/* Close Button (Mobile) */}
          <button onClick={onClose} className="absolute top-4 right-4 p-2 text-[#3C4650] lg:hidden">
            <X className="w-5 h-5" />
          </button>


          {/* Navigation */}
          <nav className="flex-1 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = activeModule === item.label
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    onModuleChange(item.label)
                    onClose()
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${isActive ? "bg-[#A85D48] text-white" : "text-[#3C4650] hover:bg-[#F5F0E6]"
                    }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Progress Section */}
          <div className="pt-6 border-t border-[#F5F0E6]">
            <p className="text-sm font-medium text-[#3C4650] mb-3">Meu Progresso</p>
            <Progress value={30} className="h-2 bg-[#F5F0E6]" />
            <p className="text-xs text-[#3C4650]/60 mt-2">30% concluído</p>
          </div>
        </div>
      </aside>
    </>
  )
}
