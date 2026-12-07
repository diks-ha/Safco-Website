import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Safco | Paper Bags, Foils & Eco Packaging",
  description: "Safco offers paper bags, foil rolls, paper sheets, paper plates, and food packaging solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jost.className} min-h-screen antialiased bg-background text-text-primary`}
      >
        {/* <AnalyticsTracker /> */}
        <Navbar />
        {/* Add top padding equivalent to navbar height for space below sticky nav */}
        <div className="pt-[82px] md:pt-[118px]">{children}</div>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
