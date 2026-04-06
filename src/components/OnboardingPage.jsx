import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const OnboardingPage = ({ onGetStarted }) => {
  const [time, setTime] = useState(new Date());
  const headingRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (d) =>
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const formatDate = (d) =>
    d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();

  // Add CSS animation
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes glowWave {
        0% {
          background-position: -1000px center;
        }
        100% {
          background-position: 1000px center;
        }
      }
      .glow-wave-text {
        background: linear-gradient(90deg, 
          rgba(255,255,255,0.4) 0%, 
          rgba(255,255,255,1) 25%, 
          rgba(255,255,255,1) 50%, 
          rgba(255,255,255,1) 75%, 
          rgba(255,255,255,0.4) 100%);
        background-size: 1000px 100%;
        background-clip: text;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: glowWave 3s linear infinite;
        filter: drop-shadow(0 0 20px rgba(255, 255, 255, 0.3));
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col" style={{ background: '#0a0a14' }}>
      {/* Full-screen background image */}
      <div className="absolute inset-0">
        <img src="/hero-bg.png" alt="" className="w-full h-full object-cover" />
      </div>
      {/* Slight vignette overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a14]/60 via-transparent to-[#0a0a14]/70" />

      {/* Top Bar — Logo + Clock */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 flex items-center justify-between px-8 py-8"
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center">
            <svg className="w-4 h-4 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-white/90 tracking-tight">Recipe<span className="text-white/40">°</span></span>
        </div>

        {/* Clock */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-sm font-mono text-white/60 tracking-wider">{formatTime(time)}</div>
            <div className="text-[11px] font-mono text-white/30 tracking-wider">{formatDate(time)}</div>
          </div>
        </div>
      </motion.div>

      {/* Center — Hero Content */}
      <div className="flex-1 flex items-center justify-center relative z-10 px-8">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center max-w-2xl"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.08] mb-10"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-medium text-white/60 tracking-wide">8,451 Recipes Indexed</span>
          </motion.div>

          {/* Heading — DM Sans bold, centered with animated glow wave */}
          <motion.h1
            ref={headingRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-8xl sm:text-7xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tight glow-wave-text"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              letterSpacing: '-0.02em',
            }}
          >
            Explore Smarter.
            <br />
            <span className="italic font-light" style={{ letterSpacing: '-0.05em' }}>Cook Better.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="text-sm sm:text-base text-white/40 leading-relaxed mb-10 max-w-md mx-auto"
          >
            Search, filter, and discover recipes from across the United States—powered by a real-time API with nutritional data and advanced filtering.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex items-center justify-center gap-4"
          >
            <button
              onClick={onGetStarted}
              className="inline-flex items-center px-7 py-3.5 bg-white text-dark-900 text-sm font-semibold rounded-full hover:bg-white/90 transition-all duration-300 shadow-lg shadow-white/10"
            >
              Get Started
            </button>
            <button
              onClick={onGetStarted}
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/20 text-white/70 text-sm font-medium rounded-full hover:bg-white/[0.06] hover:text-white transition-all duration-300"
            >
              Explore
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="relative z-10 px-8 py-6 flex items-end justify-between"
      >
        <span className="text-[10px] font-mono text-white/20 uppercase tracking-wider">FASTAPI / REACT / POSTGRESQL</span>
        <span className="text-[10px] font-mono text-white/20 uppercase tracking-wider">© 2025 SECURIN ASSIGNMENT</span>
      </motion.div>
    </div>
  );
};

export default OnboardingPage;
