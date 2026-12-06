import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Braces,
  Code2,
  Coffee,
  Database,
  FileCode2,
  Figma,
  GitBranch,
  Layers,
  Palette,
  Server,
  Terminal,
} from 'lucide-react';
import { SkillItem } from '@/src/config/skillsConfig';
import { usePortfolio } from '@/src/context/PortfolioContext';

function SkillIcon({ iconKey }: { iconKey: SkillItem['iconKey'] }) {
  const cls = 'h-4 w-4';
  switch (iconKey) {
    case 'html':
      return <FileCode2 className={cls} aria-hidden="true" />;
    case 'css':
      return <Palette className={cls} aria-hidden="true" />;
    case 'javascript':
      return <Braces className={cls} aria-hidden="true" />;
    case 'php':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'laravel':
      return <Server className={cls} aria-hidden="true" />;
    case 'mysql':
      return <Database className={cls} aria-hidden="true" />;
    case 'java':
      return <Coffee className={cls} aria-hidden="true" />;
    case 'figma':
      return <Figma className={cls} aria-hidden="true" />;
    case 'vscode':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'netbeans':
      return <Layers className={cls} aria-hidden="true" />;
    case 'github':
      return <GitBranch className={cls} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const { data } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? data.skills
      : data.skills.filter((cat) => cat.id === selectedCategory);

  const getBarGradient = (accent: 'pink' | 'blue' | 'lavender') => {
    if (accent === 'pink') return 'from-[#F8C8DC] to-[#E8DDF8]';
    if (accent === 'blue') return 'from-[#B9DDF5] to-[#DCEEFF]';
    return 'from-[#E8DDF8] via-[#F8C8DC] to-[#B9DDF5]';
  };

  return (
    <section id="skills" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-[#7B8494] dark:text-slate-400">
              02. Keahlian Teknis
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#34445C] sm:text-4xl dark:text-white">
              Skills &amp;{' '}
              <span className="aurora-text-gradient font-serif-editorial italic font-semibold">
                Expertise
              </span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#7B8494] dark:text-slate-400">
              Kombinasi teknologi pengembangan web, pemrograman berorientasi objek, basis data,
              dan perancangan antarmuka yang saya pelajari serta terapkan dalam berbagai proyek.
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter kategori keahlian"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#34445C]/10 bg-white/70 p-1.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                selectedCategory === 'all'
                  ? 'bg-[#34445C] text-white shadow-sm dark:bg-gradient-to-r dark:from-[#F8C8DC] dark:to-[#B9DDF5] dark:text-slate-900'
                  : 'text-[#7B8494] hover:text-[#34445C] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              Semua
            </button>
            {data.skills.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`whitespace-nowrap shrink-0 rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-200 ${
                  selectedCategory === cat.id
                    ? 'bg-[#34445C] text-white shadow-sm dark:bg-gradient-to-r dark:from-[#F8C8DC] dark:to-[#B9DDF5] dark:text-slate-900'
                    : 'text-[#7B8494] hover:text-[#34445C] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, categoryIndex) => (
              <motion.article
                key={category.id}
                layout
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : categoryIndex * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className="aurora-glass group relative overflow-hidden rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_22px_50px_-20px_rgba(185,221,245,0.65)] dark:hover:shadow-[0_22px_50px_-20px_rgba(248,200,220,0.2)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-[#F8C8DC]/45 to-[#B9DDF5]/45 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:from-[#F8C8DC]/20 dark:to-[#B9DDF5]/20"
                />

                <div className="relative">
                  <h2 className="text-lg font-bold text-[#34445C] dark:text-white">
                    {category.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#7B8494] dark:text-slate-400">
                    {category.subtitle}
                  </p>

                  <div className="mt-6 space-y-5">
                    {category.skills.map((skill, idx) => (
                      <div key={skill.name}>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 text-sm font-semibold text-[#34445C] dark:text-slate-100">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FCE4EC] to-[#DCEEFF] text-[#34445C] dark:from-slate-800 dark:to-slate-700 dark:text-[#F8C8DC]">
                              <SkillIcon iconKey={skill.iconKey} />
                            </span>
                            <span>{skill.name}</span>
                          </div>
                          <span className="font-mono-tabular text-xs font-medium text-[#7B8494] dark:text-slate-400">
                            {skill.level}%
                          </span>
                        </div>

                        <p className="mt-1.5 text-xs text-[#7B8494] dark:text-slate-400">
                          {skill.summary}
                        </p>

                        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#34445C]/8 dark:bg-slate-800">
                          <motion.div
                            initial={shouldReduceMotion ? { scaleX: skill.level / 100 } : { scaleX: 0 }}
                            animate={{ scaleX: skill.level / 100 }}
                            transition={{
                              duration: shouldReduceMotion ? 0.05 : 0.75,
                              delay: shouldReduceMotion ? 0 : idx * 0.08,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className={`h-full w-full origin-left rounded-full bg-gradient-to-r ${getBarGradient(
                              category.accent,
                            )}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
