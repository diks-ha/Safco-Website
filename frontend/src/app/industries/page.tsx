import Industries from "@/sections/Industries";
import CTA from "@/sections/CTA";
import Breadcrumb from "@/components/Breadcrumb";
import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata={
  title:"Industries We Serve | Custom Packaging by Safco",
  description:"From e-commerce to healthcare, we craft eco-friendly bags for every industry's packaging needs. See how Safco can help.",
  alternates:{
    canonical:"https://www.safco.com/industries"
  }
}
const schema={
  "@context": "https://schema.org",
  "@graph":[{
    "@type": "CollectionPage",
  "name": "Industries We Serve",
  "url": "https://www.safco.com/industries",
  "description": "From e-commerce to healthcare, Safco crafts eco-friendly bags for every industry's packaging needs.",
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.safco.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Industries",
        "item": "https://www.safco.com/industries"
      }
    ]
  },
  "about": {
    "@id": "https://www.safco.com/#organization"
  }


  }]
}

export default function page() {
  return (
    <main className="bg-background">
      <JsonLd data={schema}/>
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <div className="container-width relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Industries{" "}
            <span className="text-brand-yellow italic">We Serve</span>
          </h1>
          <div className="">
 {/* <Breadcrumb /> */}
          </div>
         
          <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Custom bag manufacturing solutions for food delivery, retail,
            hospitality, and growing businesses.{" "}
          </p>
        </div>
      </section>
      <Industries />
      <CTA />
    </main>
  );
}
