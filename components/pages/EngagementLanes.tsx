'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Zap, Users } from 'lucide-react';
import ExpandableCard from '@/components/ExpandableCard';

const LANES = [
  {
    id: 'consulting',
    icon: MessageSquare,
    title: 'Consulting',
    color: 'from-blue-500 to-blue-600',
    items: [
      { label: 'Advisory Services', desc: 'Strategic guidance on process and tech' },
      { label: 'Technology Consulting', desc: 'Architecture and tooling decisions' },
      { label: 'Training & Development', desc: 'Upskill your teams' },
      { label: 'Assessments', desc: 'Baseline your current state' },
    ],
  },
  {
    id: 'delivery',
    icon: Zap,
    title: 'AI-Powered MVP Delivery',
    color: 'from-teal-500 to-teal-600',
    items: [
      { label: 'Rapid MVP Sprints', desc: '2–4 week delivery cycles' },
      { label: 'Automated Delivery Rails', desc: 'CI/CD, IaC, environments' },
      { label: 'AI-in-the-Loop Development', desc: 'Accelerated coding + reviews' },
      { label: 'Production-Ready', desc: 'Ship to production, not staging' },
    ],
  },
  {
    id: 'tailored',
    icon: Users,
    title: 'Tailored Partnerships',
    color: 'from-purple-500 to-purple-600',
    items: [
      { label: 'Presales Partner', desc: 'Co-sell and go-to-market' },
      { label: 'Delivery Partnership', desc: 'Embedded delivery teams' },
      { label: 'Staff Augmentation', desc: 'Capability on-demand' },
      { label: 'Knowledge Transfer', desc: 'Build internal expertise' },
    ],
  },
];

export default function EngagementLanes() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Three Ways to Work with Us
          </h2>
          <p className="text-xl text-gray-600">
            Pick the engagement model that fits your needs.
          </p>
        </motion.div>

        {/* Lanes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {LANES.map((lane, laneIndex) => {
            const Icon = lane.icon;
            return (
              <motion.div
                key={lane.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: laneIndex * 0.15 }}
              >
                <div className={`h-full rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow`}>
                  {/* Header */}
                  <div className={`bg-gradient-to-r ${lane.color} p-6 text-white`}>
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className="w-8 h-8" />
                      <h3 className="text-2xl font-bold">{lane.title}</h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="bg-white p-6">
                    <div className="space-y-3">
                      {lane.items.map((item, itemIndex) => (
                        <motion.div
                          key={itemIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: laneIndex * 0.15 + itemIndex * 0.05 }}
                          className="flex gap-3"
                        >
                          <div className={`flex-shrink-0 w-2 h-2 rounded-full bg-gradient-to-r ${lane.color} mt-1.5`}></div>
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">{item.label}</p>
                            <p className="text-sm text-gray-600">{item.desc}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-100 to-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left font-bold text-gray-900">Aspect</th>
                  <th className="px-6 py-4 text-left font-bold text-gray-900">Consulting</th>
                  <th className="px-6 py-4 text-left font-bold text-gray-900">MVP Delivery</th>
                  <th className="px-6 py-4 text-left font-bold text-gray-900">Partnerships</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  { aspect: 'Duration', vals: ['Weeks', '2-4 weeks', 'Ongoing'] },
                  { aspect: 'Outcome', vals: ['Strategy & roadmap', 'Live product', 'Growing capability'] },
                  { aspect: 'Team Involvement', vals: ['Advisory', 'Embedded', 'Partnership'] },
                  { aspect: 'Best For', vals: ['Planning', 'Speed', 'Long-term growth'] },
                ].map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 font-semibold text-gray-900">{row.aspect}</td>
                    <td className="px-6 py-4 text-gray-700 text-sm">{row.vals[0]}</td>
                    <td className="px-6 py-4 text-gray-700 text-sm">{row.vals[1]}</td>
                    <td className="px-6 py-4 text-gray-700 text-sm">{row.vals[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
