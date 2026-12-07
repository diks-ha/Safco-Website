import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import WhatsAppButton from "@/components/WhatsAppButton";
import CTA2 from "@/sections/CTA2";
import Hero2 from "@/sections/Hero2";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Tote Bag Manufacturer in Dubai, UAE | Safco",
  description:
    "Custom canvas, jute & non-woven tote bag manufacturer exporting to Dubai. Bulk orders for retail, hotels & events. Reusable bags, compliant & on-brand.",
  keywords: [
    "tote bag manufacturer Dubai",
    "custom tote bags UAE",
    "jute bags Dubai",
    "non-woven bags supplier Dubai",
    "reusable bags manufacturer UAE",
    "bulk tote bags Dubai",
  ],
  alternates: {
    canonical: "https://www.safco.com/tote-bag-manufacturer-dubai",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Tote Bag Manufacturing & Export to Dubai",
      url: "https://www.safco.com/tote-bag-manufacturer-dubai",
      description:
        "Custom canvas, jute, cotton and non-woven tote bag manufacturer exporting bulk orders to Dubai, UAE, for retail, hotels and events.",
      provider: { "@id": "https://www.safco.com/#organization" },
      areaServed: { "@type": "City", name: "Dubai" },
      serviceType: "Tote Bag Manufacturing",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.safco.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Tote Bag Manufacturer in Dubai",
            item: "https://www.safco.com/tote-bag-manufacturer-dubai",
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you have a factory or office in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No — Safco manufactures at our facility and exports bulk orders directly to businesses in Dubai and across the UAE by sea or air freight, handling documentation for you.",
          },
        },
        {
          "@type": "Question",
          name: "Are your tote bags compliant with Dubai's bag ban?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our totes are built as durable, reusable bags — the category Dubai's resolution is designed to encourage, rather than single-use products. We'd recommend confirming specific thickness and compliance requirements for your business category directly with Dubai Municipality, as rules continue to roll out in phases.",
          },
        },
        {
          "@type": "Question",
          name: "What is the minimum order quantity (MOQ) for tote bags?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "MOQ depends on the fabric, size, and level of customization. Share your requirement and we'll confirm a workable minimum.",
          },
        },
        {
          "@type": "Question",
          name: "Can you print or embroider our logo on the totes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — screen printing, digital printing, embroidery, and woven label patches are all available, along with custom fabric colours and sizing.",
          },
        },
        {
          "@type": "Question",
          name: "Can we get a sample before placing a bulk order?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — we develop a production sample against your brief so you can approve fabric, construction, and print quality before bulk manufacturing.",
          },
        },
      ],
    },
  ],
};

const whatsappLink =
  "https://wa.me/919811986166?text=" +
  encodeURIComponent(
    "Hello Safco, I am interested in Tote Bags for Dubai.",
  );

