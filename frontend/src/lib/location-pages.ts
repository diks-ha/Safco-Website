import type { Metadata } from "next";

export const SITE_URL = "https://www.safco.com";

export interface LocationPageData {
  /** Folder name under src/app, also the URL path (no leading slash) */
  slug: string;
  country: string;
  /** e.g. "Delivery Bags" */
  productLabel: string;
  /** e.g. "Delivery Bag" */
  productSingular: string;

  // SEO
  title: string;
  metaDescription: string;
  keywords: string[];

  // Hero
  eyebrow: string;
  heroImage: string;
  heroImageAlt: string;
  whatsappMessage: string;
  h1Prefix: string;
  h1Highlight: string;
  heroDescription: string;

  // Body
  whyHeading: string;
  whyIntro: string;
  differentiators: string[];
  audiences: string[];
  rangeHeading: string;
  range: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[];

  // CTA
  ctaDescription: string;
}

export function buildLocationMetadata(data: LocationPageData): Metadata {
  const url = `${SITE_URL}/${data.slug}`;
  return {
    title: data.title,
    description: data.metaDescription,
    keywords: data.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: data.title,
      description: data.metaDescription,
      url,
    },
  };
}

/* -------------------------------------------------------------------------- */
/*  Shared FAQ answers                                                         */
/* -------------------------------------------------------------------------- */

const MOQ_DELIVERY = {
  q: "What is the minimum order quantity (MOQ) for delivery bags?",
  a: "MOQ depends on the bag style, material, and level of customization. Share your requirement and we'll confirm a workable minimum.",
};

const BRANDING_DELIVERY = {
  q: "Can you brand the delivery bags with our logo?",
  a: "Yes. Screen printing, heat transfer, embroidery, and woven label patches are all available, along with custom colourways and sizing.",
};

const SAMPLE_DELIVERY = {
  q: "Can we get a sample before placing a bulk order?",
  a: "Yes. We develop a production sample against your brief so you can approve material, insulation, and construction before bulk manufacturing.",
};

const MOQ_TOTE = {
  q: "What is the minimum order quantity (MOQ) for tote bags?",
  a: "MOQ depends on the fabric, size, and level of customization. Share your requirement and we'll confirm a workable minimum.",
};

const PRINT_TOTE = {
  q: "Can you print or embroider our logo on the totes?",
  a: "Yes. Screen printing, digital printing, embroidery, and woven label patches are all available, along with custom fabric colours and sizing.",
};

const SAMPLE_TOTE = {
  q: "Can we get a sample before placing a bulk order?",
  a: "Yes. We develop a production sample against your brief so you can approve fabric, construction, and print quality before bulk manufacturing.",
};

/* -------------------------------------------------------------------------- */
/*  PAGE 1: Delivery Bag Manufacturer in Libya                                 */
/* -------------------------------------------------------------------------- */

