import Advantage2 from "@/sections/Advantage2";
import Application from "@/sections/Application";
import Benefit from "@/sections/Benefit";
import CTA2 from "@/sections/CTA2";
import Hero2 from "@/sections/Hero2";
import Industry from "@/sections/Industry";

const applications = [
  "Commercial Airlines",
  "Airport Operators",
  "Duty-Free Retail",
  "Ground Handling",
  "Inflight Catering",
  "Private Aviation",
];

const whatsappLink =
  "https://wa.me/919811986166?text=Hello%20Safco,%20I%20would%20like%20to%20know%20more%20about%20your%20food%20delivery%20bags%20and%20custom%20tote%20bags";

const benefits = [
  "ICAO compliance",
  "Tamper-evident solutions",
  "Custom airline branding",
  "Lightweight construction",
  "Global logistics support",
  "Premium passenger experience",
];

const specData = [
  {
    title: "Scope",
    description: "Industries Served: Aviation, Airports, Airlines, Duty-Free",
  },
  {
    title: "Industry Segment",
    description: "Airlines & Aviation",
  },
  {
    title: "Applications Count",
    description: "6 Core Application Areas",
  },
  {
    title: "Certifications",
    description: "ISO Certified • Eco Compliant",
  },
];

export default function page() {
  const heroTitle = (
    <h1 className="mt-6 text-4xl lg:text-5xl font-bold leading-tight text-white">
      Aviation-Compliant
      <span className="text-brand-yellow"> Consumables & Security</span>{" "}
      Solutions
    </h1>
  );

  return (
    <main className="bg-white">
      <Hero2
        title={heroTitle}
        badge="AIRLINES & AVIATION"
        description="Manufacturing high-compliance inflight consumables, security
                bags, and passenger comfort products for airlines and airports."
        whatsappLink={whatsappLink}
        bulletPoint={[
          "Supports airlines, airport operators, and duty-free retail",
          "ICAO-compliant and aviation-grade manufacturing",
          "Engineered for safety, hygiene, and operational efficiency",
        ]}
        imgUrl="/images/aviation_industries.png"
        imgAlt="Safco"
      />

      <Application
        description="Custom-manufactured food delivery and tote bags built for businesses, brands, restaurants, and retail applications."
        applications={applications}
      />

      <Benefit
        description="  Aviation-focused products designed to improve compliance,
              passenger experience, and operational efficiency."
        benefits={benefits}
      />

      <Industry specData={specData} />

      <Advantage2 />

      <CTA2
        title={
          <h2 className="text-5xl font-bold mt-6 text-white">
            Ready to Partner{" "}
            <span className="text-brand-yellow">with Safco?</span>
          </h2>
        }
        description="Tell us your aviation packaging and consumable requirements, and our specialists will get back to you with a customized solution."
      />
    </main>
  );
}
