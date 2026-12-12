import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export default function EditorialImage({
  src,
  alt,
  title,
  className = '',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#17171b] via-[#111114] to-[#09090b] p-6 text-center ${className}`}
      >
        <div className="mb-3 h-8 w-8 rounded-full border border-[#e03f0d]/50 bg-[#e03f0d]/10" />
        <p className="text-sm font-medium text-[#F4F4F5]">{title || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
