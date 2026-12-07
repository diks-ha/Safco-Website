import { Metadata } from "next";
import ContactClient from "./ContactClient";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Contact Safco | Get a Custom Packaging Quote",
  description:
    "Need bulk or custom bags? Contact Safco for fast quotes, sampling & order support across India. Call or email us today.",
    alternates: {
  canonical: "https://www.safco.com/contact",
}
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      url: "https://www.safco.com/contact",
      name: "Contact Safco",
      description:
        "Contact Safco for bulk orders, custom designs and fast quotes on eco-friendly packaging.",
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
            name: "Contact",
            item: "https://www.safco.com/contact",
          },
        ],
      },
      mainEntity: {
        "@type": "Organization",
        "@id": "https://www.safco.com/#organization",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "REPLACE_WITH_PHONE",
          email: "REPLACE_WITH_EMAIL",
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      },
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={schema} />
      <ContactClient />
    </>
  );
}
