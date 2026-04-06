import { motion } from 'framer-motion';

const Navigation = ({ totalRecipes, onLogoClick }) => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-30 bg-dark-800/50 backdrop-blur-2xl border-b border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <button onClick={onLogoClick} className="flex items-center gap-3 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-white/[0.08] backdrop-blur-sm border border-white/[0.1] flex items-center justify-center">
              <svg className="w-4 h-4 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-white/90 tracking-tight">
              Recipe<span className="text-white/40">°</span>
            </span>
          </button>
          <div className="flex items-center gap-4">
            {totalRecipes > 0 && (
              <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-white/[0.05] border border-white/[0.08] text-white/40 tracking-wider">
                {totalRecipes.toLocaleString()} RECIPES
              </span>
            )}
            <div className="w-2 h-2 rounded-full bg-accent-400 shadow-lg shadow-accent-400/50" title="API Connected" />
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
