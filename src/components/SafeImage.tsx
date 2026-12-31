import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1712] via-[#12100D] to-[#0A0908] text-[#B9B1A1] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-7 h-7 text-[#C9A24A]/60 mb-3" strokeWidth={1.3} />
        <span className="font-display text-lg text-[#F8F5EE]/90 tracking-wide">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#12100D] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
