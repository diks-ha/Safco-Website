import { Metadata } from "next";
import ProductsClient from "./CollectionClient";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Eco-Friendly Packaging Bags: Delivery & Tote Bags",
  description:
    "Explore delivery bags, tote bags & custom packaging solutions built for Indian businesses. 1000+ clients served. Request bulk pricing now.",
    alternates:{
      canonical:"https://www.safco.com/products"
    }
};
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Eco-Friendly Packaging Bags: Delivery & Tote Bags",
      url: "https://www.safco.com/products",
      description:
        "Explore delivery bags, tote bags & custom packaging solutions built for Indian businesses.",
      isPartOf: {
        "@id": "https://www.safco.com/#website",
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
            name: "Products",
            item: "https://www.safco.com/products",
          },
        ],
      },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Delivery Bags",
            url: "https://www.safco.com/products/delivery-bags",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Tote Bags",
            url: "https://www.safco.com/products/tote-bags",
          },
        ],
      },
    },
  ],
};
export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <ProductsClient />
    </>
  );
}
