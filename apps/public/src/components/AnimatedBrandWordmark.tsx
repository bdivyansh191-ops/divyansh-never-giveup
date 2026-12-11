'use client';

import React, { useEffect, useRef, useState } from 'react';

// Persists across client-side route changes so the footer animation plays only once per session.
let footerAnimationCompleted = false;

interface AnimatedBrandWordmarkProps {
  text?: string;
  mode: 'hero' | 'footer';
  dotColorClass?: string;
  className?: string;
}

export function AnimatedBrandWordmark({
  text = 'DIVYANSH.',
  mode,
  dotColorClass = 'text-accent',
  className = '',
}: AnimatedBrandWordmarkProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [footerTriggered, setFooterTriggered] = useState(() =>
    mode === 'footer' ? footerAnimationCompleted : true
  );
  const [skipFooterReplay] = useState(() => mode === 'footer' && footerAnimationCompleted);

  const letters = Array.from(text || 'DIVYANSH.');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    if (mode !== 'footer' || mq.matches || footerAnimationCompleted) {
      if (mq.matches && mode === 'footer') {
        footerAnimationCompleted = true;
        setFooterTriggered(true);
      }
      return () => mq.removeEventListener('change', onChange);
    }

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      footerAnimationCompleted = true;
      setFooterTriggered(true);
      return () => mq.removeEventListener('change', onChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          footerAnimationCompleted = true;
          setFooterTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      mq.removeEventListener('change', onChange);
    };
  }, [mode]);

  return (
    <span ref={containerRef} aria-hidden="true" className={`inline-flex flex-wrap items-baseline ${className}`}>
      {letters.map((char, idx) => {
        const isTrailingDot = char === '.' && idx === letters.length - 1;
        const shouldAnimate =
          !reducedMotion && (mode === 'hero' || (footerTriggered && !skipFooterReplay));
        const hiddenPreTrigger = mode === 'footer' && !footerTriggered && !reducedMotion;

        return (
          <span key={`${idx}-${char}`} className="overflow-hidden inline-block">
            <span
              className={`inline-block ${shouldAnimate ? 'reveal-char' : ''} ${
                isTrailingDot ? `${dotColorClass} blink-dot` : ''
              }`}
              style={{
                animationDelay: shouldAnimate ? `${0.22 * (idx + 1)}s` : undefined,
                opacity: hiddenPreTrigger ? 0 : 1,
                transform: hiddenPreTrigger ? 'translateY(105%)' : undefined,
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          </span>
        );
      })}
    </span>
  );
}
