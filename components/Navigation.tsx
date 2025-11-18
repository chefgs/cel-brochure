'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavigationProps {
  currentPage: number;
  totalPages: number;
  pageTitle: string;
  onNextPage: () => void;
  onPrevPage: () => void;
  pages: Array<{ id: string; title: string }>;
  onSelectPage: (index: number) => void;
}

export default function Navigation({
  currentPage,
  totalPages,
  pageTitle,
  onNextPage,
  onPrevPage,
  pages,
  onSelectPage,
}: NavigationProps) {
  return (
    <motion.footer
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className="sticky bottom-0 bg-gradient-to-t from-slate-900 via-slate-800 to-slate-800 border-t border-slate-700 shadow-lg backdrop-blur-sm bg-opacity-95"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-4">
          {/* Page Indicator */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1">
              <p className="text-sm text-gray-400">Section</p>
              <h3 className="text-white font-bold text-lg">{pageTitle}</h3>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Progress</p>
              <p className="text-white font-bold text-lg">
                {currentPage + 1} / {totalPages}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-700 rounded-full h-1.5 mb-4 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${((currentPage + 1) / totalPages) * 100}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-blue-500 to-teal-500 rounded-full"
            ></motion.div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between">
            {/* Prev Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onPrevPage}
              disabled={currentPage === 0}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                currentPage === 0
                  ? 'bg-slate-700 text-gray-500 cursor-not-allowed'
                  : 'bg-slate-700 hover:bg-slate-600 text-white'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Previous</span>
            </motion.button>

            {/* Page Dots */}
            <div className="flex items-center gap-2">
              {pages.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => onSelectPage(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentPage
                      ? 'bg-blue-500 w-6'
                      : 'bg-slate-600 hover:bg-slate-500'
                  }`}
                  title={`Go to ${pages[index].title}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onNextPage}
              disabled={currentPage === totalPages - 1}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                currentPage === totalPages - 1
                  ? 'bg-slate-700 text-gray-500 cursor-not-allowed'
                  : 'bg-slate-700 hover:bg-slate-600 text-white'
              }`}
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
