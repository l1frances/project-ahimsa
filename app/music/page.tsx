import { Navbar } from "@/components/Navbar";
import { MusicPlayer } from "./MusicPlayer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Music — Project Ahimsa",
  description: "Global Lingo — music from Project Ahimsa.",
};

export default function MusicPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section data-hero className="relative w-full h-svh overflow-hidden">
        <Navbar />
        <img
          src="/assets/music-hero-CoKyKZwQ.jpg"
          alt="Children learning tabla with Project Ahimsa"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <h1
          className="absolute inset-x-0 bottom-10 md:bottom-16 text-center text-white font-serif font-bold tracking-wide text-5xl md:text-7xl lg:text-8xl z-10"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
        >
          MUSIC
        </h1>
      </section>

      <section className="py-16 md:py-24 px-5 md:px-12 max-w-5xl mx-auto">
        <h1
          className="text-2xl md:text-4xl font-bold tracking-wide mb-10 uppercase font-serif text-center"
          style={{ color: "var(--brand)" }}
        >
          Music
        </h1>
        <MusicPlayer />
      </section>
    </main>
  );
}
