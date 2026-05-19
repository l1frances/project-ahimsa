"use client";

import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2, Share2, ListMusic, ChevronDown } from "lucide-react";

const tracks = [
  { n: 1, title: "Track 1", duration: "04:51", notes: "Notes about Track 1 — to be updated." },
  { n: 2, title: "Track 2", duration: "02:35", notes: "Notes about Track 2 — to be updated." },
  { n: 3, title: "Track 3", duration: "04:39", notes: "Notes about Track 3 — to be updated." },
  { n: 4, title: "Track 4", duration: "01:42", notes: "Notes about Track 4 — to be updated." },
  { n: 5, title: "Track 5", duration: "06:57", notes: "Notes about Track 5 — to be updated." },
  { n: 6, title: "Track 6", duration: "03:19", notes: "Notes about Track 6 — to be updated." },
  { n: 7, title: "Track 7", duration: "04:25", notes: "Notes about Track 7 — to be updated." },
  { n: 8, title: "Track 8", duration: "03:03", notes: "Notes about Track 8 — to be updated." },
  { n: 9, title: "Track 9", duration: "02:31", notes: "Notes about Track 9 — to be updated." },
  { n: 10, title: "Track 10", duration: "03:18", notes: "Notes about Track 10 — to be updated." },
  { n: 11, title: "Track 11", duration: "03:21", notes: "Notes about Track 11 — to be updated." },
  { n: 12, title: "Track 12", duration: "03:46", notes: "Notes about Track 12 — to be updated." },
  { n: 13, title: "Track 13", duration: "04:52", notes: "Notes about Track 13 — to be updated." },
  { n: 14, title: "Track 14", duration: "02:15", notes: "Notes about Track 14 — to be updated." },
  { n: 15, title: "Track 15", duration: "04:42", notes: "Notes about Track 15 — to be updated." },
  { n: 16, title: "Track 16", duration: "02:28", notes: "Notes about Track 16 — to be updated." },
  { n: 17, title: "Track 17", duration: "00:50", notes: "Notes about Track 17 — to be updated." },
];

export function MusicPlayer() {
  const [current, setCurrent] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const active = tracks.find((t) => t.n === current)!;

  return (
    <>
      <div className="flex items-start gap-6 mb-6">
        <div className="w-24 h-24 md:w-28 md:h-28 shrink-0 overflow-hidden rounded-sm" style={{ background: "var(--muted)" }}>
          <img src="/assets/global-lingo-cover-CjHkWvfO.png" alt="Global Lingo album cover" className="w-full h-full object-cover" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-4">
            <button
              onClick={() => setPlaying((p) => !p)}
              className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 hover:border-[var(--brand)] hover:text-[var(--brand)]"
              style={{ borderColor: "color-mix(in oklch, var(--foreground) 40%, transparent)" }}
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
            </button>

            <div className="flex-1 min-w-0 pt-1">
              <div className="text-sm" style={{ color: "var(--muted-foreground)" }}>Project Ahimsa</div>
              <div className="text-lg md:text-xl font-medium truncate">{active.title}</div>
              <div className="text-sm" style={{ color: "var(--muted-foreground)" }}>Music</div>
            </div>

            <div className="hidden md:flex items-center gap-2 shrink-0">
              <button className="p-2 transition-colors hover:text-[var(--brand)]" style={{ color: "var(--muted-foreground)" }} aria-label="Share">
                <Share2 size={18} />
              </button>
              <button className="px-4 py-2 border text-sm rounded hover:bg-[var(--brand)]/5 transition-colors" style={{ borderColor: "color-mix(in oklch, var(--brand) 40%, transparent)", color: "var(--brand)" }}>
                Album $15.00
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-4" style={{ color: "var(--muted-foreground)" }}>
            <button onClick={() => setCurrent((c) => Math.max(1, c - 1))} className="hover:text-[var(--brand)] transition-colors" aria-label="Previous">
              <SkipBack size={20} />
            </button>
            <button onClick={() => setCurrent((c) => Math.min(tracks.length, c + 1))} className="hover:text-[var(--brand)] transition-colors" aria-label="Next">
              <SkipForward size={20} />
            </button>
            <div className="flex-1 h-1.5 rounded-full relative" style={{ background: "var(--muted)" }}>
              <div className="absolute left-0 top-0 h-full w-2 rounded-full" style={{ background: "color-mix(in oklch, var(--foreground) 60%, transparent)" }} />
              <div className="absolute left-2 -top-1 w-3 h-3 rounded-full" style={{ background: "color-mix(in oklch, var(--foreground) 70%, transparent)" }} />
            </div>
            <span className="text-xs tabular-nums">00:00 / {active.duration}</span>
            <Volume2 size={18} />
            <ListMusic size={18} />
          </div>
        </div>
      </div>

      <ul className="border-t" style={{ borderColor: "color-mix(in oklch, var(--foreground) 10%, transparent)" }}>
        {tracks.map((t) => {
          const isOpen = open === t.n;
          const isActive = current === t.n;
          return (
            <li key={t.n} className="border-b" style={{ borderColor: "color-mix(in oklch, var(--foreground) 10%, transparent)" }}>
              <button
                onClick={() => { setCurrent(t.n); setOpen(isOpen ? null : t.n); }}
                className="w-full grid grid-cols-[2.5rem_1fr_auto_2rem] items-center gap-3 py-3 px-2 text-left transition-colors hover:bg-[var(--muted)]/50"
                style={isActive ? { color: "var(--brand)" } : {}}
              >
                <span className="text-sm tabular-nums" style={{ color: "var(--muted-foreground)" }}>{t.n}</span>
                <span className="text-sm md:text-base">{t.title}</span>
                <span className="text-sm tabular-nums" style={{ color: "var(--muted-foreground)" }}>{t.duration}</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                  style={{ color: "var(--muted-foreground)" }}
                />
              </button>
              {isOpen && (
                <div className="px-2 pb-4 pl-[3.25rem] text-sm font-serif italic" style={{ color: "color-mix(in oklch, var(--foreground) 80%, transparent)" }}>
                  {t.notes}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <p className="mt-10 text-center text-xs uppercase tracking-widest" style={{ color: "var(--muted-foreground)" }}>
        Will be updated given copyright permissions
      </p>
    </>
  );
}
