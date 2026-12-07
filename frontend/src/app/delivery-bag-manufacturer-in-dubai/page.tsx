import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import WhatsAppButton from "@/components/WhatsAppButton";
import Hero2 from "@/sections/Hero2";
import CTA2 from "@/sections/CTA2";

export const metadata: Metadata = {
  title: "Delivery Bag Manufacturer in Dubai, UAE | Safco",
  description:
    "Bulk manufacturer & exporter of insulated food delivery bags, courier bags & medical sample bags to Dubai, UAE. Custom branding. Get a quote today.",
  keywords: [
    "delivery bag manufacturer Dubai",
    "food delivery bags Dubai",
    "courier bags UAE",
    "insulated delivery bags Dubai",
    "custom delivery bags manufacturer",
    "bulk delivery bags supplier UAE",
  ],
  alternates: {
  canonical: "https://www.safco.com/delivery-bag-manufacturer-dubai",
}
};


const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: " Delivery Bag Manufacturing & Export to Dubai",
      url: "https://www.safco.com/delivery-bag-manufacturer-dubai",
      description:
        "Bulk manufacturer and exporter of insulated food delivery bags, courier bags and medical sample bags to Dubai, UAE.",
      provider: {
        "@id": "https://www.safco.com/#organization",
      },
      areaServed: {
        "@type": "City",
        name: "Dubai",
      },
      serviceType: "Delivery Bag Manufacturing",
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
            name: "Delivery Bag Manufacturer in Dubai",
            item: "https://www.safco.com/delivery-bag-manufacturer-dubai",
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
            text: "No — Safco manufactures at our facility and exports bulk orders directly to businesses in Dubai and across the UAE by sea or air freight. This lets us keep factory pricing while still handling shipping and export documentation for you.",
          },
        },
        {
          "@type": "Question",
          name: "What is the minimum order quantity (MOQ) for delivery bags?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "MOQ depends on the bag style, material, and level of customization. Share your requirement and we'll confirm a workable minimum.",
          },
        },
        {
          "@type": "Question",
          name: "Can you brand the delivery bags with our logo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — screen printing, heat transfer, embroidery, and woven label patches are all available, along with custom colourways and sizing.",
          },
        },
        {
          "@type": "Question",
          name: "How long does shipping to Dubai take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Timelines depend on production volume and freight mode. We confirm a production and delivery schedule once your order is finalised.",
          },
        },
        {
          "@type": "Question",
          name: "Can we get a sample before placing a bulk order?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — we develop a production sample against your brief so you can approve material, insulation, and construction before bulk manufacturing.",
          },
        },
      ],
    },
  ],
};

const whatsappLink =
  "https://wa.me/919811986166?text=" +
  encodeURIComponent(
    "Hello Safco, I am interested in Delivery Bags for Dubai.",
  );

