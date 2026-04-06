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

const NUTRIENT_ICONS = {
  calories: '🔥',
  carbohydrateContent: '🍞',
  cholesterolContent: '💧',
  fiberContent: '🌾',
  proteinContent: '💪',
  saturatedFatContent: '🧈',
  sodiumContent: '🧂',
  sugarContent: '🍬',
  fatContent: '🥑',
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
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-lg bg-dark-800/95 backdrop-blur-2xl border-l border-white/[0.06] shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="relative px-6 py-6 flex-shrink-0 overflow-hidden">
              {/* Gradient glow behind header */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-transparent to-accent-500/10" />
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
              <div className="relative flex items-start justify-between">
                <div className="flex-1 pr-4">
                  <h2 className="text-xl font-bold font-display leading-tight mb-2 text-white">
                    {recipe.title}
                  </h2>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary-500/15 text-primary-400 border border-primary-500/20">
                    {recipe.cuisine}
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.06] transition-colors"
                >
                  <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
              {/* Rating */}
              <div className="flex items-center gap-2">
                <StarRating rating={recipe.rating} />
              </div>

              {/* Description */}
              <div>
                <h3 className="text-[11px] font-semibold text-white/30 uppercase tracking-widest mb-2">
                  Description
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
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
                    <h3 className="text-[11px] font-semibold text-white/30 uppercase tracking-widest mb-1 text-left">
                      Total Time
                    </h3>
                    <p className="text-sm text-white/80 font-medium">
                      {recipe.total_time != null ? `${recipe.total_time} minutes` : '—'}
                    </p>
                  </div>
                  <motion.svg
                    animate={{ rotate: isTimeExpanded ? 180 : 0 }}
                    className="w-5 h-5 text-white/20 group-hover:text-white/40 transition-colors"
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
                        <div className="bg-primary-500/10 border border-primary-500/15 rounded-xl p-3 text-center">
                          <div className="text-[11px] text-primary-400 font-semibold uppercase tracking-wide">Prep Time</div>
                          <div className="text-lg font-bold text-white/90 mt-0.5">
                            {recipe.prep_time != null ? `${recipe.prep_time} min` : '—'}
                          </div>
                        </div>
                        <div className="bg-accent-500/10 border border-accent-500/15 rounded-xl p-3 text-center">
                          <div className="text-[11px] text-accent-400 font-semibold uppercase tracking-wide">Cook Time</div>
                          <div className="text-lg font-bold text-white/90 mt-0.5">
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
                <h3 className="text-[11px] font-semibold text-white/30 uppercase tracking-widest mb-2">
                  Serves
                </h3>
                <p className="text-sm text-white/80 font-medium">
                  {recipe.serves || '—'}
                </p>
              </div>

              {/* Nutrition Table */}
              {recipe.nutrients && (
                <div>
                  <h3 className="text-[11px] font-semibold text-white/30 uppercase tracking-widest mb-3">
                    Nutrition Information
                  </h3>
                  <div className="bg-white/[0.03] rounded-xl overflow-hidden border border-white/[0.06]">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/[0.06]">
                          <th className="px-4 py-3 text-left text-[11px] font-semibold text-white/30 uppercase tracking-wider">
                            Nutrient
                          </th>
                          <th className="px-4 py-3 text-right text-[11px] font-semibold text-white/30 uppercase tracking-wider">
                            Amount
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.04]">
                        {Object.entries(NUTRIENT_LABELS).map(([key, label]) => (
                          <tr key={key} className="hover:bg-white/[0.03] transition-colors">
                            <td className="px-4 py-2.5 text-white/60">
                              <span className="mr-2">{NUTRIENT_ICONS[key]}</span>
                              {label}
                            </td>
                            <td className="px-4 py-2.5 text-right font-medium text-white/80">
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
