import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  contactConfig,
  cvConfig,
  footerConfig,
  profileConfig,
} from '@/src/config/portfolioConfig';
import { SkillCategory, skillsConfig } from '@/src/config/skillsConfig';
import { ProjectItem, projectsConfig } from '@/src/config/projectsConfig';
import { experienceConfig, TimelineEntry } from '@/src/config/experienceConfig';

export interface PortfolioDataState {
  profile: typeof profileConfig;
  contact: typeof contactConfig;
  cv: typeof cvConfig;
  footer: typeof footerConfig;
  skills: SkillCategory[];
  projects: ProjectItem[];
  experience: TimelineEntry[];
}

const STORAGE_KEY = 'tya-portfolio-custom-data-v1';
const RESTORE_NOTECALENDAR_FLAG = 'tya-portfolio-restore-notecalendar-v1';
const EXP_UIN_MIGRATION_FLAG = 'tya-portfolio-exp-uin-v1';
const CERT_MIGRATION_FLAG = 'tya-portfolio-certs-2026-v1';
const CONTACT_SERANG_MIGRATION_FLAG = 'tya-portfolio-contact-serang-v1';
const PROFILE_SERANG_MIGRATION_FLAG = 'tya-portfolio-profile-serang-v1';
const ABOUT_PORTRAIT_MIGRATION_FLAG = 'tya-portfolio-about-portrait-v1';
const REMOVE_SKINCARE_MIGRATION_FLAG = 'tya-portfolio-remove-skincare-v1';

const defaultState: PortfolioDataState = {
  profile: profileConfig,
  contact: contactConfig,
  cv: cvConfig,
  footer: footerConfig,
  skills: skillsConfig,
  projects: projectsConfig,
  experience: experienceConfig,
};

