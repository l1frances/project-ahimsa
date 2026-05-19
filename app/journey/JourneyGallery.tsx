"use client";

import { useState } from "react";

type Img = { src: string; alt: string };

export function JourneyGallery({ top, bottom }: { top: Img[]; bottom: Img[] }) {
  const [selected, setSelected] = useState<Img | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
        {top.map((img, i) => (
          <button
            key={`top-${i}`}
            type="button"
            onClick={() => setSelected(img)}
            className="aspect-[4/3] overflow-hidden text-left"
            aria-label={`Open ${img.alt}`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]" />
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        {bottom.map((img, i) => (
          <button
            key={`bot-${i}`}
            type="button"
            onClick={() => setSelected(img)}
            className="aspect-[16/10] overflow-hidden text-left"
            aria-label={`Open ${img.alt}`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]" />
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 md:p-8"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute right-4 top-4 md:right-6 md:top-6 text-3xl leading-none text-white"
            aria-label="Close image"
          >
            ×
          </button>
          <img
            src={selected.src}
            alt={selected.alt}
            className="max-h-[88vh] w-auto max-w-full object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
