/**
 * Default Safco product categories used by the website navbar and CMS.
 * Slugs map to frontend URLs: /products/{slug}
 */
const DEFAULT_CATALOG = [
  {
    name: "Paper Bags",
    slug: "paper-bags",
    description: "Paper bags for food service, retail, and takeaway packaging.",
    subcategories: [
      "Flat Handle Bags",
      "Twisted Handle Bags",
      "SOS Bags",
      "V-Bottom / Flat Satchel Bags",
      "Lined Kraft Bags",
    ],
  },
  {
    name: "Foil Rolls & Foil",
    slug: "foil-roll-and-foil",
    description: "Aluminium foil rolls and foil bag packaging.",
    subcategories: ["Foil Rolls", "Foil Bags"],
  },
  {
    name: "Paper Sheets",
    slug: "paper-sheets",
    description: "Paper sheets for baking, wrapping, and food service.",
    subcategories: [
      "Greaseproof Sheets",
      "Kraft Paper Sheets",
      "Baking Paper Sheets",
      "Silicone Paper Sheets",
      "Glassine Sheets",
    ],
  },
  {
    name: "Paper Plates",
    slug: "paper-plates",
    description: "Disposable paper plates for food service and events.",
    subcategories: ["Disposable Paper Plates"],
  },
];

function getSubcategoriesForSlug(slug) {
  const category = DEFAULT_CATALOG.find((item) => item.slug === slug);
  return category?.subcategories || [];
}

module.exports = DEFAULT_CATALOG;
module.exports.getSubcategoriesForSlug = getSubcategoriesForSlug;
