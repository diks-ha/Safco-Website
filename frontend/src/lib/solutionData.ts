export interface SolutionCard {
  category: string;
  title: string;
  description: string;
  features: string[];
  image: string;
}

export interface SolutionData {
  slug: string;
  name: string;
  title: string;
  titleHighlight: string;
  description: string;
  trustBadges: string[];
  capabilities: string[];
  overviewTitle: string;
  overviewDescription: string;
  cards: SolutionCard[];
  advantages: { title: string; description: string }[];
  image: string;
}

export const solutionData: Record<string, SolutionData> = {
  "bag-manufacturing": {
    slug: "bag-manufacturing",
    name: "Bag Manufacturing",
    title: "Bespoke Bag Manufacturing",
    titleHighlight: "At Scale",
    description:
      "Safco manufactures premium industrial, retail, logistics, aviation, and lifestyle bags tailored to exact customer requirements. From raw material sourcing to global export, we deliver end-to-end manufacturing excellence.",
    trustBadges: ["ISO Certified", "Global Manufacturing", "Custom Engineering"],
    capabilities: [
      "Custom Manufacturing",
      "Material Expertise",
      "Production Capacity",
      "Quality Control",
    ],
    overviewTitle: "Engineering Excellence",
    overviewDescription:
      "Every bag we manufacture is engineered to specification — combining superior materials, precision construction, and full-colour branding for industries that demand both performance and presentation.",
    cards: [
      {
        category: "Custom Production",
        title: "Tailored to Your Exact Specification",
        description:
          "We work from your technical briefs or help develop specifications from scratch. Whether you need courier bags, retail totes, or industrial liners, our factories are equipped to deliver at any volume.",
        features: [
          "Custom material sourcing",
          "Bespoke size and construction",
          "Full-colour print options",
          "Reinforced handles and closures",
        ],
        image: "/solutions/bag-manufacturing-1.jpg",
      },
      {
        category: "Global Export",
        title: "Scalable Production with Global Delivery",
        description:
          "With manufacturing facilities running multiple production lines, we scale from small MOQ orders to high-volume global contracts with consistent quality and on-time fulfillment.",
        features: [
          "Multi-line production capacity",
          "Low and high MOQ support",
          "Export documentation support",
          "Global logistics coordination",
        ],
        image: "/solutions/bag-manufacturing-2.jpg",
      },
    ],
    advantages: [
      {
        title: "Custom Material Sourcing",
        description:
          "We source non-woven, woven, PE, PP, and specialty fabrics tailored to your product performance requirements.",
      },
      {
        title: "Advanced Production Lines",
        description:
          "High-speed automated production lines ensure consistent output quality and efficient turnaround across all order sizes.",
      },
      {
        title: "Quality Assurance",
        description:
          "Every batch undergoes multi-stage quality inspection covering material integrity, print accuracy, and structural testing.",
      },
      {
        title: "Rapid Prototyping",
        description:
          "Receive physical samples within days of order confirmation so you can validate design and material before full production.",
      },
      {
        title: "Export Support",
        description:
          "Full export documentation, compliance certification, and shipping coordination for international orders.",
      },
      {
        title: "Scalable Manufacturing",
        description:
          "Production scales seamlessly from pilot runs to multi-million unit annual contracts without quality compromise.",
      },
    ],
    image: "/solutions/bag-manufacturing.jpg",
  },

  packaging: {
    slug: "packaging",
    name: "Packaging Solutions",
    title: "Innovative Packaging",
    titleHighlight: "Solutions",
    description:
      "Custom packaging architectures designed to protect products, strengthen brands, and improve supply chain efficiency. From retail shelves to industrial logistics, we engineer packaging that performs.",
    trustBadges: ["Eco Certified", "Custom Design", "Industrial Strength"],
    capabilities: [
      "Sustainable Materials",
      "Custom Design",
      "Industrial Packaging",
      "Retail Packaging",
    ],
    overviewTitle: "Packaging That Performs",
    overviewDescription:
      "Our packaging solutions are engineered to protect, present, and promote — combining sustainable materials with structural precision across retail, logistics, and industrial applications.",
    cards: [
      {
        category: "Sustainable Design",
        title: "Eco-Forward Packaging Architecture",
        description:
          "We design packaging using recyclable, biodegradable, and low-impact materials that meet modern sustainability mandates without compromising structural integrity or presentation quality.",
        features: [
          "Recyclable material options",
          "Biodegradable packaging",
          "FSC-certified materials",
          "Low-waste production processes",
        ],
        image: "/solutions/packaging-1.jpg",
      },
      {
        category: "Retail & Industrial",
        title: "From Shelf to Supply Chain",
        description:
          "Whether packaging consumer goods for retail display or protecting industrial components during transit, we engineer every format to the exact demands of its end use.",
        features: [
          "Shelf-ready retail packaging",
          "Heavy-duty industrial liners",
          "Custom inserts and fitments",
          "High-load transit packaging",
        ],
        image: "/solutions/packaging-2.jpg",
      },
    ],
    advantages: [
      {
        title: "Sustainable Materials",
        description:
          "A full range of eco-certified, recyclable, and biodegradable material options for all packaging formats.",
      },
      {
        title: "Custom Packaging Design",
        description:
          "In-house design support for structure, graphics, and branding — from concept brief to production-ready artwork.",
      },
      {
        title: "Industrial Durability",
        description:
          "High-load rated packaging tested for compression, moisture resistance, and transit durability standards.",
      },
      {
        title: "Retail Packaging",
        description:
          "Shelf-ready formats engineered for visual impact, brand consistency, and consumer experience.",
      },
      {
        title: "Promotional Packaging",
        description:
          "Limited-edition and seasonal packaging for campaigns, product launches, and brand activations.",
      },
      {
        title: "Flexible Production Runs",
        description:
          "Short-run agility and large-volume capacity, enabling businesses to respond quickly to market demand.",
      },
    ],
    image: "/solutions/packaging.jpg",
  },

  aviation: {
    slug: "aviation",
    name: "Aviation Solutions",
    title: "Aviation Consumables &",
    titleHighlight: "Compliance Solutions",
    description:
      "High-compliance aviation products engineered for passenger comfort, safety, and operational efficiency. Trusted by airlines, airports, and aviation service providers worldwide.",
    trustBadges: ["ICAO Compliant", "Tamper Evident", "Aviation Certified"],
    capabilities: [
      "Compliance Products",
      "Inflight Consumables",
      "Security Solutions",
      "Custom Branding",
    ],
    overviewTitle: "Built for Aviation",
    overviewDescription:
      "Every product in our aviation range is engineered to meet strict regulatory standards while delivering a premium passenger experience — from STEB security bags to fully branded amenity kits.",
    cards: [
      {
        category: "Security & Compliance",
        title: "ICAO-Compliant Security Solutions",
        description:
          "Our security product range — including STEB bags, tamper-evident packaging, and duty-free solutions — meets international aviation regulatory standards and is trusted by carriers across multiple continents.",
        features: [
          "STEB-compliant security bags",
          "Tamper-evident seals",
          "Regulatory documentation",
          "Duty-free packaging",
        ],
        image: "/solutions/aviation-1.jpg",
      },
      {
        category: "Passenger Experience",
        title: "Inflight Products & Amenity Kits",
        description:
          "From headrest covers to fully branded amenity kits, we manufacture inflight consumables that balance hygiene, comfort, and brand presentation at scale.",
        features: [
          "Custom amenity kits",
          "Headrest covers",
          "Inflight meal packaging",
          "Branded inflight consumables",
        ],
        image: "/solutions/aviation-2.jpg",
      },
    ],
    advantages: [
      {
        title: "ICAO Compliant Products",
        description:
          "All aviation security products are designed, tested, and certified to meet ICAO international standards.",
      },
      {
        title: "STEB Security Bags",
        description:
          "Security Tamper-Evident Bags (STEB) manufactured to strict aviation authority specifications.",
      },
      {
        title: "Amenity Kits",
        description:
          "Fully customised amenity kits for economy, business, and first class — designed to your cabin brand.",
      },
      {
        title: "Headrest Covers",
        description:
          "High-volume disposable and reusable headrest covers meeting airline hygiene standards.",
      },
      {
        title: "Duty Free Packaging",
        description:
          "Branded packaging for duty-free retail operations across airport terminals and inflight sales.",
      },
      {
        title: "Tamper Evident Solutions",
        description:
          "Comprehensive range of tamper-evident packaging for inflight service, catering, and security applications.",
      },
    ],
    image: "/solutions/aviation.jpg",
  },

  design: {
    slug: "design",
    name: "Design & Development",
    title: "Custom Product Design &",
    titleHighlight: "Development",
    description:
      "From concept to commercial production, Safco helps businesses transform ideas into scalable, market-ready products through a structured design and engineering process.",
    trustBadges: ["In-House Design", "Rapid Prototyping", "Production Ready"],
    capabilities: [
      "Product Design",
      "Material Engineering",
      "Rapid Prototyping",
      "Production Readiness",
    ],
    overviewTitle: "From Concept to Commerce",
    overviewDescription:
      "Our design and development service bridges the gap between a business idea and a manufactured product — with in-house design, material science, and prototyping capabilities under one roof.",
    cards: [
      {
        category: "Design & Engineering",
        title: "Product Design Built for Manufacturing",
        description:
          "Our engineering team works directly with your brief to design products that are not only visually strong but structurally optimised for manufacturing efficiency, cost control, and scalability.",
        features: [
          "Technical product design",
          "Structural engineering",
          "Material specification",
          "Design-for-manufacture principles",
        ],
        image: "/solutions/design-1.jpg",
      },
      {
        category: "Prototyping & Launch",
        title: "Rapid Prototyping to Production Scale",
        description:
          "We compress the time between concept approval and production readiness with fast sample turnaround, iterative testing, and manufacturing ramp-up support.",
        features: [
          "Physical sample delivery",
          "Iterative design refinement",
          "Production costing analysis",
          "Launch readiness support",
        ],
        image: "/solutions/design-2.jpg",
      },
    ],
    advantages: [
      {
        title: "Product Design",
        description:
          "End-to-end design services covering structure, aesthetics, branding, and user experience.",
      },
      {
        title: "Material Engineering",
        description:
          "Expert material selection and testing to match product performance requirements and cost targets.",
      },
      {
        title: "Rapid Prototyping",
        description:
          "Physical samples available within days so you can validate design before committing to production.",
      },
      {
        title: "Branding Support",
        description:
          "Graphic design, colour matching, print specification, and brand guideline adherence across all formats.",
      },
      {
        title: "Manufacturing Optimization",
        description:
          "Design reviews that optimise production efficiency, reduce material waste, and minimise unit cost.",
      },
      {
        title: "Production Readiness",
        description:
          "A structured sign-off process ensuring every product is fully production-ready before manufacturing begins.",
      },
    ],
    image: "/solutions/design.jpg",
  },
};

