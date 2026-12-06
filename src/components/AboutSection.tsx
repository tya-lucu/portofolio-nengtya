import { motion, useReducedMotion } from 'motion/react';
import { GraduationCap, Compass, Sparkles } from 'lucide-react';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const { data } = usePortfolio();
  const { profile } = data;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-[#7B8494] dark:text-slate-400">
            01. Tentang Saya
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#34445C] sm:text-4xl dark:text-white">
            Mengenal{' '}
            <span className="aurora-text-gradient font-serif-editorial italic font-semibold">
              {profile.fullName}
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="aurora-glass rounded-3xl p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Profile Image Column */}
            <div className="lg:col-span-4">
              <div className="mx-auto max-w-xs overflow-hidden rounded-2xl border border-[#34445C]/10 bg-gradient-to-br from-[#FCE4EC] to-[#DCEEFF] p-2 dark:border-slate-700 dark:from-slate-800 dark:to-slate-900">
                <div className="aspect-square overflow-hidden rounded-xl">
                  <ResilientImage
                    src={profile.aboutPortraitUrl ?? profile.portraitUrl}
                    alt={profile.portraitAlt}
                    titleFallback={profile.fullName}
                    className="h-full w-full object-cover object-[50%_28%]"
                  />
                </div>
              </div>
              <div className="mt-4 text-center">
                <h2 className="text-lg font-bold text-[#34445C] dark:text-white">
                  {profile.fullName}
                </h2>
                <p className="mt-1 text-xs text-[#7B8494] dark:text-slate-400">
                  {profile.education.degree} · {profile.education.university}
                </p>
              </div>
            </div>

            {/* Bio & Interests Column */}
            <div className="space-y-6 lg:col-span-8">
              <div className="space-y-4 text-base leading-relaxed text-[#34445C]/90 dark:text-slate-300">
                {profile.aboutBio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-[#34445C]/10 pt-6 sm:grid-cols-2 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#34445C] dark:text-white">
                    <GraduationCap className="h-4 w-4 text-[#9E5E82] dark:text-[#F8C8DC]" aria-hidden="true" />
                    <span>Pendidikan &amp; Program Studi</span>
                  </div>
                  <dl className="mt-3 space-y-1.5 text-sm text-[#7B8494] dark:text-slate-400">
                    <div>
                      <dt className="inline font-medium text-[#34445C] dark:text-slate-200">Program Studi: </dt>
                      <dd className="inline">{profile.education.degree}</dd>
                    </div>
                    <div>
                      <dt className="inline font-medium text-[#34445C] dark:text-slate-200">Institusi: </dt>
                      <dd className="inline">{profile.education.university}</dd>
                    </div>
                    <div>
                      <dt className="inline font-medium text-[#34445C] dark:text-slate-200">Periode &amp; IPK: </dt>
                      <dd className="inline font-mono-tabular">
                        {profile.education.period} · {profile.education.gpa}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#34445C] dark:text-white">
                    <Compass className="h-4 w-4 text-[#4A85B5] dark:text-[#B9DDF5]" aria-hidden="true" />
                    <span>Minat &amp; Ketertarikan Teknologi</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-[#7B8494] dark:text-slate-400">
                    {profile.interests.filter(Boolean).map((interest) => (
                      <li key={interest} className="flex items-start gap-2">
                        <Sparkles
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#4A85B5] dark:text-[#B9DDF5]"
                          aria-hidden="true"
                        />
                        <span>{interest}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
