"use client";

import { useEffect } from "react";

interface WorkPagePreloaderProps {
  images: string[];
}

export function WorkPagePreloader({ images }: WorkPagePreloaderProps) {
  useEffect(() => {
    const validImages = images.filter(
      (img): img is string => img !== undefined && typeof img === "string",
    );

    Promise.all(
      validImages.map((src) => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = src;
        });
      }),
    );
  }, [images]);

  return null;
}
