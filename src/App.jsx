import { useState, useEffect, useCallback } from 'react';
import Navigation from './components/Navigation';
import SearchFilters from './components/SearchFilters';
import RecipeTable from './components/RecipeTable';
import Pagination from './components/Pagination';
import RecipeDrawer from './components/RecipeDrawer';
import EmptyState from './components/EmptyState';
import { fetchRecipes, searchRecipes } from './services/api';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const hasActiveFilters = Object.keys(filters).length > 0;

  const loadRecipes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = hasActiveFilters
        ? await searchRecipes(filters, page, limit)
        : await fetchRecipes(page, limit);
      setRecipes(data.data);
      setTotal(data.total);
    } catch (err) {
      setError(err.message);
      setRecipes([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [filters, page, limit, hasActiveFilters]);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <SearchFilters onFilterChange={handleFilterChange} />

        {error ? (
          <EmptyState type="error" />
        ) : !loading && recipes.length === 0 ? (
          <EmptyState type={hasActiveFilters ? 'no-results' : 'error'} />
        ) : (
          <>
            <RecipeTable
              recipes={recipes}
              loading={loading}
              onRowClick={setSelectedRecipe}
            />
            {total > 0 && (
              <Pagination
                page={page}
                limit={limit}
                total={total}
                onPageChange={setPage}
                onLimitChange={handleLimitChange}
              />
            )}
          </>
        )}
      </main>

      <RecipeDrawer
        recipe={selectedRecipe}
        isOpen={!!selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
}

export default App;
