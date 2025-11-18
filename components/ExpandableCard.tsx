'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface ExpandableCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  defaultExpanded?: boolean;
}

export default function ExpandableCard({
  title,
  subtitle,
  children,
  icon,
  defaultExpanded = false,
}: ExpandableCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <motion.div
      className="rounded-lg border-2 border-gray-200 overflow-hidden hover:border-blue-300 transition-colors"
      whileHover={{ y: -2 }}
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-4 bg-gradient-to-r from-white to-gray-50 hover:from-blue-50 hover:to-blue-50 flex items-center justify-between transition-colors"
      >
        <div className="flex items-center gap-4 text-left flex-1">
          {icon && <div className="flex-shrink-0">{icon}</div>}
          <div>
            <h3 className="font-bold text-gray-900">{title}</h3>
            {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
          </div>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-blue-600"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-gray-200"
          >
            <div className="px-6 py-4 bg-gray-50">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