export const solutionSlugs = [
  "bag-manufacturing",
  "packaging",
  "aviation",
  "design",
] as const;

export type SolutionSlug = (typeof solutionSlugs)[number];

export const industriesServed = [
  { name: "Ecommerce & Logistics", emoji: "📦", href: "/industries/ecommerce" },
  { name: "Retail & Fashion", emoji: "🛍️", href: "/industries/retail-fashion" },
  { name: "Airlines & Aviation", emoji: "✈️", href: "/industries/aviation" },
  { name: "FMCG & Packaging", emoji: "🏭", href: "/industries/fmcg" },
  { name: "Healthcare", emoji: "🏥", href: "#" },
  { name: "Corporate Procurement", emoji: "🏢", href: "#" },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description: "We review your brief, understand your requirements, and define the project scope.",
  },
  {
    step: "02",
    title: "Design",
    description: "Our team produces structural and visual designs aligned to your specification.",
  },
  {
    step: "03",
    title: "Prototype",
    description: "Physical samples are produced and dispatched for your approval and feedback.",
  },
  {
    step: "04",
    title: "Manufacturing",
    description: "Approved designs move into full production with quality-controlled manufacturing.",
  },
  {
    step: "05",
    title: "Quality Control",
    description: "Every batch is inspected against agreed standards before dispatch.",
  },
  {
    step: "06",
    title: "Global Delivery",
    description: "We manage export documentation and global logistics for on-time delivery.",
  },
];