export const libyaDelivery: LocationPageData = {
  slug: "delivery-bag-manufacturer-in-libya",
  country: "Libya",
  productLabel: "Delivery Bags",
  productSingular: "Delivery Bag",

  title: "Delivery Bag Manufacturer in Libya | Safco",
  metaDescription:
    "Bulk manufacturer & exporter of insulated food delivery bags, courier bags & medical sample bags to Libya. Custom branding. Get a quote today.",
  keywords: [
    "delivery bag manufacturer Libya",
    "food delivery bags Libya",
    "courier bags Libya",
    "insulated delivery bags Tripoli",
    "custom delivery bags manufacturer",
    "bulk delivery bags supplier Libya",
  ],

  eyebrow: "Delivery Bag Manufacturer for Libya",
  heroImage: "/images/product_page_image.png",
  heroImageAlt: "Delivery rider carrying a branded insulated delivery bag",
  whatsappMessage: "Hello Safco, I am interested in Delivery Bags for Libya.",
  h1Prefix: "Delivery Bag Manufacturer in",
  h1Highlight: "Libya",
  heroDescription:
    "Safco is a trusted delivery bag manufacturer supplying food delivery, courier, and logistics businesses since 2010. We design and manufacture insulated, waterproof, and custom-branded delivery bags in bulk, exporting directly to Libya from our factory in Noida, India.",

  whyHeading:
    "Why Libyan Businesses Choose Safco as Their Delivery Bag Supplier",
  whyIntro:
    "Libya's food delivery, courier, and pharma logistics operators work in hot, dusty conditions and often across long routes. They need bags that hold temperature, resist wear, and arrive in the quantities and on the schedule agreed. As a B2B delivery bag manufacturer with over a decade of experience, Safco builds bags to your exact specification and exports them in bulk directly to Libya.",
  differentiators: [
    "Insulated construction engineered for consistent hot and cold retention in high-temperature conditions",
    "Sample development before you commit to a bulk order",
    "Export documentation prepared for shipment into Libya (sea freight to Tripoli or Misrata, or air freight)",
    "Private label branding: logo, colourway, and size variants",
    "Direct factory pricing with no middleman markup",
  ],
  audiences: [
    "Restaurants, cloud kitchens, and food delivery startups",
    "Courier and last-mile delivery companies",
    "Pharmacies, diagnostic labs, and medical logistics providers",
    "Retail and e-commerce fulfilment businesses",
    "Importers and distributors serving the Libyan market",
  ],
  rangeHeading: "Our Delivery Bag Range for the Libyan Market",
  range: [
    {
      title: "Field Executive Delivery Bags",
      text: "Built for couriers and delivery riders, with reinforced straps, water-resistant shells, and branding panels for large-format print or embroidery. Made in durable 300D–600D PU-coated fabric with adjustable straps for all-day wear.",
    },
    {
      title: "Food Delivery Bags (Insulated)",
      text: "Purpose-built for restaurants and food delivery operators. EVA foam or aluminium foil thermal lining keeps food hot or cold over long routes, even in peak summer heat.",
    },
    {
      title: "Blood & Medical Sample Delivery Bags",
      text: "Designed for diagnostic labs and pharma couriers, with leak-proof linings, compartmentalised interiors, and secure zip or velcro closures for safe sample handling.",
    },
  ],
  process: [
    {
      title: "Brief & Consultation",
      text: "Share your use case, volumes, and branding needs. We recommend material and construction.",
    },
    {
      title: "Sample Development",
      text: "A production sample is developed and shared for approval before bulk manufacturing begins.",
    },
    {
      title: "Bulk Production & QC",
      text: "Manufacturing runs at our Noida facility with quality checks at raw material, in-line, and final stages.",
    },
    {
      title: "Export to Libya",
      text: "Documentation is prepared and goods are shipped by sea (Tripoli, Misrata) or air freight.",
    },
  ],
  faqs: [
    MOQ_DELIVERY,
    BRANDING_DELIVERY,
    {
      q: "How long does shipping to Libya take?",
      a: "Timelines depend on production volume and freight mode. We confirm a production and delivery schedule once your order is finalised.",
    },
    SAMPLE_DELIVERY,
    {
      q: "Do you help with export documentation for Libya?",
      a: "Yes. We prepare the commercial export documents. We recommend confirming import and customs requirements with your local clearing agent before shipment.",
    },
  ],

  ctaDescription:
    "Send us your brief (volumes, use case, and branding) and we'll come back with a manufacturing and export plan. Email info@safco.com or message us on WhatsApp.",
};

/* -------------------------------------------------------------------------- */
/*  PAGE 2: Tote Bag Manufacturer in Libya                                     */
/* -------------------------------------------------------------------------- */

