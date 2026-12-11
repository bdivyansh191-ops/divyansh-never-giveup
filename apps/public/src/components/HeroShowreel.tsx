'use client';

import React, { useEffect, useRef, useState } from 'react';

interface HeroShowreelProps {
  videoUrl?: string;
}

export function HeroShowreel({ videoUrl }: HeroShowreelProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  useEffect(() => {
    setVideoError(false);
    setIsPlaying(false);
    const vid = videoRef.current;
    if (vid && vid.readyState >= 2) {
      setVideoReady(true);
    } else {
      setVideoReady(false);
    }
  }, [videoUrl]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid || !videoUrl || videoError) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleSound = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const next = !isMuted;
    setIsMuted(next);
    if (videoRef.current) {
      videoRef.current.muted = next;
    }
  };

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const next = document.documentElement.classList.toggle('dark');
    setIsDark(next);
  };

  const toggleFullscreen = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback for iOS Safari native video fullscreen
      const vid = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
      if (vid?.webkitEnterFullscreen) {
        vid.webkitEnterFullscreen();
      }
    }
  };

  const videoSrc = videoUrl ? (videoUrl.includes('#') ? videoUrl : `${videoUrl}#t=0.001`) : '';

  return (
    <section aria-label="Featured Showreel Video" className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pb-section-lg">
      <div
        ref={containerRef}
        onClick={togglePlay}
        role={videoUrl && !videoError ? 'button' : undefined}
        tabIndex={videoUrl && !videoError ? 0 : undefined}
        aria-label={videoUrl && !videoError ? (isPlaying ? 'Pause video' : 'Play video') : 'Showreel video container'}
        onKeyDown={(e) => {
          if ((e.key === ' ' || e.key === 'Enter') && videoUrl && !videoError) {
            e.preventDefault();
            togglePlay();
          }
        }}
        className={`relative w-full aspect-video overflow-hidden rounded-xl bg-surface-container dark:bg-dark-surface-container border border-outline-subtle dark:border-dark-surface-container group ${
          videoUrl && !videoError ? 'cursor-pointer' : ''
        }`}
      >
        {videoSrc && !videoError ? (
          <>
            {!videoReady && (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-surface-container dark:bg-dark-surface-container animate-pulse"
              />
            )}
            <video
              ref={videoRef}
              src={videoSrc}
              preload="auto"
              muted={isMuted}
              loop
              playsInline
              onLoadedData={() => setVideoReady(true)}
              onCanPlay={() => setVideoReady(true)}
              onError={() => {
                setVideoError(true);
                setVideoReady(true);
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className={`absolute inset-0 w-full h-full ${isFullscreen ? 'object-contain bg-dark-surface' : 'object-cover'} transition-opacity duration-300 ${
                videoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-gutter-xs text-center px-gutter-lg">
            <span className="material-symbols-outlined text-headline-md text-on-surface-variant" aria-hidden="true">
              movie
            </span>
            <span className="font-mono text-label-sm uppercase text-on-surface-variant">
              {videoError ? 'Video unavailable' : 'Upload showreel video in CMS'}
            </span>
          </div>
        )}

        {/* Center Play Button — absolutely positioned so toggling never affects video layout */}
        {videoUrl && !videoError && !isPlaying && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-gutter-lg">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20">
              <svg width="0" height="0" className="absolute" aria-hidden="true">
                <defs>
                  <clipPath id="liquid-glass-play-cutout" clipPathUnits="objectBoundingBox">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M 0.5,0 A 0.5,0.5 0 1,1 0.4999,0 Z M 0.39,0.31 L 0.39,0.69 L 0.69,0.5 Z"
                    />
                  </clipPath>
                </defs>
              </svg>
              <div
                style={{ clipPath: 'url(#liquid-glass-play-cutout)' }}
                className="liquid-glass-btn w-full h-full rounded-full flex items-center justify-center transition-transform duration-state-change ease-state-change group-hover:scale-105"
              />
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
                <polygon
                  points="39,31 69,50 39,69"
                  fill="none"
                  stroke="rgba(255,255,255,0.85)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        )}

        {/* Bottom-left Fullscreen Control */}
        <div className="flex absolute bottom-gutter-md left-gutter-md sm:bottom-gutter-lg sm:left-gutter-lg z-10 items-center">
          <button
            type="button"
            id="video-fullscreen-toggle"
            onClick={toggleFullscreen}
            aria-pressed={isFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="liquid-glass-btn w-11 h-11 rounded-full text-on-dark-surface flex items-center justify-center transition-transform duration-state-change ease-state-change hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {isFullscreen ? 'fullscreen_exit' : 'fullscreen'}
            </span>
          </button>
        </div>

        {/* Bottom-right Liquid-Glass Video & Theme Controls */}
        <div className="flex absolute bottom-gutter-md right-gutter-md sm:bottom-gutter-lg sm:right-gutter-lg z-10 items-center gap-gutter-sm">
          <button
            type="button"
            id="video-sound-toggle"
            onClick={toggleSound}
            aria-pressed={!isMuted}
            aria-label={isMuted ? 'Enable video sound' : 'Mute video sound'}
            className="liquid-glass-btn w-16 h-11 rounded-full text-on-dark-surface flex items-center justify-center transition-transform duration-state-change ease-state-change hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {isMuted ? 'volume_off' : 'graphic_eq'}
            </span>
          </button>
          <button
            type="button"
            id="theme-mode-toggle"
            onClick={toggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="liquid-glass-btn w-11 h-11 rounded-full text-on-dark-surface flex items-center justify-center transition-transform duration-state-change ease-state-change hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
