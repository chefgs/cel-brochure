'use client';

import { motion } from 'framer-motion';
import { AlertCircle, TrendingDown, Users, Zap } from 'lucide-react';
import ExpandableCard from '@/components/ExpandableCard';
import { useState } from 'react';

const PAIN_POINTS = [
  {
    icon: Users,
    title: 'Hero Engineers',
    description: 'Releases depend on specific people instead of predictable processes',
    impact: 'High risk'
  },
  {
    icon: Zap,
    title: 'Fragile CI/CD',
    description: 'Semi-automated pipelines create deployment anxiety and delays',
    impact: 'Unpredictable'
  },
  {
    icon: AlertCircle,
    title: 'No Guardrails',
    description: 'Missing frozen-zone rules and release gates before production',
    impact: 'Chaotic'
  },
  {
    icon: TrendingDown,
    title: 'Long Lead Times',
    description: 'Release cycles measured in weeks, not days',
    impact: 'Slow'
  },
];

export default function Problem() {
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());

  const toggleCard = (index: number) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedCards(newExpanded);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-red-50 to-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            If Friday Deploys Are Scary...
          </h2>
          <p className="text-xl text-gray-600">
            Your process is yelling for help. Here are the common signals.
          </p>
        </motion.div>

        {/* Pain Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {PAIN_POINTS.map((point, index) => {
            const Icon = point.icon;
            const isExpanded = expandedCards.has(index);
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <button
                  onClick={() => toggleCard(index)}
                  className="w-full text-left"
                >
                  <motion.div
                    className={`p-6 rounded-xl border-2 transition-all cursor-pointer ${
                      isExpanded
                        ? 'border-red-500 bg-red-50 shadow-lg'
                        : 'border-red-200 bg-white hover:border-red-300'
                    }`}
                    whileHover={{ y: -4 }}
                  >
                    <div className="flex items-start gap-4">
                      <motion.div
                        animate={{ scale: isExpanded ? 1.1 : 1 }}
                        className={`p-3 rounded-lg ${
                          isExpanded
                            ? 'bg-red-500 text-white'
                            : 'bg-red-100 text-red-600'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-gray-900 mb-1">
                          {point.title}
                        </h3>
                        <p className="text-sm text-gray-600">{point.description}</p>
                        <motion.div
                          animate={{ opacity: isExpanded ? 1 : 0.7 }}
                          className={`mt-2 inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            isExpanded
                              ? 'bg-red-500 text-white'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {point.impact}
                        </motion.div>
                      </div>
                    </div>

                    {/* Expanded Content */}
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: isExpanded ? 'auto' : 0,
                        opacity: isExpanded ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden mt-4 pt-4 border-t border-red-200"
                    >
                      <p className="text-gray-700 mb-3">
                        This signals gaps in your SDLC that compound over time.
                      </p>
                      <p className="text-sm text-gray-600">
                        ✓ We fix this by establishing process discipline first, then automation.
                      </p>
                    </motion.div>
                  </motion.div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Visual Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl p-8 border-2 border-gray-200 mb-8"
        >
          <h3 className="font-bold text-xl text-gray-900 mb-6">Current State vs. Friday-Ready</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Current State */}
            <div>
              <div className="inline-block px-4 py-2 rounded-lg bg-red-100 text-red-700 font-semibold mb-4 text-sm">
                Current State
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-700">❌ Fragile and unpredictable</p>
                <p className="text-sm text-gray-700">❌ Manual, error-prone steps</p>
                <p className="text-sm text-gray-700">❌ Team burnout on Friday deploys</p>
                <p className="text-sm text-gray-700">❌ Post-deploy firefighting</p>
              </div>
            </div>

            {/* Friday Ready */}
            <div>
              <div className="inline-block px-4 py-2 rounded-lg bg-green-100 text-green-700 font-semibold mb-4 text-sm">
                Friday-Ready (Our Goal)
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-700">✓ Boring and predictable</p>
                <p className="text-sm text-gray-700">✓ Automated with guardrails</p>
                <p className="text-sm text-gray-700">✓ Team confidence (no fear)</p>
                <p className="text-sm text-gray-700">✓ Smooth, event-driven releases</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Key Insight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-8 border-l-4 border-red-500"
        >
          <p className="text-lg font-semibold text-gray-900 mb-2">The Gap?</p>
          <p className="text-gray-700">
            <strong>Strong process + right tools + AI in the loop</strong> = confidence and velocity.
            That's where we come in.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
