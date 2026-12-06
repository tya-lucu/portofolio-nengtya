import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check, ExternalLink, FileText, X } from 'lucide-react';
import { ProjectItem } from '@/src/config/projectsConfig';
import { ResilientImage } from './ResilientImage';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#34445C]/45 p-4 backdrop-blur-md sm:p-6 dark:bg-slate-950/75"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#34445C]/10 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            {/* High-Contrast Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail proyek"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#34445C] shadow-md transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34445C] dark:bg-slate-800/90 dark:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#FCE4EC]/40 dark:bg-slate-800">
              <ResilientImage
                src={project.thumbnail}
                alt={`Tampilan proyek ${project.title}`}
                titleFallback={project.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              {/* Unboxed Metadata */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#7B8494] dark:text-slate-400">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{project.year}</span>
                <span aria-hidden="true">·</span>
                <span>{project.role}</span>
                <span aria-hidden="true">·</span>
                <span>{project.duration}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 text-2xl font-bold text-[#34445C] sm:text-3xl dark:text-white"
              >
                {project.title}
              </h3>

              <p className="mt-1 text-sm font-medium text-[#9E5E82] dark:text-[#F8C8DC]">
                {project.tagline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#7B8494] dark:text-slate-300">
                {project.fullDescription}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#34445C]/10 pt-6 sm:grid-cols-2 dark:border-slate-800">
                <div>
                  <h4 className="text-sm font-bold text-[#34445C] dark:text-white">
                    Fitur Utama
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[#7B8494] dark:text-slate-300">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#4A85B5] dark:text-[#B9DDF5]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#34445C] dark:text-white">
                    Teknologi &amp; Dampak
                  </h4>
                  <p className="mt-3 text-sm font-medium text-[#34445C]/85 dark:text-slate-200">
                    {project.technologies.join(' · ')}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#7B8494] dark:text-slate-400">
                    {project.metrics}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#34445C]/10 pt-6 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/project/${project.slug}?demo=1`}
                    onClick={onClose}
                    className="pastel-cta-gradient inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold shadow-sm transition-transform hover:-translate-y-0.5"
                  >
                    <span>Buka Live Demo Interaktif</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    to={`/project/${project.slug}`}
                    onClick={onClose}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#34445C]/15 bg-white px-5 py-2 text-xs font-semibold text-[#34445C] transition-colors hover:bg-[#FCE4EC]/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    <span>Baca Studi Kasus Penuh</span>
                  </Link>
                </div>

                <div className="flex items-center gap-4">
                  {project.paperUrl && (
                    <a
                      href={project.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E5E82] hover:underline dark:text-[#F8C8DC]"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Laporan / Dokumen (PDF)</span>
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7B8494] hover:text-[#34445C] dark:text-slate-400 dark:hover:text-white"
                  >
                    <span>Repositori</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
