'use client';

import { motion } from 'framer-motion';
import { Grid3x3, Compass, BookOpen } from 'lucide-react';
import ExpandableCard from '@/components/ExpandableCard';

const ACCELERATORS = [
  {
    icon: Grid3x3,
    title: 'Accel SDLC Platform',
    tagline: 'Internal Developer Platform',
    description: 'Golden paths, frozen-zone controls, and audit trails. Enables safe, repeatable Friday deploys with zero-touch guardrails.',
    outcome: 'Teams deploy independently. Lead time drops 50–70%.',
    features: ['Golden paths', 'Frozen zones', 'Audit trails', 'Safe guardrails'],
  },
  {
    icon: Compass,
    title: 'Process Engine Blueprint',
    tagline: 'Diagnostic & Roadmap',
    description: 'Diagnostic kit to baseline your delivery capability, surface process gaps, and prioritize levers for improvement.',
    outcome: 'Clear improvement roadmap. Data-driven decisions.',
    features: ['Baseline assessment', 'Gap analysis', 'Prioritized roadmap', 'Actionable insights'],
  },
  {
    icon: BookOpen,
    title: 'Friday Deploy Playbook',
    tagline: 'Operational Rituals',
    description: 'Operational rituals, guardrails, and automation patterns. Covers release ceremonies, rollback procedures, and communication protocols.',
    outcome: 'Repeatable process. Reduced post-deploy stress.',
    features: ['Release ceremonies', 'Rollback procedures', 'On-call runbooks', 'Communication plans'],
  },
];

export default function Accelerators() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-white p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            DevOps & AI Accelerators
          </h2>
          <p className="text-xl text-gray-600">
            Ready-made shortcuts that compress months into weeks.
          </p>
        </motion.div>

        {/* Accelerators Grid */}
        <div className="space-y-6 mb-12">
          {ACCELERATORS.map((accel, index) => {
            const Icon = accel.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
              >
                <ExpandableCard
                  title={accel.title}
                  subtitle={accel.tagline}
                  icon={<Icon className="w-6 h-6 text-blue-600" />}
                  defaultExpanded={index === 0}
                >
                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-700 mb-3">{accel.description}</p>
                    </div>

                    {/* Features Grid */}
                    <div>
                      <p className="text-sm font-semibold text-gray-900 mb-2">Key Features:</p>
                      <div className="grid grid-cols-2 gap-2">
                        {accel.features.map((feat, fi) => (
                          <div key={fi} className="flex items-center gap-2 text-sm text-gray-700">
                            <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                            {feat}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Outcome */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="p-4 rounded-lg bg-gradient-to-r from-teal-50 to-blue-50 border-l-4 border-teal-500"
                    >
                      <p className="text-sm font-semibold text-teal-900">Typical Outcome:</p>
                      <p className="text-sm text-teal-800 mt-1">{accel.outcome}</p>
                    </motion.div>
                  </div>
                </ExpandableCard>
              </motion.div>
            );
          })}
        </div>

        {/* Value Prop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-xl p-8 text-white"
        >
          <p className="text-lg font-semibold mb-2">Why Accelerators?</p>
          <p className="text-base opacity-95">
            These aren't templates or guides—they're <strong>battle-tested playbooks</strong> we've refined across dozens of teams. 
            Use them to skip the trial-and-error phase and move straight to execution.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
