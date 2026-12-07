import CTA2 from "@/sections/CTA2";
import Hero2 from "@/sections/Hero2";
import Capabilities from "@/sections/Capabilities";
import Advantage from "@/sections/Advantage";
import Industries2 from "@/sections/Industries2";
import Process2 from "@/sections/Process2";
import WhyChooseUs2 from "@/sections/WhyChooseUs2";

const whatsappLink =
  "https://wa.me/919811986166?text=Hello%20Safco,%20I%20am%20interested%20in%20your%20Aviation%20Consumables%20Solutions.";

const capabilities = [
  {
    icon: "shield",
    title: "Staff Security Bags",
    description:
      "Tamper-evident security bags designed for industrial and commercial aviation applications.",
  },
  {
    icon: "briefcase",
    title: "Amenity Kits",
    description:
      "Premium passenger amenity kits for airlines and travel service providers.",
  },
  {
    icon: "package",
    title: "Crew Utility Products",
    description:
      "Custom utility bags and operational products engineered for reliability.",
  },
  {
    icon: "plane",
    title: "Inflight Consumables",
    description:
      "Specialized inflight products designed for passenger comfort and operational efficiency.",
  },
  {
    icon: "shoppingBag",
    title: "Duty-Free Packaging",
    description:
      "Retail and duty-free packaging solutions for airport and airline operations.",
  },
  {
    icon: "badgeCheck",
    title: "Security Packaging",
    description:
      "High-security packaging solutions developed for aviation compliance.",
  },
];

const advantages = [
  {
    title: "ICAO Compliance",
    description:
      "Products designed to meet ICAO aviation security standards, ensuring reliable performance and regulatory compliance for airports and airlines.",
  },
  {
    title: "Tamper-Evident Solutions",
    description:
      "Secure, tamper-evident products designed to protect valuable items, prevent unauthorized access, and ensure safe handling throughout transit and storage.",
  },
  {
    title: "Airline Branding Support",
    description:
      "Custom-branded security products that reinforce your airline identity while maintaining high standards of safety, quality, and compliance.",
  },
  {
    title: "Lightweight Materials",
    description:
      "Durable, lightweight materials engineered to reduce handling weight while maintaining strength, reliability, and performance in aviation operations.",
  },
  {
    title: "Reliable Supply Chain",
    description:
      "A dependable supply network that ensures consistent product availability, timely deliveries, and uninterrupted support for aviation operations.",
  },
  {
    title: "International Standards",
    description:
      "Manufactured to meet globally recognized quality and aviation security standards, ensuring consistent performance, safety, and compliance.",
  },
];

const industries = [
  "Airline Operators",
  "Airport Providers",
  "Ground Handling",
  "Aviation Retail",
  "Catering Services",
  "Travel Operators",
];

const workflow = [
  {
    step: "01",
    title: "Requirement Review",
    description:
      "Review aviation requirements, usage conditions, compliance standards and operational objectives.",
  },
  {
    step: "02",
    title: "Compliance Validation",
    description:
      "Evaluate airline, airport and regulatory requirements before development.",
  },
  {
    step: "03",
    title: "Product Development",
    description:
      "Design and engineer aviation-specific products aligned with operational needs.",
  },
  {
    step: "04",
    title: "Testing",
    description:
      "Performance validation, durability testing and compliance verification.",
  },
  {
    step: "05",
    title: "Production",
    description:
      "Large-scale manufacturing using approved materials and specifications.",
  },
  {
    step: "06",
    title: "Distribution",
    description:
      "Global distribution and delivery with aviation-focused logistics support.",
  },
];

const whyChoosePoint = [
  "Compliance-first manufacturing that meets ICAO and international aviation standards",
  "Tamper-evident and security-certified product lines for critical applications",
  "Bespoke branding capability for airline-specific amenity and utility products",
  "Proven supply chain reliability for time-critical aviation operations",
];

export default function page() {
  const heroTitle = (
    <h1 className="mt-6 text-4xl lg:text-5xl font-bold leading-tight text-white">
      Aviation Consumables
      <span className="text-brand-yellow"> Built For Compliance & </span>
      Reliability
    </h1>
  );

  const whyChooseTitle = (
    <h2 className="text-4xl md:text-5xl text-primary">
      Why Leading Airlines
      <span className="text-secondary"> Choose Us</span>
    </h2>
  );

  return (
    <main className="bg-white">
      <Hero2
        badge=" Aviation Consumables"
        title={heroTitle}
        description="Safco supports airlines, airports and aviation service
            providers with compliant consumables designed for safety,
            operational efficiency and passenger experience."
        whatsappLink={whatsappLink}
        imgUrl="/images/avaltion_consumable_solutions.png"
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
