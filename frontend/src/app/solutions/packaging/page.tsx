
import CTA2 from "@/sections/CTA2";
import Hero2 from "@/sections/Hero2";
import Capabilities from "@/sections/Capabilities";
import Advantage from "@/sections/Advantage";
import Industries2 from "@/sections/Industries2";
import Process2 from "@/sections/Process2";
import WhyChooseUs2 from "@/sections/WhyChooseUs2";

const whatsappLink =
  "https://wa.me/919811986166?text=Hello%20Safco,%20I%20am%20interested%20in%20your%20Packaging%20Solutions.";

const capabilities = [
  {
    icon: "package",
    title: "Flexible Packaging",
    description:
      "Custom flexible packaging solutions designed for protection, branding and logistics efficiency.",
  },
  {
    icon: "boxes",
    title: "Industrial Packaging",
    description:
      "Heavy-duty industrial packaging engineered for manufacturing and distribution environments.",
  },
  {
    icon: "shoppingBag",
    title: "Retail Packaging",
    description:
      "Retail-ready packaging solutions that improve shelf presence and customer experience.",
  },
  {
    icon: "package",
    title: "Promotional Packaging",
    description:
      "Custom promotional packaging for campaigns, gifting and brand activations.",
  },
  {
    icon: "layers3",
    title: "Sustainable Materials",
    description:
      "Eco-friendly packaging materials supporting sustainability and compliance goals.",
  },
  {
    icon: "badgeCheck",
    title: "Custom Branding",
    description:
      "Advanced branding options including printing, embossing and finishing solutions.",
  },
];

const advantages = [
  {
    title: "Reduced Transportation Damage",
    description:
      "Durable packaging and protective solutions designed to minimize damage during handling, shipping, and storage, ensuring products arrive safely.",
  },
  {
    title: "Improved Shelf Presentation",
    description:
      "Packaging designed to enhance product visibility, strengthen brand appeal, and create a professional, eye-catching display on retail shelves.",
  },
  {
    title: "Sustainable Material Options",
    description:
      "Eco-conscious material choices that support sustainability goals while maintaining the durability, quality, and performance your products require.",
  },
  {
    title: "Lightweight Construction",
    description:
      "Engineered with lightweight materials to reduce handling and shipping costs while maintaining strength, durability, and reliable performance.",
  },
  {
    title: "Supply Chain Efficiency",
    description:
      "Optimized manufacturing and logistics processes that improve delivery timelines, reduce disruptions, and ensure a reliable flow of products.",
  },
  {
    title: "Scalable Manufacturing",
    description:
      "Flexible production capabilities that efficiently adapt to growing demand while maintaining consistent quality, precision, and delivery timelines.",
  },
];

const industries = [
  "FMCG",
  "Retail",
  "Logistics",
  "Healthcare",
  "Corporate Brands",
  "Distribution Networks",
];

const workflow = [
  {
    step: "01",
    title: "Requirement Analysis",
    description:
      "Review packaging requirements, usage conditions, regulations and logistics constraints.",
  },
  {
    step: "02",
    title: "Structural Design",
    description:
      "Develop structural packaging concepts focused on protection and usability.",
  },
  {
    step: "03",
    title: "Material Selection",
    description:
      "Choose suitable materials based on product, transport and sustainability needs.",
  },
  {
    step: "04",
    title: "Sampling",
    description:
      "Prototype development and testing for functionality and performance validation.",
  },
  {
    step: "05",
    title: "Production",
    description:
      "Large-scale manufacturing following approved specifications and quality standards.",
  },
  {
    step: "06",
    title: "Dispatch",
    description:
      "Efficient packaging distribution with documentation and logistics support.",
  },
];

const whyChoosePoint = [
              "Engineering-led approach to structural integrity and product protection",
              "Sustainable material options without cost penalties at scale",
              "Retail-ready packaging that meets shelf compliance standards",
              "Global dispatch capability with documentation for cross-border trade",
            ]

export default function page() {
  const title = (
    <h1 className="mt-6 text-4xl lg:text-5xl font-bold leading-tight text-white">
      Smart Packaging
      <span className="text-brand-yellow"> Engineered For Protection </span> &
      Performance
    </h1>
  );

  const whyChooseTitle = (
    <h2 className="text-4xl md:text-5xl text-primary">
       Why Leading Supply 
      <span className="text-secondary">
        {" "}
        Chains Trust Safco For Packaging
      </span>
    </h2>
  );

  return (
    <main className="bg-white">
      <Hero2
        badge="Packaging Solutions"
        title={title}
        description="Safco delivers packaging systems designed to improve product
            protection, optimize logistics performance and strengthen brand
            visibility across retail and industrial supply chains."
        whatsappLink={whatsappLink}
        imgUrl="/images/packaging-smart_solutions.png"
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
