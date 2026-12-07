export interface IndustryData {
  id: string;
  name: string;
  title: string;
  description: string;
  fullDescription: string;
  applications: string[];
  benefits: string[];
  specs: string;
  image: string;
}

export const industryData = {
  ecommerce: {
    id: "ecommerce",
    name: "Ecommerce & Logistics",
    title: "Packaging Solutions Engineered For Modern Commerce",
    description:
      "Manufacturing high-quality food delivery bags and custom tote bags for businesses, brands, restaurants, and retailers with scalable production and customized designs.",

    fullDescription:
      "Safco manufactures durable food delivery bags and custom tote bags designed for restaurants, food delivery businesses, retailers, and brands. Our products combine practical functionality, reliable construction, and custom branding to meet diverse business requirements.",

    applications: [
      "Quick Commerce Deliveries",
      "Courier & Parcel Networks",
      "Warehouse Operations",
      "Dark Stores",
      "Last-Mile Logistics",
      "Medical Logistics"
    ],

    benefits: [
      "High durability for daily operations",
      "Water-resistant materials",
      "Custom branding options",
      "Thermal insulation solutions",
      "ERP barcode integration",
      "Global supply capability"
    ],

    specs:
      "Industries Served: E-commerce, Logistics, Courier, Quick Commerce",

    image: "/industries/ecommerce.jpg"
  },

  retailFashion: {
    id: "retail-fashion",
    name: "Retail & Fashion",

    title: "Sustainable Packaging For Premium Retail Experiences",

    description:
      "Custom food delivery bags and tote bags manufactured to match your brand identity, product requirements, and business needs.",

    fullDescription:
      "From restaurants and food delivery businesses to retail brands, Safco manufactures durable food delivery bags, custom tote bags, and branded bag solutions designed to meet diverse business requirements.",

    applications: [
      "Fashion Retail",
      "Shopping Malls",
      "Luxury Brands",
      "Corporate Gifting",
      "Promotional Campaigns",
      "Event Merchandise"
    ],

    benefits: [
      "Premium print quality",
      "Reusable bag",
      "Custom material sourcing",
      "Eco-friendly production",
      "Luxury finishing options",
      "Low and high MOQ support"
    ],

    specs:
      "Industries Served: Fashion, Apparel, Retail Chains, Lifestyle Brands",

    image: "/industries/retail-fashion.jpg"
  },

  aviation: {
    id: "aviation",
    name: "Airlines & Aviation",

    title: "Aviation-Compliant Consumables & Security Solutions",

    description:
      "Manufacturing high-compliance inflight consumables, security bags, and passenger comfort products for airlines and airports.",

    fullDescription:
      "Safco supplies airlines, airport operators, duty-free retailers, and aviation service providers with ICAO-compliant and security-focused consumables engineered for safety, hygiene, and operational efficiency.",

    applications: [
      "Commercial Airlines",
      "Airport Operators",
      "Duty-Free Retail",
      "Ground Handling",
      "Inflight Catering",
      "Private Aviation"
    ],

    benefits: [
      "ICAO compliance",
      "Tamper-evident solutions",
      "Custom airline branding",
      "Lightweight construction",
      "Global logistics support",
      "Premium passenger experience"
    ],

    specs:
      "Industries Served: Aviation, Airports, Airlines, Duty-Free",

    image: "/industries/aviation.jpg"
  },

  fmcg: {
    id: "fmcg",
    name: "FMCG & Packaging",

    title: "Industrial Packaging Built For High-Volume Distribution",

    description:
      "Custom food delivery bags and tote bags manufactured for restaurants, retailers, brands, and businesses across India.",

    fullDescription:
      "We manufacture durable food delivery bags and custom tote bags for restaurants, retailers, brands, and businesses, with flexible options for size, material, printing, and branding.",

    applications: [
      "Food & Beverage",
      "Consumer Goods",
      "Personal Care",
      "Household Products",
      "Industrial Packaging",
      "Retail Distribution"
    ],

    benefits: [
      "Scalable manufacturing",
      "Brand-focused bag",
      "Recyclable material options",
      "High-load durability",
      "Supply chain optimization",
      "Custom bag architecture"
    ],

    specs:
      "Industries Served: FMCG, Consumer Goods, Manufacturing, Distribution",

    image: "/industries/fmcg.jpg"
  }
};