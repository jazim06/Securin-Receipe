import { motion } from 'framer-motion';

const Pagination = ({ page, limit, total, onPageChange, onLimitChange }) => {
  const totalPages = Math.ceil(total / limit);

  const getVisiblePages = () => {
    const pages = [];
    const delta = 2;
    const left = Math.max(1, page - delta);
    const right = Math.min(totalPages, page + delta);

    if (left > 1) {
      pages.push(1);
      if (left > 2) pages.push('...');
    }

    for (let i = left; i <= right; i++) {
      pages.push(i);
    }

    if (right < totalPages) {
      if (right < totalPages - 1) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  const limitOptions = [15, 20, 25, 30, 50];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 px-2"
    >
      {/* Results info */}
      <div className="text-sm text-white/40">
        Showing{' '}
        <span className="font-semibold text-white/70">{Math.min((page - 1) * limit + 1, total)}</span>
        {' '}to{' '}
        <span className="font-semibold text-white/70">{Math.min(page * limit, total)}</span>
        {' '}of{' '}
        <span className="font-semibold text-white/70">{total}</span>
        {' '}results
      </div>

      {/* Page navigation */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="p-2 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/[0.05] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {getVisiblePages().map((p, i) =>
          p === '...' ? (
            <span key={`dots-${i}`} className="px-2 text-white/20">...</span>
          ) : (
            <motion.button
              key={p}
              whileTap={{ scale: 0.9 }}
              onClick={() => onPageChange(p)}
              className={`min-w-[36px] h-9 rounded-lg text-sm font-medium transition-all ${
                p === page
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'text-white/40 hover:text-white/70 hover:bg-white/[0.05]'
              }`}
            >
              {p}
            </motion.button>
          )
        )}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="p-2 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/[0.05] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Per page selector */}
      <div className="flex items-center gap-2">
        <label className="text-sm text-white/30">Per page:</label>
        <select
          value={limit}
          onChange={(e) => onLimitChange(Number(e.target.value))}
          className="px-3 py-1.5 text-sm border border-white/[0.08] rounded-lg bg-white/[0.04] text-white/70 focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/30 outline-none transition-all"
        >
          {limitOptions.map((opt) => (
            <option key={opt} value={opt} className="bg-dark-800 text-white">{opt}</option>
          ))}
        </select>
      </div>
    </motion.div>
  );
};

export default Pagination;
