import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { profileConfig } from '@/src/config/portfolioConfig';

interface LoadingScreenProps {
  isVisible: boolean;
}

export function LoadingScreen({ isVisible }: LoadingScreenProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="portfolio-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="no-print fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/95 backdrop-blur-xl dark:bg-[#0B1120]/95"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <span className="aurora-text-gradient text-4xl font-bold tracking-tight">
              {profileConfig.brandMark}
            </span>
            <div className="h-1 w-36 overflow-hidden rounded-full bg-[#FCE4EC] dark:bg-slate-800">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: shouldReduceMotion ? 0.15 : 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#F8C8DC] via-[#E8DDF8] to-[#B9DDF5]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
