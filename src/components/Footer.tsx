import { Link } from 'react-router-dom';
import { Github, Instagram, Mail } from 'lucide-react';
import { navigationConfig } from '@/src/config/portfolioConfig';
import { usePortfolio } from '@/src/context/PortfolioContext';

export function Footer() {
  const { data } = usePortfolio();

  const getPath = (id: string) => (id === 'home' ? '/' : `/${id}`);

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
    <footer className="no-print border-t border-[#34445C]/10 bg-white/60 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/60">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link to="/" className="aurora-text-gradient text-2xl font-bold tracking-tight">
              {data.profile.brandMark}
            </Link>
            <p className="mt-2 text-sm text-[#7B8494] dark:text-slate-400">
              {data.profile.roleHeadline}
            </p>
          </div>

          <nav aria-label="Navigasi footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {navigationConfig.map((item) => (
              <Link
                key={item.id}
                to={getPath(item.id)}
                className="text-sm font-medium text-[#7B8494] transition-colors hover:text-[#34445C] dark:text-slate-400 dark:hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {data.contact.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target={social.id === 'email' ? undefined : '_blank'}
                rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#34445C]/10 bg-white/80 text-[#34445C] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F8C8DC] hover:bg-[#FCE4EC]/70 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#B9DDF5]/40 dark:hover:bg-slate-800"
              >
                {getSocialIcon(social.id)}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#34445C]/10 pt-6 text-xs text-[#7B8494] sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>{data.footer.copyright}</p>
          <p className="font-medium text-[#34445C] dark:text-slate-300">{data.footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}
