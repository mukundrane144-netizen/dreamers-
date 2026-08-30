'use client';

import { ImagePreloader } from './ImagePreloader';
import { setHomePageImages, registerPageImages, useHomePageImagePreloader as usePageImagePreloader } from '@/hooks/usePageImagePreloader';
import { work } from '@/content/work';
import { ReactNode, useEffect } from 'react';

interface HomePagePreloaderProps {
  images: string[];
  children: ReactNode;
}

export function HomePagePreloader({ images, children }: HomePagePreloaderProps) {
  useEffect(() => {
    setHomePageImages(images);

    work.forEach((item) => {
      const pageImages = [
        item.posterSrc,
        item.clientLogo,
        ...item.visuals,
      ].filter((img): img is string => img !== undefined && typeof img === 'string');

      if (pageImages.length > 0) {
        registerPageImages(item.slug, pageImages);
      }
    });
  }, [images]);

  const { loading } = usePageImagePreloader();

  if (loading) {
    return <ImagePreloader />;
  }

  return <>{children}</>;
}
