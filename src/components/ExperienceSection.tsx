import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Award, Briefcase, ExternalLink, FileText, GraduationCap, Users } from 'lucide-react';
import { TimelineEntryType } from '@/src/config/experienceConfig';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { resolveAssetUrl } from '@/src/utils/assetUrl';

type TimelineFilter = 'all' | TimelineEntryType;

const filterOptions: { id: TimelineFilter; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'education', label: 'Pendidikan' },
  { id: 'project', label: 'Project' },
  { id: 'organization', label: 'Organisasi' },
  { id: 'certificate', label: 'Sertifikat' },
];

export function ExperienceSection() {
  const { data } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<TimelineFilter>('all');

  const availableFilterOptions = filterOptions.filter(
    (opt) => opt.id === 'all' || data.experience.some((entry) => entry.type === opt.id),
  );

  const items =
    filter === 'all'
      ? data.experience
      : data.experience.filter((entry) => entry.type === filter);

  const getIcon = (type: TimelineEntryType) => {
    switch (type) {
      case 'education':
        return <GraduationCap className="h-4 w-4" aria-hidden="true" />;
      case 'project':
        return <Briefcase className="h-4 w-4" aria-hidden="true" />;
      case 'organization':
        return <Users className="h-4 w-4" aria-hidden="true" />;
      case 'certificate':
        return <Award className="h-4 w-4" aria-hidden="true" />;
    }
  };

  return (
    <section id="experience" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-[#7B8494] dark:text-slate-400">
              04. Perjalanan &amp; Pencapaian
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#34445C] sm:text-4xl dark:text-white">
              Experience &amp;{' '}
              <span className="aurora-text-gradient font-serif-editorial italic font-semibold">
                Education
              </span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#7B8494] dark:text-slate-400">
              Linimasa perjalanan akademik di Informatika, pengalaman pengembangan proyek, serta
              sertifikat kompetensi dan publikasi ilmiah.
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter linimasa pengalaman dan pendidikan"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#34445C]/10 bg-white/70 p-1.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70"
          >
            {availableFilterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={filter === opt.id}
                onClick={() => setFilter(opt.id)}
                className={`whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                  filter === opt.id
                    ? 'bg-[#34445C] text-white shadow-sm dark:bg-gradient-to-r dark:from-[#F8C8DC] dark:to-[#B9DDF5] dark:text-slate-900'
                    : 'text-[#7B8494] hover:text-[#34445C] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-14 pl-8 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3.5 top-2 w-[2px] rounded-full bg-gradient-to-b from-[#F8C8DC] via-[#E8DDF8] to-[#B9DDF5] sm:left-4"
          />

          <div className="space-y-8">
            {items.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                <div className="absolute -left-[2.1rem] top-6 flex h-8 w-8 items-center justify-center rounded-full border border-white bg-gradient-to-br from-[#FCE4EC] to-[#DCEEFF] text-[#34445C] shadow-sm sm:-left-[2.55rem] dark:border-slate-900 dark:from-slate-800 dark:to-slate-700 dark:text-[#F8C8DC]">
                  {getIcon(entry.type)}
                </div>

                <div className="aurora-glass rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#7B8494] dark:text-slate-400">
                    <span>{entry.typeLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{entry.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.institution}</span>
                  </div>

                  <h2 className="mt-2 text-lg font-bold text-[#34445C] dark:text-white">
                    {entry.title}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-[#7B8494] dark:text-slate-300">
                    {entry.description}
                  </p>

                  {entry.highlights.length > 0 && (
                    <p className="mt-3 text-xs font-semibold text-[#34445C]/85 dark:text-[#B9DDF5]">
                      {entry.highlights.join(' · ')}
                    </p>
                  )}

                  {(entry.certificateUrl || entry.verifyUrl) && (
                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      {entry.certificateUrl && (
                        <a
                          href={resolveAssetUrl(entry.certificateUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#F8C8DC] bg-[#FCE4EC]/60 px-3.5 py-1.5 text-xs font-semibold text-[#34445C] transition-colors hover:bg-[#FCE4EC] dark:border-[#F8C8DC]/30 dark:bg-slate-900 dark:text-[#F8C8DC] dark:hover:bg-slate-800"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Lihat Dokumen (PDF)</span>
                        </a>
                      )}
                      {entry.verifyUrl && (
                        <a
                          href={entry.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#34445C]/15 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#34445C] transition-colors hover:bg-[#DCEEFF]/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          <span>Verifikasi</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
