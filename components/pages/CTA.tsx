'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Phone, Mail, Linkedin, Twitter } from 'lucide-react';

export default function CTA() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-teal-500 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl w-full text-white"
      >
        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Optimize Processes. Automate Delivery. Achieve Outcomes Faster.
          </h2>
          <p className="text-lg opacity-90 mb-8">
            Ready to make Friday deployments a reality?
          </p>
        </motion.div>

        {/* CTA Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Assessment */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
            className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-8 border border-white border-opacity-20 text-center hover:bg-opacity-20 transition-all cursor-pointer"
          >
            <motion.div
              className="mb-4"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <MessageCircle className="w-12 h-12 mx-auto text-teal-300" />
            </motion.div>
            <h3 className="text-xl font-bold mb-2">Start Here</h3>
            <p className="font-semibold text-teal-100 mb-3">Take the Quick Automation Assessment</p>
            <p className="text-sm opacity-75">10 minutes to baseline your delivery capability.</p>
          </motion.div>

          {/* Call */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
            className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-8 border border-white border-opacity-20 text-center hover:bg-opacity-20 transition-all cursor-pointer"
          >
            <motion.div
              className="mb-4"
              whileHover={{ scale: 1.1, rotate: -5 }}
            >
              <Phone className="w-12 h-12 mx-auto text-blue-300" />
            </motion.div>
            <h3 className="text-xl font-bold mb-2">Let's Talk</h3>
            <p className="font-semibold text-blue-100 mb-3">Book a Call with Our Founders</p>
            <p className="text-sm opacity-75">30 minutes to explore your specific challenges.</p>
          </motion.div>
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-8 border border-white border-opacity-20 mb-8"
        >
          <h3 className="text-2xl font-bold text-center mb-8">Get in Touch</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Email */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center p-4 rounded-lg bg-white bg-opacity-5 border border-white border-opacity-10"
            >
              <Mail className="w-8 h-8 mx-auto mb-3 text-yellow-300" />
              <p className="text-sm opacity-75 mb-2">Email</p>
              <a 
                href="mailto:hello@cloudenginelabs.io"
                className="font-semibold text-blue-200 hover:text-blue-100 break-all"
              >
                hello@cloudenginelabs.io
              </a>
            </motion.div>

            {/* Website */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center p-4 rounded-lg bg-white bg-opacity-5 border border-white border-opacity-10"
            >
              <MessageCircle className="w-8 h-8 mx-auto mb-3 text-teal-300" />
              <p className="text-sm opacity-75 mb-2">Website</p>
              <a 
                href="https://cloudenginelabs.io"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-teal-200 hover:text-teal-100"
              >
                cloudenginelabs.io
              </a>
            </motion.div>

            {/* Social */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center p-4 rounded-lg bg-white bg-opacity-5 border border-white border-opacity-10"
            >
              <div className="flex justify-center gap-3 mb-3">
                <Linkedin className="w-8 h-8 text-blue-300 cursor-pointer hover:text-blue-200" />
                <Twitter className="w-8 h-8 text-blue-300 cursor-pointer hover:text-blue-200" />
              </div>
              <p className="text-sm opacity-75">Follow Us</p>
              <p className="text-xs opacity-50">Social channels</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center pt-8 border-t border-white border-opacity-20"
        >
          <p className="font-bold text-lg mb-2">CloudEngine Labs®</p>
          <p className="text-sm opacity-75 mb-4">Process-First DevSecOps & AI Accelerators</p>
          <p className="text-xs opacity-60">
            Helping teams deploy with confidence. Every Friday.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
