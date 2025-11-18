'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import Navigation from './Navigation';
import Cover from './pages/Cover';
import Problem from './pages/Problem';
import Philosophy from './pages/Philosophy';
import EngagementLanes from './pages/EngagementLanes';
import Accelerators from './pages/Accelerators';
import Journey from './pages/Journey';
import Proof from './pages/Proof';
import CTA from './pages/CTA';
import Mindmap from './Mindmap';

interface Section {
  id: string;
  title: string;
  icon: string;
  expanded: boolean;
}

const PAGES = [
  { id: 'cover', title: 'Cover', component: Cover },
  { id: 'problem', title: 'Problem', component: Problem },
  { id: 'philosophy', title: 'Philosophy', component: Philosophy },
  { id: 'engagement', title: 'Engagement', component: EngagementLanes },
  { id: 'accelerators', title: 'Accelerators', component: Accelerators },
  { id: 'journey', title: 'Journey', component: Journey },
  { id: 'proof', title: 'Proof', component: Proof },
  { id: 'cta', title: 'Contact', component: CTA },
];

export default function InteractiveBrochure() {
  const [currentPage, setCurrentPage] = useState(0);
  const [showMindmap, setShowMindmap] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const CurrentComponent = PAGES[currentPage].component;

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-white via-gray-50 to-white">
      {/* Header */}
      <Header onToggleMindmap={() => setShowMindmap(!showMindmap)} />

      <div className="flex flex-1 overflow-hidden">
        {/* Mindmap Sidebar */}
        <AnimatePresence>
          {showMindmap && (
            <motion.div
              initial={{ x: -400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -400, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="w-96 bg-gradient-to-b from-slate-900 to-slate-800 border-r border-slate-700 overflow-y-auto shadow-lg"
            >
              <Mindmap 
                pages={PAGES}
                currentPage={currentPage}
                onSelectPage={(index) => {
                  setCurrentPage(index);
                  setShowMindmap(false);
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="min-h-screen"
            >
              <CurrentComponent />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Footer */}
      <Navigation
        currentPage={currentPage}
        totalPages={PAGES.length}
        onNextPage={() => setCurrentPage((p) => Math.min(p + 1, PAGES.length - 1))}
        onPrevPage={() => setCurrentPage((p) => Math.max(p - 1, 0))}
        pageTitle={PAGES[currentPage].title}
        pages={PAGES}
        onSelectPage={setCurrentPage}
      />
    </div>
  );
}
