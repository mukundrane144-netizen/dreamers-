'use client';

import { useEffect } from 'react';

interface WorkPagePreloaderProps {
  images: string[];
}

export function WorkPagePreloader({ images }: WorkPagePreloaderProps) {
  useEffect(() => {
    images.forEach((src) => {
      if (!src || typeof src !== 'string') return;
      
      const img = new Image();
      img.src = src;
    });
  }, [images]);

  return null;
}
