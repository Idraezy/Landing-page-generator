import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import type { TemplateProps } from '../types';

export default function MinimalTemplate({ config }: TemplateProps) {
  const { businessName, colorTheme } = config;

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <nav className="px-4 md:px-8 py-4 md:py-6 flex justify-between items-center max-w-7xl mx-auto gap-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-lg md:text-xl font-semibold tracking-tight truncate"
        >
          {businessName}
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex gap-4 md:gap-8 items-center flex-wrap justify-end"
        >
          <button className="text-gray-600 hover:text-gray-900 transition text-xs md:text-sm hidden sm:block">
            About
          </button>
          <button className="text-gray-600 hover:text-gray-900 transition text-xs md:text-sm hidden sm:block">
            Services
          </button>
          <button className="text-gray-600 hover:text-gray-900 transition text-xs md:text-sm">
            Contact
          </button>
        </motion.div>
      </nav>

      <main className="px-4 md:px-8 py-16 md:py-32 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <div className="inline-block mb-4 md:mb-6">
            <span
              className="px-4 py-2 rounded-full text-xs font-medium"
              style={{
                backgroundColor: `${colorTheme}15`,
                color: colorTheme,
              }}
            >
              New & Improved
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-light mb-4 md:mb-8 leading-tight tracking-tight">
            Simple.
            <br />
            <span style={{ color: colorTheme }}>Elegant.</span>
            <br />
            Effective.
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 mb-8 md:mb-12 max-w-2xl leading-relaxed">
            {businessName} delivers excellence through simplicity. Experience the power
            of refined design and purposeful functionality.
          </p>
          <motion.button
            whileHover={{ x: 5 }}
            className="flex items-center gap-2 text-base md:text-lg font-medium group"
            style={{ color: colorTheme }}
          >
            Explore our work
            <ArrowRight className="w-5 h-5 transition group-hover:translate-x-1" />
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 mb-16 md:mb-32"
        >
          {[
            'Premium craftsmanship in every detail',
            'Thoughtful design that speaks volumes',
            'Results that exceed expectations',
          ].map((text, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div
                className="w-10 md:w-12 h-10 md:h-12 rounded-full flex items-center justify-center mb-4 md:mb-6"
                style={{ backgroundColor: `${colorTheme}10` }}
              >
                <Check className="w-5 md:w-6 h-5 md:h-6" style={{ color: colorTheme }} />
              </div>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">{text}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="pt-12 md:pt-16 border-t border-gray-200"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-light mb-4 md:mb-6">Why choose us?</h2>
              <p className="text-gray-600 leading-relaxed mb-4 md:mb-6 text-sm md:text-base">
                We believe in doing less, but better. Every element serves a purpose,
                every decision is intentional, and every outcome is exceptional.
              </p>
              <button
                className="px-6 md:px-8 py-2 md:py-3 rounded-md text-white font-medium hover:opacity-90 transition text-sm md:text-base"
                style={{ backgroundColor: colorTheme }}
              >
                Get in touch
              </button>
            </div>
            <div className="space-y-4 md:space-y-6">
              {['Clear communication', 'Timeless design', 'Lasting results'].map(
                (item, idx) => (
                  <div key={idx} className="flex items-center gap-3 md:gap-4">
                    <div
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: colorTheme }}
                    />
                    <span className="text-gray-700 text-sm md:text-base">{item}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
