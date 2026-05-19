import { Navbar } from "@/components/Navbar";
import { ImpactClient } from "./ImpactClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impact — Project Ahimsa",
  description: "Twenty-five years of Project Ahimsa programs — the work, in numbers and in lives.",
};

export default function ImpactPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section data-hero className="relative w-full h-svh overflow-hidden">
        <Navbar />
        <img
          src="/assets/impact-hero-FiIriP6P.png"
          alt="Project Ahimsa community gathering"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <h1
          className="absolute inset-x-0 bottom-10 md:bottom-16 text-center text-white font-serif font-bold tracking-wide text-5xl md:text-7xl lg:text-8xl z-10"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
        >
          IMPACT
        </h1>
      </section>
      <div className="pt-12 md:pt-20 pb-16 md:pb-24 px-5 md:px-12 max-w-7xl mx-auto">
        <ImpactClient />
      </div>
    </main>
  );
}
