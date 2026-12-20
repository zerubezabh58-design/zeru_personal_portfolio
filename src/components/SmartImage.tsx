import { Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';
import { safeAssetSrc } from '../utils/url';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const validSrc = safeAssetSrc(src);

  if (!validSrc || failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-200/70 to-zinc-100 dark:from-zinc-900 dark:via-zinc-800/80 dark:to-zinc-900 text-zinc-500 dark:text-zinc-400 p-6 text-center select-none"
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="w-7 h-7 mb-2 opacity-60" />
        {fallbackLabel && (
          <span className="text-xs font-medium tracking-tight max-w-[200px] truncate">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={validSrc}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
