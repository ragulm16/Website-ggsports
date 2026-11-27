import type { Metadata } from "next";
import "./globals.css";
import "./split-home.css";

export const metadata: Metadata = {
  title: "Gada Grime Sports | Play. Train. Compete.",
  description: "A complete sports ecosystem for players, learners and sport lovers. Find events, coaching and grounds at Gada Grime Sports.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
