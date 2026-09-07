"use client";

import DriftWall from "@/components/DriftWall";
import { FieldGrain } from "@/components/FieldGrain";
import { Mark } from "@/components/Mark";
import { brandLogos } from "@/content/brands";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import "./BrandWall.css";

const items = brandLogos.map((logo) => ({
  image: logo.image,
  title: "Client mark",
}));

export function BrandWall() {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <section
      id="brands"
      className="relative isolate bg-void px-5 py-24 md:px-10"
    >
      <FieldGrain kind="dots" />
      <h2 className="max-w-none font-display text-4xl leading-[1.1] md:leading-[0.94] md:text-7xl animate-color-sweep whitespace-normal md:whitespace-nowrap">
        Brands we've worked with
      </h2>

      <div className="relative mt-12 h-[min(80vh,600px)] md:h-[min(78vh,720px)] overflow-hidden rounded-[var(--radius)] border border-white/10">
        <DriftWall
          items={items}
          columns={isMobile ? 4 : 6}
          tileWidth={isMobile ? 120 : 220}
          tileHeight={isMobile ? 100 : 148}
          gap={isMobile ? 12 : 16}
          radius={16}
          grayscale
          contain
          overlayColor="#540b05"
          dim={0.35}
          speed={28}
        />
      </div>
    </section>
  );
}