export default function DeliveryBagManufacturerDubaiPage() {
  const heroTitle = (
    <h1 className="mt-6 text-4xl lg:text-5xl font-bold leading-tight text-white">
     Global Delivery Bag 
      <span className="text-brand-yellow"> Manufacturer in Dubai</span> 
    </h1>
  );
  const ctaTitle = (
    <h2 className="text-5xl font-bold mt-6 text-white">
      Ready to Source{" "}
      <span className="text-brand-yellow">Delivery Bags for Dubai?</span>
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
        description="Safco is a trusted delivery bag manufacturer supplying Dubai's e-commerce, quick-commerce, food delivery, and courier businesses since 2010. We design and manufacture insulated, waterproof, and custom-branded delivery bags in bulk, exporting directly to Dubai and the wider UAE."
        whatsappLink={whatsappLink}
        imgUrl="/images/hero_delivery_boy.png"
        bulletPoint={[]}
        imgAlt="Safco"
      />

      {/* Why Dubai businesses choose us */}
      <section className="py-16">
        <div className="container-width max-w-4xl">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Why Dubai Businesses Choose Safco as Their Delivery Bag
            Supplier
          </h2>
          <p className="text-text-secondary leading-relaxed mb-8">
            Dubai&apos;s delivery and logistics sector moves fast — and it
            runs in extreme heat. Businesses need delivery bags that hold up
            to daily rider use, retain temperature reliably, and arrive on
            schedule at scale. As a B2B delivery bag manufacturer with over a
            decade of experience, Safco builds bags to your exact
            specification and exports them in bulk directly to Dubai.
          </p>

          <h3 className="text-xl font-bold text-primary mb-4">
            What sets us apart
          </h3>
          <ul className="space-y-2 mb-8 text-text-secondary">
            <li>
              Insulated construction engineered for consistent hot & cold
              retention in Gulf heat
            </li>
            <li>Sample development before you commit to a bulk order</li>
            <li>
              Full export documentation handled for shipment into Dubai (sea
              via Jebel Ali or air freight)
            </li>
            <li>
              Private label branding — logo, colourway, and size variants
            </li>
            <li>Direct factory pricing with no local middleman markup</li>
          </ul>

          <h3 className="text-xl font-bold text-primary mb-4">
            Who we supply in Dubai
          </h3>
          <ul className="space-y-2 text-text-secondary">
            <li>Quick-commerce & dark store operators</li>
            <li>Food delivery platforms & cloud kitchens</li>
            <li>Courier and last-mile delivery fleets</li>
            <li>Diagnostic labs & pharma logistics providers</li>
            <li>Retail & e-commerce fulfilment centres</li>
          </ul>
        </div>
      </section>

      {/* Product range */}
      <section className="py-16 bg-gray-50">
        <div className="container-width max-w-4xl">
          <h2 className="text-3xl font-bold text-primary mb-8">
            Our Delivery Bag Range for the Dubai Market
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">
                Field Executive Delivery Bags
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Built for e-commerce and quick-commerce riders and couriers,
                our field executive delivery bags feature reinforced straps,
                water-resistant shells, and dedicated branding panels for
                large-format print or embroidery. Manufactured in durable
                300D–600D PU-coated fabric with adjustable straps for all-day
                wear.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">
                Food Delivery Bags (Insulated)
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Purpose-built for cloud kitchens, restaurant chains, and food
                delivery platforms operating across Dubai, our insulated food
                delivery bags use EVA foam or aluminium foil thermal lining to
                maintain stable hot and cold retention over long delivery
                routes — even in peak summer temperatures.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">
                Blood & Medical Sample Delivery Bags
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Designed for diagnostic labs and pharma courier networks,
                these bags feature leak-proof linings, compartmentalised
                interiors, and secure zip or velcro closures for safe,
                compliant sample-handling logistics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16">
        <div className="container-width max-w-4xl">
          <h2 className="text-3xl font-bold text-primary mb-8">
            How We Manufacture & Export Delivery Bags to Dubai
          </h2>
          <ol className="space-y-4 text-text-secondary list-decimal list-inside">
            <li>
              <strong>Brief & Consultation</strong> — Share your use case,
              volumes, and branding needs; we recommend material and
              construction.
            </li>
            <li>
              <strong>Sample Development</strong> — A production sample is
              developed and shared for approval before bulk manufacturing
              begins.
            </li>
            <li>
              <strong>Bulk Production & QC</strong> — Manufacturing runs at
              our Noida facility with quality checks at raw material,
              in-line, and final stages.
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
                What is the minimum order quantity (MOQ) for delivery bags?
              </h3>
              <p className="text-text-secondary">
                MOQ depends on the bag style, material, and level of
                customization. Share your requirement and we&apos;ll confirm
                a workable minimum.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-1">
                Can you brand the delivery bags with our logo?
              </h3>
              <p className="text-text-secondary">
                Yes — screen printing, heat transfer, embroidery, and woven
                label patches are all available, along with custom
                colourways and sizing.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-1">
                How long does shipping to Dubai take?
              </h3>
              <p className="text-text-secondary">
                Timelines depend on production volume and freight mode. We
                confirm a production and delivery schedule once your order is
                finalised.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-1">
                Can we get a sample before placing a bulk order?
              </h3>
              <p className="text-text-secondary">
                Yes — we develop a production sample against your brief so
                you can approve material, insulation, and construction
                before bulk manufacturing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container-width">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Source Delivery Bags for Dubai?
          </h2>
          <p className="text-white/80 mb-8">
            Send us your brief — volumes, use case, and branding — and
            we&apos;ll come back with a manufacturing and export plan.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            
              <a href="mailto:info@safco.com"
              className="bg-white text-primary px-6 py-3 rounded-lg font-semibold"
            >
              Email info@safco.com
            </a>
            <WhatsAppButton
              productName="Bulk Quote Request - Dubai Delivery Bags"
              productId="dubai-delivery-bags"
            />
          </div>
        </div>
       <CTA2 title={ctaTitle} description={ctaDescription} />
      </section>
    </main>
  );
}