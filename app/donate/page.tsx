import { Navbar } from "@/components/Navbar";
import { DonateForm } from "./DonateForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate — Project Ahimsa",
  description: "Stand with Project Ahimsa. Your tax-deductible gift funds instruments, instruction, and opportunity for young people.",
};

export default function DonatePage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-serif">
      <Navbar />
      <DonateForm />
    </main>
  );
}
