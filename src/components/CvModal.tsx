import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Printer, X } from 'lucide-react';
import { usePortfolio } from '@/src/context/PortfolioContext';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvModal({ isOpen, onClose }: CvModalProps) {
  const { data } = usePortfolio();
  const { profile, contact, cv, skills, projects, experience } = data;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleDownloadTextCv = () => {
    const lines = [
      `CURRICULUM VITAE — ${profile.fullName} (${profile.brandMark})`,
      `${profile.roleHeadline}`,
      `Email: ${contact.email} | Lokasi: ${contact.location}`,
      `------------------------------------------------------------`,
      `RINGKASAN PROFIL`,
      cv.summary,
      ``,
      `PENDIDIKAN`,
      `${profile.education.degree} — ${profile.education.university} (${profile.education.period}) | IPK: ${profile.education.gpa}`,
      ``,
      `KEAHLIAN TEKNIS`,
      ...skills.map(
        (cat) => `- ${cat.title}: ${cat.skills.map((s) => `${s.name} (${s.level}%)`).join(', ')}`,
      ),
      ``,
      `PROYEK PILIHAN`,
      ...projects.map(
        (p) => `- ${p.title} (${p.year}) [${p.technologies.join(', ')}]: ${p.shortDescription}`,
      ),
      ``,
      `PENGALAMAN & SERTIFIKAT`,
      ...experience.map((e) => `- [${e.period}] ${e.title} — ${e.institution}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = cv.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cv-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#34445C]/45 p-4 backdrop-blur-md sm:p-6 dark:bg-slate-950/80"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="print-only-sheet relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#34445C]/10 bg-white text-[#34445C] shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          >
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#34445C]/10 bg-gradient-to-r from-[#FCE4EC]/60 via-white to-[#DCEEFF]/60 px-6 py-4 dark:border-slate-800 dark:from-slate-800/70 dark:via-slate-900 dark:to-slate-800/70">
              <div>
                <h3 id="cv-modal-title" className="text-sm font-bold text-[#34445C] dark:text-white">
                  Curriculum Vitae — {profile.fullName}
                </h3>
                <p className="text-xs text-[#7B8494] dark:text-slate-400">
                  Siap dicetak atau disimpan sebagai PDF
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="pastel-cta-gradient inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Cetak / Simpan PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadTextCv}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#34445C]/15 bg-white px-4 py-1.5 text-xs font-semibold text-[#34445C] hover:bg-[#DCEEFF]/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unduh Ringkasan</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup jendela CV"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#34445C]/10 bg-white text-[#34445C] hover:bg-[#FCE4EC] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-7 sm:p-10">
              <div className="border-b border-[#34445C]/15 pb-6 dark:border-slate-800">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#7B8494] dark:text-slate-400">
                      {profile.brandMark} · CURRICULUM VITAE
                    </p>
                    <h4 className="mt-1 text-2xl font-bold text-[#34445C] dark:text-white">
                      {profile.fullName}
                    </h4>
                    <p className="mt-0.5 text-sm font-medium text-[#7B8494] dark:text-slate-300">
                      {profile.roleHeadline}
                    </p>
                  </div>

                  <div className="text-xs leading-relaxed text-[#7B8494] sm:text-right dark:text-slate-400">
                    <div>{contact.email}</div>
                    <div>{contact.location}</div>
                    <div>
                      {contact.socials
                        .filter((s) => s.id !== 'email')
                        .map((s) => s.handle)
                        .join(' · ')}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-6 text-sm">
                <section>
                  <h5 className="text-xs font-bold tracking-[0.14em] text-[#7B8494] uppercase dark:text-slate-400">
                    Ringkasan Profesional
                  </h5>
                  <p className="mt-2 leading-relaxed text-[#34445C]/90 dark:text-slate-300">
                    {cv.summary}
                  </p>
                </section>

                <section>
                  <h5 className="text-xs font-bold tracking-[0.14em] text-[#7B8494] uppercase dark:text-slate-400">
                    Pendidikan
                  </h5>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-semibold text-[#34445C] dark:text-white">
                      {profile.education.degree} — {profile.education.university}
                    </div>
                    <div className="font-mono-tabular text-xs text-[#7B8494] dark:text-slate-400">
                      {profile.education.period} · IPK {profile.education.gpa}
                    </div>
                  </div>
                </section>

                <section>
                  <h5 className="text-xs font-bold tracking-[0.14em] text-[#7B8494] uppercase dark:text-slate-400">
                    Kompetensi &amp; Keahlian Teknis
                  </h5>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#34445C]/90 dark:text-slate-300">
                    {cv.coreCompetencies.filter(Boolean).map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h5 className="text-xs font-bold tracking-[0.14em] text-[#7B8494] uppercase dark:text-slate-400">
                    Proyek Pilihan
                  </h5>
                  <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {projects.slice(0, 4).map((proj) => (
                      <div
                        key={proj.slug}
                        className="rounded-xl border border-[#34445C]/10 p-3 dark:border-slate-800"
                      >
                        <div className="font-semibold text-[#34445C] dark:text-white">
                          {proj.title}{' '}
                          <span className="font-mono-tabular text-xs font-normal text-[#7B8494]">
                            ({proj.year})
                          </span>
                        </div>
                        <div className="mt-1 text-xs text-[#7B8494] dark:text-slate-400">
                          {proj.technologies.join(' · ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h5 className="text-xs font-bold tracking-[0.14em] text-[#7B8494] uppercase dark:text-slate-400">
                    Pengalaman, Organisasi &amp; Sertifikasi
                  </h5>
                  <div className="mt-2 space-y-2.5">
                    {experience.map((exp) => (
                      <div key={exp.id} className="flex flex-wrap justify-between gap-2 text-xs">
                        <div>
                          <span className="font-semibold text-[#34445C] dark:text-white">
                            {exp.title}
                          </span>{' '}
                          <span className="text-[#7B8494] dark:text-slate-400">
                            — {exp.institution}
                          </span>
                        </div>
                        <span className="font-mono-tabular text-[#7B8494] dark:text-slate-400">
                          {exp.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
