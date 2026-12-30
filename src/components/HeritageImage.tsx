import {useState} from 'react';
import {UtensilsCrossed} from 'lucide-react';

interface HeritageImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function HeritageImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
}: HeritageImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EDE2D3] to-[#DFD0BC] dark:from-[#29231E] dark:to-[#1C1814] text-[#7A6A58] dark:text-[#BBA994] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="h-8 w-8 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="text-xs font-medium leading-snug max-w-[180px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{objectPosition}}
      className={`object-cover ${className}`}
    />
  );
}
