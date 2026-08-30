"use client";

import { journeys } from "@/content/site";
import { Mark } from "@/components/Mark";

export function SplitDeck() {
  return (
    <section id="journey" className="w-full px-5 py-24 md:px-10" style={{ backgroundColor: '#0D0D11' }}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="font-display text-4xl leading-[1.1] md:text-6xl" style={{ color: '#F7F2E6' }}>
            Where are you on the map?
          </h2>
          <p className="mt-4 text-sm uppercase tracking-widest font-mono" style={{ color: 'rgba(247, 242, 230, 0.6)' }}>
            Choose your journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {journeys.map((item, i) => (
            <div
              key={item.id}
              className="relative flex flex-col p-8 md:p-10 rounded-3xl transition-colors duration-300 group overflow-hidden"
              style={{
                backgroundColor: 'rgba(247, 242, 230, 0.05)',
                borderColor: 'rgba(247, 242, 230, 0.1)',
              }}
            >
              <div className="absolute -top-4 -right-2 p-8 opacity-5 font-display text-[120px] leading-none transition-transform duration-500 group-hover:scale-110 group-hover:opacity-10" style={{ color: '#F7F2E6' }}>
                {i + 1}
              </div>
              <span className="font-mono text-xs uppercase tracking-widest mb-4 block" style={{ color: '#0D0D11' }}>
                {item.kicker}
              </span>
              <h3 className="text-3xl md:text-4xl font-display mb-6" style={{ color: '#F7F2E6' }}>
                {item.title}
              </h3>
              <p className="leading-relaxed text-sm md:text-base mt-auto" style={{ color: 'rgba(247, 242, 230, 0.7)' }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
