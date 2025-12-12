import { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Minimize2 } from 'lucide-react';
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

  return (
    <div className="min-h-screen bg-gray-50">
      {!isFullPreview ? (
        <div className="grid lg:grid-cols-[400px,1fr] h-screen">
          <div className="bg-gray-50 p-6 overflow-auto border-r border-gray-200">
            <GeneratorForm config={config} onConfigChange={setConfig} />
          </div>

          <div className="relative bg-white">
            <div className="absolute top-4 right-4 z-10 flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsFullPreview(true)}
                className="bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200 hover:bg-gray-50 transition flex items-center gap-2 text-sm font-medium text-gray-700"
              >
                <Maximize2 className="w-4 h-4" />
                Full Preview
              </motion.button>
            </div>

            <div className="absolute top-4 left-4 z-10">
              <div className="bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Live Preview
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
        <div className="relative h-screen">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsFullPreview(false)}
            className="fixed top-4 right-4 z-50 bg-white px-4 py-2 rounded-lg shadow-xl border border-gray-200 hover:bg-gray-50 transition flex items-center gap-2 text-sm font-medium text-gray-700"
          >
            <Minimize2 className="w-4 h-4" />
            Exit Full Preview
          </motion.button>

          <div className="h-full overflow-auto">
            <LandingPagePreview config={config} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
