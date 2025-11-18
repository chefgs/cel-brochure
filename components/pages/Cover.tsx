'use client';

import { motion } from 'framer-motion';
import { Clock, Sparkles } from 'lucide-react';

export default function Cover() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-teal-500 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl w-full text-center text-white"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mb-8"
        >
          <div className="inline-block bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl px-6 py-3 border border-white border-opacity-30">
            <p className="text-sm font-semibold tracking-widest">CloudEngine Labs®</p>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
        >
          Process-First SDLC Automation
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-xl md:text-2xl mb-8 font-light opacity-95"
        >
          We help you deploy on Fridays, not fear them.
        </motion.p>

        {/* Hero Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-8 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="bg-white bg-opacity-20 backdrop-blur-lg rounded-full p-6 border border-white border-opacity-30"
          >
            <Clock className="w-12 h-12 text-white" />
          </motion.div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-sm tracking-widest opacity-90 mb-12"
        >
          Process-First DevSecOps & AI Accelerators
        </motion.p>

        {/* CTA Hint */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex gap-3 justify-center items-center flex-wrap"
        >
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-lg px-4 py-2 border border-white border-opacity-30">
            <p className="text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Explore the interactive brochure
            </p>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-center text-sm opacity-75"
          >
            ↓ Scroll or use navigation
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
