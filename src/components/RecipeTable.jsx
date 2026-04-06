import { motion } from 'framer-motion';
import StarRating from './StarRating';

const RecipeTable = ({ recipes, loading, onRowClick }) => {
  if (loading) {
    return (
      <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/[0.06] rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.06]">
              <th className="px-6 py-4 text-left text-[11px] font-semibold text-white/30 uppercase tracking-wider">Title</th>
              <th className="px-6 py-4 text-left text-[11px] font-semibold text-white/30 uppercase tracking-wider">Cuisine</th>
              <th className="px-6 py-4 text-left text-[11px] font-semibold text-white/30 uppercase tracking-wider">Rating</th>
              <th className="px-6 py-4 text-left text-[11px] font-semibold text-white/30 uppercase tracking-wider">Total Time</th>
              <th className="px-6 py-4 text-left text-[11px] font-semibold text-white/30 uppercase tracking-wider">Serves</th>
            </tr>
          </thead>
          <tbody>
            {[...Array(8)].map((_, i) => (
              <tr key={i} className="border-b border-white/[0.04]">
                <td className="px-6 py-4"><div className="h-4 bg-white/[0.06] rounded-lg animate-pulse w-48" /></td>
                <td className="px-6 py-4"><div className="h-4 bg-white/[0.06] rounded-lg animate-pulse w-28" /></td>
                <td className="px-6 py-4"><div className="h-4 bg-white/[0.06] rounded-lg animate-pulse w-24" /></td>
                <td className="px-6 py-4"><div className="h-4 bg-white/[0.06] rounded-lg animate-pulse w-16" /></td>
                <td className="px-6 py-4"><div className="h-4 bg-white/[0.06] rounded-lg animate-pulse w-20" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/[0.06] rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.06]">
              <th className="px-6 py-4 text-left text-[11px] font-semibold text-white/30 uppercase tracking-wider min-w-[200px]">
                Title
              </th>
              <th className="px-6 py-4 text-left text-[11px] font-semibold text-white/30 uppercase tracking-wider min-w-[140px]">
                Cuisine
              </th>
              <th className="px-6 py-4 text-left text-[11px] font-semibold text-white/30 uppercase tracking-wider min-w-[160px]">
                Rating
              </th>
              <th className="px-6 py-4 text-left text-[11px] font-semibold text-white/30 uppercase tracking-wider min-w-[100px]">
                Total Time
              </th>
              <th className="px-6 py-4 text-left text-[11px] font-semibold text-white/30 uppercase tracking-wider min-w-[100px]">
                Serves
              </th>
            </tr>
          </thead>
          <tbody>
            {recipes.map((recipe, index) => (
              <motion.tr
                key={recipe.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03, duration: 0.3 }}
                onClick={() => onRowClick(recipe)}
                className="cursor-pointer border-b border-white/[0.04] hover:bg-white/[0.04] transition-colors duration-200 group"
              >
                <td className="px-6 py-4 max-w-[280px]">
                  <span className="block truncate text-sm font-medium text-white/80 group-hover:text-primary-300 transition-colors">
                    {recipe.title}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-medium bg-primary-500/10 text-primary-300 border border-primary-500/15">
                    {recipe.cuisine}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <StarRating rating={recipe.rating} />
                </td>
                <td className="px-6 py-4 text-sm text-white/40">
                  {recipe.total_time != null ? (
                    <span className="flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {recipe.total_time} min
                    </span>
                  ) : '—'}
                </td>
                <td className="px-6 py-4 text-sm text-white/40">
                  {recipe.serves || '—'}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecipeTable;
