import { RecipeCard } from "@/components/recipe-card"

interface RecipeGridProps {
  activeFilter: string
  activeModule: string
}

import { recipes } from "@/lib/recipes"

export function RecipeGrid({ activeFilter, activeModule }: RecipeGridProps) {
  const filteredRecipes = recipes.filter((recipe) => {
    // First filter by module
    const matchesModule = activeModule === "Comece Aqui" || recipe.module === activeModule

    // Then filter by category tag (tabs)
    const matchesFilter = recipe.category.includes(activeFilter)

    return matchesModule && matchesFilter
  })

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {filteredRecipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  )
}
