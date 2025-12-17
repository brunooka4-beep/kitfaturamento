"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { RecipeGrid } from "@/components/recipe-grid"
import { MobileHeader } from "@/components/mobile-header"

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState("Todas")
  const [activeModule, setActiveModule] = useState("Comece Aqui")

  return (
    <div className="min-h-screen bg-[#F5F0E6]">
      {/* Mobile Header */}
      <MobileHeader onMenuClick={() => setSidebarOpen(true)} />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeModule={activeModule}
          onModuleChange={setActiveModule}
        />

        {/* Main Content */}
        <main className="flex-1 lg:ml-72">
          <div className="px-4 py-6 lg:px-8 lg:py-10">
            {/* Hero Header */}
            <div className="mb-8 lg:mb-12">
              <h1 className="font-serif text-3xl lg:text-4xl font-bold text-[#3C4650] mb-3">
                Sua Produção de Natal Começa Aqui
              </h1>
              <p className="text-[#3C4650]/70 text-lg">Escolha uma receita para começar a lucrar.</p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              {["Todas", "Para Ceia", "Faça e Venda", "Sem Forno"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeFilter === filter
                      ? "bg-[#A85D48] text-white"
                      : "bg-white text-[#3C4650] hover:bg-[#A85D48]/10"
                    }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Recipe Grid */}
            <RecipeGrid activeFilter={activeFilter} activeModule={activeModule} />
          </div>
        </main>
      </div>
    </div>
  )
}
