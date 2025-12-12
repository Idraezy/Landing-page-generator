// import { motion } from 'framer-motion';
// import { Palette, Wand2 } from 'lucide-react';
// import type { GeneratorConfig, StyleType } from '../types';

// interface GeneratorFormProps {
//   config: GeneratorConfig;
//   onConfigChange: (config: GeneratorConfig) => void;
// }

// const predefinedColors = [
//   { name: 'Ocean Blue', value: '#3B82F6' },
//   { name: 'Emerald', value: '#10B981' },
//   { name: 'Rose', value: '#F43F5E' },
//   { name: 'Amber', value: '#F59E0B' },
//   { name: 'Violet', value: '#8B5CF6' },
//   { name: 'Teal', value: '#14B8A6' },
// ];

// const styles: { value: StyleType; label: string; description: string }[] = [
//   {
//     value: 'modern',
//     label: 'Modern',
//     description: 'Bold gradients and cutting-edge design',
//   },
//   {
//     value: 'minimal',
//     label: 'Minimal',
//     description: 'Clean, simple, and elegant',
//   },
//   {
//     value: 'playful',
//     label: 'Playful',
//     description: 'Fun, vibrant, and energetic',
//   },
// ];

// export default function GeneratorForm({ config, onConfigChange }: GeneratorFormProps) {
//   return (
//     <div className=" p-8 rounded-2xl shadow-xl border border-gray-100 h-full overflow-auto">
        
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//       >
//         <div className="flex items-center gap-3 mb-8">
//           <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
//             <Wand2 className="w-6 h-6 text-white" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Landing Page Generator</h1>
//             <p className="text-sm text-gray-500">Create stunning pages instantly</p>
//           </div>
//         </div>

//         <div className="space-y-8">
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               Business Name
//             </label>
//             <input
//               type="text"
//               value={config.businessName}
//               onChange={(e) =>
//                 onConfigChange({ ...config, businessName: e.target.value })
//               }
//               placeholder="Enter your business name..."
//               className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition text-gray-900 placeholder-gray-400"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
//               <Palette className="w-4 h-4" />
//               Color Theme
//             </label>
//             <div className="grid grid-cols-3 gap-3 mb-4">
//               {predefinedColors.map((color) => (
//                 <motion.button
//                   key={color.value}
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   onClick={() => onConfigChange({ ...config, colorTheme: color.value })}
//                   className={`p-3 rounded-lg border-2 transition ${
//                     config.colorTheme === color.value
//                       ? 'border-gray-900 shadow-md'
//                       : 'border-gray-200 hover:border-gray-300'
//                   }`}
//                 >
//                   <div
//                     className="w-full h-8 rounded-md mb-2"
//                     style={{ backgroundColor: color.value }}
//                   />
//                   <span className="text-xs font-medium text-gray-700">{color.name}</span>
//                 </motion.button>
//               ))}
//             </div>
//             <div className="flex gap-2">
//               <input
//                 type="color"
//                 value={config.colorTheme}
//                 onChange={(e) =>
//                   onConfigChange({ ...config, colorTheme: e.target.value })
//                 }
//                 className="w-16 h-12 rounded-lg border-2 border-gray-200 cursor-pointer"
//               />
//               <input
//                 type="text"
//                 value={config.colorTheme}
//                 onChange={(e) =>
//                   onConfigChange({ ...config, colorTheme: e.target.value })
//                 }
//                 placeholder="#000000"
//                 className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition text-gray-900"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               Style Preference
//             </label>
//             <div className="space-y-3">
//               {styles.map((style) => (
//                 <motion.button
//                   key={style.value}
//                   whileHover={{ x: 4 }}
//                   onClick={() => onConfigChange({ ...config, style: style.value })}
//                   className={`w-full p-4 rounded-lg border-2 transition text-left ${
//                     config.style === style.value
//                       ? 'border-blue-500 bg-blue-50'
//                       : 'border-gray-200 hover:border-gray-300 bg-white'
//                   }`}
//                 >
//                   <div className="flex items-center justify-between mb-1">
//                     <span className="font-semibold text-gray-900">{style.label}</span>
//                     {config.style === style.value && (
//                       <div className="w-2 h-2 rounded-full bg-blue-500" />
//                     )}
//                   </div>
//                   <p className="text-sm text-gray-600">{style.description}</p>
//                 </motion.button>
//               ))}
//             </div>
//           </div>

//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.3 }}
//             className="pt-6 border-t border-gray-200"
//           >
//             <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4">
//               <p className="text-sm text-red-600">
//                 <span className="font-semibold ">Tip:</span> Changes apply instantly to
//                 the preview. Experiment with different combinations to find your perfect
//                 design!
//               </p>
//             </div>
//           </motion.div>
//         </div>
//       </motion.div>
//     </div>
//   );
// }



// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Palette, Wand2, Sun, Moon } from 'lucide-react';
// import type { GeneratorConfig, StyleType } from '../types';

