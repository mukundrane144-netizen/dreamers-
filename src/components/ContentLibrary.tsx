"use client";
import { useRef, useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";

interface ContentLibraryProps {
  brandShots?: string[];
}

function VideoPlayer({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setShouldLoad(true);
        }
      },
      { threshold: 0.1, rootMargin: "300px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    video.load();

    const handleCanPlay = () => {
      setIsLoaded(true);
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect && rect.top < window.innerHeight && rect.bottom > 0) {
        video.play().catch(() => {});
      }
    };

    video.addEventListener("canplay", handleCanPlay);
    return () => video.removeEventListener("canplay", handleCanPlay);
  }, [shouldLoad]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isLoaded) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(containerRef.current!);
    return () => observer.disconnect();
  }, [isLoaded]);

  const handleClick = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full relative">
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/5">
          {shouldLoad && (
            <div className="w-8 h-8 border-2 border-white/20 border-t-white/60 rounded-full animate-spin" />
          )}
        </div>
      )}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/5 text-white/40 text-sm">
          Video unavailable
        </div>
      )}
      <video
        ref={videoRef}
        src={shouldLoad ? src : undefined}
        className="w-full h-full object-cover cursor-pointer"
        muted
        loop
        playsInline
        preload="auto"
        onError={() => setHasError(true)}
        onClick={handleClick}
        style={{ opacity: isLoaded ? 1 : 0 }}
      />
    </div>
  );
}

function LazyImage({ src, alt }: { src: string; alt: string }) {
  const imgRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const container = imgRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={imgRef} className="w-full h-full relative">
      {shouldLoad ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover"
          quality={85}
        />
      ) : (
        <div className="absolute inset-0 bg-white/5" />
      )}
    </div>
  );
}

export function ContentLibrary({ brandShots = [] }: ContentLibraryProps) {
  const gridItems = useMemo(() => {
    return brandShots.map((src, idx) => {
      const isVideo = src.match(/\.(mp4|mov|webm)$/i);
      const isIframe =
        src.includes("youtube.com") || src.includes("instagram.com");

      let spanClass = "col-span-1 row-span-1";
      let aspectClass = "aspect-square";

      if (idx % 7 === 0) {
        spanClass = "col-span-1 md:col-span-2 row-span-1 md:row-span-2";
        aspectClass = "aspect-square";
      } else if (idx % 5 === 0) {
        spanClass = "col-span-1 md:col-span-2 row-span-1";
        aspectClass = "aspect-video";
      } else if (idx % 3 === 0) {
        spanClass = "col-span-1 row-span-1 md:row-span-2";
        aspectClass = "aspect-[9/16]";
      }

      return { src, isVideo, isIframe, spanClass, aspectClass };
    });
  }, [brandShots]);

  return (
    <section id="work" className="bg-void px-5 py-28 md:px-10">
      <div className="mx-auto max-w-7xl flex flex-col items-center">
        <h2 className="font-display text-5xl md:text-7xl mb-12 text-center">
          Our Work
        </h2>

        {gridItems.length > 0 ? (
          <div className="w-full grid grid-cols-2 md:grid-cols-4 auto-rows-max gap-4 md:gap-6 mt-8">
            {gridItems.map((item, i) => (
              <div
                key={i}
                className={`group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 ${item.spanClass} ${item.aspectClass}`}
              >
                {item.isIframe ? (
                  <iframe
                    src={item.src}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : item.isVideo ? (
                  <VideoPlayer src={item.src} />
                ) : (
                  <LazyImage src={item.src} alt="Brand Shot" />
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-white/50">
            No brand shots found in public folder.
          </p>
        )}
      </div>
    </section>
  );
}