export default function ToteBagManufacturerDubai() {
  const heroTitle = (
    <h1 className="mt-6 text-4xl lg:text-5xl font-bold leading-tight text-white">
      Tote Bag
      <span className="text-brand-yellow"> Manufacturer in Dubai</span>
    </h1>
  );

  const ctaTitle = (
    <h2 className="text-5xl font-bold mt-6 text-white">
      Ready to Source{" "}
      <span className="text-brand-yellow">Tote Bags for Dubai?</span>
    </h2>
  );

  const ctaDescription =
    "Send us your brief — volumes, use case, and branding — and we'll come back with a manufacturing and export plan.";

  return (
    <main className="bg-white">
      <JsonLd data={schema} />
      

      <Hero2
        badge="Global Delivery Bag Manufacturer"
        title={heroTitle}
        description="Safco manufactures custom canvas, jute, cotton, and non-woven tote bags for retail chains, hotels, exhibitions, and corporate gifting programmes across Dubai and the UAE. Since 2010, we've built a reputation as a reliable B2B tote bag manufacturer — producing to your exact brief in Global and exporting in bulk, so you get factory pricing, consistent quality, and reusable bags that meet Dubai's growing demand for sustainable alternatives."
        whatsappLink={whatsappLink}
        imgUrl="/images/product_page_image_v2.png"
        bulletPoint={[]}
        imgAlt="Safco"
        
      />
      

      {/* Why Dubai businesses choose us */}
      <section className="py-16">
        <div className="container-width max-w-4xl">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Why Dubai Businesses Need a Reliable Tote Bag Supplier Right Now
          </h2>
          
          <p className="text-text-secondary leading-relaxed mb-8">
            Dubai&apos;s Executive Council Resolution No. 124 of 2023 phased out
            single-use plastic bags from January 2024, extended the ban to all
            single-use bags under 57 microns (including paper and biodegradable
            bags) from June 2024, and has continued rolling out further phases
            through 2026. Supermarkets, retail chains, e-commerce platforms, and
            delivery businesses across the emirate now need durable, reusable
            tote bags as a standard part of doing business. As a B2B tote bag
            manufacturer with over a decade of experience, Safco produces
            canvas, jute, cotton, and non-woven totes to your exact
            specification and exports them in bulk directly to Dubai.
          </p>
            
        

          <h3 className="text-xl font-bold text-primary mb-4">
            What sets us apart
          </h3>
          <ul className="space-y-2 mb-8 text-text-secondary">
            <li>
              Durable, reusable bags built as genuine alternatives to banned
              single-use products
            </li>
            <li>Sample development before you commit to a bulk order</li>
            <li>
              Full export documentation handled for shipment into Dubai (sea via
              Jebel Ali or air freight)
            </li>
            <li>Private label branding — logo, colourway, fabric, and size</li>
            <li>Direct factory pricing with no local middleman markup</li>
          </ul>

          <h3 className="text-xl font-bold text-primary mb-4">
            Who we supply in Dubai
          </h3>
          <ul className="space-y-2 text-text-secondary">
            <li>Supermarkets & retail chains</li>
            <li>Hotels & hospitality groups</li>
            <li>Exhibition & event organisers</li>
            <li>Corporate gifting & promotional teams</li>
            <li>E-commerce & D2C brands</li>
          </ul>
        </div>
      </section>

      {/* Product range */}
      <section className="py-16 bg-gray-50">
        <div className="container-width max-w-4xl">
          <h2 className="text-3xl font-bold text-primary mb-8">
            Our Tote Bag Range for the Dubai Market
          </h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">
                Canvas & Cotton Totes
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Premium natural-fabric totes suited to retail, boutiques, and
                hotel amenity programmes. A clean, durable base for screen
                printing, embroidery, or woven labels — ideal where brand
                presentation matters.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">
                Jute Totes
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Natural-fibre statement bags for supermarkets, exhibitions, and
                sustainability-led brands — a visible, on-brand response to
                Dubai&apos;s reusable-bag requirements, available with laminated
                finishes for added durability.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">
                Non-Woven PP Totes
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Lightweight, cost-efficient bags for high-volume retail
                checkout, promotions, and corporate giveaways. Built for fast
                turnaround and bulk supply where budget and speed matter most.
              </p>
              
              
            </div>
          </div>
        </div>
        
      </section>

      {/* Process */}
      <section className="py-16">
        <div className="container-width max-w-4xl">
          <h2 className="text-3xl font-bold text-primary mb-8">
            How We Manufacture & Export Tote Bags to Dubai
          </h2>
          <ol className="space-y-4 text-text-secondary list-decimal list-inside">
            <li>
              <strong>Brief & Consultation</strong> — Share your use case,
              volumes, and branding needs; we recommend fabric and construction.
            </li>
            <li>
              <strong>Sample Development</strong> — A production sample is
              developed and shared for approval before bulk manufacturing
              begins.
            </li>
            <li>
              <strong>Bulk Production & QC</strong> — Manufacturing runs at our
              Noida facility with quality checks at raw material, in-line, and
              final stages.
            </li>
            <li>
              <strong>Export to Dubai</strong> — Documentation is prepared and
              goods shipped by sea (Jebel Ali) or air freight.
            </li>
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container-width max-w-4xl">
          <h2 className="text-3xl font-bold text-primary mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-primary mb-1">
                Are your tote bags compliant with Dubai&apos;s bag ban?
              </h3>
              <p className="text-text-secondary">
                Our totes are built as durable, reusable bags — the category
                Dubai&apos;s resolution is designed to encourage, rather than
                single-use products. We&apos;d recommend confirming specific
                thickness and compliance requirements for your business category
                directly with Dubai Municipality, as rules continue to roll out
                in phases.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-1">
                What is the minimum order quantity (MOQ) for tote bags?
              </h3>
              <p className="text-text-secondary">
                MOQ depends on the fabric, size, and level of customization.
                Share your requirement and we&apos;ll confirm a workable
                minimum.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-1">
                Can you print or embroider our logo on the totes?
              </h3>
              <p className="text-text-secondary">
                Yes — screen printing, digital printing, embroidery, and woven
                label patches are all available, along with custom fabric
                colours and sizing.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-1">
                Can we get a sample before placing a bulk order?
              </h3>
              <p className="text-text-secondary">
                Yes — we develop a production sample against your brief so you
                can approve fabric, construction, and print quality before bulk
                manufacturing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA2 title={ctaTitle} description={ctaDescription} />
    </main>
  );
}
