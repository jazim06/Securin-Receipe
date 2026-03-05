const BASE_URL = import.meta.env.VITE_API_URL || '';

/**
 * Fetch paginated recipes sorted by rating.
 * GET /api/recipes?page=1&limit=10
 */
export async function fetchRecipes(page = 1, limit = 15) {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) });
  const res = await fetch(`${BASE_URL}/api/recipes?${params}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

/**
 * Search recipes with filters.
 * GET /api/recipes/search?title=pie&cuisine=Southern&rating=>=4.5&calories=<=400&total_time=<=60
 */
export async function searchRecipes(filters = {}, page = 1, limit = 15) {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) });

  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== null && value !== '') {
      params.set(key, String(value));
    }
  }

  const res = await fetch(`${BASE_URL}/api/recipes/search?${params}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}
