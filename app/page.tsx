import { Navbar } from "@/components/Navbar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { PhotoGallery } from "@/components/PhotoGallery";

const SECTIONS = [
  {
    title: "The Idea Behind Everything",
    items: [
      "Every Project Ahimsa workshop begins the same way: a student who has never touched an instrument plays their first beat.",
      "It is tentative. It is imperfect. It is the beginning of something that cannot be undone.",
      "That moment is why we exist.",
    ],
  },
  {
    title: "Three Things We Believe",
    items: [
      "Creativity is a human right. Not a privilege for children with resources. Something every young person is entitled to, regardless of where they were born.",
      "Community changes outcomes. A child with a creative outlet and people who believe in them builds a different future. We work to make sure more children have both.",
      "Peace is practiced, not declared. It is built slowly, in classrooms and on stages, by people choosing connection over division every day.",
    ],
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section data-hero className="relative h-svh w-full">
        <Navbar />
        <div className="relative w-full h-full">
          <HeroCarousel />
        </div>
      </section>

      <section id="mission" className="py-16 md:py-24 px-5 md:px-12 max-w-4xl mx-auto">
        {SECTIONS.map((s) => (
          <section key={s.title} className="mb-10 md:mb-16">
            <h2
              className="text-xl md:text-3xl font-bold tracking-wide mb-4 md:mb-6 uppercase font-serif"
              style={{ color: "var(--brand)" }}
            >
              {s.title}
            </h2>
            <div className="md:pl-24 space-y-2 text-base md:text-lg leading-snug font-serif">
              {s.items.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>
          </section>
        ))}

        <section className="mb-10 md:mb-16">
          <h2
            className="text-xl md:text-3xl font-bold tracking-wide mb-4 md:mb-6 uppercase font-serif"
            style={{ color: "var(--brand)" }}
          >
            Ready to be part of it?
          </h2>
          <div className="md:pl-24 space-y-2 text-base md:text-lg leading-snug font-serif">
            <p>Explore our programs, read the stories, or make a gift today. Every action moves the work forward.</p>
            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href="/programs"
                className="inline-flex items-center justify-center px-6 py-3 text-white font-serif font-semibold tracking-wide hover:opacity-90 transition"
                style={{ background: "var(--brand)" }}
              >
                See Our Programs
              </a>
              <a
                href="/donate"
                className="inline-flex items-center justify-center px-6 py-3 bg-[var(--foreground)] text-[var(--background)] font-serif font-semibold tracking-wide hover:opacity-90 transition"
              >
                Donate
              </a>
              <a
                href="/about"
                className="inline-flex items-center justify-center px-6 py-3 border border-[var(--foreground)]/30 font-serif font-semibold tracking-wide hover:bg-[var(--foreground)]/5 transition"
              >
                Learn More
              </a>
            </div>
          </div>
        </section>
      </section>

      <PhotoGallery />
    </main>
  );
}
