"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ContentLibraryProps {
  brandShots?: string[];
}

export function ContentLibrary({ brandShots = [] }: ContentLibraryProps) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".bento-item").forEach((el) => {
        gsap.from(el, {
          y: 80,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
          },
        });
      });
    },
    { scope: container },
  );

  const gridItems = brandShots.map((src, idx) => {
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

  return (
    <section
      id="content-library"
      className="bg-void px-5 py-28 md:px-10"
      ref={container}
    >
      <div className="mx-auto max-w-7xl flex flex-col items-center">
        <h2 className="font-display text-5xl md:text-7xl mb-12 text-center">
          Our Work
        </h2>

        {gridItems.length > 0 ? (
          <div className="w-full grid grid-cols-2 md:grid-cols-4 auto-rows-max gap-4 md:gap-6 mt-8 md:grid-auto-flow-dense">
            {gridItems.map((item, i) => (
              <div
                key={`${item.src}:${i}`}
                className={`group bento-item relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 ${item.spanClass} ${item.aspectClass}`}
              >
                {item.isIframe ? (
                  <iframe
                    src={item.src}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : item.isVideo ? (
                  <video
                    src={item.src}
                    className="w-full h-full object-cover"
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    autoPlay
                  />
                ) : (
                  <Image
                    src={item.src}
                    alt="Brand Shot"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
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
