import { Navbar } from "@/components/Navbar";
import { ProgramsAccordion } from "./ProgramsAccordion";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programs — Project Ahimsa",
  description: "Project Ahimsa programs: music education, athletic & environmental education, and the Jai Jagat Journey.",
};

export default function ProgramsPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section data-hero className="relative w-full h-svh overflow-hidden">
        <Navbar />
        <img
          src="/assets/programs-hero-DrJ8CfqS.png"
          alt="Children practicing together in a classroom"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <h1
          className="absolute inset-x-0 bottom-10 md:bottom-16 text-center text-white font-serif font-bold tracking-wide text-5xl md:text-7xl lg:text-8xl z-10"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
        >
          PROGRAMS
        </h1>
      </section>

      <div className="pt-12 md:pt-20 pb-16 md:pb-24 px-5 md:px-12 max-w-4xl mx-auto">
        <h1
          className="text-2xl md:text-4xl font-bold tracking-wide mb-6 md:mb-8 uppercase font-serif"
          style={{ color: "var(--brand)" }}
        >
          The Work, in Detail
        </h1>
        <div className="md:pl-24 mb-8 md:mb-10 font-serif text-base md:text-lg leading-snug space-y-3">
          <p>
            Project Ahimsa runs three areas of programming, each serving a distinct purpose under one shared philosophy: young people in underserved communities deserve sustained, high-quality educational opportunities.
          </p>
        </div>
        <div className="md:pl-24">
          <ProgramsAccordion />
        </div>
      </div>
    </main>
  );
}
