import type { Metadata } from "next";

interface MetadataData {
  title?: string;
  description?: string;
  image?: string;
  keywords?: string[];
}

export function createMetadata(data: MetadataData): Metadata {
  const title = data.title || "My Website";
  const description = data.description || "";

  return {
    title,
    description,

    keywords: data.keywords,

    openGraph: {
      title,
      description,
      type: "website",
      ...(data.image && {
        images: [
          {
            url: data.image,
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
      }),
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(data.image && {
        images: [data.image],
      }),
    },
  };
}