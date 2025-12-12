import { useState, useEffect } from 'react';
import { Recipe } from './types/recipe';
import { recipeApi } from './services/recipeApi';
import SearchBar from './components/SearchBar';
import RecipeCard from './components/RecipeCard';
import RecipeDetail from './components/RecipeDetail';
import FilterButtons from './components/FilterButtons';
import { UtensilsCrossed, Loader2 } from 'lucide-react';

function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedArea, setSelectedArea] = useState('');

  useEffect(() => {
    loadInitialData();
    loadFilters();
  }, []);

  const loadInitialData = async () => {
    setLoading(true);
    try {
      const data = await recipeApi.getRandomRecipes();
      setRecipes(data.meals || []);
    } catch (error) {
      console.error('Error loading recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadFilters = async () => {
    try {
      const [categoriesData, areasData] = await Promise.all([
        recipeApi.getCategories(),
        recipeApi.getAreas(),
      ]);

      if (categoriesData.categories) {
        setCategories(categoriesData.categories.map((c: { strCategory: string }) => c.strCategory));
      }

      if (areasData.meals) {
        setAreas(areasData.meals.map((a: { strArea: string }) => a.strArea));
      }
    } catch (error) {
      console.error('Error loading filters:', error);
    }
  };

  const handleSearch = async (query: string) => {
    setLoading(true);
    setSelectedCategory('');
    setSelectedArea('');
    try {
      const data = await recipeApi.searchByName(query);
      setRecipes(data.meals || []);
    } catch (error) {
      console.error('Error searching recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = async (category: string) => {
    setSelectedCategory(category);
    setSelectedArea('');

    if (!category) {
      loadInitialData();
      return;
    }

    setLoading(true);
    try {
      const data = await recipeApi.filterByCategory(category);
      if (data.meals) {
        const detailedRecipes = await Promise.all(
          data.meals.slice(0, 12).map(async (meal) => {
            const detail = await recipeApi.getRecipeById(meal.idMeal);
            return detail.meals?.[0];
          })
        );
        setRecipes(detailedRecipes.filter(Boolean));
      } else {
        setRecipes([]);
      }
    } catch (error) {
      console.error('Error filtering by category:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAreaChange = async (area: string) => {
    setSelectedArea(area);
    setSelectedCategory('');

    if (!area) {
      loadInitialData();
      return;
    }

    setLoading(true);
    try {
      const data = await recipeApi.filterByArea(area);
      if (data.meals) {
        const detailedRecipes = await Promise.all(
          data.meals.slice(0, 12).map(async (meal) => {
            const detail = await recipeApi.getRecipeById(meal.idMeal);
            return detail.meals?.[0];
          })
        );
        setRecipes(detailedRecipes.filter(Boolean));
      } else {
        setRecipes([]);
      }
    } catch (error) {
      console.error('Error filtering by area:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-3 mb-6">
            <UtensilsCrossed size={32} className="text-emerald-600" />
            <h1 className="text-4xl font-bold text-gray-800">Recipe Finder</h1>
          </div>
          <div className="flex justify-center">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col items-center">
          <FilterButtons
            categories={categories}
            areas={areas}
            selectedCategory={selectedCategory}
            selectedArea={selectedArea}
            onCategoryChange={handleCategoryChange}
            onAreaChange={handleAreaChange}
          />

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 size={48} className="animate-spin text-emerald-600" />
            </div>
          ) : recipes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
              {recipes.map((recipe) => (
                <RecipeCard
                  key={recipe.idMeal}
                  recipe={recipe}
                  onClick={setSelectedRecipe}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-2xl text-gray-500">No recipes found</p>
              <p className="text-gray-400 mt-2">Try a different search term</p>
            </div>
          )}
        </div>
      </main>

      {selectedRecipe && (
        <RecipeDetail
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </div>
  );
}

export default App;
