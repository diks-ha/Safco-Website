import Advantage2 from "@/sections/Advantage2";
import Application from "@/sections/Application";
import Benefit from "@/sections/Benefit";
import CTA2 from "@/sections/CTA2";
import Hero2 from "@/sections/Hero2";
import Industry from "@/sections/Industry";
import {
  ShoppingBag,
  CheckCircle,
  Globe,
  Leaf,
  Package,
  TrendingUp,
  FileText,
  MessageCircle,
} from "lucide-react";
import Image from "next/image";

const applications = [
  "Fashion Retail",
  "Shopping Malls",
  "Luxury Brands",
  "Corporate Gifting",
  "Promotional Campaigns",
  "Event Merchandise",
];

const benefits = [
  "Premium print quality",
  "Reusable bag",
  "Custom material sourcing",
  "Eco-friendly production",
  "Luxury finishing options",
  "Low and high MOQ support",
];

const whatsappLink =
  "https://wa.me/919811986166?text=Hello%20Safco,%20I%20would%20like%20to%20enquire%20about%20Retail%20%26%20Fashion%20Packaging.";

const specData = [
  {
    title: "Scope",
    description:
      "Industries Served: Fashion, Apparel, Retail Chains, Lifestyle Brands",
  },
  {
    title: "Industry Segment",
    description: "Retail & Fashion",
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
      Sustainable
      <span className="text-brand-yellow"> Packaging for </span>Premium Retail
    </h1>
  );
  return (
    <main className="bg-background">
      <Hero2
        badge="RETAIL & FASHION"
        title={title}
        description="Custom bags manufacturing solutions that strengthen brand
                identity while supporting sustainability goals."
        bulletPoint={[
          "Premium delivery bags",
          "Reusable and eco-friendly material options",
          "Luxury finishes for enhanced customer experience",
        ]}
        whatsappLink={whatsappLink}
        imgUrl="/images/RETAIL-FASHION_industries.png"
        imgAlt="Safco"
      />

      <Application
        description="Custom-made bags designed for food delivery, retail, and everyday business needs."
        applications={applications}
      />

      <Benefit description="" benefits={benefits} />

      <Industry specData={specData} />

      <Advantage2 />

      <CTA2 />
    </main>
  );
}
