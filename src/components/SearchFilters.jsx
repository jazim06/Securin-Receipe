import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SearchFilters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    title: '',
    cuisine: '',
    rating: '',
    ratingOp: '>=',
    totalTime: '',
    totalTimeOp: '<=',
    calories: '',
    caloriesOp: '<=',
  });
  const [isExpanded, setIsExpanded] = useState(false);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      const apiFilters = {};

      if (filters.title.trim()) apiFilters.title = filters.title.trim();
      if (filters.cuisine.trim()) apiFilters.cuisine = filters.cuisine.trim();
      if (filters.rating.trim()) apiFilters.rating = `${filters.ratingOp}${filters.rating.trim()}`;
      if (filters.totalTime.trim()) apiFilters.total_time = `${filters.totalTimeOp}${filters.totalTime.trim()}`;
      if (filters.calories.trim()) apiFilters.calories = `${filters.caloriesOp}${filters.calories.trim()}`;

      onFilterChange(apiFilters);
    }, 400);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [filters]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      title: '',
      cuisine: '',
      rating: '',
      ratingOp: '>=',
      totalTime: '',
      totalTimeOp: '<=',
      calories: '',
      caloriesOp: '<=',
    });
  };

  const hasActiveFilters = Object.entries(filters).some(
    ([key, val]) => !key.endsWith('Op') && val.trim() !== ''
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6"
    >
      {/* Header Row */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters
          </h3>
          {hasActiveFilters && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-700">
              Active
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              onClick={clearFilters}
              className="text-xs text-primary-600 hover:text-primary-800 font-medium transition-colors"
            >
              Clear All
            </motion.button>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-gray-500 hover:text-gray-700 transition-colors p-1"
          >
            <motion.svg
              animate={{ rotate: isExpanded ? 180 : 0 }}
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </motion.svg>
          </button>
        </div>
      </div>

      {/* Quick Filters — always visible */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
          <input
            type="text"
            placeholder="Search by title..."
            value={filters.title}
            onChange={(e) => updateFilter('title', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Cuisine</label>
          <input
            type="text"
            placeholder="Filter by cuisine..."
            value={filters.cuisine}
            onChange={(e) => updateFilter('cuisine', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
          />
        </div>
      </div>

      {/* Advanced Filters — collapsible */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3 pt-3 border-t border-gray-100">
              {/* Rating */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Rating</label>
                <div className="flex gap-1">
                  <select
                    value={filters.ratingOp}
                    onChange={(e) => updateFilter('ratingOp', e.target.value)}
                    className="px-2 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-primary-500 outline-none"
                  >
                    <option value=">=">≥</option>
                    <option value="<=">≤</option>
                    <option value="=">=</option>
                  </select>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    placeholder="e.g. 4.5"
                    value={filters.rating}
                    onChange={(e) => updateFilter('rating', e.target.value)}
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Total Time */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Total Time (min)</label>
                <div className="flex gap-1">
                  <select
                    value={filters.totalTimeOp}
                    onChange={(e) => updateFilter('totalTimeOp', e.target.value)}
                    className="px-2 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-primary-500 outline-none"
                  >
                    <option value="<=">≤</option>
                    <option value=">=">≥</option>
                    <option value="=">=</option>
                  </select>
                  <input
                    type="number"
                    min="0"
                    placeholder="e.g. 60"
                    value={filters.totalTime}
                    onChange={(e) => updateFilter('totalTime', e.target.value)}
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Calories */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Calories</label>
                <div className="flex gap-1">
                  <select
                    value={filters.caloriesOp}
                    onChange={(e) => updateFilter('caloriesOp', e.target.value)}
                    className="px-2 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-primary-500 outline-none"
                  >
                    <option value="<=">≤</option>
                    <option value=">=">≥</option>
                    <option value="=">=</option>
                  </select>
                  <input
                    type="number"
                    min="0"
                    placeholder="e.g. 400"
                    value={filters.calories}
                    onChange={(e) => updateFilter('calories', e.target.value)}
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default SearchFilters;
