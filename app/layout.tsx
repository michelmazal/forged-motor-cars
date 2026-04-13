import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit, Bebas_Neue } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Forged Motor Cars | Hand-Selected Luxury Vehicles",
  description:
    "Hand-selected luxury and performance vehicles. No pressure. No hidden fees. Just the right car, at the right price. Irving, TX.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${outfit.variable} ${bebasNeue.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
