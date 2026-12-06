import { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { resolveAssetUrl } from '@/src/utils/assetUrl';

interface ResilientImageProps {
  src: string;
  alt: string;
  titleFallback?: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  titleFallback,
  className = 'h-full w-full object-cover',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveAssetUrl(src);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  if (hasError || !resolvedSrc) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#FCE4EC] via-[#E8DDF8]/70 to-[#DCEEFF] p-6 text-center dark:from-slate-800 dark:via-slate-800/90 dark:to-slate-900">
        <ImageIcon className="h-7 w-7 text-[#34445C]/60 dark:text-slate-400" aria-hidden="true" />
        <span className="text-xs font-medium text-[#34445C]/80 dark:text-slate-300">
          {titleFallback || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
