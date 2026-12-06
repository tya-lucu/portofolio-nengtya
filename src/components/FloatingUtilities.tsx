import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Moon, Sun } from 'lucide-react';

interface FloatingUtilitiesProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function FloatingUtilities({ theme, onToggleTheme }: FloatingUtilitiesProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-30 flex items-center gap-2.5">
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Ubah ke Light Mode' : 'Ubah ke Dark Mode'}
        title={theme === 'dark' ? 'Light Aurora Mode' : 'Dark Aurora Mode'}
        className="aurora-glass inline-flex h-11 w-11 items-center justify-center rounded-full text-[#34445C] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9DDF5] dark:text-slate-100"
      >
        {theme === 'dark' ? <Sun className="h-4 w-4 text-[#F8C8DC]" /> : <Moon className="h-4 w-4" />}
      </button>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            transition={{ duration: 0.2 }}
            className="pastel-cta-gradient inline-flex h-11 w-11 items-center justify-center rounded-full shadow-[0_12px_28px_-10px_rgba(52,68,92,0.35)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34445C]"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
