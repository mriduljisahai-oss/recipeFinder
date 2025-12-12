import { Recipe } from '../types/recipe';
import { ChefHat, MapPin } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  onClick: (recipe: Recipe) => void;
}

export default function RecipeCard({ recipe, onClick }: RecipeCardProps) {
  return (
    <div
      onClick={() => onClick(recipe)}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-emerald-700">
          {recipe.strCategory}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-1">
          {recipe.strMeal}
        </h3>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <ChefHat size={16} className="text-emerald-600" />
            <span>{recipe.strCategory}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin size={16} className="text-emerald-600" />
            <span>{recipe.strArea}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
