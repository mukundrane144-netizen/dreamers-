export function preloadImage(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

export async function preloadPageImages(images: string[]): Promise<void> {
  for (const src of images) {
    try {
      await preloadImage(src);
    } catch (error) {
      console.warn(`Image preload error: ${src}`, error);
    }
  }
}
