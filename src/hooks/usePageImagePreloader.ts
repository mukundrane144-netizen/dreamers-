"use client";

import { useEffect, useState } from "react";

interface PreloadState {
  loading: boolean;
}

let homePageImages: string[] = [];
let preloadInitialized = false;

const pageImageLists: Record<string, string[]> = {
  about: ["/about-images/img1.jpg", "/about-images/img2.jpg"],
  services: ["/services-images/img1.jpg", "/services-images/img2.jpg"],
  work: ["/work-images/img1.jpg", "/work-images/img2.jpg"],
  "case-studies": [
    "/case-studies-images/img1.jpg",
    "/case-studies-images/img2.jpg",
  ],
  "content-library": [
    "/content-library-images/img1.jpg",
    "/content-library-images/img2.jpg",
  ],
  contact: ["/contact-images/img1.jpg", "/contact-images/img2.jpg"],
};

export function setHomePageImages(images: string[]) {
  homePageImages = images;
}

export function registerPageImages(page: string, images: string[]) {
  pageImageLists[page] = images;
}

function preloadImagePassively(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

function waitForDOMImages(): Promise<void> {
  return new Promise((resolve) => {
    const checkImages = () => {
      const imgElements = document.querySelectorAll("img");

      if (imgElements.length === 0) {
        setTimeout(checkImages, 100);
        return;
      }

      let loadedCount = 0;
      let totalCount = imgElements.length;

      if (totalCount === 0) {
        resolve();
        return;
      }

      const checkAllLoaded = () => {
        if (loadedCount === totalCount) {
          resolve();
        }
      };

      imgElements.forEach((img) => {
        if (img.complete) {
          loadedCount++;
        } else {
          img.addEventListener("load", () => {
            loadedCount++;
            checkAllLoaded();
          });
          img.addEventListener("error", () => {
            loadedCount++;
            checkAllLoaded();
          });
        }
      });

      checkAllLoaded();
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", checkImages);
    } else {
      checkImages();
    }
  });
}

export function useHomePageImagePreloader() {
  const [state, setState] = useState<PreloadState>({
    loading: true,
  });

  useEffect(() => {
    if (preloadInitialized) {
      setState({ loading: false });
      return;
    }

    preloadInitialized = true;

    const preloadImages = async () => {
      if (homePageImages.length === 0) {
        console.log("[Preloader] No images to preload");
        await new Promise((resolve) => setTimeout(resolve, 500));
        setState({ loading: false });
        preloadOtherPagesPassively();
        return;
      }

      console.log(
        `[Preloader] Starting to preload ${homePageImages.length} images`,
      );
      const startTime = Date.now();

      try {
        const results = await Promise.all(
          homePageImages.map((src, index) => {
            if (!src || typeof src !== "string") return Promise.resolve();

            return new Promise<void>((resolve) => {
              const img = new Image();
              img.onload = () => {
                console.log(
                  `[Preloader] Loaded ${index + 1}/${homePageImages.length}: ${src}`,
                );
                resolve();
              };
              img.onerror = () => {
                console.warn(`[Preloader] Failed to load: ${src}`);
                resolve();
              };
              img.src = src;
            });
          }),
        );

        const duration = Date.now() - startTime;
        console.log(`[Preloader] All images loaded in ${duration}ms`);

        await new Promise((resolve) => setTimeout(resolve, 300));
      } catch (error) {
        console.warn("Image preload error:", error);
      }

      setState({ loading: false });
      preloadOtherPagesPassively();
    };

    preloadImages();
  }, []);

  return state;
}

function preloadOtherPagesPassively() {
  const allOtherImages = Object.values(pageImageLists).flat();

  if (allOtherImages.length === 0) return;

  const preloadWithIdleCallback = async () => {
    if ("requestIdleCallback" in window) {
      for (const src of allOtherImages) {
        if (!src || typeof src !== "string") continue;
        requestIdleCallback(
          () => {
            preloadImagePassively(src).catch(() => {
              console.warn(`Failed to passively preload: ${src}`);
            });
          },
          { timeout: 5000 },
        );
      }
    } else {
      for (const src of allOtherImages) {
        if (!src || typeof src !== "string") continue;
        setTimeout(() => {
          preloadImagePassively(src).catch(() => {
            console.warn(`Failed to passively preload: ${src}`);
          });
        }, Math.random() * 2000);
      }
    }
  };

  preloadWithIdleCallback();
}
