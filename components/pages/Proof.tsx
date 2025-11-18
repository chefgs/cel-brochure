'use client';

import { motion } from 'framer-motion';
import { Star, TrendingUp } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote: 'CloudEngine Labs transformed how we approach releases. Friday deployments are now our standard—not our fear.',
    author: 'CEO',
    company: 'GJ Cloud Solutions',
  },
  {
    quote: 'The Process Engine Blueprint gave us clarity on where to invest. Their accelerators saved us months of R&D.',
    author: 'VP Engineering',
    company: 'East West Information Services',
  },
];

const OUTCOMES = [
  { metric: '50–70%', label: 'Reduction in Release Lead Time', icon: TrendingUp },
  { metric: 'Weekly', label: 'Safe Production Deployment Cadence', icon: TrendingUp },
  { metric: '80%+', label: 'Deployment Success Rate (first attempt)', icon: Star },
  { metric: '40%', label: 'Faster Feature Time-to-Market', icon: TrendingUp },
];

export default function Proof() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-green-50 to-white p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Why Teams Choose CloudEngine Labs
          </h2>
          <p className="text-xl text-gray-600">
            Proven results from real engagements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Testimonials */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Client Stories</h3>
            <div className="space-y-6">
              {TESTIMONIALS.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="p-6 rounded-lg bg-gradient-to-br from-blue-50 to-teal-50 border-l-4 border-blue-500 hover:shadow-lg transition-shadow"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-900 italic mb-4">"{testimonial.quote}"</p>
                  <p className="text-sm font-semibold text-gray-700">
                    — {testimonial.author}, {testimonial.company}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Outcomes */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Typical Outcomes</h3>
            <div className="space-y-4">
              {OUTCOMES.map((outcome, index) => {
                const Icon = outcome.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 4 }}
                    className="p-6 rounded-lg bg-gradient-to-r from-teal-50 to-green-50 border border-teal-200 hover:border-teal-400 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <Icon className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-3xl font-bold text-teal-700 mb-1">
                          {outcome.metric}
                        </p>
                        <p className="text-sm text-gray-700">{outcome.label}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Key Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { num: '12+', label: 'Years Infrastructure' },
            { num: '20+', label: 'Community Sessions' },
            { num: '50+', label: 'Successful Engagements' },
            { num: '100%', label: 'Client Satisfaction' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg p-6 text-white text-center shadow-lg"
            >
              <p className="text-3xl font-bold mb-1">{stat.num}</p>
              <p className="text-sm opacity-90">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
