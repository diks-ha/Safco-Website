import { productData } from "@/lib/product-data";
import { getProducts } from "@/lib/api";
import { notFound } from "next/navigation";
import ProductDetailsClient from "@/components/ProductDetailsClient";
import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";

type Props = {
  params: Promise<{
    slug: string;
    name: string;
  }>;
};

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}



export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, name } = await params;
  const products = await getProducts(`collectionSlug=${slug}`);


  const product = products.find(
    (product:any) =>
      product.name
        .toLowerCase()
        .replace(/[^a-zA-Z0-9\s]/g, "")
        .replace(/\s+/g, "-")
        .trim() === name.trim(),
  );


  if (!product) {
    return { title: "Product Not Found | Safco" };
  }

  return {
    title: `${product.name} | Custom Branded Bulk | Safco`,
    description:
      product.description ||
      "Custom eco-friendly bags built for durability, branding and bulk orders. Request a free sample now.",
  };
}

export default async function Page({ params }: Props) {
  const { slug, name } = await params;

  const products = await getProducts(`collectionSlug=${slug}`);


  const product = products.find(
    (product:any) =>
      product.name
        .toLowerCase()
        .replace(/[^a-zA-Z0-9\s]/g, "")
        .replace(/\s+/g, "-")
        .trim() === name.trim(),
  );


  if (!product) {
    notFound();
  }

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        image: product.image
          ? [product.image]
          : ["https://www.safco.com/assets/products/default.jpg"],
        description:
          product.description ||
          "Custom eco-friendly bags built for durability, branding and bulk orders.",
        brand: {
          "@type": "Brand",
          name: "Safco",
        },
        manufacturer: {
          "@id": "https://www.safco.com/#organization",
        },
        url: `https://www.safco.com/products/${slug}/${name}`,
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
            {
              "@type": "ListItem",
              position: 3,
              name: slug,
              item: `https://www.safco.com/products/${slug}`,
            },
            {
              "@type": "ListItem",
              position: 4,
              name: product.name,
              item: `https://www.safco.com/products/${slug}/${name}`,
            },
          ],
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <ProductDetailsClient product={product} categoryId={slug} slug={name} />
    </>
  );
}