// interface GeneratorFormProps {
//   config: GeneratorConfig;
//   onConfigChange: (config: GeneratorConfig) => void;
// }

// const predefinedColors = [
//   { name: 'Ocean Blue', value: '#3B82F6' },
//   { name: 'Emerald', value: '#10B981' },
//   { name: 'Rose', value: '#F43F5E' },
//   { name: 'Amber', value: '#F59E0B' },
//   { name: 'Violet', value: '#8B5CF6' },
//   { name: 'Teal', value: '#14B8A6' },
// ];

// const styles: { value: StyleType; label: string; description: string }[] = [
//   { value: 'modern', label: 'Modern', description: 'Bold gradients and cutting-edge design' },
//   { value: 'minimal', label: 'Minimal', description: 'Clean, simple, and elegant' },
//   { value: 'playful', label: 'Playful', description: 'Fun, vibrant, and energetic' },
// ];

// export default function GeneratorForm({ config, onConfigChange }: GeneratorFormProps) {
//   const [isDark, setIsDark] = useState(false);

//   return (
//     <div className={`${isDark ? 'dark' : ''} h-full`}>
//       <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 h-full overflow-auto transition-colors duration-300">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//         >
//           {/* Header */}
//           <div className="flex items-center justify-between gap-3 mb-8">
//             <div className="flex items-center gap-3">
//               <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
//                 <Wand2 className="w-6 h-6 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Landing Page Generator</h1>
//                 <p className="text-sm text-gray-500 dark:text-gray-400">Create stunning pages instantly</p>
//               </div>
//             </div>

//             {/* Theme Toggle */}
//             <button
//               onClick={() => setIsDark(!isDark)}
//               className="p-2 rounded-full border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 transition-colors"
//               title="Toggle Theme"
//             >
//               {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
//             </button>
//           </div>

//           {/* Form content */}
//           <div className="space-y-8 text-gray-900 dark:text-gray-100">
//             {/* Business Name */}
//             <div>
//               <label className="block text-sm font-semibold mb-3">Business Name</label>
//               <input
//                 type="text"
//                 value={config.businessName}
//                 onChange={(e) => onConfigChange({ ...config, businessName: e.target.value })}
//                 placeholder="Enter your business name..."
//                 className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-500 outline-none transition bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
//               />
//             </div>

//             {/* Color Theme */}
//             <div>
//               <label className="block text-sm font-semibold mb-3 flex items-center gap-2">
//                 <Palette className="w-4 h-4" />
//                 Color Theme
//               </label>
//               <div className="grid grid-cols-3 gap-3 mb-4">
//                 {predefinedColors.map((color) => (
//                   <motion.button
//                     key={color.value}
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     onClick={() => onConfigChange({ ...config, colorTheme: color.value })}
//                     className={`p-3 rounded-lg border-2 transition ${
//                       config.colorTheme === color.value
//                         ? 'border-gray-900 dark:border-gray-100 shadow-md'
//                         : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-500'
//                     }`}
//                   >
//                     <div className="w-full h-8 rounded-md mb-2" style={{ backgroundColor: color.value }} />
//                     <span className="text-xs font-medium">{color.name}</span>
//                   </motion.button>
//                 ))}
//               </div>
//             </div>

//             {/* Styles */}
//             <div>
//               <label className="block text-sm font-semibold mb-3">Style Preference</label>
//               <div className="space-y-3">
//                 {styles.map((style) => (
//                   <motion.button
//                     key={style.value}
//                     whileHover={{ x: 4 }}
//                     onClick={() => onConfigChange({ ...config, style: style.value })}
//                     className={`w-full p-4 rounded-lg border-2 transition text-left ${
//                       config.style === style.value
//                         ? 'border-blue-500 bg-blue-50 dark:bg-blue-900'
//                         : 'border-gray-200 hover:border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800'
//                     }`}
//                   >
//                     <div className="flex items-center justify-between mb-1">
//                       <span className="font-semibold">{style.label}</span>
//                       {config.style === style.value && <div className="w-2 h-2 rounded-full bg-blue-500" />}
//                     </div>
//                     <p className="text-sm text-gray-600 dark:text-gray-300">{style.description}</p>
//                   </motion.button>
//                 ))}
//               </div>
//             </div>

//             {/* Tip Section */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.3 }}
//               className="pt-6 border-t border-gray-200 dark:border-gray-700"
//             >
//               <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-900 rounded-lg p-4">
//                 <p className="text-sm text-red-600 dark:text-red-400">
//                   <span className="font-semibold">Tip:</span> Changes apply instantly to the preview. Experiment with different combinations to find your perfect design!
//                 </p>
//               </div>
//             </motion.div>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// }




