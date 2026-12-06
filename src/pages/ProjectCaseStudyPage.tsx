import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  FileText,
  Layers,
  Play,
  Plus,
} from 'lucide-react';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { ResilientImage } from '@/src/components/ResilientImage';
import { resolveAssetUrl } from '@/src/utils/assetUrl';

export function ProjectCaseStudyPage() {
  const { data } = usePortfolio();
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const shouldReduceMotion = useReducedMotion();

  const projectIndex = data.projects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? data.projects[projectIndex] : null;

  const initialTab = searchParams.get('demo') === '1' ? 'demo' : 'overview';
  const [activeTab, setActiveTab] = useState<'overview' | 'demo'>(initialTab);
  const [demoItems, setDemoItems] = useState(project?.demoScreens.items ?? []);
  const [completedIdx, setCompletedIdx] = useState<number[]>([]);
  const [newEntryText, setNewEntryText] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActiveTab(searchParams.get('demo') === '1' ? 'demo' : 'overview');
    setDemoItems(project?.demoScreens.items ?? []);
    setCompletedIdx([]);
    setNewEntryText('');
  }, [slug, project, searchParams]);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-28 text-center">
        <h1 className="text-3xl font-bold text-[#34445C] dark:text-white">
          Proyek tidak ditemukan
        </h1>
        <p className="mt-3 text-sm text-[#7B8494] dark:text-slate-400">
          Maaf, halaman studi kasus proyek yang Anda cari belum tersedia.
        </p>
        <Link
          to="/projects"
          className="pastel-cta-gradient mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Daftar Proyek</span>
        </Link>
      </main>
    );
  }

  const prevProject =
    data.projects[(projectIndex - 1 + data.projects.length) % data.projects.length];
  const nextProject = data.projects[(projectIndex + 1) % data.projects.length];

  const handleTabSwitch = (tab: 'overview' | 'demo') => {
    setActiveTab(tab);
    if (tab === 'demo') {
      setSearchParams({ demo: '1' }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const toggleItem = (idx: number) => {
    setCompletedIdx((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  const handleAddDemoEntry = () => {
    const trimmed = newEntryText.trim();
    if (!trimmed) return;
    setDemoItems((prev) => [
      ...prev,
      { label: trimmed, value: 'Baru Ditambahkan', status: 'Aktif' },
    ]);
    setNewEntryText('');
  };

  return (
    <motion.main
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-5xl px-6 py-12 sm:py-16"
    >
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#7B8494] transition-colors hover:text-[#34445C] dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Daftar Proyek</span>
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#7B8494] dark:text-slate-400">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular">{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>{project.role}</span>
          <span aria-hidden="true">·</span>
          <span>{project.duration}</span>
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#34445C] sm:text-5xl dark:text-white">
          <span className="aurora-text-gradient">{project.title}</span>
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#7B8494] dark:text-slate-300">
          {project.tagline} — {project.shortDescription}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Mode tampilan proyek"
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[#34445C]/10 bg-white/75 p-1.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              onClick={() => handleTabSwitch('overview')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                activeTab === 'overview'
                  ? 'bg-[#34445C] text-white shadow-sm dark:bg-gradient-to-r dark:from-[#F8C8DC] dark:to-[#B9DDF5] dark:text-slate-900'
                  : 'text-[#7B8494] hover:text-[#34445C] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Studi Kasus</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'demo'}
              onClick={() => handleTabSwitch('demo')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                activeTab === 'demo'
                  ? 'bg-[#34445C] text-white shadow-sm dark:bg-gradient-to-r dark:from-[#F8C8DC] dark:to-[#B9DDF5] dark:text-slate-900'
                  : 'text-[#7B8494] hover:text-[#34445C] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo Interaktif</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.paperUrl && (
              <a
                href={resolveAssetUrl(project.paperUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F8C8DC] bg-[#FCE4EC]/60 px-4 py-2 text-xs font-semibold text-[#34445C] hover:bg-[#FCE4EC] dark:border-[#F8C8DC]/30 dark:bg-slate-900 dark:text-[#F8C8DC]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Laporan / Dokumen (PDF)</span>
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#34445C]/15 bg-white/80 px-4 py-2 text-xs font-semibold text-[#34445C] hover:bg-[#FCE4EC]/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <span>Lihat Repositori</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {activeTab === 'overview' ? (
        <div className="mt-8 space-y-8">
          <div className="aurora-glass overflow-hidden rounded-3xl p-3">
            <div className="aspect-[16/9] overflow-hidden rounded-2xl">
              <ResilientImage
                src={project.thumbnail}
                alt={`Preview ${project.title}`}
                titleFallback={project.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="aurora-glass rounded-2xl p-6">
              <h2 className="text-base font-bold text-[#34445C] dark:text-white">Tantangan</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#7B8494] dark:text-slate-300">
                {project.challenge}
              </p>
            </div>

            <div className="aurora-glass rounded-2xl p-6">
              <h2 className="text-base font-bold text-[#34445C] dark:text-white">Solusi</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#7B8494] dark:text-slate-300">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="aurora-glass rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-base font-bold text-[#34445C] dark:text-white">
                  Fitur yang Dibangun
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#7B8494] dark:text-slate-300">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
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
                <h2 className="text-base font-bold text-[#34445C] dark:text-white">
                  Teknologi &amp; Ringkasan Hasil
                </h2>
                <p className="mt-4 text-sm font-semibold text-[#34445C] dark:text-slate-100">
                  {project.technologies.join(' · ')}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#7B8494] dark:text-slate-300">
                  {project.fullDescription}
                </p>
                <p className="mt-4 text-xs font-medium text-[#9E5E82] dark:text-[#F8C8DC]">
                  {project.metrics}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="aurora-glass mt-8 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#34445C]/10 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
            <div>
              <h2 className="text-lg font-bold text-[#34445C] dark:text-white">
                {project.demoScreens.title}
              </h2>
              <p className="mt-1 text-xs text-[#7B8494] dark:text-slate-400">
                {project.demoScreens.subtitle} — Klik item untuk menandai atau tambahkan data simulasi.
              </p>
            </div>
            <span className="font-mono-tabular text-xs font-semibold text-[#34445C] dark:text-[#B9DDF5]">
              {completedIdx.length}/{demoItems.length} Ditandai
            </span>
          </div>

          <div className="mt-6 space-y-3">
            {demoItems.map((item, idx) => {
              const isDone = completedIdx.includes(idx);
              return (
                <button
                  key={`${item.label}-${idx}`}
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all ${
                    isDone
                      ? 'border-[#B9DDF5] bg-[#DCEEFF]/40 dark:border-[#B9DDF5]/40 dark:bg-slate-800/80'
                      : 'border-[#34445C]/10 bg-white/80 hover:border-[#F8C8DC] dark:border-slate-800 dark:bg-slate-900/70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isDone
                          ? 'border-[#34445C] bg-[#34445C] text-white dark:border-[#F8C8DC] dark:bg-[#F8C8DC] dark:text-slate-900'
                          : 'border-[#34445C]/25 dark:border-slate-600'
                      }`}
                    >
                      {isDone && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <div>
                      <div
                        className={`text-sm font-semibold ${
                          isDone
                            ? 'line-through text-[#7B8494] dark:text-slate-400'
                            : 'text-[#34445C] dark:text-white'
                        }`}
                      >
                        {item.label}
                      </div>
                      <div className="text-xs text-[#7B8494] dark:text-slate-400">
                        {item.value}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#4A85B5] dark:text-[#B9DDF5]">
                    {isDone ? 'Selesai' : item.status}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={newEntryText}
              onChange={(e) => setNewEntryText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddDemoEntry();
                }
              }}
              placeholder={`Tambahkan item simulasi baru ke ${project.title}...`}
              className="flex-1 rounded-xl border border-[#34445C]/15 bg-white/85 px-4 py-3 text-sm text-[#34445C] placeholder:text-[#7B8494]/70 focus:border-[#B9DDF5] focus:outline-none focus:ring-4 focus:ring-[#DCEEFF]/60 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <button
              type="button"
              onClick={handleAddDemoEntry}
              className="pastel-cta-gradient inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold shadow-sm"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Tambah Item</span>
            </button>
          </div>
        </div>
      )}

      <nav
        aria-label="Navigasi antar proyek"
        className="mt-12 grid grid-cols-1 gap-4 border-t border-[#34445C]/10 pt-8 sm:grid-cols-2 dark:border-slate-800"
      >
        <Link
          to={`/project/${prevProject.slug}`}
          className="aurora-glass flex items-center gap-3 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4 shrink-0 text-[#7B8494]" aria-hidden="true" />
          <div>
            <div className="text-xs text-[#7B8494] dark:text-slate-400">Proyek Sebelumnya</div>
            <div className="mt-0.5 text-sm font-bold text-[#34445C] dark:text-white">
              {prevProject.title}
            </div>
          </div>
        </Link>

        <Link
          to={`/project/${nextProject.slug}`}
          className="aurora-glass flex items-center justify-end gap-3 rounded-2xl p-5 text-right transition-transform hover:-translate-y-0.5"
        >
          <div>
            <div className="text-xs text-[#7B8494] dark:text-slate-400">Proyek Berikutnya</div>
            <div className="mt-0.5 text-sm font-bold text-[#34445C] dark:text-white">
              {nextProject.title}
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#7B8494]" aria-hidden="true" />
        </Link>
      </nav>
    </motion.main>
  );
}
