import { Navbar } from "@/components/Navbar";
import { JourneyGallery } from "./JourneyGallery";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Jai Jagat Journey — Project Ahimsa",
  description: "The Jai Jagat Journey — an experiment to touch the lives of underprivileged children through music, dance, and love.",
};

const journeyTop = [
  { src: "/assets/journey-1-o8OQ_XTs.png", alt: "Jai Jagat group in red shirts at Ventura Center" },
  { src: "/assets/journey-2-BNmG_eWP.png", alt: "Jai Jagat One Earth Family stage performance" },
  { src: "/assets/journey-3-D3vFApPf.png", alt: "Group arriving at the airport with luggage" },
];

const journeyBottom = [
  { src: "/assets/journey-4-Ddis9qFj.png", alt: "Performers holding hands in a circle on stage" },
  { src: "/assets/journey-5-DhM0OBhU.png", alt: "Joyful selfie moment on the journey" },
  { src: "/assets/journey-6-C-Vo77dY.png", alt: "Group photos in London" },
  { src: "/assets/journey-7-B48tAIgR.png", alt: "Boy dancing in the park with bucket drummer" },
  { src: "/assets/journey-8-DVRakAdx.png", alt: "Children smiling on the airplane" },
  { src: "/assets/journey-9-B7DoeUyR.png", alt: "Group at the airport with backpacks" },
  { src: "/assets/journey-10-_fEnJJ72.png", alt: "Boys drumming on buckets in the park" },
  { src: "/assets/journey-11-CDuhWj8m.png", alt: "Stage performance with dancers in pink" },
  { src: "/assets/journey-12-PX-WfMkT.png", alt: "Energetic group dance on stage" },
  { src: "/assets/journey-13-CWlWHc8s.png", alt: "Folk dance performance with colorful costumes" },
  { src: "/assets/journey-14-BBooWfXa.png", alt: "Newspaper feature: Towards Oneness" },
  { src: "/assets/journey-15-B2eNAgg4.png", alt: "Classical Indian dance on stage" },
  { src: "/assets/journey-16-ChEbrkrD.png", alt: "Backstage moment with a young performer" },
  { src: "/assets/journey-17-B1YdZmoD.png", alt: "Sepia group portrait of the cast" },
  { src: "/assets/journey-18-dyd6bfoH.png", alt: "Sepia dance performance with children leaping" },
  { src: "/assets/journey-19-dIGAYN_k.png", alt: "Sepia stage formation with performers leaning forward" },
  { src: "/assets/journey-20-Rkgui39H.png", alt: "Children practicing meditation in a library room" },
  { src: "/assets/journey-21-Cd-du_xl.png", alt: "Music lesson with tabla and children gathered around" },
  { src: "/assets/journey-22-BQ1XY1MQ.png", alt: "Playful group portrait outdoors with children and mentors" },
  { src: "/assets/journey-23-CKloY7sK.png", alt: "Group photo outside Mother Teresa Ashram" },
  { src: "/assets/journey-24-DeXZzTI0.png", alt: "Stage performance with globe prop and children holding hands" },
  { src: "/assets/journey-25-DKCdhNqN.png", alt: "Sepia stage scene with dynamic movement" },
  { src: "/assets/journey-26-CYVw0uTq.png", alt: "Sepia dance with metal pots balanced on heads" },
  { src: "/assets/journey-27-C0NasNif.png", alt: "Smiling child in prayer pose during performance" },
];

export default function JourneyPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="relative w-full bg-white">
        <Navbar hasHero={false} />
        <div className="h-28 md:h-32" />
      </section>

      <section className="pt-12 md:pt-16 px-6 md:px-12 max-w-5xl mx-auto">
        <div className="relative w-full overflow-hidden rounded-xl shadow-2xl bg-black" style={{ paddingTop: "56.25%" }}>
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/ixA10eQMGcs?start=2&enablejsapi=1"
            title="Jai Jagat World Tour 2019 — Official Trailer"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 md:px-12 max-w-4xl mx-auto text-center">
        <h2 className="text-xl md:text-2xl font-medium tracking-[0.15em] mb-10" style={{ color: "var(--brand)" }}>
          THE JAI JAGAT JOURNEY
        </h2>
        <div className="space-y-6 text-base md:text-lg leading-relaxed" style={{ color: "var(--brand)" }}>
          <p>
            The Jai Jagat Journey is an experiment to touch the lives and spirit of 17 underprivileged children from India, through the mediums of dance, music, performance and most importantly, love. Through this journey we hope to spread seeds of goodness and compassion throughout the world.
          </p>
          <p>
            17 Children from underprivileged communities of Ahmedabad, Gujarat come to the USA and UK to share an inspiring story, show and message about how our Planet rediscovered the most important thing humanity has ever known: Love.
            <br />
            Project Ahimsa is a proud sponsor of this truly unique tour.
          </p>
        </div>
      </section>

      <section className="pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <h2 className="text-xl md:text-2xl font-medium tracking-[0.15em] text-center mb-10" style={{ color: "var(--brand)" }}>
          PHOTOS FROM THE JOURNEY
        </h2>
        <JourneyGallery top={journeyTop} bottom={journeyBottom} />
      </section>
    </main>
  );
}
