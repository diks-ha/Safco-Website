import Hero from "@/sections/Hero";
import TrustedBy from "@/sections/TrustedBy";
import Stats from "@/sections/Stats";
import Industries from "@/sections/Industries";
import Solutions from "@/sections/Solutions";
import Process from "@/sections/Process";
import WhyChooseUs from "@/sections/WhyChooseUs";
import CTA from "@/sections/CTA";
import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Safco | Best Paper Bags, Foils & Eco Packaging Manufacturer in India",
  description: "Explore Safco paper bags, foil rolls, paper sheets, and paper plates for food and retail packaging.",
  alternates: {
  canonical: "https://www.safco.in/",
}
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.safco.in/#organization",
      name: "Safco — Singhania Alu-Foil Containers Mfg. Co.",
      url: "https://www.safco.in/",
      logo: "https://www.safco.in/images/logo.png",
      description:
        "Safco manufactures paper bags, foil products, paper sheets, paper plates, and food packaging.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "73-C, HSIDC Murthal",
        addressLocality: "Sonepat",
        addressRegion: "Haryana",
        postalCode: "131027",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-8510063748",
        email: "safco@safco.in",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.safco.in/#website",
      url: "https://www.safco.in/",
      name: "Safco",
      publisher: {
        "@id": "https://www.safco.in/#organization",
      },
    },
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <JsonLd data={schema} />
      <Hero />
      {/* <TrustedBy />  */}
      <Stats />
      <Industries />
      {/* <Solutions /> */}
      <Process />
      <WhyChooseUs />
      <CTA />
    </main>
  );
}
