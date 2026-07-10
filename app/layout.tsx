import type { Metadata } from "next";
import { Courier_Prime, Crimson_Text, Oswald } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const crimsonText = Crimson_Text({
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-crimson",
  display: "swap",
});

const courierPrime = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-courier",
  display: "swap",
});

export const metadata: Metadata = {
  title: "10 Point Barbers — Classic Barbershop in Hillsboro, Oregon",
  description:
    "Classic barbershop craft in Hillsboro, Oregon. Cuts, fades, beard trims, and hot lather shaves. Walk-ins always welcome — no app, no hassle, just call or walk in.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${crimsonText.variable} ${courierPrime.variable}`}
    >
      <body className="font-serif antialiased">{children}</body>
    </html>
  );
}
