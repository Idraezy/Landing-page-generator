import { motion } from 'framer-motion';
import { Smile, Heart, Star, Rocket } from 'lucide-react';
import type { TemplateProps } from '../types';

export default function PlayfulTemplate({ config }: TemplateProps) {
  const { businessName, colorTheme } = config;

  return (
    <div
      className="min-h-screen text-gray-900"
      style={{
        background: `linear-gradient(135deg, ${colorTheme}15 0%, ${colorTheme}05 100%)`,
      }}
    >
      <nav className="px-4 md:px-8 py-4 md:py-6 flex justify-between items-center gap-4">
        <motion.div
          initial={{ opacity: 0, rotate: -10 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="text-lg md:text-2xl font-bold flex items-center gap-1 md:gap-2 flex-shrink-0"
          style={{ color: colorTheme }}
        >
          <Smile className="w-6 md:w-8 h-6 md:h-8" />
          <span className="truncate">{businessName}</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex gap-2 md:gap-4 items-center flex-wrap justify-end"
        >
          <button className="text-gray-700 hover:text-gray-900 transition font-medium text-xs md:text-base hidden sm:block">
            Features
          </button>
          <button className="text-gray-700 hover:text-gray-900 transition font-medium text-xs md:text-base hidden sm:block">
            Fun Stuff
          </button>
          <button
            className="px-4 md:px-6 py-2 rounded-full font-bold shadow-lg hover:shadow-xl transition transform hover:scale-105 text-white text-xs md:text-base"
            style={{ backgroundColor: colorTheme }}
          >
            Let's Go!
          </button>
        </motion.div>
      </nav>

      <main className="px-4 md:px-8 py-8 md:py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: 'spring' }}
          >
            <motion.div
              animate={{ rotate: [0, 5, 0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              className="inline-block mb-3 md:mb-4"
            >
              <span
                className="text-2xl md:text-4xl inline-block px-3 md:px-4 py-1 md:py-2 rounded-xl md:rounded-2xl font-bold text-white shadow-lg"
                style={{ backgroundColor: colorTheme }}
              >
                Hey there!
              </span>
            </motion.div>
            <h1 className="text-3xl md:text-5xl lg:text-7xl font-black mb-4 md:mb-6 leading-tight">
              Life's too short for
              <span className="block" style={{ color: colorTheme }}>
                boring stuff!
              </span>
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-gray-700 mb-6 md:mb-8 leading-relaxed">
              {businessName} brings the fun back into everything we do. Join thousands
              of happy people making magic happen every day!
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <motion.button
                whileHover={{ scale: 1.05, rotate: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 md:px-8 py-3 md:py-4 rounded-full font-bold text-sm md:text-lg shadow-xl text-white"
                style={{ backgroundColor: colorTheme }}
              >
                Start Having Fun
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, rotate: 2 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 md:px-8 py-3 md:py-4 rounded-full font-bold text-sm md:text-lg border-2 md:border-4 hover:bg-white transition"
                style={{ borderColor: colorTheme, color: colorTheme }}
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="bg-white rounded-2xl md:rounded-3xl shadow-2xl p-6 md:p-12 relative overflow-hidden"
            >
              <div
                className="absolute top-0 right-0 w-32 md:w-40 h-32 md:h-40 rounded-full blur-3xl opacity-30"
                style={{ backgroundColor: colorTheme }}
              />
              <Star className="w-12 md:w-20 h-12 md:h-20 mb-3 md:mb-4" style={{ color: colorTheme }} />
              <h3 className="text-lg md:text-2xl font-bold mb-2">Amazing Features</h3>
              <p className="text-gray-600 text-sm md:text-base">
                Everything you need to make your dreams come true!
              </p>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-center mb-8 md:mb-12">
            Why you'll love us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: Heart,
                title: 'Made with Love',
                desc: 'Every pixel crafted with care and passion',
                color: '#FF6B9D',
              },
              {
                icon: Rocket,
                title: 'Super Fast',
                desc: 'Lightning speed that makes you smile',
                color: '#4ECDC4',
              },
              {
                icon: Star,
                title: 'Simply Awesome',
                desc: 'Features that wow and delight',
                color: '#FFD93D',
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10, rotate: idx % 2 === 0 ? 2 : -2 }}
                className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition"
              >
                <div
                  className="w-12 md:w-16 h-12 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6"
                  style={{ backgroundColor: `${feature.color}20` }}
                >
                  <feature.icon className="w-6 md:w-8 h-6 md:h-8" style={{ color: feature.color }} />
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm md:text-base">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-12 md:mt-20 text-center"
        >
          <div
            className="inline-block px-6 md:px-12 py-8 md:py-16 rounded-2xl md:rounded-3xl shadow-2xl max-w-full mx-4"
            style={{ backgroundColor: colorTheme }}
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2 md:mb-4">
              Ready to start your adventure?
            </h2>
            <p className="text-white text-base md:text-lg mb-6 md:mb-8 opacity-90">
              Join our amazing community today!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 md:px-10 py-3 md:py-4 bg-white rounded-full font-bold text-sm md:text-lg shadow-xl"
              style={{ color: colorTheme }}
            >
              Get Started Now
            </motion.button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
