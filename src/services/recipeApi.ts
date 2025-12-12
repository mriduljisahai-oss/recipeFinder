import { RecipeSearchResult } from '../types/recipe';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const recipeApi = {
  searchByName: async (query: string): Promise<RecipeSearchResult> => {
    const response = await fetch(`${BASE_URL}/search.php?s=${query}`);
    return response.json();
  },

  getRandomRecipes: async (): Promise<RecipeSearchResult> => {
    const promises = Array(9).fill(null).map(() =>
      fetch(`${BASE_URL}/random.php`).then(res => res.json())
    );
    const results = await Promise.all(promises);
    const meals = results.map(result => result.meals?.[0]).filter(Boolean);
    return { meals };
  },

  getRecipeById: async (id: string) => {
    const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
    return response.json();
  },

  filterByCategory: async (category: string): Promise<RecipeSearchResult> => {
    const response = await fetch(`${BASE_URL}/filter.php?c=${category}`);
    return response.json();
  },

  filterByArea: async (area: string): Promise<RecipeSearchResult> => {
    const response = await fetch(`${BASE_URL}/filter.php?a=${area}`);
    return response.json();
  },

  getCategories: async () => {
    const response = await fetch(`${BASE_URL}/categories.php`);
    return response.json();
  },

  getAreas: async () => {
    const response = await fetch(`${BASE_URL}/list.php?a=list`);
    return response.json();
  }
};
