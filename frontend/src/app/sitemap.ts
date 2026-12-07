// import { getCollections } from "@/lib/api";
// import type { MetadataRoute } from "next";

// export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

//   const collections = await getCollections("isLive=true");

//   return [
//     {
//       url: "https://www.safco.com/",
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 1,
//     },
//     {
//       url: "https://www.safco.com/products",
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },
//     ...collections.map((collection: any) => ({
//       url: `https://www.safco.com/products/${collection.slug}`,
//       lastModified: new Date(collection.updatedAt),
//       priority: 0.8,
//     })),
//     {
//       url: "https://www.safco.com/industries",
//       lastModified: new Date(),
//       changeFrequency: "monthly",
//       priority: 0.7,
//     },
//     {
//       url: "https://www.safco.com/solutions/bag-manufacturing",
//       lastModified: new Date(),
//       changeFrequency: "monthly",
//       priority: 0.7,
//     },
//     {
//       url: "https://www.safco.com/solutions/design",
//       lastModified: new Date(),
//       changeFrequency: "monthly",
//       priority: 0.7,
//     },
//     {
//       url: "https://www.safco.com/blogs",
//       lastModified: new Date(),
//       changeFrequency: "monthly",
//       priority: 0.6,
//     },
//     {
//       url: "https://www.safco.com/about",
//       lastModified: new Date(),
//       changeFrequency: "monthly",
//       priority: 0.6,
//     },
//     {
//       url: "https://www.safco.com/contact",
//       lastModified: new Date(),
//       changeFrequency: "monthly",
//       priority: 0.6,
//     },

//     {
//       url: "https://www.safco.com/privacy",
//       lastModified: new Date(),
//       changeFrequency: "yearly",
//       priority: 0.3,
//     },
//     {
//       url: "https://www.safco.com/terms",
//       lastModified: new Date(),
//       changeFrequency: "yearly",
//       priority: 0.3,
//     },
//   ];
// }
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.safco.com";

  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/products`,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    // Delivery Bags
    {
      url: `${baseUrl}/products/delivery-bags`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/delivery-bags/field-executive-delivery-bags`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/products/delivery-bags/food-delivery-bags`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/products/delivery-bags/phlebotomy-blood-sample-collection-bags`,
      changeFrequency: "monthly",
      priority: 0.7,
    },

    // Tote Bags
    {
      url: `${baseUrl}/products/tote-bags`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/tote-bags/nonwoven-shopping-bags`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/products/tote-bags/ppwoven-shopping-bags`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/products/tote-bags/cotton-bags-pouches`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/products/tote-bags/pvc-bags`,
      changeFrequency: "monthly",
      priority: 0.7,
    },

    // Industries
    {
      url: `${baseUrl}/industries`,
      changeFrequency: "monthly",
      priority: 0.7,
    },

    // Solutions
    {
      url: `${baseUrl}/solutions/bag-manufacturing`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/solutions/design`,
      changeFrequency: "monthly",
      priority: 0.7,
    },

    // Locations (export landing pages)
    {
      url: `${baseUrl}/delivery-bag-manufacturer-in-dubai`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tote-bag-manufacturers-in-dubai`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/delivery-bag-manufacturer-in-libya`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tote-bag-manufacturers-in-libya`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/delivery-bag-manufacturer-in-oman`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tote-bag-manufacturers-in-oman`,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // Blogs
    {
      url: `${baseUrl}/blogs`,
      changeFrequency: "weekly",
      priority: 0.6,
    },

    // Company
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.6,
    },

    // Legal
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}