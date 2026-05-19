"use client";

import { useEffect, useRef, useState } from "react";

type Slide = { type: "image"; src: string; duration: number };

const slides: Slide[] = [
  { type: "image", src: "/assets/hero-slide-1-DIkvA-9z.jpeg", duration: 5000 },
  { type: "image", src: "/assets/hero-slide-2-CZ7XD1Mz.jpeg", duration: 5000 },
  { type: "image", src: "/assets/hero-slide-3-BubuXjcf.jpeg", duration: 5000 },
  { type: "image", src: "/assets/hero-slide-4-BqQm_OKK.jpeg", duration: 5000 },
];

export function HeroCarousel({ children }: { children?: React.ReactNode }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setTimeout(
      () => setI((p) => (p + 1) % slides.length),
      slides[i].duration
    );
    return () => clearTimeout(t);
  }, [i]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === i ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={s.src}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-black/25" />

      {children ?? (
        <div className="absolute bottom-20 left-0 right-0 z-10 px-6 text-center">
          <h1
            className="text-white font-serif font-bold tracking-wide text-2xl sm:text-2xl md:text-4xl lg:text-5xl mb-4"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
          >
            Music as a Force for Peace
          </h1>
          <p
            className="text-white tracking-wide text-sm sm:text-base md:text-xl lg:text-2xl font-serif font-bold"
            style={{ textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}
          >
            Our global effort to empower youth through music for over 25 years
          </p>
        </div>
      )}

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all ${
              idx === i ? "w-8 bg-white" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
