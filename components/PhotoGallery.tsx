"use client";

import { useState } from "react";

const images = [
  { src: "/assets/gallery-1-CUUk9taP.png", alt: "Group of students and mentors on rooftop" },
  { src: "/assets/gallery-2-mtluIRLU.png", alt: "Aerial view of tabla drum circle" },
  { src: "/assets/gallery-3-B4k4LfzX.png", alt: "Dhol drummer performing on stage" },
  { src: "/assets/gallery-4-DwV6VxR5.png", alt: "Dhol drummer in golden traditional dress" },
  { src: "/assets/gallery-5-Cc3KYQxN.png", alt: "Tabla drumming workshop" },
  { src: "/assets/gallery-6-RqgYTnm1.png", alt: "Children's choir performance" },
  { src: "/assets/gallery-7-gy0UA7ws.png", alt: "Group portrait with students and mentors" },
  { src: "/assets/gallery-8-Jm_gXkTX.png", alt: "Mentors in front of decorated wall" },
  { src: "/assets/gallery-9-gy5z6vhA.png", alt: "Group of mentors outside" },
  { src: "/assets/gallery-10-BE-F_SkV.png", alt: "Young tabla player at Manav Sadhna" },
  { src: "/assets/gallery-11-D_F-mMuf.png", alt: "Boy playing tabla on stage" },
  { src: "/assets/gallery-14-CdvwlRHb.png", alt: "Singers performing at Manav Sadhna" },
  { src: "/assets/gallery-12-DHYa9KTX.png", alt: "Girls celebrating with raised hands" },
  { src: "/assets/gallery-13-8jgZH_Xx.png", alt: "Workshop participants laughing together" },
  { src: "/assets/gallery-15-B4UVRaG9.png", alt: "Colorful dance performance on stage" },
];

export function PhotoGallery() {
  const [selected, setSelected] = useState<(typeof images)[number] | null>(null);

  return (
    <section className="pt-4 md:pt-6 pb-20 md:pb-28 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2
          className="text-sm md:text-base font-semibold tracking-[0.25em] uppercase"
          style={{ color: "var(--brand)" }}
        >
          Photo Gallery
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-0">
        {images.map((img, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setSelected(img)}
            className="aspect-[4/3] overflow-hidden text-left"
            aria-label={`Open ${img.alt}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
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
    </section>
  );
}
