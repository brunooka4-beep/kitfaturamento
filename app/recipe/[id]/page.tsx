
"use client"

import { useParams, useRouter } from "next/navigation"
import { recipes } from "@/lib/recipes"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Clock, Users, Calendar, ChefHat, Star, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function RecipePage() {
    const params = useParams()
    const router = useRouter()
    const id = Number(params.id)
    const recipe = recipes.find((r) => r.id === id)

    if (!recipe) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#F5F0E6] text-[#3C4650]">
                <h1 className="text-2xl font-serif font-bold mb-4">Receita não encontrada</h1>
                <Button onClick={() => router.push("/")} className="bg-[#A85D48] hover:bg-[#8B4D3B] text-white">
                    Voltar para o Início
                </Button>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#F5F0E6] pb-20">
            {/* Header Image */}
            <div className="relative h-[40vh] md:h-[50vh] w-full">
                <img
                    src={recipe.image || "/placeholder.svg"}
                    alt={recipe.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30" />
                <Link href="/" className="absolute top-6 left-6 z-10">
                    <Button variant="secondary" size="icon" className="rounded-full bg-white/90 hover:bg-white text-[#3C4650]">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </Link>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 bg-gradient-to-t from-black/80 to-transparent text-white">
                    <div className="container mx-auto max-w-4xl">
                        <span className="inline-block px-3 py-1 bg-[#A85D48] text-white text-xs font-medium rounded-full mb-3">
                            {recipe.tag}
                        </span>
                        <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4">{recipe.title}</h1>
                        <div className="flex flex-wrap gap-6 text-sm md:text-base opacity-90">
                            <div className="flex items-center gap-2">
                                <Clock className="w-5 h-5" />
                                <span>{recipe.prepDetails.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-5 h-5" />
                                <span>{recipe.prepDetails.yield}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="w-5 h-5" />
                                <span>{recipe.prepDetails.validity}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto max-w-4xl px-4 py-12">
                {/* Introduction */}
                <div className="bg-white rounded-2xl p-8 shadow-sm mb-12 border-l-4 border-[#A85D48]">
                    <div className="flex items-start gap-4">
                        <ChefHat className="w-8 h-8 text-[#A85D48] shrink-0 mt-1" />
                        <div>
                            <h3 className="font-serif text-xl font-bold text-[#3C4650] mb-2">Introdução da Chef</h3>
                            <p className="text-[#3C4650]/80 italic leading-relaxed">{recipe.introduction}</p>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-[1fr_2fr] gap-12">
                    {/* Sidebar: Ingredients & Mise en Place */}
                    <div className="space-y-12">
                        {/* Ingredients */}
                        <div>
                            <h2 className="font-serif text-2xl font-bold text-[#3C4650] mb-6 flex items-center gap-2">
                                <span className="w-8 h-1 bg-[#A85D48] block rounded-full"></span>
                                Ingredientes
                            </h2>
                            <div className="space-y-8">
                                {recipe.ingredients.map((section, idx) => (
                                    <div key={idx} className="bg-white rounded-xl p-6 shadow-sm">
                                        {section.title && (
                                            <h4 className="font-medium text-[#A85D48] mb-4 uppercase text-sm tracking-wider">
                                                {section.title}
                                            </h4>
                                        )}
                                        <ul className="space-y-3">
                                            {section.items.map((item, i) => (
                                                <li key={i} className="flex justify-between items-baseline text-sm border-b border-dashed border-gray-100 pb-2 last:border-0 last:pb-0">
                                                    <span className="text-[#3C4650] font-medium">{item.name}</span>
                                                    <span className="text-[#3C4650]/60 whitespace-nowrap ml-4">{item.amount}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Mise en Place */}
                        <div>
                            <h2 className="font-serif text-2xl font-bold text-[#3C4650] mb-6 flex items-center gap-2">
                                <span className="w-8 h-1 bg-[#A85D48] block rounded-full"></span>
                                Mise en Place
                            </h2>
                            <div className="bg-[#FDFBF7] rounded-xl p-6 border border-[#E5E0D6]">
                                <ul className="space-y-3">
                                    {recipe.miseEnPlace.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-[#3C4650]/80 text-sm">
                                            <span className="w-1.5 h-1.5 bg-[#A85D48] rounded-full mt-2 shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Main Content: Instructions */}
                    <div className="space-y-12">
                        {/* Instructions */}
                        <div>
                            <h2 className="font-serif text-2xl font-bold text-[#3C4650] mb-6 flex items-center gap-2">
                                <span className="w-8 h-1 bg-[#A85D48] block rounded-full"></span>
                                Modo de Preparo
                            </h2>
                            <div className="space-y-8">
                                {recipe.instructions.map((section, idx) => (
                                    <div key={idx}>
                                        {section.title && (
                                            <h3 className="font-serif text-xl font-semibold text-[#3C4650] mb-4 mt-8 first:mt-0">
                                                {section.title}
                                            </h3>
                                        )}
                                        <div className="space-y-4">
                                            {section.steps.map((step, i) => (
                                                <div key={i} className="flex gap-4 group">
                                                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#F5F0E6] text-[#A85D48] font-bold flex items-center justify-center text-sm group-hover:bg-[#A85D48] group-hover:text-white transition-colors">
                                                        {i + 1}
                                                    </span>
                                                    <p className="text-[#3C4650]/80 leading-relaxed pt-1">{step}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Chef's Secret */}
                        <div className="bg-[#3C4650] text-white rounded-2xl p-8 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-32 bg-[#A85D48] rounded-full blur-3xl opacity-20 -mr-16 -mt-16"></div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <Star className="w-6 h-6 text-[#D4AF37]" fill="#D4AF37" />
                                    <h3 className="font-serif text-xl font-bold text-[#D4AF37]">O "Pulo do Gato" Francês</h3>
                                </div>
                                <p className="text-gray-300 italic leading-relaxed">{recipe.chefSecret}</p>
                            </div>
                        </div>

                        {/* Assembly */}
                        <div>
                            <h2 className="font-serif text-2xl font-bold text-[#3C4650] mb-6 flex items-center gap-2">
                                <span className="w-8 h-1 bg-[#A85D48] block rounded-full"></span>
                                Montagem e Decoração
                            </h2>
                            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
                                <ul className="space-y-4">
                                    {recipe.assembly.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-[#3C4650]/80">
                                            <AlertCircle className="w-5 h-5 text-[#A85D48] shrink-0 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
