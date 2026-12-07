import { getCollections, getProducts } from "@/lib/api";
import MultiProductPage from "./MultiProductPage";
import type { Metadata } from "next";
import { CollectionInterface } from "@/lib/interface";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const collectionData = await getCollections(`slug=${slug}`);

  const collection = collectionData[0];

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

  const collection = collectionData[0];

  if (!collection) {
    return <div>Collection not found</div>;
  }

  return <MultiProductPage products={products} collection={collection} slug={slug} />;
}
