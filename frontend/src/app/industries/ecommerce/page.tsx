
import CTA2 from "@/sections/CTA2";
import Hero2 from "@/sections/Hero2";
import Advantage2 from "@/sections/Advantage2";
import Industry from "@/sections/Industry";
import Application from "@/sections/Application";
import Benefit from "@/sections/Benefit";

const applications = [
  "Quick Commerce Deliveries",
  "Courier & Parcel Networks",
  "Warehouse Operations",
  "Dark Stores",
  "Last-Mile Logistics",
  "Medical Logistics",
];

const benefits = [
  "High durability for daily operations",
  "Water-resistant materials",
  "Custom branding options",
  "Thermal insulation solutions",
  "ERP barcode integration",
  "Global supply capability",
];

const whatsappLink =
  "https://wa.me/919811986166?text=Hello%20Safco,%20I%20would%20like%20to%20know%20more%20about%20your%20Ecommerce%20%26%20Logistics%20Packaging%20Solutions.";

const specData = [
  {
    title: "Scope",
    description:
      "Industries Served: E-commerce, Logistics, Courier, Quick Commerce",
  },
  {
    title: "Industry Segment",
    description: "Ecommerce & Logistics",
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
      Packaging Solutions
      <span className="text-brand-yellow"> Engineered For</span> Modern Commerce
    </h1>
  );

  return (
    <main className="bg-background">
      {/* Hero Section */}
      <Hero2
        title={title}
        badge="ECOMMERCE & LOGISTICS"
        description="Supporting restaurants, food delivery businesses, retailers, and brands with durable, customizable food delivery bags and tote bags manufactured to meet their specific requirements."
        whatsappLink={whatsappLink}
        bulletPoint={[
          "Food delivery bags, custom tote bags and bulk manufacturing",
          "Built for high-volume distribution and fulfillment",
          "Improved cargo protection, branding and operational efficiency",
        ]}
        imgUrl="/images/Industries_page_ecommerce-and-logistics.png"
        imgAlt="Safco"
      />

      <Application
        description="Purpose-built bags for food delivery, retail & professional business use."
        applications={applications}
      />

      <Benefit
        description=" Every product is engineered to deliver measurable value across
              operations, brand, and sustainability."
        benefits={benefits}
      />

      <Industry specData={specData} />

      <Advantage2 />

      <CTA2 />
    </main>
  );
}
