import { productData, ProductCategory, SubProduct } from "./product-data";
import { WEBSITE_CATEGORIES } from "./default-categories";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

type IProduct = {
  _id: string;
  name: string;
  sku?: string;
  slug?:string;
  alias?: string;
  collection?: string;
  collectionSlug?: string;
  subcategory?: string;
  subcategorySlug?: string;
  description?: string;
  features?: string[];
  assets?: string[];
  variants?: { name: string; values: string[] }[];
  dimensions?: string;
  height?: string;
  width?: string;
  price?: number;
  isLive?: boolean;
};

type ICollection = {
  _id: string;
  name: string;
  slug?: string;
  description?: string;
  fullDescription?: string;
  features?: string[];
  specs?: string;
  // color?: string;
  image?: string; // also add this if not already present
  engineeringImage?: string; // NEW
  isLive?: boolean;
};

export interface BlogData {
  _id?: string;
  title: string;
  author: string;
  excerpt: string;
  status: string;
  content: string;
  seoTitle: string;
  seoDescription: string;
  image?: string;
  date: string;
  slug: string | undefined;
}


export async function getCollections(query?: string) {
  try {
    const url = query
      ? `${API_URL}/api/collections?${query}`
      : `${API_URL}/api/collections`;

    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
      console.error("Collections API failed:", res.status);
      return [];
    }

    return await res.json();
  } catch (error) {
    console.error("Collections fetch error:", error);
    return [];
  }
}
export async function getProducts(query?: string) {
  try {
    const url = query
      ? `${API_URL}/api/products?${query}`
      : `${API_URL}/api/products`;

    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
      console.error("Products API failed:", res.status);
      return [];
    }

    return await res.json();
  } catch (error) {
    console.error("Products fetch error:", error);
    return [];
  }
}

export async function submitContactQuery(
  payload: any,
): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${API_URL}/queries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      return {
        success: false,
        error:
          data?.message || "Unable to submit your message. Please try again.",
      };
    }

    return { success: true };
  } catch {
    return {
      success: false,
      error: "Unable to reach the server. Please try again later.",
    };
  }
}
















