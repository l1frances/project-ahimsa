import { Navbar } from "@/components/Navbar";
import { ContactForm } from "./ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Project Ahimsa",
  description: "Get in touch with Project Ahimsa — partnerships, press, donations, and general inquiries.",
};

export default function ContactPage() {
  return (
    <main className="h-svh bg-[var(--background)] text-[var(--foreground)] font-serif overflow-hidden">
      <Navbar />
      <section className="relative w-full h-svh pt-16">
        <img
          src="/assets/contact-hero-C13LMeHz.jpg"
          alt="Project Ahimsa dancers performing on stage"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="relative z-10 h-[calc(100svh-4rem)] px-5 md:px-10 lg:px-16 py-4 md:py-6 flex items-center">
          <div className="w-full max-w-xl shadow-xl p-5 md:p-7" style={{ background: "color-mix(in oklch, var(--background) 85%, transparent)", backdropFilter: "blur(12px)" }}>
            <p className="text-[10px] tracking-[0.25em] uppercase mb-1" style={{ color: "var(--brand)" }}>Contact</p>
            <h1 className="text-2xl md:text-3xl font-bold mb-3 leading-tight" style={{ color: "var(--brand)" }}>Get in Touch</h1>

            <section className="mb-3">
              <h2 className="text-sm font-bold uppercase tracking-wide mb-1" style={{ color: "var(--brand)" }}>For Organizations and Community Partners</h2>
              <p className="text-xs leading-snug">
                If you run a community center, youth program, school, or social service organization and want to explore a partnership, reach out. Tell us about your community and what you are looking for. We will take it from there.
              </p>
            </section>

            <section className="mb-3">
              <h2 className="text-sm font-bold uppercase tracking-wide mb-1" style={{ color: "var(--brand)" }}>For Artists and Educators</h2>
              <p className="text-xs leading-snug">
                If you are a practicing musician interested in teaching or developing curriculum with us, we would love to connect. We are particularly interested in educators with roots in Indian classical music, though we welcome all backgrounds.
              </p>
            </section>

            <section className="mb-3">
              <h2 className="text-sm font-bold uppercase tracking-wide mb-1" style={{ color: "var(--brand)" }}>For Journalists and Researchers</h2>
              <p className="text-xs leading-snug">
                We are open to press coverage and academic research that engages seriously with our work. Introduce yourself and your project, and we will respond promptly.
              </p>
            </section>

            <div className="space-y-1 mb-3 text-xs leading-snug">
              <p><span className="font-bold">General:</span> <a href="mailto:inquiries@projectahimsa.com">inquiries@projectahimsa.com</a></p>
              <p><span className="font-bold">Partnerships:</span> <a href="mailto:partnerships@projectahimsa.com">partnerships@projectahimsa.com</a></p>
              <p><span className="font-bold">Press:</span> <a href="mailto:press@projectahimsa.com">press@projectahimsa.com</a></p>
            </div>

            <section className="mb-3">
              <h2 className="text-sm font-bold uppercase tracking-wide mb-1" style={{ color: "var(--brand)" }}>Newsletter</h2>
              <p className="mb-2 text-xs leading-snug">Occasional updates on programs, stories, and ways to get involved. Nothing more.</p>
              <ContactForm />
            </section>

            <section>
              <h2 className="text-sm font-bold uppercase tracking-wide mb-1" style={{ color: "var(--brand)" }}>Follow Along</h2>
              <a href="https://www.facebook.com/projectahimsaglobal" target="_blank" rel="noopener noreferrer" className="underline text-sm">
                Facebook
              </a>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