export const libyaTote: LocationPageData = {
  slug: "tote-bag-manufacturers-in-libya",
  country: "Libya",
  productLabel: "Tote Bags",
  productSingular: "Tote Bag",

  title: "Tote Bag Manufacturer in Libya | Safco",
  metaDescription:
    "Custom canvas, jute & non-woven tote bag manufacturer exporting to Libya. Bulk orders for retail, supermarkets & events. Reusable bags, on-brand.",
  keywords: [
    "tote bag manufacturer Libya",
    "custom tote bags Libya",
    "jute bags Libya",
    "non-woven bags supplier Libya",
    "reusable bags manufacturer Libya",
    "bulk tote bags Tripoli",
  ],

  eyebrow: "Tote Bag Manufacturer for Libya",
  heroImage: "/images/product_page_image.png",
  heroImageAlt: "Stack of custom printed canvas and jute tote bags",
  whatsappMessage: "Hello Safco, I am interested in Tote Bags for Libya.",
  h1Prefix: "Tote Bag Manufacturer in",
  h1Highlight: "Libya",
  heroDescription:
    "Safco manufactures custom canvas, jute, cotton, and non-woven tote bags for supermarkets, retail chains, hotels, events, and corporate gifting programmes. Since 2010 we've been a reliable B2B tote bag manufacturer, producing to your exact brief in India and exporting in bulk to Libya, so you get factory pricing, consistent quality, and durable reusable bags.",

  whyHeading: "Why Libyan Businesses Need a Reliable Tote Bag Supplier",
  whyIntro:
    "Supermarkets, retailers, and importers across Libya need strong, affordable carry bags that customers will reuse. Reusable totes also give your brand a lasting presence on the street, far beyond a single shopping trip. As a B2B tote bag manufacturer with over a decade of experience, Safco produces canvas, jute, cotton, and non-woven totes to your specification and exports them in bulk directly to Libya.",
  differentiators: [
    "Durable, reusable bags built to replace flimsy single-use carriers",
    "Sample development before you commit to a bulk order",
    "Export documentation prepared for shipment into Libya (sea freight to Tripoli or Misrata, or air freight)",
    "Private label branding: logo, colourway, fabric, and size",
    "Direct factory pricing with no middleman markup",
  ],
  audiences: [
    "Supermarkets and retail chains",
    "Hotels and hospitality groups",
    "Event, exhibition, and trade-show organisers",
    "Corporate gifting and promotional teams",
    "Importers, distributors, and wholesalers",
  ],
  rangeHeading: "Our Tote Bag Range for the Libyan Market",
  range: [
    {
      title: "Canvas & Cotton Totes",
      text: "Premium natural-fabric totes for retail, boutiques, and hotel programmes. A clean, durable base for screen printing, embroidery, or woven labels.",
    },
    {
      title: "Jute Totes",
      text: "Natural-fibre statement bags for supermarkets, exhibitions, and sustainability-minded brands, available with laminated finishes for added durability.",
    },
    {
      title: "Non-Woven PP Totes",
      text: "Lightweight, cost-efficient bags for high-volume retail checkout, promotions, and giveaways. Built for fast turnaround and bulk supply where budget and speed matter most.",
    },
  ],
  process: [
    {
      title: "Brief & Consultation",
      text: "Share your use case, volumes, and branding needs. We recommend fabric and construction.",
    },
    {
      title: "Sample Development",
      text: "A production sample is developed and shared for approval before bulk manufacturing begins.",
    },
    {
      title: "Bulk Production & QC",
      text: "Manufacturing runs at our Noida facility with quality checks at raw material, in-line, and final stages.",
    },
    {
      title: "Export to Libya",
      text: "Documentation is prepared and goods are shipped by sea (Tripoli, Misrata) or air freight.",
    },
  ],
  faqs: [
    MOQ_TOTE,
    PRINT_TOTE,
    SAMPLE_TOTE,
    {
      q: "Do I need to check import rules for bags in Libya?",
      a: "We recommend confirming current import, customs, and product requirements for your business category with your local clearing agent before placing an order. We'll supply the product and shipping documents you need.",
    },
  ],

  ctaDescription:
    "Send us your brief (volumes, use case, and branding) and we'll come back with a manufacturing and export plan. Email info@safco.com or message us on WhatsApp.",
};

/* -------------------------------------------------------------------------- */
/*  PAGE 3: Delivery Bag Manufacturer in Oman                                  */
/* -------------------------------------------------------------------------- */

