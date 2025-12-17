import { Clock } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface Recipe {
  id: number
  title: string
  tag: string
  time: string
  image: string
}

interface RecipeCardProps {
  recipe: Recipe
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="aspect-video overflow-hidden">
        <img
          src={recipe.image || "/placeholder.svg"}
          alt={recipe.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Tag and Time */}
        <div className="flex items-center justify-between mb-3">
          <span className="px-3 py-1 bg-[#F5F0E6] text-[#A85D48] text-xs font-medium rounded-full">{recipe.tag}</span>
          <div className="flex items-center gap-1 text-[#3C4650]/60 text-sm">
            <Clock className="w-4 h-4" />
            <span>{recipe.time}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-serif text-xl font-semibold text-[#3C4650] mb-4">{recipe.title}</h3>

        {/* Button */}
        <Link href={`/recipe/${recipe.id}`}>
          <Button className="w-full bg-[#A85D48] hover:bg-[#8B4D3B] text-white font-medium">Acessar Receita</Button>
        </Link>
      </div>
    </div>
  )
}
