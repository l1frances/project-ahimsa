import { Navbar } from "@/components/Navbar";
import { FoundersSection } from "./FoundersSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Project Ahimsa",
  description: "Learn about Project Ahimsa: our story, mission, name, approach, founders and team.",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10 md:mb-16">
      <h2
        className="text-xl md:text-3xl font-bold tracking-wide mb-4 md:mb-6 uppercase font-serif"
        style={{ color: "var(--brand)" }}
      >
        {title}
      </h2>
      <div className="md:pl-24 space-y-2 text-base md:text-lg leading-snug font-serif">
        {children}
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section data-hero className="relative w-full h-svh overflow-hidden">
        <Navbar />
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/assets/about-hero-Dlraiqea.jpeg"
            alt="Project Ahimsa youth"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/25" />
          <h1
            className="absolute inset-x-0 bottom-10 md:bottom-16 text-center text-white font-serif font-bold tracking-wide text-5xl md:text-7xl lg:text-8xl z-10"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
          >
            ABOUT
          </h1>
        </div>
      </section>

      <div className="pt-12 md:pt-20 pb-16 md:pb-24 px-5 md:px-12 max-w-4xl mx-auto">
        <p className="text-center text-lg md:text-2xl font-serif italic mb-12 md:mb-20" style={{ color: "var(--foreground)", opacity: 0.8 }}>
          How It Started. What We Stand For. Who We Are.
        </p>

        <Section title="Founded on a Conviction">
          <p>
            In 2001, Tejas Patel, Vijay Chattha, and Nihal Mehta asked a question most people considered naive: could music dissolve the boundaries that divide communities and fuel violence?
          </p>
          <p>They decided to find out.</p>
          <p>
            What they built was not a concert series. It was an organization grounded in a specific theory of change: give young people in violence-affected communities sustained access to music education and mentorship, and something structural shifts. The creative outlet becomes an identity. The identity becomes a future.
          </p>
          <p>
            Two decades later, that organization has grown into a global network of teachers, students, artists, partner organizations, and donors. The question is no longer whether music works. It is how far it can reach.
          </p>
        </Section>

        <Section title="Our Name">
          <p>
            Ahimsa is a Sanskrit word meaning non-violence, rooted in Hindu, Buddhist, and Jain philosophy. It was the foundation of Gandhi's movement. It means not just the absence of harm, but the active practice of compassion.
          </p>
          <p>
            The word Project is equally deliberate. Ahimsa is not a status you achieve. It is a discipline you maintain. It is ongoing, requiring work, persistence, and collaboration. It is never simply done.
          </p>
          <p>
            Naming ourselves Project Ahimsa was a commitment to approach peace as a daily practice, not a destination.
          </p>
        </Section>

        <Section title="Our Approach">
          <p>
            We do not arrive in communities with a fixed program and a timeline. We arrive with resources, relationships, and a willingness to listen.
          </p>
          <p>
            Every partner organization we work with has its own history and its own definition of what support looks like. Our role is to adapt, not impose, working alongside people who already have the trust of the communities they serve.
          </p>
          <p>
            Our partnerships are long-term by design. We invest in sustained presence and patient relationship-building. It is less visible than a headline, and it is the only thing that works.
          </p>
        </Section>

        <h2
          className="text-2xl md:text-3xl font-bold tracking-wide mb-10 uppercase font-serif"
          style={{ color: "var(--brand)" }}
        >
          Founders
        </h2>

        <FoundersSection />
      </div>
    </main>
  );
}
