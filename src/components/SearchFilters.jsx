import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TRENDING_CUISINES = [
  { name: 'Southern', emoji: '🍗' },
  { name: 'Mexican', emoji: '🌮' },
  { name: 'Italian', emoji: '🍝' },
  { name: 'Asian', emoji: '🥢' },
  { name: 'French', emoji: '🥐' },
  { name: 'Mediterranean', emoji: '🫒' },
  { name: 'Indian', emoji: '🍛' },
];

const CATEGORIES = [
  { label: 'Cuisines', icon: '🌍', items: ['Southern', 'Mexican', 'Italian', 'Asian', 'French', 'Indian', 'Greek', 'Thai'] },
  { label: 'Meal Type', icon: '🍽️', items: ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Appetizer', 'Brunch'] },
  { label: 'Quick Meals', icon: '⚡', items: ['Under 15 min', 'Under 30 min', 'Under 45 min', 'Under 60 min'] },
  { label: 'By Rating', icon: '⭐', items: ['5 Stars', '4+ Stars', '3+ Stars'] },
];

const SIDEBAR_TABS = [
  { label: 'Trending', icon: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  )},
  { label: 'Categories', icon: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25a2.25 2.25 0 01-2.25-2.25v-2.25z" />
    </svg>
  )},
  { label: 'Filters', icon: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
    </svg>
  )},
];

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
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Trending');
  const debounceRef = useRef(null);
  const containerRef = useRef(null);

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

    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [filters]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Inject wavy border animation CSS
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes wavyBorder {
        0% {
          background-position: 0% 50%;
        }
        50% {
          background-position: 100% 50%;
        }
        100% {
          background-position: 0% 50%;
        }
      }
      
      .wavy-border-search {
        position: relative;
        background: linear-gradient(135deg, rgba(168, 85, 247, 0.4), rgba(59, 130, 246, 0.4), rgba(168, 85, 247, 0.4)) !important;
        background-size: 200% 200%;
        animation: wavyBorder 3s ease-in-out infinite;
        border: none !important;
      }
      
      .wavy-border-search::before {
        content: '';
        position: absolute;
        inset: 1px;
        background: linear-gradient(to right, rgb(17, 24, 39), rgb(17, 24, 39));
        border-radius: inherit;
        pointer-events: none;
        z-index: -1;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ title: '', cuisine: '', rating: '', ratingOp: '>=', totalTime: '', totalTimeOp: '<=', calories: '', caloriesOp: '<=' });
  };

  const handleCuisineClick = (cuisine) => {
    updateFilter('cuisine', cuisine);
    setIsOpen(false);
  };

  const handleQuickTime = (label) => {
    const minutes = label.match(/\d+/)?.[0] || '';
    updateFilter('totalTimeOp', '<=');
    updateFilter('totalTime', minutes);
    setIsOpen(false);
  };

  const handleQuickRating = (label) => {
    if (label === '5 Stars') { updateFilter('ratingOp', '='); updateFilter('rating', '5'); }
    else if (label === '4+ Stars') { updateFilter('ratingOp', '>='); updateFilter('rating', '4'); }
    else if (label === '3+ Stars') { updateFilter('ratingOp', '>='); updateFilter('rating', '3'); }
    setIsOpen(false);
  };

  const handleCategoryItemClick = (catLabel, item) => {
    if (catLabel === 'Cuisines' || catLabel === 'Meal Type') handleCuisineClick(item);
    else if (catLabel === 'Quick Meals') handleQuickTime(item);
    else if (catLabel === 'By Rating') handleQuickRating(item);
  };

  const hasActiveFilters = Object.entries(filters).some(
    ([key, val]) => !key.endsWith('Op') && val.trim() !== ''
  );

  const selectClass =
    'px-2.5 py-2.5 text-sm bg-white/[0.06] border border-white/[0.08] rounded-xl text-white/70 focus:ring-2 focus:ring-primary-500/40 outline-none transition-all appearance-none cursor-pointer';

  return (
    <div ref={containerRef} className="relative mb-6">
      {/* Main Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`wavy-border-search bg-dark-700/80 backdrop-blur-2xl rounded-2xl ${isOpen ? 'rounded-t-2xl rounded-b-none' : ''} transition-all duration-200`}
      >
        <div className="flex items-center px-5 py-4 gap-3">
          <svg className="w-5 h-5 text-white/30 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search recipes, cuisines, or ingredients..."
            value={filters.title}
            onChange={(e) => updateFilter('title', e.target.value)}
            onFocus={() => setIsOpen(true)}
            className="flex-1 bg-transparent text-white text-sm placeholder-white/30 outline-none"
          />
          {/* Active filter pills inline */}
          {filters.cuisine && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-medium bg-primary-500/15 text-primary-300 border border-primary-500/20 shrink-0">
              {filters.cuisine}
              <button onClick={() => updateFilter('cuisine', '')} className="hover:text-white transition-colors">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </span>
          )}
          {hasActiveFilters && (
            <button onClick={clearFilters} className="text-[11px] text-white/30 hover:text-white/60 font-mono tracking-wider uppercase transition-colors shrink-0">
              Clear
            </button>
          )}
        </div>
      </motion.div>

      {/* Expanded Search Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="wavy-border-search bg-dark-700/80 backdrop-blur-2xl rounded-b-2xl">
              <div className="flex min-h-[340px]">
                {/* Sidebar */}
                <div className="w-44 border-r border-white/[0.06] py-3 px-3 shrink-0">
                  {SIDEBAR_TABS.map((tab) => (
                    <button
                      key={tab.label}
                      onClick={() => setActiveTab(tab.label)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all mb-0.5 ${
                        activeTab === tab.label
                          ? 'bg-white/[0.08] text-white'
                          : 'text-white/40 hover:text-white/60 hover:bg-white/[0.03]'
                      }`}
                    >
                      {tab.icon}
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Content */}
                <div className="flex-1 p-5 overflow-y-auto">
                  <AnimatePresence mode="wait">
                    {activeTab === 'Trending' && (
                      <motion.div
                        key="trending"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.15 }}
                      >
                        {/* Trending Cuisines */}
                        <h4 className="text-[11px] font-mono text-white/30 uppercase tracking-wider mb-3">Trending Cuisines</h4>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {TRENDING_CUISINES.map((c) => (
                            <button
                              key={c.name}
                              onClick={() => handleCuisineClick(c.name)}
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-sm text-white/70 hover:bg-white/[0.08] hover:text-white hover:border-white/[0.12] transition-all"
                            >
                              <span className="text-base">{c.emoji}</span>
                              {c.name}
                            </button>
                          ))}
                        </div>

                        {/* Quick filters */}
                        <h4 className="text-[11px] font-mono text-white/30 uppercase tracking-wider mb-3">Quick Filters</h4>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {['Under 15 min', 'Under 30 min', '5 Stars', '4+ Stars', 'Low Calorie'].map((q) => (
                            <button
                              key={q}
                              onClick={() => {
                                if (q.includes('min')) handleQuickTime(q);
                                else if (q.includes('Star')) handleQuickRating(q);
                                else if (q === 'Low Calorie') { updateFilter('caloriesOp', '<='); updateFilter('calories', '300'); setIsOpen(false); }
                              }}
                              className="inline-flex items-center px-3.5 py-2 rounded-xl border border-white/[0.06] text-[12px] font-medium text-white/50 hover:bg-primary-500/10 hover:text-primary-300 hover:border-primary-500/20 transition-all"
                            >
                              {q}
                            </button>
                          ))}
                        </div>

                        {/* Popular searches */}
                        <h4 className="text-[11px] font-mono text-white/30 uppercase tracking-wider mb-3">Popular Searches</h4>
                        <div className="flex flex-wrap gap-2">
                          {['Chicken', 'Pasta', 'Salad', 'Soup', 'Cake', 'BBQ', 'Vegan', 'Chocolate'].map((q) => (
                            <button
                              key={q}
                              onClick={() => { updateFilter('title', q); setIsOpen(false); }}
                              className="px-3.5 py-2 rounded-xl border border-white/[0.06] text-[12px] text-white/40 hover:bg-white/[0.05] hover:text-white/70 transition-all"
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'Categories' && (
                      <motion.div
                        key="categories"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.15 }}
                        className="space-y-5"
                      >
                        {CATEGORIES.map((cat) => (
                          <div key={cat.label}>
                            <h4 className="text-[11px] font-mono text-white/30 uppercase tracking-wider mb-2.5 flex items-center gap-2">
                              <span className="text-sm">{cat.icon}</span>
                              {cat.label}
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {cat.items.map((item) => (
                                <button
                                  key={item}
                                  onClick={() => handleCategoryItemClick(cat.label, item)}
                                  className="px-3.5 py-2 rounded-xl border border-white/[0.06] text-[12px] font-medium text-white/50 hover:bg-primary-500/10 hover:text-primary-300 hover:border-primary-500/20 transition-all"
                                >
                                  {item}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {activeTab === 'Filters' && (
                      <motion.div
                        key="filters"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.15 }}
                        className="space-y-5"
                      >
                        {/* Cuisine text input */}
                        <div>
                          <label className="block text-[11px] font-mono text-white/30 mb-2 uppercase tracking-wider">Cuisine</label>
                          <input
                            type="text"
                            placeholder="e.g. Southern, Mexican..."
                            value={filters.cuisine}
                            onChange={(e) => updateFilter('cuisine', e.target.value)}
                            className="w-full px-4 py-3 text-sm bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-white/25 focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500/30 outline-none transition-all"
                          />
                        </div>

                        {/* Rating / Time / Calories */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[11px] font-mono text-white/30 mb-2 uppercase tracking-wider">Rating</label>
                            <div className="flex gap-1.5">
                              <select value={filters.ratingOp} onChange={(e) => updateFilter('ratingOp', e.target.value)} className={selectClass}>
                                <option value=">=">≥</option>
                                <option value="<=">≤</option>
                                <option value="=">=</option>
                              </select>
                              <input type="number" step="0.1" min="0" max="5" placeholder="4.5" value={filters.rating}
                                onChange={(e) => updateFilter('rating', e.target.value)}
                                className="flex-1 px-3.5 py-2.5 text-sm bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-white/25 focus:ring-2 focus:ring-primary-500/30 outline-none transition-all" />
                            </div>
                          </div>
                          <div>
                            <label className="block text-[11px] font-mono text-white/30 mb-2 uppercase tracking-wider">Total Time (min)</label>
                            <div className="flex gap-1.5">
                              <select value={filters.totalTimeOp} onChange={(e) => updateFilter('totalTimeOp', e.target.value)} className={selectClass}>
                                <option value="<=">≤</option>
                                <option value=">=">≥</option>
                                <option value="=">=</option>
                              </select>
                              <input type="number" min="0" placeholder="60" value={filters.totalTime}
                                onChange={(e) => updateFilter('totalTime', e.target.value)}
                                className="flex-1 px-3.5 py-2.5 text-sm bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-white/25 focus:ring-2 focus:ring-primary-500/30 outline-none transition-all" />
                            </div>
                          </div>
                          <div>
                            <label className="block text-[11px] font-mono text-white/30 mb-2 uppercase tracking-wider">Calories</label>
                            <div className="flex gap-1.5">
                              <select value={filters.caloriesOp} onChange={(e) => updateFilter('caloriesOp', e.target.value)} className={selectClass}>
                                <option value="<=">≤</option>
                                <option value=">=">≥</option>
                                <option value="=">=</option>
                              </select>
                              <input type="number" min="0" placeholder="400" value={filters.calories}
                                onChange={(e) => updateFilter('calories', e.target.value)}
                                className="flex-1 px-3.5 py-2.5 text-sm bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-white/25 focus:ring-2 focus:ring-primary-500/30 outline-none transition-all" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Bottom bar */}
              <div className="border-t border-white/[0.05] px-5 py-2.5 flex items-center justify-between">
                <span className="text-[10px] font-mono text-white/20 uppercase tracking-wider">8,451 recipes indexed</span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-[10px] font-mono text-white/25 hover:text-white/50 uppercase tracking-wider transition-colors"
                >
                  ESC to close
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchFilters;
