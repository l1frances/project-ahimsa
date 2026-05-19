import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Project Ahimsa — Music, Mission, Movement",
  description:
    "Project Ahimsa unites music and nonviolence — discover our mission and the Jai Jagat journey.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
