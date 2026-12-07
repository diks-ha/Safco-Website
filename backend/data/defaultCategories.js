/** Must match CMS/server/src/config/defaultCatalog.js */
export const WEBSITE_CATEGORIES = [
  { name: 'Delivery Bags', slug: 'delivery-bags' },
  { name: 'Tote Bags', slug: 'tote-bags' },
  { name: 'Lifestyle Bags', slug: 'lifestyle-bags' },
  { name: 'Kids Bags & Essentials', slug: 'kids-bags' },
  { name: 'Inflight Consumables', slug: 'inflight' },
  { name: 'Storage Organizers & Utility Bags', slug: 'storage' },
]

export const SUBCATEGORIES_BY_SLUG = {
  'delivery-bags': [
    'Field Executive Delivery Bags',
    'Food Delivery Bags',
    'Phlebotomy / Blood Sample Collection Bags',
  ],
  'tote-bags': [
    'Non-Woven Shopping Bags',
    'PP-Woven Shopping Bags',
    'Cotton Bags & Pouches',
    'PVC Bags',
  ],
  'lifestyle-bags': ['Backpacks', 'Beach Bags', 'Music Instrument Bags', 'Sling Bags', 'Waist Bags'],
  'kids-bags': [
    'Kids Bags & Backpacks',
    'Self-Coloring Creative Bags',
    'Birthday Return-Gift Bags',
    'Activity Aprons & Chef Caps',
    'Kids Play Tents',
    'Diaper Bags',
  ],
  inflight: [
    'Non-woven Headrest Covers',
    'Pillow Covers / Linens',
    'Amenity Kits & Pouches',
    'Disposable Pillow Cases',
    'Duty Free Paper Bags',
    'Inflight Slippers',
    'Toiletries & Kits',
    'Cabin Crew Aprons',
    'Insulated Oven Mittens',
    'Aluminum Cooler Bags',
  ],
  storage: [
    'Laundry Bags & Baskets',
    'Multi-Utility Storage Pouches',
    'Blanket & Wardrobe Covers',
    'Industrial Storage Cubes',
  ],
}

export const getSubcategoriesForSlug = (slug) => SUBCATEGORIES_BY_SLUG[slug] || []

export const mergeCollectionOptions = (apiCollections = []) => {
  const bySlug = new Map()

  WEBSITE_CATEGORIES.forEach((category) => {
    bySlug.set(category.slug, {
      id: category.slug,
      name: category.name,
      slug: category.slug,
    })
  })

  apiCollections.forEach((collection) => {
    const slug = collection.slug || collection.id
    if (!slug) return
    bySlug.set(slug, {
      id: collection.id || slug,
      name: collection.name,
      slug,
      ...collection,
    })
  })

  return WEBSITE_CATEGORIES.map(
    (category) => bySlug.get(category.slug) || category,
  )
}
