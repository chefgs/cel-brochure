'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Award, Users, Lightbulb } from 'lucide-react';
import ExpandableCard from '@/components/ExpandableCard';

const CREDENTIALS = [
  {
    icon: Award,
    title: '12+ Years Infrastructure DNA',
    subtitle: 'Deep expertise',
    description: 'Over a decade shipping infrastructure, cloud architecture, and delivery systems at scale.',
  },
  {
    icon: Users,
    title: 'Hybrid Studio Model',
    subtitle: 'One-stop shop',
    description: 'Consulting, delivery partnerships, and accelerators all under one roof.',
  },
  {
    icon: Users,
    title: 'Community Leaders',
    subtitle: '20+ sessions',
    description: 'Active presence in CNCF, AWS, and HashiCorp ecosystems.',
  },
];

const BELIEFS = [
  {
    number: 1,
    title: 'Process First, Tools Second',
    description: 'Strong process is the foundation. Tools and automation amplify it.',
  },
  {
    number: 2,
    title: 'AI Augments, Never Replaces',
    description: 'AI should enhance your team's capabilities, not add complexity or chaos.',
  },
  {
    number: 3,
    title: 'Friday Deploys Are Boring',
    description: 'Safe, predictable releases should feel like just another day in the office.',
  },
  {
    number: 4,
    title: 'Outcomes Over Activity',
    description: 'Velocity without quality is technical debt. We balance both.',
  },
];

export default function Philosophy() {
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
            Process Over Tools. Always.
          </h2>
          <p className="text-xl text-gray-600">
            Who we are, and what we believe.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Left: Who We Are */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Who We Are</h3>
            <div className="space-y-4">
              {CREDENTIALS.map((cred, index) => {
                const Icon = cred.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                  >
                    <ExpandableCard
                      title={cred.title}
                      subtitle={cred.subtitle}
                      icon={<Icon className="w-6 h-6 text-blue-600" />}
                    >
                      <p className="text-gray-700">{cred.description}</p>
                    </ExpandableCard>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: What We Believe */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">What We Believe</h3>
            <div className="space-y-4">
              {BELIEFS.map((belief, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex gap-4 p-4 rounded-lg bg-gradient-to-br from-blue-50 to-teal-50 border-l-4 border-blue-500 hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-600 text-white font-bold text-sm">
                      {belief.number}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{belief.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{belief.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Key Takeaway */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-xl p-8 text-white text-center"
        >
          <CheckCircle className="w-12 h-12 mx-auto mb-4 opacity-90" />
          <p className="text-lg font-semibold mb-2">Our Mission</p>
          <p className="text-xl font-bold">
            We help you deploy with confidence. <br /> Every Friday.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
