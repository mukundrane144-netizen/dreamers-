"use client";

import { useEffect } from "react";
import { work } from "@/content/work";

export function CaseStudiesPreloader() {
  useEffect(() => {
    const imagesToPreload = work
      .map((item) => item.visuals[0])
      .filter(
        (img): img is string => img !== undefined && typeof img === "string",
      );

    Promise.all(
      imagesToPreload.map((src) => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = src;
        });
      }),
    );
  }, []);

  return null;
}
