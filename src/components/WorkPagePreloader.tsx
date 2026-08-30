'use client';

import { useEffect } from 'react';

interface WorkPagePreloaderProps {
  images: string[];
}

export function WorkPagePreloader({ images }: WorkPagePreloaderProps) {
  useEffect(() => {
    const preloadPromises = images.map((src) => {
      if (!src || typeof src !== 'string') return Promise.resolve();
      
      return new Promise<void>((resolve) => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        link.onload = () => resolve();
        link.onerror = () => resolve();
        document.head.appendChild(link);

        const img = new Image();
        img.src = src;
        img.decode().then(() => resolve()).catch(() => resolve());
      });
    });

    Promise.all(preloadPromises);
  }, [images]);

  return null;
}
