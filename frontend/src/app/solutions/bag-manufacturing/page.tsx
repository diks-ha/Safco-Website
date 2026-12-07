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
  title: "Custom Bag Manufacturing Solutions | Safco",
  description:
    "End-to-end bag manufacturing – from raw material to bulk production. Custom eco-friendly packaging built to your specs.",
  alternates: {
    canonical: "https://www.safco.com/solutions/bag-manufacturing",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Bag Manufacturing Solutions",
      url: "https://www.safco.com/solutions/bag-manufacturing",
      description:
        "End-to-end bag manufacturing from raw material sourcing to bulk production of custom eco-friendly packaging.",
      provider: {
        "@id": "https://www.safco.com/#organization",
      },
      areaServed: "IN",
      serviceType: "Bag Manufacturing",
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
            name: "Bag Manufacturing",
            item: "https://www.safco.com/solutions/bag-manufacturing",
          },
        ],
      },
    },
  ],
};

const whatsappLink =
  "https://wa.me/919811986166?text=Hello%20Safco%2C%20I%20am%20interested%20in%20your%20Bag%20Manufacturing%20Solutions.";

const capabilities = [
  {
    icon: "layers3",
    title: "Custom Material Sourcing",
    description:
      "Specialized sourcing of woven, non-woven, canvas, recycled and technical fabrics for industrial applications.",
  },
  {
    icon: "cog",
    title: "Advanced Stitching & Fabrication",
    description:
      "Precision stitching, welding and fabrication processes engineered for durability.",
  },
  {
    icon: "factory",
    title: "High-Volume Production",
    description:
      "Scalable manufacturing infrastructure supporting large procurement programs.",
  },
  {
    icon: "package",
    title: "Branding & Printing",
    description:
      "Custom branding, printing, embroidery and finishing solutions.",
  },
  {
    icon: "shieldCheck",
    title: "Quality Testing",
    description:
      "Rigorous quality control systems ensuring consistency across production batches.",
  },
  {
    icon: "globe",
    title: "Global Shipping Support",
    description:
      "International logistics support with export-ready documentation.",
  },
];

const advantages = [
  {
    title: "Flexible Production Volumes",
    description:
      "Products manufactured in accordance with internationally recognized quality and aviation security standards for dependable performance and global compliance.",
  },
  {
    title: "Multi-Material Expertise",
    description:
      "Expertise in manufacturing solutions using a wide range of materials, delivering the right balance of durability, performance, and application-specific requirements.",
  },
  {
    title: "Long Product Lifecycle",
    description:
      "Engineered for durability and consistent performance, our products offer a long service life, reducing replacement needs and supporting cost-effective operations.",
  },
  {
    title: "Consistent Quality Standards",
    description:
      "Every product is manufactured under strict quality controls to ensure consistent performance, reliability, and compliance across every order.",
  },
  {
    title: "Fast Production Turnaround",
    description:
      "Efficient manufacturing processes enable quick production and timely delivery without compromising on quality or reliability.",
  },
  {
    title: "Export-Ready Manufacturing",
    description:
      "Manufacturing capabilities designed to meet international shipping, quality, and compliance requirements for seamless global distribution.",
  },
];

const industries = [
  "Ecommerce",
  "Retail",
  "Aviation",
  "FMCG",
  "Corporate",
  "Government Procurement",
];

const workflow = [
  {
    step: "01",
    title: "Consultation",
    description:
      "Understanding product requirements, usage conditions and procurement goals.",
  },
  {
    step: "02",
    title: "Design Review",
    description:
      "Technical evaluation of bag construction, materials and branding requirements.",
  },
  {
    step: "03",
    title: "Prototype Development",
    description:
      "Sample creation and validation before large-scale manufacturing.",
  },
  {
    step: "04",
    title: "Production",
    description:
      "Manufacturing execution using approved materials and specifications.",
  },
  {
    step: "05",
    title: "Quality Assurance",
    description:
      "Inspection, testing and compliance checks throughout production.",
  },
  {
    step: "06",
    title: "Global Delivery",
    description:
      "Packaging, logistics coordination and international dispatch support.",
  },
];

const whyChoosePoint = [
  "Proven scale for high-volume orders without quality compromise",
  "Material expertise across woven, non-woven, canvas and recycled fabrics",
  "End-to-end capability from design concept to export-ready solutions",
  "Dedicated account management for enterprise procurement cycles",
];

export default function page() {
  const heroTitle = (
    <h1 className="mt-6 text-4xl lg:text-5xl font-bold leading-tight text-white">
      Precision Bag
      <span className="text-brand-yellow"> Manufacturing For</span> Modern
      Brands
    </h1>
  );

  const whyChooseTitle = (
    <h2 className="text-4xl md:text-5xl text-primary">
      Why Procurement Teams
      <span className="text-secondary">
        {" "}
        Choose Safco For Bag Manufacturing
      </span>
    </h2>
  );

  return (
    <main className="bg-white">
      <JsonLd data={schema} />
      <Hero2
        badge="Bag Manufacturing"
        title={heroTitle}
        description="Safco develops and manufactures high-performance bags for
            logistics, retail, aviation, promotional, institutional and
            industrial applications. Every solution is engineered for
            durability, functionality and brand impact."
        whatsappLink={whatsappLink}
        imgUrl="/images/bag_manuf_solution.png"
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
