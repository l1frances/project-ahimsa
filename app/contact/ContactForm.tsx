"use client";

export function ContactForm() {
  return (
    <form className="flex gap-2 max-w-md" onSubmit={(e) => e.preventDefault()}>
      <input
        type="email"
        placeholder="Your email"
        required
        className="h-8 px-3 text-sm rounded border flex-1"
        style={{ borderColor: "var(--input)", background: "color-mix(in oklch, var(--background) 80%, transparent)" }}
      />
      <button
        type="submit"
        className="h-8 px-4 text-sm text-white rounded transition-opacity hover:opacity-90"
        style={{ background: "var(--brand)" }}
      >
        Subscribe
      </button>
    </form>
  );
}
