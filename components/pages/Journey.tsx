'use client';

import { motion } from 'framer-motion';
import { Compass, Pencil, Hammer, Rocket } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    icon: Compass,
    title: 'Discover',
    subtitle: 'Quick Automation Assessment + stakeholder interviews',
    duration: '1-2 weeks',
    outcomes: [
      'Baseline current delivery state',
      'Identify pain points & blockers',
      'Map team skills & tools',
    ],
    color: 'from-blue-500 to-blue-600',
  },
  {
    num: '02',
    icon: Pencil,
    title: 'Design',
    subtitle: 'Process Engine Blueprint + implementation roadmap',
    duration: '2-3 weeks',
    outcomes: [
      'Define golden paths & guardrails',
      'Prioritize infrastructure wins',
      'Create delivery phasing',
    ],
    color: 'from-purple-500 to-purple-600',
  },
  {
    num: '03',
    icon: Hammer,
    title: 'Build',
    subtitle: 'Execution: CI/CD, IDP, environments, AI pipelines',
    duration: '4-8 weeks',
    outcomes: [
      'Automated delivery rails',
      'Developer platform setup',
      'AI-in-the-loop workflows',
    ],
    color: 'from-teal-500 to-teal-600',
  },
  {
    num: '04',
    icon: Rocket,
    title: 'Scale',
    subtitle: 'Playbooks, training & handoff for sustainable velocity',
    duration: 'Ongoing',
    outcomes: [
      'Friday Deploy Playbook',
      'Team training & capability',
      'Ongoing optimization',
    ],
    color: 'from-orange-500 to-orange-600',
  },
];

export default function Journey() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            From Audit to Friday-Ready
          </h2>
          <p className="text-xl text-gray-600">
            Our proven delivery model in 4 steps.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-6 mb-12">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="flex gap-4">
                  {/* Timeline Connector */}
                  <div className="flex flex-col items-center gap-4">
                    <motion.div
                      className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} text-white flex items-center justify-center font-bold text-lg shadow-lg`}
                      whileHover={{ scale: 1.1 }}
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>
                    {index < STEPS.length - 1 && (
                      <div className="w-1 h-16 bg-gradient-to-b from-gray-300 to-gray-200"></div>
                    )}
                  </div>

                  {/* Content */}
                  <motion.div
                    className="flex-1 pb-6 pt-2"
                    whileHover={{ x: 4 }}
                  >
                    <div className="bg-white rounded-lg p-6 border-l-4 border-gray-300 hover:border-blue-500 shadow-sm hover:shadow-md transition-all">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-baseline gap-2 mb-2">
                            <span className={`text-sm font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                              Step {step.num}
                            </span>
                          </div>
                          <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{step.subtitle}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500 font-semibold">DURATION</p>
                          <p className={`text-sm font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                            {step.duration}
                          </p>
                        </div>
                      </div>

                      {/* Outcomes */}
                      <div>
                        <p className="text-xs font-semibold text-gray-600 mb-2">OUTCOMES:</p>
                        <ul className="space-y-1">
                          {step.outcomes.map((outcome, oi) => (
                            <li key={oi} className="text-sm text-gray-700 flex items-center gap-2">
                              <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${step.color}`}></span>
                              {outcome}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-xl p-8 text-white text-center"
        >
          <p className="text-sm font-semibold mb-2 opacity-90">Total Timeline</p>
          <p className="text-3xl font-bold mb-3">8–14 weeks</p>
          <p className="text-base opacity-95">
            From audit to Friday-ready. Then velocity compounds as your team owns the process.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
