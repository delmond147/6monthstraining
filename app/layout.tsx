import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BonghaFx Forex Mentorship | Learn. Trade. Grow.",
  description:
    "Build your Forex trading knowledge with six months of structured training and lifetime continued mentorship for a one-time $100 registration.",
  applicationName: "BonghaFx",
  openGraph: {
    title: "BonghaFx Forex Mentorship",
    description: "Six months of Forex training. Lifetime continued mentorship. One-time registration of $100.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
