import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { navigationConfig } from '@/src/config/portfolioConfig';
import { usePortfolio } from '@/src/context/PortfolioContext';

interface NavbarProps {
  onOpenCv: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ onOpenCv, theme, onToggleTheme }: NavbarProps) {
  const { data } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const getPath = (id: string) => (id === 'home' ? '/' : `/${id}`);

  const isNavActive = (id: string) => {
    const target = getPath(id);
    if (id === 'projects' && location.pathname.startsWith('/project/')) {
      return true;
    }
    return location.pathname === target;
  };

  return (
    <header
      className={`no-print sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#34445C]/10 bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_-20px_rgba(52,68,92,0.22)] dark:border-slate-800/80 dark:bg-[#0B1120]/80'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="aurora-text-gradient whitespace-nowrap shrink-0 rounded-md text-xl font-bold tracking-tight transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34445C]/40"
        >
          {data.profile.brandMark}
        </Link>

        {/* Zone 2: Clean Typography Nav Links */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {navigationConfig.map((item) => {
            const isActive = isNavActive(item.id);
            return (
              <Link
                key={item.id}
                to={getPath(item.id)}
                className={`group relative whitespace-nowrap shrink-0 rounded py-1 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34445C]/40 ${
                  isActive
                    ? 'text-[#34445C] dark:text-white'
                    : 'text-[#7B8494] hover:text-[#34445C] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#F8C8DC] to-[#B9DDF5] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (Desktop) / Menu Toggle (Mobile) */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenCv}
            className="hidden items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#34445C] px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_24px_-12px_rgba(52,68,92,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#273549] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9DDF5] md:inline-flex dark:bg-gradient-to-r dark:from-[#F8C8DC] dark:to-[#B9DDF5] dark:text-[#1E293B] dark:hover:opacity-95"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#34445C]/10 bg-white/70 text-[#34445C] backdrop-blur-md transition-colors hover:bg-[#FCE4EC]/60 md:hidden dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#34445C]/10 bg-white/95 px-6 pb-6 pt-4 backdrop-blur-xl md:hidden dark:border-slate-800 dark:bg-[#0B1120]/95"
          >
            <nav className="flex flex-col gap-1">
              {navigationConfig.map((item) => {
                const isActive = isNavActive(item.id);
                return (
                  <Link
                    key={item.id}
                    to={getPath(item.id)}
                    className={`flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#FCE4EC]/70 font-semibold text-[#34445C] dark:bg-slate-800 dark:text-white'
                        : 'text-[#34445C] hover:bg-[#FCE4EC]/50 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[#34445C]/10 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCv();
                }}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#34445C] px-4 py-2 text-xs font-semibold text-white dark:bg-gradient-to-r dark:from-[#F8C8DC] dark:to-[#B9DDF5] dark:text-[#1E293B]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
                className="inline-flex min-h-[44px] w-11 items-center justify-center rounded-full border border-[#34445C]/15 bg-white text-[#34445C] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
