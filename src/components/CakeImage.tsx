import { useState } from 'react';
import { CakeSlice } from 'lucide-react';

interface CakeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function CakeImage({ src, alt, className = '' }: CakeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F7E8E8] via-[#FAF7F2] to-[#EFE5D8] text-[#75635D] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <CakeSlice className="w-8 h-8 mb-2 text-[#9E5E63] stroke-[1.5]" />
        <span className="text-xs font-medium tracking-wide">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
