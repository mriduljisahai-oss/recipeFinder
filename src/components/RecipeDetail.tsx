import { Recipe } from '../types/recipe';
import { X, ChefHat, MapPin, Youtube } from 'lucide-react';
import { useEffect } from 'react';

interface RecipeDetailProps {
  recipe: Recipe;
  onClose: () => void;
}

export default function RecipeDetail({ recipe, onClose }: RecipeDetailProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const ingredients: string[] = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push(`${measure} ${ingredient}`.trim());
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold text-gray-800">{recipe.strMeal}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="w-full h-80 object-cover rounded-xl mb-6"
          />

          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-lg">
              <ChefHat size={20} className="text-emerald-600" />
              <span className="font-medium text-emerald-900">{recipe.strCategory}</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
              <MapPin size={20} className="text-blue-600" />
              <span className="font-medium text-blue-900">{recipe.strArea}</span>
            </div>
            {recipe.strYoutube && (
              <a
                href={recipe.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-red-50 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors"
              >
                <Youtube size={20} className="text-red-600" />
                <span className="font-medium text-red-900">Watch Video</span>
              </a>
            )}
          </div>

          {recipe.strTags && (
            <div className="mb-6">
              <div className="flex flex-wrap gap-2">
                {recipe.strTags.split(',').map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                  >
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Ingredients</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ingredients.map((ingredient, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-gray-50 px-4 py-3 rounded-lg"
                >
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-gray-700">{ingredient}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Instructions</h3>
            <div className="prose max-w-none">
              {recipe.strInstructions.split('\n').map((paragraph, index) => (
                paragraph.trim() && (
                  <p key={index} className="text-gray-700 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                )
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
