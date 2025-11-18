'use client';

import { Menu, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeaderProps {
  onToggleMindmap: () => void;
}

export default function Header({ onToggleMindmap }: HeaderProps) {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className="sticky top-0 z-40 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700 shadow-lg backdrop-blur-sm bg-opacity-95"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CEL</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-white font-bold text-lg">CloudEngine Labs</h1>
              <p className="text-xs text-gray-400">Process-First DevSecOps</p>
            </div>
          </motion.div>

          {/* Center - Tagline */}
          <div className="hidden md:block text-center">
            <p className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">
              We help you deploy on Fridays
            </p>
          </div>

          {/* Right - Actions */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onToggleMindmap}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
            >
              <Compass className="w-4 h-4" />
              <span className="hidden sm:inline">Mindmap</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
