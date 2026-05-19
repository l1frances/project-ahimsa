"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

const items = [
  {
    value: "music",
    title: "Music Education",
    paragraphs: [
      "Instrument training is not a hobby. It is a discipline that builds focus, patience, collaboration, and self-expression. These skills carry into every area of a young person's life.",
      "We deliver programs through partner organizations that already have relationships with the students we serve. We provide the curriculum, the instruments, and the teachers: professional musicians who bring technical expertise and genuine personal investment in their students.",
      "Lessons move from foundational technique through ensemble performance. The goal is not to produce professional musicians. It is to give every student the experience of mastering something difficult, and the confidence that follows.",
      "Our programming draws on Indian classical and folk forms, including tabla and dhol, alongside broader musical styles.",
    ],
  },
  {
    value: "athletic",
    title: "Athletic and Environmental Education",
    paragraphs: [
      "A young person's wellbeing is not compartmentalized. Physical health, environmental awareness, and creative expression are connected, and programs that address only one leave the others unserved.",
      "Our athletic programming uses sport to build teamwork, discipline, and physical confidence. Our environmental education work develops a sense of responsibility toward the natural world and the communities students live in.",
      "Both programs run through the same partner network as our music work.",
    ],
  },
  {
    value: "jaijagat",
    title: "The Jai Jagat Journey",
    paragraphs: [
      "In 2019, seventeen children from underprivileged communities in Ahmedabad, Gujarat traveled across two continents to share a message about love, compassion, and the possibility of a better world.",
      "Their tour spanned eleven cities across the United States and United Kingdom. Jai Jagat means \"Victory to the World\" in Sanskrit. Everywhere they performed, they changed rooms.",
      "Project Ahimsa was a proud sponsor of the journey. What it produced in the children who took it, and in every audience that received them, is the clearest evidence of what this work makes possible.",
    ],
  },
];

export function ProgramsAccordion() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="space-y-1">
      {items.map((item) => {
        const isOpen = open === item.value;
        return (
          <div key={item.value} className="group" style={{ background: "var(--brand)" }}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : item.value)}
              className="w-full flex items-center px-5 py-3 text-white font-serif text-lg text-left hover:opacity-90 transition-opacity"
            >
              <span className="flex-1">{item.title}</span>
              {isOpen
                ? <X className="h-5 w-5 shrink-0 text-white" />
                : <Plus className="h-5 w-5 shrink-0 text-white" />
              }
            </button>
            {isOpen && (
              <div
                className="bg-white px-5 py-4 font-serif text-base leading-snug space-y-3"
                style={{ color: "oklch(0.55 0.13 240 / 0.9)" }}
              >
                {item.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
