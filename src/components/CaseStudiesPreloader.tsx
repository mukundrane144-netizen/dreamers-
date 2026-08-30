'use client';

import { useEffect } from 'react';
import { work } from '@/content/work';

export function CaseStudiesPreloader() {
  useEffect(() => {
    const imagesToPreload = work
      .map((item) => item.visuals[0])
      .filter((img): img is string => img !== undefined && typeof img === 'string');

    imagesToPreload.forEach((src) => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      document.head.appendChild(link);

      const img = new Image();
      img.src = src;
    });
  }, []);

  return null;
}
