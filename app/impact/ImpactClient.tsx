"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, Minus } from "lucide-react";

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const duration = 1800;
            const startTime = performance.now();
            const tick = (now: number) => {
              const p = Math.min((now - startTime) / duration, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              setVal(Math.round(end * eased));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end]);

  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

function FlipCircle({ front, back }: { front: string; back: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className="aspect-square focus:outline-none"
      style={{ perspective: "800px" }}
      aria-label={`Flip ${front}`}
    >
      <div
        className="relative w-full h-full transition-transform duration-500"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "none",
        }}
      >
        <div
          className="absolute inset-0 rounded-full flex items-center justify-center text-white text-xs md:text-sm font-serif p-2 text-center"
          style={{ background: "color-mix(in oklch, var(--muted-foreground) 40%, transparent)", backfaceVisibility: "hidden" }}
        >
          {front}
        </div>
        <div
          className="absolute inset-0 rounded-full flex items-center justify-center text-white text-xs md:text-sm font-serif p-3 text-center"
          style={{ background: "var(--brand)", backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          {back}
        </div>
      </div>
    </button>
  );
}

const stats = [
  { value: 10000, suffix: "+", label: "people reached through our communications and programs" },
  { value: 11, suffix: "", label: "cities toured during the 2019 Jai Jagat world tour" },
  { value: 17, suffix: "", label: "children carried that message across two continents" },
];

const stories = [
  { label: "Student Example", body: "[Short profile of a student — a few sentences about their journey with Project Ahimsa.]" },
  { label: "Teacher Example", body: "[Short profile of a teacher — their background and impact on students.]" },
  { label: "Partner Example", body: "[Short profile of a partner organization — how they collaborate with us.]" },
];

const partners = [
  { name: "Partner 1", info: "About Partner 1" },
  { name: "Partner 2", info: "About Partner 2" },
  { name: "Partner 3", info: "About Partner 3" },
  { name: "Partner 4", info: "About Partner 4" },
  { name: "Partner 5", info: "About Partner 5" },
];

const press = [
  { label: "Press Article 1", url: "https://example.com/press-1" },
  { label: "Press Article 2", url: "https://example.com/press-2" },
  { label: "Press Article 3", url: "https://example.com/press-3" },
];

export function ImpactClient() {
  const [openStory, setOpenStory] = useState<string | null>(null);

  return (
    <>
      <h1
        className="text-center text-xl sm:text-2xl md:text-4xl font-bold tracking-wide mb-4 md:mb-6 uppercase font-serif"
        style={{ color: "var(--brand)" }}
      >
        The Work, in Numbers and in Lives
      </h1>
      <p className="text-center mb-12 md:mb-16 font-serif text-sm sm:text-base md:text-lg leading-snug max-w-3xl mx-auto px-2">
        Twenty-five years of programs have shaped thousands of young lives. Here&apos;s what that has looked like:
      </p>

      <div className="grid md:grid-cols-3 gap-8 mb-20 max-w-5xl mx-auto">
        {stats.map((s) => (
          <div
            key={s.label}
            className="relative text-white p-10 text-center flex flex-col items-center justify-center aspect-square hover:scale-[1.03] transition-transform duration-300"
            style={{
              background: "linear-gradient(135deg, var(--brand), color-mix(in oklch, var(--brand) 80%, transparent))",
              boxShadow: "0 10px 40px -10px color-mix(in oklch, var(--brand) 50%, transparent)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div className="text-5xl md:text-6xl font-bold font-serif mb-4 tracking-tight tabular-nums">
              <CountUp end={s.value} suffix={s.suffix} />
            </div>
            <div className="text-sm md:text-base leading-snug opacity-90">{s.label}</div>
          </div>
        ))}
      </div>

      <section className="mb-20">
        <h2
          className="text-xl md:text-2xl font-bold tracking-wide mb-10 uppercase font-serif"
          style={{ color: "var(--brand)" }}
        >
          Stories from the Field
        </h2>
        <div className="md:pl-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((item) => {
            const isOpen = openStory === item.label;
            return (
              <div key={item.label}>
                <button
                  type="button"
                  onClick={() => setOpenStory(isOpen ? null : item.label)}
                  className="w-full flex flex-col items-center gap-5 py-2 hover:opacity-90 transition-opacity"
                >
                  <div
                    className="w-28 h-28 md:w-32 md:h-32 rounded-full flex items-center justify-center"
                    style={{ background: "var(--muted)" }}
                  >
                    <svg viewBox="0 0 24 24" className="w-16 h-16" style={{ color: "color-mix(in oklch, var(--muted-foreground) 60%, transparent)" }} fill="currentColor">
                      <circle cx="12" cy="9" r="4" />
                      <path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
                    </svg>
                  </div>
                  <span className="font-serif text-base md:text-lg inline-flex items-center gap-2">
                    {item.label}
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="font-serif text-sm md:text-base italic px-2 text-center mt-2" style={{ color: "color-mix(in oklch, var(--foreground) 80%, transparent)" }}>
                    {item.body}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="mb-20">
        <h2
          className="text-xl md:text-2xl font-bold tracking-wide mb-10 uppercase font-serif"
          style={{ color: "var(--brand)" }}
        >
          Our Partners
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 sm:gap-6 md:pl-12 max-w-3xl">
          {partners.map((p) => (
            <FlipCircle key={p.name} front={p.name} back={p.info} />
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2
          className="text-xl md:text-2xl font-bold tracking-wide mb-10 uppercase font-serif"
          style={{ color: "var(--brand)" }}
        >
          Press Recognition
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8 md:pl-12">
          {press.map((p) => (
            <a
              key={p.label}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-[3/5] flex items-end justify-center p-3 text-white text-sm font-serif transition-colors hover:opacity-80"
              style={{ background: "color-mix(in oklch, var(--muted-foreground) 40%, transparent)" }}
            >
              {p.label}
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