export const omanDelivery: LocationPageData = {
  slug: "delivery-bag-manufacturer-in-oman",
  country: "Oman",
  productLabel: "Delivery Bags",
  productSingular: "Delivery Bag",

  title: "Delivery Bag Manufacturer in Oman | Safco",
  metaDescription:
    "Bulk manufacturer & exporter of insulated food delivery bags, courier bags & medical sample bags to Oman. Custom branding. Get a quote today.",
  keywords: [
    "delivery bag manufacturer Oman",
    "food delivery bags Oman",
    "courier bags Muscat",
    "insulated delivery bags Oman",
    "custom delivery bags manufacturer",
    "bulk delivery bags supplier Oman",
  ],

  eyebrow: "Delivery Bag Manufacturer for Oman",
  heroImage: "/images/product_page_image.png",
  heroImageAlt: "Delivery rider in Oman carrying a branded insulated delivery bag",
  whatsappMessage: "Hello Safco, I am interested in Delivery Bags for Oman.",
  h1Prefix: "Delivery Bag Manufacturer in",
  h1Highlight: "Oman",
  heroDescription:
    "Safco is a trusted delivery bag manufacturer supplying Oman's food delivery, quick-commerce, courier, and logistics businesses since 2010. We design and manufacture insulated, waterproof, and custom-branded delivery bags in bulk, exporting directly to Muscat and the wider Sultanate.",

  whyHeading:
    "Why Omani Businesses Choose Safco as Their Delivery Bag Supplier",
  whyIntro:
    "Oman's delivery sector is growing, and riders work through long, hot summers across Muscat, Sohar, Salalah, and beyond. Businesses need delivery bags that hold up to daily use, retain temperature reliably, and arrive on schedule at scale. As a B2B delivery bag manufacturer with over a decade of experience, Safco builds bags to your exact specification and exports them in bulk directly to Oman.",
  differentiators: [
    "Insulated construction engineered for consistent hot and cold retention in Gulf heat",
    "Sample development before you commit to a bulk order",
    "Export documentation prepared for shipment into Oman (sea freight to Sohar, Salalah, or Muscat, or air freight)",
    "Private label branding: logo, colourway, and size variants",
    "Direct factory pricing with no local middleman markup",
  ],
  audiences: [
    "Quick-commerce and dark store operators",
    "Food delivery platforms, restaurants, and cloud kitchens",
    "Courier and last-mile delivery fleets",
    "Pharmacies, hospitals, diagnostic labs, and pharma logistics providers",
    "Retail and e-commerce fulfilment centres",
  ],
  rangeHeading: "Our Delivery Bag Range for the Omani Market",
  range: [
    {
      title: "Field Executive Delivery Bags",
      text: "Built for e-commerce and quick-commerce riders and couriers, with reinforced straps, water-resistant shells, and dedicated branding panels for large-format print or embroidery. Made in durable 300D–600D PU-coated fabric with adjustable straps for all-day wear.",
    },
    {
      title: "Food Delivery Bags (Insulated)",
      text: "Purpose-built for restaurants, cloud kitchens, and food delivery platforms. EVA foam or aluminium foil thermal lining keeps food hot or cold over long routes, even in peak summer temperatures.",
    },
    {
      title: "Blood & Medical Sample Delivery Bags",
      text: "Designed for diagnostic labs, hospitals, and pharma courier networks, with leak-proof linings, compartmentalised interiors, and secure zip or velcro closures for safe sample handling.",
    },
  ],
  process: [
    {
      title: "Brief & Consultation",
      text: "Share your use case, volumes, and branding needs. We recommend material and construction.",
    },
    {
      title: "Sample Development",
      text: "A production sample is developed and shared for approval before bulk manufacturing begins.",
    },
    {
      title: "Bulk Production & QC",
      text: "Manufacturing runs at our Noida facility with quality checks at raw material, in-line, and final stages.",
    },
    {
      title: "Export to Oman",
      text: "Documentation is prepared and goods are shipped by sea (Sohar, Salalah, Muscat) or air freight.",
    },
  ],
  faqs: [
    MOQ_DELIVERY,
    BRANDING_DELIVERY,
    {
      q: "How long does shipping to Oman take?",
      a: "Timelines depend on production volume and freight mode. We confirm a production and delivery schedule once your order is finalised.",
    },
    SAMPLE_DELIVERY,
  ],

  ctaDescription:
    "Send us your brief (volumes, use case, and branding) and we'll come back with a manufacturing and export plan. Email info@safco.com or message us on WhatsApp.",
};

/* -------------------------------------------------------------------------- */
/*  PAGE 4: Tote Bag Manufacturer in Oman                                      */
/* -------------------------------------------------------------------------- */

