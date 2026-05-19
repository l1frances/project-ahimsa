"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

const founders = [
  {
    key: "nihal",
    name: "NIHAL MEHTA",
    photo: "/assets/nihal-mehta-NJGPPce6.png",
    bio: [
      "Nihal Mehta is a serial entrepreneur, investor, and venture capitalist best known as the co-founder of Eniac Ventures, a prominent seed-stage VC firm based in New York.",
      "Before becoming an investor, he founded multiple startups including LocalResponse, a mobile advertising and social media targeting company. Mehta is recognized for backing early-stage technology companies and for his experience navigating both startup failures and successes.",
      "He graduated from the University of Pennsylvania with degrees in Philosophy and Computer Science.",
    ],
  },
  {
    key: "tejas",
    name: "TEJAS PATEL",
    photo: "/assets/tejas-patel-oKG_VpL-.png",
    bio: ["Co-founder of Project Ahimsa."],
  },
  {
    key: "vijay",
    name: "VIJAY CHATTHA",
    photo: "/assets/vijay-chattha-BAwNr5Uh.png",
    bio: [
      "Vijay Chattha is the Founder and CEO of VSC, a strategic content and communications firm based in San Francisco and Brooklyn.",
      "Vijay has pioneered an aggressive and creative approach to brand building as an investor and marketing partner, with a 17-year track record establishing dominant technology brands across AI, automation, consumer platforms, fintech, enterprise software, health tech, mobile, and venture capital.",
      "The firm has represented 3 IPOs, 7 unicorns, and 46 startups that have exited, in addition to 800+ brands, such as Softbank, Sony, Admob, Sequoia, Mammoth Diagnostics, Ada Health, Mopub, Tile, Molekule, Fastly, Osmo, Honeybook, PAX Labs and more.",
    ],
  },
];

export function FoundersSection() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
      {founders.map((f) => {
        const isOpen = open === f.key;
        return (
          <div key={f.key} className="w-full max-w-sm mx-auto">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : f.key)}
              className="w-full flex flex-col items-center gap-4 py-2 hover:opacity-90 transition-opacity"
            >
              <img
                src={f.photo}
                alt={f.name}
                className="w-40 h-40 rounded-full object-cover shrink-0 aspect-square"
              />
              <span className="inline-flex items-center gap-3">
                <span className="font-serif tracking-[0.15em] text-base">{f.name}</span>
                {isOpen
                  ? <X className="h-4 w-4 shrink-0" />
                  : <Plus className="h-4 w-4 shrink-0" />
                }
              </span>
            </button>

            {isOpen && (
              <div className="text-center text-[15px] leading-relaxed font-serif px-2 space-y-3 mt-2" style={{ color: "var(--foreground)", opacity: 0.8 }}>
                {f.bio.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
