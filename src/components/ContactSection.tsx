import { motion, useReducedMotion } from 'motion/react';
import { Github, Instagram, Mail, MapPin } from 'lucide-react';
import { usePortfolio } from '@/src/context/PortfolioContext';

export function ContactSection() {
  const { data } = usePortfolio();
  const { contact } = data;
  const shouldReduceMotion = useReducedMotion();

  const getSocialIcon = (id: string) => {
    switch (id) {
      case 'instagram':
        return <Instagram className="h-4 w-4" aria-hidden="true" />;
      case 'github':
        return <Github className="h-4 w-4" aria-hidden="true" />;
      default:
        return <Mail className="h-4 w-4" aria-hidden="true" />;
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-[#7B8494] dark:text-slate-400">
            05. Mari Terhubung
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#34445C] sm:text-4xl dark:text-white">
            <span className="aurora-text-gradient font-serif-editorial italic font-semibold">
              {contact.heading}
            </span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#7B8494] dark:text-slate-400">
            {contact.subheading}
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="aurora-glass mt-10 grid grid-cols-1 gap-8 rounded-3xl p-7 sm:p-9 md:grid-cols-12 md:items-center"
        >
          <div className="flex flex-col items-start justify-between gap-6 md:col-span-5">
            <div>
              <h2 className="text-lg font-bold text-[#34445C] dark:text-white">
                Informasi Kontak
              </h2>

              <div className="mt-5 flex items-center gap-3 text-sm text-[#34445C] dark:text-slate-200">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FCE4EC] to-[#DCEEFF] text-[#34445C] dark:from-slate-800 dark:to-slate-700 dark:text-[#F8C8DC]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{contact.location}</span>
              </div>
            </div>

            <a
              href={`mailto:${contact.email}`}
              className="pastel-cta-gradient inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-full px-6 py-3 text-sm font-semibold shadow-[0_14px_30px_-14px_rgba(52,68,92,0.35)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34445C]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Kirim Email</span>
            </a>
          </div>

          <div className="divide-y divide-[#34445C]/10 border-t border-[#34445C]/10 pt-2 md:col-span-7 md:border-t-0 md:border-l md:pl-8 md:pt-0 dark:divide-slate-800 dark:border-slate-800">
            {contact.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target={social.id === 'email' ? undefined : '_blank'}
                rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                className="group flex items-center justify-between py-4 text-sm transition-colors hover:text-[#34445C] dark:hover:text-white"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-[#34445C] shadow-sm transition-transform duration-200 group-hover:scale-105 dark:bg-slate-800 dark:text-[#B9DDF5]">
                    {getSocialIcon(social.id)}
                  </span>
                  <div>
                    <div className="font-semibold text-[#34445C] dark:text-slate-100">
                      {social.label}
                    </div>
                    <div className="text-xs text-[#7B8494] dark:text-slate-400">
                      {social.handle}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#7B8494] transition-transform duration-200 group-hover:translate-x-1 dark:text-slate-400">
                  Buka
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
