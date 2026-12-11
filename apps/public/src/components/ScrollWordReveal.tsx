'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ScrollWordRevealProps {
  text: string;
  className?: string;
}

/**
 * Smooth scroll-based word-by-word text reveal with reversible opacity animation.
 * Respects prefers-reduced-motion.
 */
export function ScrollWordReveal({ text, className = '' }: ScrollWordRevealProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const [progress, setProgress] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(false);

  const words = text.split(/\s+/).filter(Boolean);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    if (mq.matches) {
      setProgress(1);
      return () => mq.removeEventListener('change', onChange);
    }

    let raf = 0;
    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh * 0.92 - rect.top) / (vh * 0.52);
      setProgress(Math.max(0.25, Math.min(1, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => {
        const threshold = idx / Math.max(1, words.length);
        const wordOpacity = reducedMotion
          ? 1
          : Math.max(0.22, Math.min(1, (progress - threshold * 0.5) / 0.45));
        return (
          <span
            key={`${idx}-${word}`}
            style={{
              opacity: wordOpacity,
              transition: reducedMotion ? 'none' : 'opacity 420ms ease-out',
            }}
            className="inline-block mr-[0.28em]"
          >
            {word}
          </span>
        );
      })}
    </p>
  );
}
