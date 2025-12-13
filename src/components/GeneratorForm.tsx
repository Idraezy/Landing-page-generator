import { motion } from 'framer-motion';
import { Palette, Wand2 } from 'lucide-react';
import type { GeneratorConfig, StyleType } from '../types';

interface GeneratorFormProps {
  config: GeneratorConfig;
  onConfigChange: (config: GeneratorConfig) => void;
  isDark?: boolean;
}

const predefinedColors = [
  { name: 'Ocean Blue', value: '#3B82F6' },
  { name: 'Emerald', value: '#10B981' },
  { name: 'Rose', value: '#F43F5E' },
  { name: 'Amber', value: '#F59E0B' },
  { name: 'Violet', value: '#8B5CF6' },
  { name: 'Teal', value: '#14B8A6' },
];

const styles: { value: StyleType; label: string; description: string }[] = [
  {
    value: 'modern',
    label: 'Modern',
    description: 'Bold gradients and cutting-edge design',
  },
  {
    value: 'minimal',
    label: 'Minimal',
    description: 'Clean, simple, and elegant',
  },
  {
    value: 'playful',
    label: 'Playful',
    description: 'Fun, vibrant, and energetic',
  },
];

export default function GeneratorForm({ config, onConfigChange, isDark = false }: GeneratorFormProps) {
  return (
    <div className={`${isDark ? 'bg-gray-700 md:bg-gray-800' : 'bg-white'} md:rounded-2xl md:shadow-xl md:border ${isDark ? 'md:border-gray-700' : 'md:border-gray-100'} p-4 md:p-8  w-full transition-colors`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2 md:gap-3 mb-6 md:mb-8">
          <div className="w-10 md:w-12 h-10 md:h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
            <Wand2 className="w-5 md:w-6 h-5 md:h-6 text-white" />
          </div>
          <div className="min-w-0">
            <h1 className={`text-lg md:text-2xl font-bold truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>Landing Page Generator</h1>
            <p className={`text-xs md:text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Create stunning pages instantly</p>
          </div>
        </div>

        <div className="space-y-5 md:space-y-8">
          <div>
            <label className={`block text-xs md:text-sm font-semibold mb-2 md:mb-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Business Name
            </label>
            <input
              type="text"
              value={config.businessName}
              onChange={(e) =>
                onConfigChange({ ...config, businessName: e.target.value })
              }
              placeholder="Enter your business name..."
              className={`w-full px-3 md:px-4 py-2 md:py-3 rounded-lg border-2 outline-none transition text-sm md:text-base ${
                isDark
                  ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400'
                  : 'border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
              }`}
            />
          </div>

          <div>
            <label className={` text-xs md:text-sm font-semibold mb-2 md:mb-3 flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              <Palette className="w-4 h-4 flex-shrink-0" />
              <span>Color Theme</span>
            </label>
            <div className="grid grid-cols-3 gap-2 md:gap-3 mb-3 md:mb-4">
              {predefinedColors.map((color) => (
                <motion.button
                  key={color.value}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onConfigChange({ ...config, colorTheme: color.value })}
                  className={`p-2 md:p-3 rounded-lg border-2 transition ${
                    config.colorTheme === color.value
                      ? isDark
                        ? 'border-blue-400 shadow-md'
                        : 'border-gray-900 shadow-md'
                      : isDark
                      ? 'border-gray-500 hover:border-gray-400'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div
                    className="w-full h-6 md:h-8 rounded-md mb-1 md:mb-2"
                    style={{ backgroundColor: color.value }}
                  />
                  <span className={`text-xs font-medium line-clamp-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{color.name}</span>
                </motion.button>
              ))}
            </div>
            <div className="flex gap-2 flex-col md:flex-row">
              <input
                type="color"
                value={config.colorTheme}
                onChange={(e) =>
                  onConfigChange({ ...config, colorTheme: e.target.value })
                }
                className={`w-full md:w-16 h-10 md:h-12 rounded-lg border-2 cursor-pointer ${isDark ? 'border-gray-500' : 'border-gray-200'}`}
              />
              <input
                type="text"
                value={config.colorTheme}
                onChange={(e) =>
                  onConfigChange({ ...config, colorTheme: e.target.value })
                }
                placeholder="#000000"
                className={`flex-1 px-3 md:px-4 py-2 md:py-3 rounded-lg border-2 outline-none transition text-sm md:text-base ${
                  isDark
                    ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400'
                    : 'border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                }`}
              />
            </div>
          </div>

          <div>
            <label className={`block text-xs md:text-sm font-semibold mb-2 md:mb-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Style Preference
            </label>
            <div className="space-y-2 md:space-y-3">
              {styles.map((style) => (
                <motion.button
                  key={style.value}
                  whileHover={{ x: 4 }}
                  onClick={() => onConfigChange({ ...config, style: style.value })}
                  className={`w-full p-3 md:p-4 rounded-lg border-2 transition text-left ${
                    config.style === style.value
                      ? isDark
                        ? 'border-blue-400 bg-gray-600'
                        : 'border-blue-500 bg-blue-50'
                      : isDark
                      ? 'border-gray-500 hover:border-gray-400 bg-gray-600'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-semibold text-sm md:text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>{style.label}</span>
                    {config.style === style.value && (
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${isDark ? 'bg-blue-400' : 'bg-blue-500'}`} />
                    )}
                  </div>
                  <p className={`text-xs md:text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{style.description}</p>
                </motion.button>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={`pt-4 md:pt-6 border-t ${isDark ? 'border-gray-600' : 'border-gray-200'}`}
          >
            <div className={`rounded-lg p-3 md:p-4 ${isDark ? 'bg-gray-600' : 'bg-gradient-to-r from-blue-50 to-cyan-50'}`}>
              <p className={`text-xs md:text-sm leading-relaxed ${isDark ? 'text-red-500' : 'text-red-500'}`}>
                <span className="font-bold">Tip:</span> Changes apply instantly to
                the preview. Experiment with different combinations to find your perfect
                design!
              </p>
            </div>
            <footer className="w-full border-t border-gray-200 dark:border-gray-800">
              <div className="py-4 text-center text-xs text-gray-500 dark:text-gray-400">
               © {new Date().getFullYear()} Landing Page Generator.
               <br /> All rights reserved. <br/>
                Built with{" "}
              <span className="text-green-500">💚</span> by Idraezy
              </div>
            </footer>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
