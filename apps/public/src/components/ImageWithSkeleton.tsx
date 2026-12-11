'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ImageWithSkeletonProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'eager' | 'lazy';
  onClick?: (e: React.MouseEvent<HTMLImageElement>) => void;
}

export function ImageWithSkeleton({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  loading = 'lazy',
  onClick,
}: ImageWithSkeletonProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-surface-container dark:bg-dark-surface-container animate-pulse"
        />
      )}
      {errored ? (
        <div className="w-full h-full min-h-[160px] flex items-center justify-center bg-surface-container dark:bg-dark-surface-container text-on-surface-variant font-mono text-label-sm">
          Image unavailable
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={loading}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setErrored(true);
            setLoaded(true);
          }}
          onClick={onClick}
          className={`${className} transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
}
