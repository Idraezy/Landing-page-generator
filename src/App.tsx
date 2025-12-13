import { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Minimize2, Moon, Sun } from 'lucide-react';
import GeneratorForm from './components/GeneratorForm';
import LandingPagePreview from './components/LandingPagePreview';
import type { GeneratorConfig } from './types';

function App() {
  const [config, setConfig] = useState<GeneratorConfig>({
    businessName: 'Nexus',
    colorTheme: '#3B82F6',
    style: 'modern',
  });

  const [isFullPreview, setIsFullPreview] = useState(false);
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={`min-h-screen transition-colors ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {!isFullPreview ? (
        <div className="grid grid-cols-1 md:grid-cols-[1fr] xl:grid-cols-[380px,1fr] min-h-screen">
          <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'} p-4 md:p-6 overflow-auto border-b md:border-b-0 md:border-r transition-colors max-h-[50vh] md:max-h-screen relative`}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsDark(!isDark)}
              className={`absolute top-3 right-3 md:top-4 md:right-4 z-20 px-3 py-2 rounded-lg shadow-lg border transition flex items-center gap-2 text-xs md:text-sm font-medium ${
                isDark
                  ? 'bg-gray-700 border-gray-600 hover:bg-gray-600 text-yellow-400'
                  : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-700'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
            </motion.button>
            <GeneratorForm config={config} onConfigChange={setConfig} isDark={isDark} />
          </div>

          <div className="relative bg-white min-h-[50vh] md:min-h-screen">
            <div className="absolute top-3 right-3 md:top-4 md:right-4 z-10 flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsFullPreview(true)}
                className="bg-white px-3 md:px-4 py-2 rounded-lg shadow-lg border border-gray-200 hover:bg-gray-50 transition flex items-center gap-2 text-xs md:text-sm font-medium text-gray-700"
              >
                <Maximize2 className="w-4 h-4" />
                <span className="hidden sm:inline">Full Preview</span>
                <span className="sm:hidden">Preview</span>
              </motion.button>
            </div>

            <div className="absolute top-3 left-3 md:top-4 md:left-4 z-10">
              <div className="bg-white px-3 md:px-4 py-2 rounded-lg shadow-lg border border-gray-200">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide hidden sm:inline">
                  Live Preview
                </span>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide sm:hidden">
                  Preview
                </span>
              </div>
            </div>

            <div className="h-full overflow-auto">
              <div className="min-h-full">
                <LandingPagePreview config={config} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative min-h-screen">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsFullPreview(false)}
            className="fixed top-3 right-3 md:top-4 md:right-4 z-50 bg-white px-3 md:px-4 py-2 rounded-lg shadow-xl border border-gray-200 hover:bg-gray-50 transition flex items-center gap-2 text-xs md:text-sm font-medium text-gray-700"
          >
            <Minimize2 className="w-4 h-4" />
            <span className="hidden sm:inline">Exit Full Preview</span>
            <span className="sm:hidden">Exit</span>
          </motion.button>

          <div className="min-h-screen overflow-auto">
            <LandingPagePreview config={config} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