export const omanTote: LocationPageData = {
  slug: "tote-bag-manufacturers-in-oman",
  country: "Oman",
  productLabel: "Tote Bags",
  productSingular: "Tote Bag",

  title: "Tote Bag Manufacturer in Oman | Safco",
  metaDescription:
    "Custom canvas, jute & non-woven tote bag manufacturer exporting to Oman. Bulk orders for retail, hotels & events. Reusable bags built for Oman's plastic bag ban.",
  keywords: [
    "tote bag manufacturer Oman",
    "custom tote bags Oman",
    "jute bags Oman",
    "non-woven bags supplier Muscat",
    "reusable bags manufacturer Oman",
    "bulk tote bags Oman",
  ],

  eyebrow: "Tote Bag Manufacturer for Oman",
  heroImage: "/images/product_page_image.png",
  heroImageAlt: "Stack of custom printed canvas and jute tote bags",
  whatsappMessage: "Hello Safco, I am interested in Tote Bags for Oman.",
  h1Prefix: "Tote Bag Manufacturer in",
  h1Highlight: "Oman",
  heroDescription:
    "Safco manufactures custom canvas, jute, cotton, and non-woven tote bags for retail chains, supermarkets, hotels, exhibitions, and corporate gifting programmes across Oman. Since 2010 we've been a reliable B2B tote bag manufacturer, producing to your exact brief in India and exporting in bulk, so you get factory pricing, consistent quality, and reusable bags that meet Oman's growing demand for sustainable alternatives.",

  whyHeading: "Why Omani Businesses Need a Reliable Tote Bag Supplier Right Now",
  whyIntro:
    "Oman's Environment Authority is phasing out single-use plastic shopping bags under Ministerial Decision No. 8/2024, which targets bags under 50 micrometres thick. The ban has been rolled out sector by sector since 2024, with the fifth phase starting on 1 July 2026 and a full nationwide phase-out targeted by 2027. Supermarkets, food stores, bakeries, gift shops, pharmacies, and other retailers need durable, reusable bags as a standard part of doing business. As a B2B tote bag manufacturer with over a decade of experience, Safco produces canvas, jute, cotton, and non-woven totes to your specification and exports them in bulk directly to Oman.",
  differentiators: [
    "Durable, reusable bags built as genuine alternatives to banned single-use plastic bags",
    "Sample development before you commit to a bulk order",
    "Export documentation prepared for shipment into Oman (sea freight to Sohar, Salalah, or Muscat, or air freight)",
    "Private label branding: logo, colourway, fabric, and size",
    "Direct factory pricing with no local middleman markup",
  ],
  audiences: [
    "Supermarkets and retail chains",
    "Food stores, bakeries, and gift shops",
    "Hotels and hospitality groups",
    "Exhibition and event organisers",
    "Corporate gifting and promotional teams",
    "E-commerce and D2C brands",
  ],
  rangeHeading: "Our Tote Bag Range for the Omani Market",
  range: [
    {
      title: "Canvas & Cotton Totes",
      text: "Premium natural-fabric totes suited to retail, boutiques, and hotel amenity programmes. A clean, durable base for screen printing, embroidery, or woven labels, ideal where brand presentation matters.",
    },
    {
      title: "Jute Totes",
      text: "Natural-fibre statement bags for supermarkets, exhibitions, and sustainability-led brands. A visible, on-brand response to Oman's reusable bag requirements, available with laminated finishes for added durability.",
    },
    {
      title: "Non-Woven PP Totes",
      text: "Lightweight, cost-efficient bags for high-volume retail checkout, promotions, and corporate giveaways. Built for fast turnaround and bulk supply where budget and speed matter most.",
    },
  ],
  process: [
    {
      title: "Brief & Consultation",
      text: "Share your use case, volumes, and branding needs. We recommend fabric and construction.",
    },
    {
      title: "Sample Development",
      text: "A production sample is developed and shared for approval before bulk manufacturing begins.",
    },
    {
      title: "Bulk Production & QC",
      text: "Manufacturing runs at our Noida facility with quality checks at raw material, in-line, and final stages.",
    },
    {
      title: "Export to Oman",
      text: "Documentation is prepared and goods are shipped by sea (Sohar, Salalah, Muscat) or air freight.",
    },
  ],
  faqs: [
    {
      q: "Are your tote bags compliant with Oman's plastic bag ban?",
      a: "Our totes are built as durable, reusable bags, the category the ban is designed to encourage, rather than single-use plastic shopping bags. We recommend confirming specific material and thickness requirements for your business category directly with Oman's Environment Authority, as the rules continue to roll out in phases.",
    },
    MOQ_TOTE,
    PRINT_TOTE,
    SAMPLE_TOTE,
  ],

  ctaDescription:
    "Send us your brief (volumes, use case, and branding) and we'll come back with a manufacturing and export plan. Email info@safco.com or message us on WhatsApp.",
};