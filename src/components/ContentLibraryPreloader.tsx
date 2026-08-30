'use client';

import { useEffect } from 'react';

interface ContentLibraryPreloaderProps {
  images: string[];
}

export function ContentLibraryPreloader({ images }: ContentLibraryPreloaderProps) {
  useEffect(() => {
    const imageFiles = images
      .filter((src) => !src.includes('youtube.com') && !src.includes('instagram.com'))
      .slice(0, 12);

    imageFiles.forEach((src) => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = src.includes('.mp4') || src.includes('.mov') || src.includes('.webm') ? 'video' : 'image';
      link.href = src;
      document.head.appendChild(link);

      if (!src.includes('.mp4') && !src.includes('.mov') && !src.includes('.webm')) {
        const img = new Image();
        img.src = src;
      }
    });
  }, [images]);

  return null;
}
