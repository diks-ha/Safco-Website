import { getCollections, getProducts } from "@/lib/api";
import MultiProductPage from "./MultiProductPage";
import type { Metadata } from "next";
import { CollectionInterface } from "@/lib/interface";
import { WEBSITE_CATEGORIES } from "@/lib/default-categories";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const collectionData = await getCollections(`slug=${slug}`);

  const fallback = WEBSITE_CATEGORIES.find((category) => category.slug === slug);
  const collection =
    collectionData[0] ||
    (fallback
      ? {
          name: fallback.name,
          description: `${fallback.name} manufactured for food service and retail applications.`,
          seoDescription: `${fallback.name} manufactured for food service and retail applications.`,
          seoTitle: `${fallback.name} | Safco`,
          image: fallback.imgUrl,
          engineeringImage: fallback.imgUrl,
          features: ["Custom Manufacturing", "Bulk Production", "Quality Assurance"],
          slug: fallback.slug,
        }
      : null);

  return {
    title: collection?.seoTitle || collection?.name || "My Product",
    description:
      collection?.seoDescription ||
      collection?.description ||
      "My product description",
    keywords: collection?.keywords || [],
    openGraph: {
      title: collection?.seoTitle || collection?.name || "My Product",
      description:
        collection?.seoDescription ||
        collection?.description ||
        "My product description",
      images: collection?.image
        ? [collection.image]
        : ["/products/product.jpg"],
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  const collectionData = await getCollections(`slug=${slug}`);
  const products = await getProducts(`collectionSlug=${slug}`)

  const fallback = WEBSITE_CATEGORIES.find((category) => category.slug === slug);
  const collection =
    collectionData[0] ||
    (fallback
      ? {
          name: fallback.name,
          title: fallback.name,
          description: `${fallback.name} manufactured for food service and retail applications.`,
          fullDescription: `Explore our range of ${fallback.name.toLowerCase()} for retail, food service, and business use.`,
          features: ["Custom Manufacturing", "Bulk Production", "Quality Assurance"],
          specs: "",
          image: fallback.imgUrl,
          engineeringImage: fallback.imgUrl,
          slug: fallback.slug,
        }
      : null);

  if (!collection) {
    return <div>Collection not found</div>;
  }

  return <MultiProductPage products={products} collection={collection} slug={slug} />;
}
