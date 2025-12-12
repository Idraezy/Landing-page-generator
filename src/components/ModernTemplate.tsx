import { motion } from 'framer-motion';
import { Sparkles, Zap, Shield, Target } from 'lucide-react';
import type { TemplateProps } from '../types';

export default function ModernTemplate({ config }: TemplateProps) {
  const { businessName, colorTheme } = config;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <nav className="px-8 py-6 flex justify-between items-center border-b border-gray-700">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold"
          style={{ color: colorTheme }}
        >
          {businessName}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex gap-6"
        >
          <button className="text-gray-300 hover:text-white transition">Features</button>
          <button className="text-gray-300 hover:text-white transition">Pricing</button>
          <button
            className="px-6 py-2 rounded-lg font-medium transition hover:scale-105"
            style={{ backgroundColor: colorTheme }}
          >
            Get Started
          </button>
        </motion.div>
      </nav>

      <main className="px-8 py-20 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            Transform Your
            <span className="block" style={{ color: colorTheme }}>
              Digital Experience
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Cutting-edge solutions powered by {businessName} to accelerate your growth
            and dominate your market.
          </p>
          <div className="flex gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-lg font-medium text-lg shadow-lg"
              style={{ backgroundColor: colorTheme }}
            >
              Start Free Trial
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-lg font-medium text-lg border-2 border-gray-600 hover:bg-gray-800 transition"
            >
              Watch Demo
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid md:grid-cols-4 gap-8"
        >
          {[
            { icon: Zap, title: 'Lightning Fast', desc: 'Optimized performance' },
            { icon: Shield, title: 'Secure', desc: 'Enterprise-grade security' },
            { icon: Target, title: 'Precise', desc: 'Accurate targeting' },
            { icon: Sparkles, title: 'Innovative', desc: 'Cutting-edge tech' },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700"
            >
              <feature.icon className="w-10 h-10 mb-4" style={{ color: colorTheme }} />
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
