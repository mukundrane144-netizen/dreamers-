"use client";

import { useEffect } from "react";

interface ContentLibraryPreloaderProps {
  images: string[];
}

export function ContentLibraryPreloader({
  images,
}: ContentLibraryPreloaderProps) {
  useEffect(() => {
    const imageFiles = images
      .filter(
        (src) => !src.includes("youtube.com") && !src.includes("instagram.com"),
      )
      .slice(0, 12);

    Promise.all(
      imageFiles.map((src) => {
        const isVideo =
          src.includes(".mp4") || src.includes(".mov") || src.includes(".webm");

        if (isVideo) {
          return Promise.resolve();
        }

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
