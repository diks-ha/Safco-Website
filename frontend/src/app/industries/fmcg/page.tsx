import Advantage2 from "@/sections/Advantage2";
import Application from "@/sections/Application";
import Benefit from "@/sections/Benefit";
import CTA2 from "@/sections/CTA2";
import Hero2 from "@/sections/Hero2";
import Industry from "@/sections/Industry";

const applications = [
  "Food & Beverage",
  "Consumer Goods",
  "Personal Care",
  "Household Products",
  "Industrial Packaging",
  "Retail Distribution",
];

const whatsappLink =
  "https://wa.me/919811986166?text=Hello%20Safco,%20I%20would%20like%20to%20know%20more%20about%20your%20food%20delivery%20bags%20and%20custom%20tote%20bags";

const benefits = [
  "Scalable manufacturing",
  "Recyclable material options",
  "High-load durability",
  "Supply chain optimization",
  "Custom bag architecture",
];


const specData = [
  {
    title: "Scope",
    description:
      "Industries Served: FMCG, Consumer Goods, Manufacturing, Distribution",
  },
  {
    title: "Industry Segment",
    description: "FMCG & Packaging",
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
  const title = (
    <h1 className="mt-6 text-4xl lg:text-6xl font-bold leading-tight text-white">
      Built For High
      <span className="text-brand-yellow"> Volume Distribution</span>
    </h1>
  );
  return (
    <main className="bg-background">
      {/* Hero Section */}
      <Hero2
        title={title}
        badge="FMCG & PACKAGING"
        description=" Custom Bag Manufacturing solutions designed for FMCG manufacturers,
                distributors, and retail supply chains."
        whatsappLink={whatsappLink}
        bulletPoint={[
          "Product protection and shelf visibility enhancement",
          "Custom food delivery and tote bags for modern businesses",
          "Sustainable and recyclable bag manufacturing solutions",
        ]}
        imgUrl="/images/fmcg_packaging_industries.png"
        imgAlt="Safco"
      />

      <Application
        description="Custom-made bags designed for food delivery, retail, and everyday business needs."
        applications={applications}
      />

      <Benefit
        description="Every product is engineered to deliver measurable value across
              operations, brand, and sustainability."
        benefits={benefits}
      />

      <Industry specData={specData} />

      <Advantage2 />

      <CTA2 />
    </main>
  );
}
