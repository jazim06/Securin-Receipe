import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StarRating from './StarRating';

const NUTRIENT_LABELS = {
  calories: 'Calories',
  carbohydrateContent: 'Carbohydrates',
  cholesterolContent: 'Cholesterol',
  fiberContent: 'Fiber',
  proteinContent: 'Protein',
  saturatedFatContent: 'Saturated Fat',
  sodiumContent: 'Sodium',
  sugarContent: 'Sugar',
  fatContent: 'Fat',
};

const RecipeDrawer = ({ recipe, isOpen, onClose }) => {
  const [isTimeExpanded, setIsTimeExpanded] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && recipe && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-lg bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-primary-600 to-primary-700 text-white flex-shrink-0">
              <div className="flex items-start justify-between">
                <div className="flex-1 pr-4">
                  <h2 className="text-xl font-bold font-display leading-tight mb-1">
                    {recipe.title}
                  </h2>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/20 text-white">
                    {recipe.cuisine}
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-1 rounded-full hover:bg-white/20 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {/* Rating */}
              <div className="flex items-center gap-2">
                <StarRating rating={recipe.rating} />
              </div>

              {/* Description */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  Description
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {recipe.description || '—'}
                </p>
              </div>

              {/* Total Time (expandable) */}
              <div>
                <button
                  onClick={() => setIsTimeExpanded(!isTimeExpanded)}
                  className="w-full flex items-center justify-between group"
                >
                  <div>
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 text-left">
                      Total Time
                    </h3>
                    <p className="text-sm text-gray-900 font-medium">
                      {recipe.total_time != null ? `${recipe.total_time} minutes` : '—'}
                    </p>
                  </div>
                  <motion.svg
                    animate={{ rotate: isTimeExpanded ? 180 : 0 }}
                    className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </button>

                <AnimatePresence>
                  {isTimeExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 grid grid-cols-2 gap-3">
                        <div className="bg-blue-50 rounded-lg p-3 text-center">
                          <div className="text-xs text-blue-600 font-medium uppercase">Prep Time</div>
                          <div className="text-lg font-bold text-blue-900">
                            {recipe.prep_time != null ? `${recipe.prep_time} min` : '—'}
                          </div>
                        </div>
                        <div className="bg-orange-50 rounded-lg p-3 text-center">
                          <div className="text-xs text-orange-600 font-medium uppercase">Cook Time</div>
                          <div className="text-lg font-bold text-orange-900">
                            {recipe.cook_time != null ? `${recipe.cook_time} min` : '—'}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Serves */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  Serves
                </h3>
                <p className="text-sm text-gray-900 font-medium">
                  {recipe.serves || '—'}
                </p>
              </div>

              {/* Nutrition Table */}
              {recipe.nutrients && (
                <div>
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    Nutrition Information
                  </h3>
                  <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gray-100 border-b border-gray-200">
                          <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase">
                            Nutrient
                          </th>
                          <th className="px-4 py-2.5 text-right text-xs font-semibold text-gray-600 uppercase">
                            Amount
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {Object.entries(NUTRIENT_LABELS).map(([key, label]) => (
                          <tr key={key} className="hover:bg-gray-100 transition-colors">
                            <td className="px-4 py-2.5 text-gray-700">{label}</td>
                            <td className="px-4 py-2.5 text-right font-medium text-gray-900">
                              {recipe.nutrients[key] || '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default RecipeDrawer;
