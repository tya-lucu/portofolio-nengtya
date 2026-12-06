import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Github, Instagram, Mail } from 'lucide-react';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const { data } = usePortfolio();
  const { profile, contact } = data;
  const shouldReduceMotion = useReducedMotion();

  const rolesList =
    profile.roleHeadline && !profile.typingRoles.includes(profile.roleHeadline)
      ? [profile.roleHeadline, ...profile.typingRoles.slice(1)]
      : profile.typingRoles;

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(rolesList[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setDisplayedText(rolesList[0]);
    setRoleIndex(0);
    setIsDeleting(false);
  }, [profile.roleHeadline]);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayedText(profile.roleHeadline);
      return;
    }

    const currentRole = rolesList[roleIndex] ?? profile.roleHeadline;
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % rolesList.length);
    } else {
      const speed = isDeleting ? 28 : 52;
      timeout = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting ? prev.slice(0, -1) : currentRole.slice(0, prev.length + 1),
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, shouldReduceMotion, rolesList, profile.roleHeadline]);

  const heroSocials = contact.socials.filter((s) =>
    ['instagram', 'github'].includes(s.id),
  );

  const renderSocialIcon = (id: string) => {
    if (id === 'instagram') return <Instagram className="h-4 w-4" aria-hidden="true" />;
    return <Github className="h-4 w-4" aria-hidden="true" />;
  };

  const highlightRoutes = ['/projects', '/skills', '/about', '/experience'];

  return (
    <section id="home" className="relative pt-10 pb-16 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Column */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#7B8494] dark:text-slate-400">
              {profile.greeting}
            </p>

            <h1 className="mt-4 text-[clamp(2.5rem,5.2vw,4.25rem)] font-bold leading-[1.08] tracking-tight text-[#34445C] dark:text-white">
              Saya{' '}
              <span className="aurora-text-gradient font-serif-editorial italic font-semibold">
                {profile.shortName}
              </span>
              ,{' '}
              <span className="block text-[clamp(2rem,4vw,3.35rem)] font-semibold text-[#34445C] dark:text-slate-100">
                {profile.fullName}
              </span>
            </h1>

            {/* Typing Text Animation */}
            <div className="mt-4 flex min-h-[2rem] items-center text-base font-medium text-[#34445C]/90 sm:text-lg dark:text-slate-200">
              <span>{displayedText}</span>
              {!shouldReduceMotion && (
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-[#34445C] dark:bg-[#F8C8DC]"
                />
              )}
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#7B8494] dark:text-slate-300">
              {profile.heroIntro}
            </p>

            {/* Primary & Secondary CTAs -> Multi-Page Routes */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="pastel-cta-gradient inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full px-6 py-3 text-sm font-semibold shadow-[0_14px_30px_-14px_rgba(52,68,92,0.35)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34445C]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-[#34445C]/15 bg-white/75 px-6 py-3 text-sm font-semibold text-[#34445C] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9DDF5] dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {heroSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#34445C]/10 bg-white/80 text-[#34445C] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F8C8DC] hover:bg-[#FCE4EC]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9DDF5] dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {renderSocialIcon(social.id)}
                </a>
              ))}
              <span className="ml-2 text-xs text-[#7B8494] dark:text-slate-400">
                {profile.education.location} · {profile.education.degree}
              </span>
            </div>
          </motion.div>

          {/* Right Portrait Showcase */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center lg:col-span-5"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full max-w-md lg:h-full"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#F8C8DC]/60 via-[#E8DDF8]/50 to-[#B9DDF5]/60 blur-2xl dark:from-[#F8C8DC]/20 dark:via-[#E8DDF8]/15 dark:to-[#B9DDF5]/20"
              />
              <div className="aurora-glass relative h-full overflow-hidden rounded-[1.75rem] p-3">
                <div className="aspect-square w-full overflow-hidden rounded-[1.25rem] lg:aspect-auto lg:h-full lg:min-h-[420px]">
                  <ResilientImage
                    src={profile.portraitUrl}
                    alt={profile.portraitAlt}
                    titleFallback={profile.fullName}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-Width Interactive Highlight Navigation Row */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="aurora-glass mt-14 grid grid-cols-2 divide-y divide-[#34445C]/10 overflow-hidden rounded-2xl sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800"
        >
          {profile.highlights.map((item, idx) => {
            const dynamicValue =
              idx === 0
                ? `${data.projects.length}+`
                : idx === 1
                  ? `${data.skills.reduce((acc, c) => acc + c.skills.length, 0)}`
                  : idx === 2
                    ? profile.education.gpa.split('/')[0].trim()
                    : `${data.experience.length}+`;

            return (
              <Link
                key={item.label}
                to={highlightRoutes[idx] ?? '/'}
                className="group block px-6 py-5 transition-colors hover:bg-[#FCE4EC]/30 dark:hover:bg-slate-800/40"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono-tabular text-2xl font-semibold text-[#34445C] dark:text-white">
                    {dynamicValue}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#7B8494] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 dark:text-[#B9DDF5]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-1 text-sm font-semibold text-[#34445C] dark:text-slate-200">
                  {item.label}
                </div>
                <div className="mt-0.5 text-xs text-[#7B8494] dark:text-slate-400">
                  {item.detail}
                </div>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
