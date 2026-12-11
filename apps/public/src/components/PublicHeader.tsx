'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { type SiteSettingsPayload } from '@divyansh/shared';
import { BrandLogoMark } from './BrandLogoMark';

interface PublicHeaderProps {
  websiteName?: string;
  brandLogoMode?: 'letter' | 'image';
  brandLogoLetter?: string;
  brandLogoImageUrl?: string;
  navigationItems?: SiteSettingsPayload['navigation_items'];
  footerCopyright?: string;
}

export function PublicHeader({
  websiteName,
  brandLogoMode,
  brandLogoLetter,
  brandLogoImageUrl,
  navigationItems,
  footerCopyright,
}: PublicHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);
  const navigatingRef = useRef(false);

  // Close menu and reveal header on route change
  useEffect(() => {
    navigatingRef.current = false;
    setMenuOpen(false);
    setHeaderVisible(true);
    document.body.style.overflow = '';
    lastScrollY.current = typeof window !== 'undefined' ? window.scrollY : 0;
  }, [pathname]);

  // Escape key closes menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Body scroll lock while menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Smart scroll-hide / scroll-reveal header without flicker/jitter
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (menuOpen) {
          setHeaderVisible(true);
          return;
        }
        const currentY = Math.max(0, window.scrollY);
        const delta = currentY - lastScrollY.current;

        if (currentY <= 24) {
          setHeaderVisible(true);
          lastScrollY.current = currentY;
          return;
        }

        if (delta > 8 && currentY > 80) {
          setHeaderVisible(false);
          lastScrollY.current = currentY;
        } else if (delta < -8) {
          setHeaderVisible(true);
          lastScrollY.current = currentY;
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [menuOpen]);

  const items = (navigationItems ?? [
    { number: '01', label: 'WORK', href: '/work', visible: true },
    { number: '02', label: 'ABOUT me', href: '/about', visible: true },
    { number: '03', label: 'CERTIFICATES', href: '/certificates', visible: true },
    { number: '04', label: 'Contact', href: '/#contact', visible: true },
  ]).filter((item) => item.visible);

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (navigatingRef.current) {
      e.preventDefault();
      return;
    }
    setMenuOpen(false);
    document.body.style.overflow = '';

    if (href.startsWith('/#')) {
      const targetId = href.slice(2);
      if (pathname === '/') {
        e.preventDefault();
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      navigatingRef.current = true;
      e.preventDefault();
      router.push(href);
      return;
    }

    if (href === pathname) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    navigatingRef.current = true;
  }

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border-b border-outline-subtle dark:border-dark-surface-container transition-transform duration-300 ease-state-change will-change-transform ${
          headerVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin h-20 flex items-center justify-between gap-gutter-md">
          <Link
            href="/"
            aria-label={`${websiteName || 'Portfolio'} Home`}
            className="inline-flex items-center group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <BrandLogoMark
              websiteName={websiteName}
              logoMode={brandLogoMode}
              logoLetter={brandLogoLetter}
              logoImageUrl={brandLogoImageUrl}
            />
          </Link>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              id="mobile-menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface dark:text-on-dark-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container dark:hover:bg-dark-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Navigation Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-hidden={!menuOpen}
        aria-label="Portfolio Navigation Menu"
        className={`fixed inset-0 z-50 w-screen h-dvh flex flex-col justify-between bg-accent text-on-accent overflow-hidden transition-all duration-surface-enter ease-letter-reveal ${
          menuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto visible'
            : 'opacity-0 -translate-y-4 pointer-events-none invisible'
        }`}
      >
        {/* Top Bar: Brand Mark & Close Trigger */}
        <div className="border-b border-primary/15 shrink-0">
          <div className="max-w-7xl w-full mx-auto px-gutter-lg lg:px-page-margin h-20 flex items-center justify-between gap-gutter-md">
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              aria-label={`${websiteName || 'Portfolio'} Home`}
              className="inline-flex items-center group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <BrandLogoMark
                websiteName={websiteName}
                logoMode={brandLogoMode}
                logoLetter={brandLogoLetter}
                logoImageUrl={brandLogoImageUrl}
                tone="accent"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary transition-transform duration-state-change ease-state-change hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        {/* Primary Navigation Index */}
        <div className="flex-1 flex flex-col justify-center overflow-y-auto">
          <div className="max-w-7xl w-full mx-auto px-gutter-lg lg:px-page-margin py-gutter-xl">
            <p className="font-mono text-label-md uppercase text-on-accent mb-gutter-lg">Navigation Index</p>
            <nav aria-label="Primary Portfolio Navigation" className="border-t border-primary/20">
              {items.map((item, idx) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : !item.href.startsWith('/#') && pathname.startsWith(item.href);

                return (
                  <Link
                    key={`${item.number}-${item.label}`}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    style={{ animationDelay: `${0.06 * (idx + 1)}s` }}
                    className={`${menuOpen ? 'menu-reveal' : ''} ${
                      isActive ? 'pl-gutter-sm bg-primary/10' : ''
                    } group flex items-center justify-between gap-gutter-md py-gutter-md lg:py-gutter-lg px-2 border-b border-primary/20 transition-all duration-state-change ease-state-change hover:pl-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary`}
                  >
                    <div className="flex items-baseline gap-gutter-lg">
                      <span className="font-mono text-label-md text-on-accent tabular-nums">{item.number}</span>
                      <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-accent">
                        {item.label}
                      </span>
                    </div>
                    <span
                      className="material-symbols-outlined text-headline-sm text-on-accent transition-transform duration-state-change ease-state-change group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    >
                      arrow_outward
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="bg-dark-surface border-t border-dark-surface-container shrink-0">
          <div className="max-w-7xl w-full mx-auto px-gutter-lg lg:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
            <p className="font-mono text-label-sm text-accent truncate">
              {footerCopyright ?? `© 2026 ${websiteName || 'DIVYANSH.'}`}
            </p>
            <p className="font-mono text-label-sm text-accent shrink-0">Swiss Editorial</p>
          </div>
        </div>
      </div>
    </>
  );
}
