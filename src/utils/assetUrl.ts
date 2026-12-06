import tyaProfilePortrait from '@/src/assets/images/tya_profile_portrait_1796567920629.jpg';
import tyaAboutPortrait from '@/src/assets/images/regenerated_image_1796574335304.jpg';
import notecalendarImg from '@/src/assets/images/regenerated_image_1796572128630.png';
import skincareImg from '@/src/assets/images/project_skincare_1796567920717.jpg';
import healthcareImg from '@/src/assets/images/regenerated_image_1796570420657.png';
import legacyHealthcareImg from '@/src/assets/images/project_healthcare_booking_1796567922741.jpg';
import legacyNotecalendarImg from '@/src/assets/images/project_notecalendar_1796567920717.jpg';

const BUNDLED_ASSET_MAP: Record<string, string> = {
  '/src/assets/images/tya_profile_portrait_1796567920629.jpg': tyaProfilePortrait,
  '/src/assets/images/regenerated_image_1796574335304.jpg': tyaAboutPortrait,
  '/src/assets/images/regenerated_image_1796572128630.png': notecalendarImg,
  '/src/assets/images/project_skincare_1796567920717.jpg': skincareImg,
  '/src/assets/images/regenerated_image_1796570420657.png': healthcareImg,
  '/src/assets/images/project_healthcare_booking_1796567922741.jpg': legacyHealthcareImg,
  '/src/assets/images/project_notecalendar_1796567920717.jpg': legacyNotecalendarImg,
};

export const bundledAssets = {
  tyaProfilePortrait,
  tyaAboutPortrait,
  notecalendarImg,
  skincareImg,
  healthcareImg,
};

export function resolveAssetUrl(url?: string): string {
  if (!url) return '';
  if (/^(https?:|data:|blob:|mailto:)/i.test(url)) return url;

  const normalizedKey = url.startsWith('/') ? url : `/${url}`;
  if (BUNDLED_ASSET_MAP[normalizedKey]) {
    return BUNDLED_ASSET_MAP[normalizedKey];
  }

  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  if (url.startsWith('/')) {
    if (base && url.startsWith(`${base}/`)) return url;
    return `${base}${url}`;
  }
  return `${base}/${url}`;
}
