import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sant Krupa Fabrication | Luxury Home Swings & Designer Jhulas",
  description:
    "Handcrafted luxury indoor & outdoor swings (jhulas / zula) engineered with precision fabrication, 500kg safety rating, solid teakwood, and timeless brass aesthetics.",
  keywords: [
    "Sant Krupa Fabrication",
    "Luxury Swings",
    "Home Jhula",
    "Zula manufacturer",
    "Ceiling Hanging Jhula",
    "Garden Swing",
    "Balcony Jhula",
    "Brass Jhula Ahmedabad",
    "Custom fabrication",
  ],
  authors: [{ name: "Sant Krupa Fabrication" }],
  openGraph: {
    title: "Sant Krupa Fabrication | Luxury Home Swings & Designer Jhulas",
    description: "Bring comfort home with premium engineered swings and designer jhulas.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-gold-500 selection:text-white bg-[#FDFBF7] text-[#1A1816]">
        {children}
      </body>
    </html>
  );
}