interface PortfolioContextValue {
  data: PortfolioDataState;
  updateProfile: (updater: (prev: typeof profileConfig) => typeof profileConfig) => void;
  updateContact: (updater: (prev: typeof contactConfig) => typeof contactConfig) => void;
  updateCv: (updater: (prev: typeof cvConfig) => typeof cvConfig) => void;
  updateSkills: (updater: (prev: SkillCategory[]) => SkillCategory[]) => void;
  updateProjects: (updater: (prev: ProjectItem[]) => ProjectItem[]) => void;
  updateExperience: (updater: (prev: TimelineEntry[]) => TimelineEntry[]) => void;
  resetAllData: () => void;
  hasCustomEdits: boolean;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioDataState>(() => {
    if (typeof window === 'undefined') return defaultState;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState;
      const parsed = JSON.parse(raw) as Partial<PortfolioDataState>;
      const restoreNoteCalendarDone =
        window.localStorage.getItem(RESTORE_NOTECALENDAR_FLAG) === '1';
      const expUinMigrationDone =
        window.localStorage.getItem(EXP_UIN_MIGRATION_FLAG) === '1';
      const certMigrationDone =
        window.localStorage.getItem(CERT_MIGRATION_FLAG) === '1';
      const contactSerangMigrationDone =
        window.localStorage.getItem(CONTACT_SERANG_MIGRATION_FLAG) === '1';
      const profileSerangMigrationDone =
        window.localStorage.getItem(PROFILE_SERANG_MIGRATION_FLAG) === '1';
      const aboutPortraitMigrationDone =
        window.localStorage.getItem(ABOUT_PORTRAIT_MIGRATION_FLAG) === '1';
      const removeSkincareMigrationDone =
        window.localStorage.getItem(REMOVE_SKINCARE_MIGRATION_FLAG) === '1';

      const parsedEducation: Partial<typeof defaultState.profile.education> =
        parsed.profile?.education ?? {};
      const shouldMigrateEducation =
        !expUinMigrationDone &&
        (parsedEducation.university === 'Universitas Teknologi Nusantara' ||
          parsedEducation.gpa === '3.89 / 4.00' ||
          parsedEducation.period === '2023 – Sekarang');

      const migratedHighlights = (() => {
        if (!expUinMigrationDone) return defaultState.profile.highlights;
        const current = parsed.profile?.highlights ?? defaultState.profile.highlights;
        return current.map((item, idx) => {
          if (idx === 0 && !removeSkincareMigrationDone) {
            return defaultState.profile.highlights[0];
          }
          if (idx === 3 && !certMigrationDone) {
            return defaultState.profile.highlights[3];
          }
          return item;
        });
      })();

      return {
        profile: {
          ...defaultState.profile,
          ...parsed.profile,
          portraitUrl: parsed.profile?.portraitUrl?.startsWith('data:')
            ? parsed.profile.portraitUrl
            : defaultState.profile.portraitUrl,
          aboutPortraitUrl: !aboutPortraitMigrationDone
            ? defaultState.profile.aboutPortraitUrl
            : parsed.profile?.aboutPortraitUrl?.startsWith('data:')
              ? parsed.profile.aboutPortraitUrl
              : defaultState.profile.aboutPortraitUrl,
          education: shouldMigrateEducation
            ? defaultState.profile.education
            : {
                ...defaultState.profile.education,
                ...parsedEducation,
                location: !profileSerangMigrationDone
                  ? defaultState.profile.education.location
                  : (parsedEducation.location ?? defaultState.profile.education.location),
              },
          highlights: migratedHighlights,
        },
        contact: (() => {
          const baseContact = {
            ...defaultState.contact,
            ...parsed.contact,
          };
          const filteredSocials = (
            parsed.contact?.socials ?? defaultState.contact.socials
          ).filter((s) => s.id === 'instagram' || s.id === 'github' || s.id === 'email');

          if (contactSerangMigrationDone) {
            return {
              ...baseContact,
              socials: filteredSocials,
            };
          }

          return {
            ...baseContact,
            location: defaultState.contact.location,
            socials: filteredSocials.map((s) => {
              if (s.id === 'instagram') {
                return (
                  defaultState.contact.socials.find((d) => d.id === 'instagram') ?? s
                );
              }
              if (s.id === 'github') {
                return defaultState.contact.socials.find((d) => d.id === 'github') ?? s;
              }
              return s;
            }),
          };
        })(),
        cv: {
          ...defaultState.cv,
          ...parsed.cv,
        },
        footer: {
          ...defaultState.footer,
          ...parsed.footer,
        },
        skills: parsed.skills ?? defaultState.skills,
        projects: (() => {
          const sourceProjects = parsed.projects ?? defaultState.projects;
          const hasSpp = sourceProjects.some((p) => p.slug === 'spp-kampus');
          const hasCireng = sourceProjects.some((p) => p.slug === 'cireng-sales-app');
          const seenSlugs = new Set<string>();

          const migrated = sourceProjects
            .map((proj) => {
              if (proj.slug === 'pet-adoption' && !hasSpp) {
                return defaultState.projects.find((p) => p.slug === 'spp-kampus') ?? proj;
              }
              if (proj.slug === 'fashion-store' && !hasCireng) {
                return defaultState.projects.find((p) => p.slug === 'cireng-sales-app') ?? proj;
              }
              if (
                proj.slug === 'spp-kampus' &&
                proj.paperUrl === '/assets/aistudio/Laporan_Akhir_Praktikum_spp_kampus_e013d5fb.pdf'
              ) {
                return {
                  ...proj,
                  paperUrl:
                    '/assets/aistudio/Laporan_Akhir_Praktikum__Neng_Tia_Fitria_241730051_62c37ea0.pdf',
                };
              }
              if (
                proj.slug === 'notecalendar' &&
                proj.thumbnail === '/src/assets/images/project_notecalendar_1796567920717.jpg'
              ) {
                return {
                  ...proj,
                  thumbnail: '/src/assets/images/regenerated_image_1796572128630.png',
                };
              }
              if (
                proj.slug === 'healthcare-booking' &&
                proj.thumbnail === '/src/assets/images/project_healthcare_booking_1796567922741.jpg'
              ) {
                return {
                  ...proj,
                  thumbnail: '/src/assets/images/regenerated_image_1796570420657.png',
                };
              }
              if (
                !contactSerangMigrationDone &&
                proj.repoUrl?.includes('github.com/tyafitria')
              ) {
                return {
                  ...proj,
                  repoUrl: proj.repoUrl.replace('github.com/tyafitria', 'github.com/tya-lucu'),
                };
              }
              const defaultProj = defaultState.projects.find((d) => d.slug === proj.slug);
              if (defaultProj && !proj.thumbnail?.startsWith('data:')) {
                return {
                  ...proj,
                  thumbnail: defaultProj.thumbnail,
                };
              }
              return proj;
            })
            .filter((proj) => {
              if (!removeSkincareMigrationDone && proj.slug === 'skincare-management') {
                return false;
              }
              if (seenSlugs.has(proj.slug)) return false;
              seenSlugs.add(proj.slug);
              return true;
            });

          if (!restoreNoteCalendarDone && !seenSlugs.has('notecalendar')) {
            const defaultNoteCalendar = defaultState.projects.find(
              (p) => p.slug === 'notecalendar',
            );
            if (defaultNoteCalendar) {
              return [defaultNoteCalendar, ...migrated];
            }
          }

          return migrated;
        })(),
        experience: (() => {
          const sourceExp = parsed.experience ?? defaultState.experience;
          const removedIds = new Set(['org-hima', 'cert-web', 'cert-uiux', 'edu-sma']);
          const defaultEduS1 = defaultState.experience.find((e) => e.id === 'edu-s1');
          const defaultProjFullstack = defaultState.experience.find(
            (e) => e.id === 'proj-fullstack',
          );

          const baseExp = (expUinMigrationDone
            ? sourceExp
            : sourceExp.filter((entry) => !removedIds.has(entry.id))
          ).map((entry) => {
            if (!expUinMigrationDone && entry.id === 'edu-s1' && defaultEduS1) {
              return defaultEduS1;
            }
            if (
              (!expUinMigrationDone || !removeSkincareMigrationDone) &&
              entry.id === 'proj-fullstack' &&
              defaultProjFullstack
            ) {
              return defaultProjFullstack;
            }
            return entry;
          });

          if (certMigrationDone) return baseExp;

          const existingIds = new Set(baseExp.map((entry) => entry.id));
          const missingDefaults = defaultState.experience.filter(
            (entry) => !existingIds.has(entry.id),
          );
          return [...baseExp, ...missingDefaults];
        })(),
      };
    } catch {
      return defaultState;
    }
  });

  const [hasCustomEdits, setHasCustomEdits] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return Boolean(window.localStorage.getItem(STORAGE_KEY));
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.localStorage.getItem(RESTORE_NOTECALENDAR_FLAG)) {
      window.localStorage.setItem(RESTORE_NOTECALENDAR_FLAG, '1');
    }
    if (!window.localStorage.getItem(EXP_UIN_MIGRATION_FLAG)) {
      window.localStorage.setItem(EXP_UIN_MIGRATION_FLAG, '1');
    }
    if (!window.localStorage.getItem(CERT_MIGRATION_FLAG)) {
      window.localStorage.setItem(CERT_MIGRATION_FLAG, '1');
    }
    if (!window.localStorage.getItem(CONTACT_SERANG_MIGRATION_FLAG)) {
      window.localStorage.setItem(CONTACT_SERANG_MIGRATION_FLAG, '1');
    }
    if (!window.localStorage.getItem(PROFILE_SERANG_MIGRATION_FLAG)) {
      window.localStorage.setItem(PROFILE_SERANG_MIGRATION_FLAG, '1');
    }
    if (!window.localStorage.getItem(ABOUT_PORTRAIT_MIGRATION_FLAG)) {
      window.localStorage.setItem(ABOUT_PORTRAIT_MIGRATION_FLAG, '1');
    }
    if (!window.localStorage.getItem(REMOVE_SKINCARE_MIGRATION_FLAG)) {
      window.localStorage.setItem(REMOVE_SKINCARE_MIGRATION_FLAG, '1');
    }
    if (!hasCustomEdits) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota overflow silently
    }
  }, [data, hasCustomEdits]);

  const updateProfile = (updater: (prev: typeof profileConfig) => typeof profileConfig) => {
    setHasCustomEdits(true);
    setData((prev) => ({ ...prev, profile: updater(prev.profile) }));
  };

  const updateContact = (updater: (prev: typeof contactConfig) => typeof contactConfig) => {
    setHasCustomEdits(true);
    setData((prev) => ({ ...prev, contact: updater(prev.contact) }));
  };

  const updateCv = (updater: (prev: typeof cvConfig) => typeof cvConfig) => {
    setHasCustomEdits(true);
    setData((prev) => ({ ...prev, cv: updater(prev.cv) }));
  };

  const updateSkills = (updater: (prev: SkillCategory[]) => SkillCategory[]) => {
    setHasCustomEdits(true);
    setData((prev) => ({ ...prev, skills: updater(prev.skills) }));
  };

  const updateProjects = (updater: (prev: ProjectItem[]) => ProjectItem[]) => {
    setHasCustomEdits(true);
    setData((prev) => ({ ...prev, projects: updater(prev.projects) }));
  };

  const updateExperience = (updater: (prev: TimelineEntry[]) => TimelineEntry[]) => {
    setHasCustomEdits(true);
    setData((prev) => ({ ...prev, experience: updater(prev.experience) }));
  };

  const resetAllData = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    setHasCustomEdits(false);
    setData(defaultState);
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        updateProfile,
        updateContact,
        updateCv,
        updateSkills,
        updateProjects,
        updateExperience,
        resetAllData,
        hasCustomEdits,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
