'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const preloadedPages = new Set<string>();

function preloadImages(images: string[]) {
  Promise.all(
    images.map((src) => {
      if (!src || typeof src !== 'string') return Promise.resolve();
      
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });
    })
  );
}

export function GlobalPreloader() {
  const pathname = usePathname();

  useEffect(() => {
    if (preloadedPages.has('global')) return;
    preloadedPages.add('global');

    const commonImages = [
      '/brand/bg1.png',
      '/brand/logo.svg',
      '/brand/logo-solid.png',
    ];

    preloadImages(commonImages);

    fetch('/assets/3d/lens.glb').catch(() => {});

    const routes = [
      '/about',
      '/services', 
      '/contact',
      '/case-studies',
      '/content-library',
    ];

    routes.forEach((route) => {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = route;
      document.head.appendChild(link);
    });

    import('framer-motion').catch(() => {});
    import('@/components/Header').catch(() => {});
    import('@/components/Footer').catch(() => {});
  }, []);

  useEffect(() => {
    const pageKey = pathname || '/';
    if (preloadedPages.has(pageKey)) return;
    preloadedPages.add(pageKey);

    if (pathname === '/case-studies') {
      import('@/components/TapeAccordion').catch(() => {});
    }

    if (pathname === '/services') {
      import('@/components/ServiceDeck').catch(() => {});
    }

    if (pathname === '/content-library') {
      import('@/components/ContentLibrary').catch(() => {});
    }

    if (pathname?.startsWith('/work/')) {
      import('@/components/CaseFrame').catch(() => {});
    }

    if (pathname === '/') {
      import('@/components/AwesomeHero').catch(() => {});
      import('@/components/WorkFan').catch(() => {});
      import('@/components/ServiceDeck').catch(() => {});
    }
  }, [pathname]);

  return null;
}
