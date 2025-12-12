import { motion, AnimatePresence } from 'framer-motion';
import type { GeneratorConfig } from '../types';
import ModernTemplate from './ModernTemplate';
import MinimalTemplate from './MinimalTemplate';
import PlayfulTemplate from './PlayfulTemplate';

interface LandingPagePreviewProps {
  config: GeneratorConfig;
}

export default function LandingPagePreview({ config }: LandingPagePreviewProps) {
  const renderTemplate = () => {
    switch (config.style) {
      case 'modern':
        return <ModernTemplate config={config} />;
      case 'minimal':
        return <MinimalTemplate config={config} />;
      case 'playful':
        return <PlayfulTemplate config={config} />;
      default:
        return <ModernTemplate config={config} />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${config.style}-${config.businessName}-${config.colorTheme}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="w-full h-full overflow-auto"
      >
        {renderTemplate()}
      </motion.div>
    </AnimatePresence>
  );
}
