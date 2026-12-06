import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Eye } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '@/src/config/projectsConfig';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const categories: ProjectCategory[] = ['Semua', 'Web App', 'Full-Stack', 'UI/UX'];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { data } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('Semua');

  const filteredProjects =
    activeFilter === 'Semua'
      ? data.projects
      : data.projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-[#7B8494] dark:text-slate-400">
              03. Karya Pilihan
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#34445C] sm:text-4xl dark:text-white">
              My{' '}
              <span className="aurora-text-gradient font-serif-editorial italic font-semibold">
                Projects
              </span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#7B8494] dark:text-slate-400">
              Kumpulan proyek aplikasi web dan eksplorasi antarmuka yang saya bangun untuk
              menjawab kebutuhan nyata di bidang produktivitas, pendidikan, UMKM, hingga kesehatan.
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#34445C]/10 bg-white/70 p-1.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat}
                onClick={() => setActiveFilter(cat)}
                className={`whitespace-nowrap shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                  activeFilter === cat
                    ? 'bg-[#34445C] text-white shadow-sm dark:bg-gradient-to-r dark:from-[#F8C8DC] dark:to-[#B9DDF5] dark:text-slate-900'
                    : 'text-[#7B8494] hover:text-[#34445C] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                className="aurora-glass group flex flex-col overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-[0_24px_54px_-22px_rgba(52,68,92,0.28)]"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Lihat detail ${project.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#FCE4EC]/40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9DDF5] dark:bg-slate-800"
                >
                  <ResilientImage
                    src={project.thumbnail}
                    alt={`Pratinjau antarmuka ${project.title}`}
                    titleFallback={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#7B8494] dark:text-slate-400">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{project.year}</span>
                  </div>

                  <h2 className="mt-2 text-xl font-bold text-[#34445C] dark:text-white">
                    {project.title}
                  </h2>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#7B8494] dark:text-slate-300">
                    {project.shortDescription}
                  </p>

                  <p className="mt-4 text-xs font-medium text-[#34445C]/80 dark:text-slate-300">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="mt-5 border-t border-[#34445C]/10 pt-4 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="pastel-cta-gradient inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-semibold shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34445C]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Details</span>
                    </button>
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
