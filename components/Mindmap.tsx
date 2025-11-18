'use client';

import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface MindmapProps {
  pages: Array<{ id: string; title: string }>;
  currentPage: number;
  onSelectPage: (index: number) => void;
}

export default function Mindmap({ pages, currentPage, onSelectPage }: MindmapProps) {
  const [expandedGroups, setExpandedGroups] = useState<Set<number>>(new Set([0, 1]));

  // Group pages by sections
  const sections = [
    { title: 'Foundation', pages: [0, 1, 2] }, // Cover, Problem, Philosophy
    { title: 'Engagement', pages: [3, 4, 5] }, // Engagement, Accelerators, Journey
    { title: 'Closure', pages: [6, 7] }, // Proof, CTA
  ];

  const toggleGroup = (groupIndex: number) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupIndex)) {
      newExpanded.delete(groupIndex);
    } else {
      newExpanded.add(groupIndex);
    }
    setExpandedGroups(newExpanded);
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h2 className="text-white font-bold text-lg mb-2">Navigation</h2>
        <p className="text-gray-400 text-sm">Click to explore sections</p>
      </div>

      <div className="space-y-4">
        {sections.map((section, groupIndex) => (
          <motion.div
            key={groupIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: groupIndex * 0.1 }}
          >
            {/* Section Header */}
            <motion.button
              onClick={() => toggleGroup(groupIndex)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 text-white font-semibold transition-all group"
              whileHover={{ x: 4 }}
            >
              <span className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: expandedGroups.has(groupIndex) ? 90 : 0 }}
                  className="w-4 h-4 text-teal-400"
                >
                  <ChevronRight className="w-4 h-4" />
                </motion.div>
                {section.title}
              </span>
              <span className="text-xs bg-slate-500 px-2 py-1 rounded">
                {section.pages.length}
              </span>
            </motion.button>

            {/* Pages in Section */}
            <AnimatePresence>
              {expandedGroups.has(groupIndex) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pl-2 mt-2 space-y-1 border-l border-slate-600">
                    {section.pages.map((pageIndex) => (
                      <motion.button
                        key={pageIndex}
                        onClick={() => onSelectPage(pageIndex)}
                        whileHover={{ x: 8 }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          currentPage === pageIndex
                            ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg'
                            : 'text-gray-300 hover:text-white hover:bg-slate-700'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                          {pages[pageIndex].title}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-8 pt-6 border-t border-slate-600"
      >
        <div className="text-xs text-gray-400 mb-3 font-semibold">Overview</div>
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs text-gray-300">
            <span>Total Sections</span>
            <span className="bg-slate-700 px-2 py-1 rounded">{sections.length}</span>
          </div>
          <div className="flex justify-between items-center text-xs text-gray-300">
            <span>Total Pages</span>
            <span className="bg-slate-700 px-2 py-1 rounded">{pages.length}</span>
          </div>
          <div className="flex justify-between items-center text-xs text-gray-300">
            <span>Current</span>
            <span className="bg-blue-600 text-white px-2 py-1 rounded">
              {currentPage + 1}/{pages.length}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function AnimatePresence({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
