import { Metadata } from "next";
import AboutClient from "./AboutClient";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About Safco | Bag Manufacturer Since 1985",
  description:
    "From a 5-employee unit in 1985 to a leading eco-friendly packaging manufacturer – discover our story, quality & commitment.",
    alternates: {
  canonical: "https://www.safco.com/about",
}
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      url: "https://www.safco.com/about",
      name: "About Safco",
      description:
        "From a 5-employee unit in 1985 to a leading eco-friendly packaging manufacturer, discover Safco's story, quality and commitment.",
      mainEntity: {
        "@id": "https://www.safco.com/#organization",
      },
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
            name: "About",
            item: "https://www.safco.com/about",
          },
        ],
      },
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={schema} />
      <AboutClient />
    </>
  );
}