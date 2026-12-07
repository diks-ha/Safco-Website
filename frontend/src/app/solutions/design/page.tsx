import CTA2 from "@/sections/CTA2";
import Hero2 from "@/sections/Hero2";
import Capabilities from "@/sections/Capabilities";
import Advantage from "@/sections/Advantage";
import Industries2 from "@/sections/Industries2";
import Process2 from "@/sections/Process2";
import WhyChooseUs2 from "@/sections/WhyChooseUs2";
import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Custom Packaging Design Services | Safco",
  description:
    "Get bags designed around your brand – from concept sketches to production-ready specs. Book a free design consultation.",
  alternates: {
    canonical: "https://www.safco.com/solutions/design",
  },
};
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Packaging Design Services",
      url: "https://www.safco.com/solutions/design",
      description:
        "Custom packaging design services from concept to production-ready specifications, tailored to your brand.",
      provider: {
        "@id": "https://www.safco.com/#organization",
      },
      areaServed: "IN",
      serviceType: "Packaging Design",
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
            name: "Solutions",
            item: "https://www.safco.com/solutions",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Design",
            item: "https://www.safco.com/solutions/design",
          },
        ],
      },
    },
  ],
};

const whatsappLink =
  "https://wa.me/919811986166?text=Hello%20Safco%2C%20I%20am%20interested%20in%20Custom%20Design%20%26%20Engineering%20Solutions.";

const capabilities = [
  {
    icon: "box",
    title: "Product Design",
    description:
      "From concept to technical design and construction specifications ensuring consistency at scale.",
  },
  {
    icon: "penTool",
    title: "Bag Design",
    description:
      "Application-specific food delivery and tote bag manufacturing solutions designed for durability, functionality, and everyday business use.",
  },
  {
    icon: "layers3",
    title: "Material Engineering",
    description:
      "Optimized material selection for industrial and commercial applications.",
  },
  {
    icon: "package",
    title: "Prototype Development",
    description:
      "Rapid prototyping and validation for manufacturing-ready products.",
  },
  {
    icon: "badgeCheck",
    title: "Branding Integration",
    description:
      "Custom branding, print development, and visual identity implementation.",
  },
  {
    icon: "factory",
    title: "Manufacturing Optimization",
    description:
      "Production-ready specifications focused on quality and scalability.",
  },
];

const advantages = [
  {
    title: "Faster Product Development",
    description:
      "Streamlined design and manufacturing processes enable faster product development, helping bring solutions to market quickly and efficiently.",
  },
  {
    title: "Lower Production Risks",
    description:
      "Well-controlled manufacturing processes minimize production risks, ensuring consistent quality, reliable timelines, and dependable product delivery.",
  },
  {
    title: "Material Optimization",
    description:
      "Optimized material selection and usage to enhance product performance, reduce waste, and deliver cost-effective manufacturing solutions.",
  },
  {
    title: "Improved Functionality",
    description:
      "Thoughtfully engineered designs that enhance usability, performance, and reliability to meet the demands of real-world applications.",
  },
  {
    title: "Brand Differentiation",
    description:
      "Custom-designed products that strengthen your brand identity, enhance recognition, and help you stand out in a competitive market.",
  },
  {
    title: "Scalable Production Readiness",
    description:
      "Flexible manufacturing capabilities that support seamless production scaling while maintaining consistent quality and on-time delivery.",
  },
];

const industries = [
  "Retail",
  "Airlines",
  "Aviation",
  "FMCG",
  "Healthcare",
  "Corporate Brands",
];

const workflow = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Requirements analysis, market understanding and technical assessment.",
  },
  {
    step: "02",
    title: "Concept Development",
    description:
      "Creating concepts and engineering solutions aligned with project objectives.",
  },
  {
    step: "03",
    title: "Prototype Creation",
    description:
      "Rapid prototype development and validation before production.",
  },
  {
    step: "04",
    title: "Validation",
    description:
      "Testing materials, functionality, usability and manufacturing feasibility.",
  },
  {
    step: "05",
    title: "Production Planning",
    description:
      "Manufacturing planning, material sourcing and process optimization.",
  },
  {
    step: "06",
    title: "Manufacturing",
    description:
      "Production execution with quality control and delivery management.",
  },
];

const whyChoosePoint = [
  "Design engineering aligned to manufacturing constraints from day one",
  "Prototype-first approach that eliminates costly late-stage design changes",
  "Material expertise across multiple substrates and construction methods",
  "Seamless handoff from approved design to full-scale manufacturing",
];

export default function CustomDesignEngineeringPage() {
  const heroTitle = (
    <h1 className="mt-6 text-4xl lg:text-5xl font-bold leading-tight text-white">
      Transforming Concepts
      <span className="text-brand-yellow"> Into Manufacturing</span> Modern
      Ready Products
    </h1>
  );

  const whyChooseTitle = (
    <h2 className="text-4xl md:text-5xl text-primary">
      Why Brands Partner With
      <span className="text-secondary">
        {" "}
        Safco For Custom Development
      </span>
    </h2>
  );

  return (
    <main className="bg-white">
      <JsonLd data={schema} />
      <Hero2
        badge="Custom Design & Engineering"
        title={heroTitle}
        description=" Our design and manufacturing team works closely with businesses to create practical, durable and customized food delivery bags and tote bags — from initial requirements and specifications through to final production."
        whatsappLink={whatsappLink}
        imgUrl="/images/custom_design_solutions.png"
        bulletPoint={[]}
        imgAlt="Safco"
      />

      <Capabilities capabilities={capabilities} />

      <Advantage advantages={advantages} />

      <Industries2 industries={industries} />

      <Process2 workflow={workflow} />

      <WhyChooseUs2 title={whyChooseTitle} whyChoosePoint={whyChoosePoint} />

      <CTA2 />
    </main>
  );
}
