/** Must match backend/config/defaultCatalog.js */
export const WEBSITE_CATEGORIES = [
  {
    id: "paper-bags",
    name: "Paper Bags",
    slug: "paper-bags",
    href: "/products/paper-bags",
    imgUrl: "/images/safco-paper-bags.jpg",
  },
  {
    id: "foil-roll-and-foil",
    name: "Foil Rolls & Foil",
    slug: "foil-roll-and-foil",
    href: "/products/foil-roll-and-foil",
    imgUrl: "/images/safco-foil-rolls.jpg",
  },
  {
    id: "paper-sheets",
    name: "Paper Sheets",
    slug: "paper-sheets",
    href: "/products/paper-sheets",
    imgUrl: "/images/safco-paper-sheets.jpg",
  },
  {
    id: "paper-plates",
    name: "Paper Plates",
    slug: "paper-plates",
    href: "/products/paper-plates",
    imgUrl: "/images/safco-paper-plates.jpg",
  },
] as const;

export const categoryHref = (slug: string) => `/products/${slug}`;

const SUBCATEGORY_FALLBACKS: Record<string, string[]> = {
  "paper-bags": [
    "Flat Handle Bags",
    "Twisted Handle Bags",
    "SOS Bags",
    "V-Bottom / Flat Satchel Bags",
    "Lined Kraft Bags",
  ],
  "foil-roll-and-foil": ["Foil Rolls", "Foil Bags"],
  "paper-sheets": [
    "Greaseproof Sheets",
    "Kraft Paper Sheets",
    "Baking Paper Sheets",
    "Silicone Paper Sheets",
    "Glassine Sheets",
  ],
  "paper-plates": ["Disposable Paper Plates"],
};

export function getSubcategoriesForSlug(slug: string): string[] {
  return SUBCATEGORY_FALLBACKS[slug] || [];
}
