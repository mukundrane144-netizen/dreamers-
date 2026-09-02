"use client";

import { useEffect } from "react";

interface WorkPagePreloaderProps {
  images: string[];
}

export function WorkPagePreloader({ images }: WorkPagePreloaderProps) {
  useEffect(() => {
    const firstTwo = images
      .slice(0, 2)
      .filter(
        (img): img is string => img !== undefined && typeof img === "string",
      );

    Promise.all(
      firstTwo.map((src) => {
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
