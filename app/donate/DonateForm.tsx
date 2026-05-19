"use client";

import { useState } from "react";
import Link from "next/link";

const AMOUNTS = ["5", "10", "25", "50", "100", "250", "500"];
const STATES = ["Alabama","Alaska","Arizona","California","Colorado","Florida","New York","Texas","Washington"];

export function DonateForm() {
  const [amount, setAmount] = useState("25");
  const [other, setOther] = useState(false);
  const [otherAmount, setOtherAmount] = useState("");
  const displayAmount = other && otherAmount ? otherAmount : amount;

  return (
    <>
      <section className="relative w-full min-h-svh pt-16">
        <img
          src="/assets/donate-hero-C-W5p8bk.png"
          alt="Musicians performing on stage"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 px-5 md:px-10 lg:px-16 py-10 md:py-16 flex items-center min-h-[calc(100svh-4rem)]">
          <div className="w-full max-w-2xl shadow-xl p-6 md:p-10" style={{ background: "color-mix(in oklch, var(--background) 85%, transparent)", backdropFilter: "blur(12px)" }}>
            <Link href="/" className="text-xs underline mb-3 inline-block">Home</Link>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ color: "var(--brand)" }}>
              Donate to Project Ahimsa
            </h1>
            <div className="space-y-2 text-sm md:text-base leading-snug mb-5">
              <p>Your support helps sustain Project Ahimsa&apos;s mission of creating meaningful impact through compassion, service, and community outreach.</p>
              <p>Every contribution directly supports our programs, initiatives, and continued efforts to positively impact the communities we serve. <span className="font-bold">Thank you.</span></p>
            </div>

            <h2 className="text-base font-bold mb-2">Suggested Donation Levels</h2>
            <div className="rounded-lg p-4" style={{ background: "color-mix(in oklch, var(--brand) 10%, transparent)" }}>
              <label className="flex items-center gap-2 mb-3 text-xs cursor-pointer">
                <input type="checkbox" className="h-4 w-4" />
                Make a monthly gift to sustain Project Ahimsa year-round
              </label>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {AMOUNTS.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => { setAmount(a); setOther(false); }}
                    className="px-3.5 py-1.5 rounded-full border text-xs transition-colors"
                    style={
                      !other && amount === a
                        ? { background: "var(--brand)", color: "white", borderColor: "var(--brand)" }
                        : { background: "color-mix(in oklch, var(--background) 80%, transparent)", borderColor: "color-mix(in oklch, var(--foreground) 30%, transparent)" }
                    }
                  >
                    ${a}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setOther(true)}
                  className="px-3.5 py-1.5 rounded-full border text-xs transition-colors"
                  style={
                    other
                      ? { background: "var(--brand)", color: "white", borderColor: "var(--brand)" }
                      : { background: "color-mix(in oklch, var(--background) 80%, transparent)", borderColor: "color-mix(in oklch, var(--foreground) 30%, transparent)" }
                  }
                >
                  Other
                </button>
              </div>
              {other && (
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={otherAmount}
                  onChange={(e) => setOtherAmount(e.target.value)}
                  className="mb-3 max-w-[180px] h-8 text-sm px-3 rounded border w-full"
                  style={{ borderColor: "var(--input)", background: "var(--background)" }}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 md:px-12 max-w-2xl mx-auto py-12 md:py-20">
        <h2 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8">Donor</h2>
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <Field label="Email Address" id="email" type="email" required />
          <Field label="First Name" id="first" required />
          <Field label="Last Name" id="last" required />
          <Field label="Phone Number" id="phone" optional />
          <div>
            <FieldLabel htmlFor="note" optional>Donation Note</FieldLabel>
            <textarea id="note" rows={4} className="flex min-h-[80px] w-full rounded-md border px-3 py-2 text-sm" style={{ borderColor: "var(--input)", background: "var(--background)" }} />
          </div>
          <label className="flex items-center gap-3 text-sm cursor-pointer">
            <input type="checkbox" className="h-4 w-4" />
            Dedicate my donation in honor or memory of someone
          </label>

          <h2 className="text-2xl md:text-4xl font-bold pt-8 md:pt-10 mb-2">Billing</h2>
          <Field label="Street Address" id="street" required />
          <Field label="Apartment/Suite" id="apt" optional />
          <Field label="City" id="city" required />
          <div>
            <FieldLabel htmlFor="country">Country</FieldLabel>
            <select id="country" defaultValue="USA" className="flex h-10 w-full rounded-md border px-3 py-2 text-sm" style={{ borderColor: "var(--input)", background: "var(--background)" }}>
              <option value="USA">USA</option>
              <option value="CAN">Canada</option>
              <option value="GBR">United Kingdom</option>
              <option value="IND">India</option>
            </select>
          </div>
          <div>
            <FieldLabel htmlFor="state">State</FieldLabel>
            <select id="state" defaultValue="Alabama" className="flex h-10 w-full rounded-md border px-3 py-2 text-sm" style={{ borderColor: "var(--input)", background: "var(--background)" }}>
              {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <Field label="Postal Code" id="zip" required />

          <label className="flex items-center gap-3 text-sm cursor-pointer pt-6">
            <input type="checkbox" className="h-4 w-4" />
            Subscribe to the Project Ahimsa newsletter
          </label>

          <button
            type="submit"
            className="px-8 py-3 text-base rounded-md text-white transition-opacity hover:opacity-90"
            style={{ background: "var(--brand)" }}
          >
            Donate ${displayAmount || "0"}.00 now
          </button>

          <p className="text-sm leading-snug pt-4" style={{ color: "color-mix(in oklch, var(--foreground) 80%, transparent)" }}>
            If you have any questions, contact us at{" "}
            <a href="mailto:info@projectahimsa.org" className="underline">info@projectahimsa.org</a>.
          </p>
          <p className="italic text-sm" style={{ color: "color-mix(in oklch, var(--foreground) 70%, transparent)" }}>
            Your contribution may be tax-deductible within the limits prescribed by the law.
          </p>
        </form>
      </section>
    </>
  );
}

function FieldLabel({ children, htmlFor, optional }: { children: React.ReactNode; htmlFor: string; optional?: boolean }) {
  return (
    <div className="flex justify-between items-center mb-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium">{children}</label>
      {optional && <span className="italic text-xs" style={{ color: "color-mix(in oklch, var(--foreground) 60%, transparent)" }}>Optional</span>}
    </div>
  );
}

function Field({ label, id, type = "text", optional, required }: { label: string; id: string; type?: string; optional?: boolean; required?: boolean }) {
  return (
    <div>
      <FieldLabel htmlFor={id} optional={optional}>{label}</FieldLabel>
      <input
        id={id}
        type={type}
        required={required}
        className="flex h-10 w-full rounded-md border px-3 py-2 text-sm"
        style={{ borderColor: "var(--input)", background: "var(--background)" }}
      />
    </div>
  );
}
