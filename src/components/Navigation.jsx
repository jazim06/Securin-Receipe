import { motion } from 'framer-motion';

const Navigation = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-30 bg-white/90 backdrop-blur-md shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center py-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <span className="text-3xl">👨‍🍳</span>
            <span className="font-display text-2xl font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">
              Recipe Explorer
            </span>
          </motion.div>
          <span className="ml-4 text-sm text-gray-500 hidden sm:inline">
            US Recipe Database
          </span>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