import { motion } from 'framer-motion';
import { Palette, Wand2, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import type { GeneratorConfig, StyleType } from '../types';

interface GeneratorFormProps {
  config: GeneratorConfig;
  onConfigChange: (config: GeneratorConfig) => void;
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

export default function GeneratorForm({ config, onConfigChange }: GeneratorFormProps) {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={`p-8 rounded-2xl shadow-xl border h-full overflow-auto transition-colors ${
      isDark 
        ? 'bg-gray-900 border-gray-700' 
        : 'bg-white border-gray-100'
    }`}>
        
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
            <Wand2 className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Landing Page Generator
            </h1>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Create stunning pages instantly
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsDark(!isDark)}
            className={`p-3 rounded-lg border-2 transition ${
              isDark 
                ? 'border-gray-700 bg-gray-800 hover:bg-gray-700' 
                : 'border-gray-200 bg-white hover:bg-gray-50'
            }`}
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun className={`w-5 h-5 ${isDark ? 'text-red-400' : 'text-gray-700'}`} />
            ) : (
              <Moon className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-700'}`} />
            )}
          </motion.button>
        </div>

        <div className="space-y-8">
          <div>
            <label className={`block text-sm font-semibold mb-3 ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Business Name
            </label>
            <input
              type="text"
              value={config.businessName}
              onChange={(e) =>
                onConfigChange({ ...config, businessName: e.target.value })
              }
              placeholder="Enter your business name..."
              className={`w-full px-4 py-3 rounded-lg border-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition ${
                isDark 
                  ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' 
                  : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400'
              }`}
            />
          </div>

          <div>
            <label className={`block text-sm font-semibold mb-3 flex items-center gap-2 ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <Palette className="w-4 h-4" />
              Color Theme
            </label>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {predefinedColors.map((color) => (
                <motion.button
                  key={color.value}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onConfigChange({ ...config, colorTheme: color.value })}
                  className={`p-3 rounded-lg border-2 transition ${
                    config.colorTheme === color.value
                      ? isDark ? 'border-white shadow-md' : 'border-gray-900 shadow-md'
                      : isDark ? 'border-gray-700 hover:border-gray-600' : 'border-gray-200 hover:border-gray-300'
                  } ${isDark ? 'bg-gray-800' : 'bg-white'}`}
                >
                  <div
                    className="w-full h-8 rounded-md mb-2"
                    style={{ backgroundColor: color.value }}
                  />
                  <span className={`text-xs font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {color.name}
                  </span>
                </motion.button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="color"
                value={config.colorTheme}
                onChange={(e) =>
                  onConfigChange({ ...config, colorTheme: e.target.value })
                }
                className={`w-16 h-12 rounded-lg border-2 cursor-pointer ${
                  isDark ? 'border-gray-700' : 'border-gray-200'
                }`}
              />
              <input
                type="text"
                value={config.colorTheme}
                onChange={(e) =>
                  onConfigChange({ ...config, colorTheme: e.target.value })
                }
                placeholder="#000000"
                className={`flex-1 px-4 py-3 rounded-lg border-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition ${
                  isDark 
                    ? 'bg-gray-800 border-gray-700 text-white' 
                    : 'bg-white border-gray-200 text-gray-900'
                }`}
              />
            </div>
          </div>

          <div>
            <label className={`block text-sm font-semibold mb-3 ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Style Preference
            </label>
            <div className="space-y-3">
              {styles.map((style) => (
                <motion.button
                  key={style.value}
                  whileHover={{ x: 4 }}
                  onClick={() => onConfigChange({ ...config, style: style.value })}
                  className={`w-full p-4 rounded-lg border-2 transition text-left ${
                    config.style === style.value
                      ? 'border-blue-500 bg-blue-50 bg-[#0E1827] text-white'
                      : isDark 
                        ? 'border-gray-700 hover:border-gray-600 ' 
                        : 'border-gray-200 hover:border-gray-300  '
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-semibold ${
                      config.style === style.value 
                        ? 'text-white' 
                        : isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      {style.label}
                    </span>
                    {config.style === style.value && (
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                    )}
                  </div>
                  <p className={`text-sm ${
                    config.style === style.value 
                      ? 'text-white' 
                      : isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {style.description}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={`pt-6 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}
          >
            <div className={`rounded-lg p-4 ${
              isDark 
                ? 'bg-gradient-to-r from-gray-800 to-gray-700' 
                : 'bg-gradient-to-r from-blue-50 to-cyan-50'
            }`}>
              <p className={`text-sm ${isDark ? 'text-red-400' : 'text-red-600'}`}>
                <span className="font-bold">Tip:</span> Changes apply instantly to
                the preview. Experiment with different combinations to find your perfect
                design!
              </p>
            </div>
          </motion.div>

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className={`pt-6 mt-8 border-t text-center ${
              isDark ? 'border-gray-700' : 'border-gray-200'
            }`}
          >
            <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
              Made with 💚 by Idraezy
            </p>
            <p className={`text-xs mt-1 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
              © 2025 All rights reserved
            </p>
          </motion.footer>
        </div>
      </motion.div>
    </div>
  );
}