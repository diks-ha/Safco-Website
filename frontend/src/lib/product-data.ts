export interface SubProduct {
  name: string;
  description: string;
  alias?: string;
  features: string[];
  image?: string;
  images?: string[]; // NEW
  subcategory?: string;
  subcategorySlug?: string;
  productId?: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  title: string;
  slug?:string;
  description: string;
  fullDescription: string;
  features?: string[] | string;
  specs: string;
  subProducts: SubProduct[];
  // color: string;
  image?: string;
  engineeringImage?: string;
}
export const productData: Record<string, ProductCategory> ={}
// export const productData: Record<string, ProductCategory> = {
//   "delivery-bags": {
//     id: "delivery-bags",
//     name: "Delivery Bags",
//     title: "Precision Engineering for the Last Mile",
//     description:
//       "High-performance thermal and non-thermal delivery solutions engineered for precision logistics.",
//     fullDescription:
//       "Our delivery bags are designed to withstand the rigors of heavy-duty daily use while maintaining internal temperatures and protecting cargo. From hot food to sensitive medical samples, we provide the perfect containment solution.",
//     features: [
//       "Thermal Insulation",
//       "Water Resistant",
//       "Reinforced Straps",
//       "Custom Branding",
//     ],
//     specs: "Material: 600D / 900D Polyester | Capacity: 30L - 80L",
//     // color: "bg-blue-50 text-blue-600",
//     engineeringImage: "/products/delivery-engineering.png",
//     subProducts: [
//       {
//         name: "Field Executive Delivery Bags",
//         alias: "E-commerce / Quick Commerce Parcel Delivery Bags",
//         description:
//           "Engineered for high-volume urban logistics and quick commerce fulfillment.",
//         image: "/products/field-executive.png",
//         features: [
//           "100-200 liters capacity options",
//           "High diagonal weight tolerance strength",
//           "Expandable options & padded for parcel safety",
//           "ERP compartments & unique ID barcodes",
//           "Water repellent & sustainable fabrics",
//           "Custom branding up to 4 colors",
//           "Worldwide door delivery service",
//         ],
//       },
      
//       {
//         name: "Paper Bags",
//         description:
//           "Advanced thermal containment solutions for maintaining culinary integrity.",
          
//         image: "/products/food-delivery.png",
        
//         features: [
//           "Advanced thermal insulation for temperature retention",
//           "Moisture proof & water proof design",
//           "Expandable storage options",
//           "Padded for parcel safety during transport",
//           "ERP compartments & unique ID barcodes",
//           "Custom branding up to 4 colors",
//           "Worldwide door delivery service",
//         ],
        
//       },
//       {
//         name: "Phlebotomy / Blood Sample Collection Bags",
//         alias: "Medical Specimen Collection Bags",
//         description:
//           "Specialized medical-grade containment for safe and secure specimen transport.",
//         image: "/products/medical-collection.png",
//         features: [
//           "Internal wall pockets for cold packs/cartridges",
//           "Advanced thermal insulation",
//           "Moisture proof & water proof construction",
//           "Padded for medical samples & instrument safety",
//           "Sustainable & water repellent fabrics",
//           "ERP compartments, unique ID barcodes & zipper pockets",
//           "Custom branding up to 4 colors",
//           "Worldwide door delivery service",
//         ],
//       },
//     ],
//   },
//   "tote-bags": {
//     id: "tote-bags",
//     name: "Tote Bags",
//     title: "Eco-Friendly Branding Solutions",
//     description:
//       "Premium eco-friendly tote solutions for retail, events, and corporate gifting.",
//     fullDescription:
//       "We manufacture high-grade tote bags using sustainable materials. Our products combine durability with premium aesthetics to serve as the perfect canvas for your brand.",
//     features: [
//       "Recycled PET Options",
//       "Heavy Duty Stitching",
//       "Pantone Matching",
//       "Washable",
//     ],
//     specs: "Material: Canvas / Non-Woven / Cotton | GSM: 80 - 400",
//     // color: "bg-green-50 text-green-600",
//     engineeringImage: "/products/tote-engineering.png",
//     subProducts: [
//       {
//         name: "Non-Woven Shopping Bags",
//         description:
//           "Versatile and sustainable carrying solutions for retail and promotional use.",
//         image: "/products/Non-Woven-Tote-Bag.jpeg",
//         features: [
//           "Made from recycled & sustainable non-woven fabric",
//           "Various print types available for high-impact branding",
//           "Vibrant color options (up to 6 colors)",
//           "Low MOQ requirements starting at 1000 bags",
//           "Reusable bag options available",
//           "Worldwide door delivery service",
//         ],
//       },
//       {
//         name: "PP-Woven Shopping Bags",
//         description:
//           "Heavy-duty laminated bags designed for maximum durability and strength.",
//         image: "/products/pp-woven-tote.png",
//         features: [
//           "Made from recyclable & sustainable woven fabric",
//           "Engineered for high-weight tolerance & heavy-duty use",
//           "Lightweight & water resistant construction",
//           "Premium laminated flexo-gravure printing",
//           "Upto 6 color branding options",
//           "Custom sizing as per specific requirements",
//           "Worldwide door delivery service",
//         ],
//       },
//       {
//         name: "Cotton Bags & Pouches",
//         description:
//           "Premium natural fabric solutions for high-end retail and eco-conscious brands.",
//         image: "/products/cotton-tote.png",
//         features: [
//           "100% Cotton, Canvas, Polyester, and Poly-cotton blends",
//           "Eco-friendly and biodegradable natural fibers",
//           "Lightweight yet exceptionally durable material",
//           "Screen, heat, rotary, flexo, and digital print options",
//           "Reusable bag available for ethical branding",
//           "Worldwide door delivery service",
//         ],
//       },
//       {
//         name: "PVC Bags",
//         description:
//           "Transparent professional-grade bags for retail, events, and gifting.",
//         image: "/products/pvc-tote.png",
//         features: [
//           "REACH compliant lead-free PVC material",
//           "Secure zipper closures for item safety",
//           "Environmentally friendly material options",
//           "High-quality screen & digital printing",
//           "Premium webbing handles & reinforced straps",
//           "100-200 micron quality for long-lasting use",
//           "Worldwide door delivery service",
//         ],
//       },
//     ],
//   },
//   // "lifestyle-bags": {
//   //   id: "lifestyle-bags",
//   //   name: "Lifestyle Bags",
//   //   title: "Sophistication for the Modern Professional",
//   //   description:
//   //     "Our lifestyle collection includes Backpacks, Beach Bags, Music Instrument Bags, Sling Bags, and Waist Bags engineered for ergonomics and durability.",
//   //   fullDescription:
//   //     "Our lifestyle range focuses on ergonomics, security, and contemporary design. We use premium fabrics to create bags that are as functional as they are beautiful.",
//   //   features: [
//   //     "Padded Laptop Sleeves",
//   //     "Anti-Theft Zippers",
//   //     "Ergonomic Design",
//   //     "Breathable Mesh",
//   //   ],
//   //   specs: "Material: Vegan Leather / Oxford Fabric | Weight: < 800g",
//   //   color: "bg-purple-50 text-purple-600",
//   //  engineeringImage: "/products/delivery-engineering.png",
//   //   subProducts: [
//   //     {
//   //       name: "Backpacks",
//   //       description:
//   //         "Versatile and ergonomic carrying solutions for school, work, and daily adventure.",
//   //       image: "/products/lifestyle-backpack.png",
//   //       features: [
//   //         "Ergonomic design for balanced weight distribution",
//   //         "Padded & multipurpose interior compartments",
//   //         "Multiple pockets for better organization",
//   //         "High-quality durable and adjustable straps",
//   //         "Durable material with exceptionally lightweight",
//   //         "Available in various vibrant colors & prints",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Beach Bags",
//   //       description:
//   //         "Extra-large stylish totes designed for leisure and coastal adventures.",
//   //       image: "/products/lifestyle-beach.png",
//   //       features: [
//   //         "Extra large space for all beach & more",
//   //         "High-quality water resistant & sand material",
//   //         "High quality available in handbag/drawstrings design",
//   //         "Lightweight & easy to carry",
//   //         "Extra large space for all beach & more",
//   //         "Stylish, eco-friendly & sustainable",
//   //       ],
//   //     },
//   //     {
//   //       name: "Music Instrument Bags",
//   //       description:
//   //         "Professional-grade protective gear for musicians and their equipment.",
//   //       image: "/products/lifestyle-instrument.png",
//   //       features: [
//   //         "Professional & acoustic with ergonomic safety design",
//   //         "Soft & heavily padded interior for instrument safety",
//   //         "Internal wall pockets for instrument safety",
//   //         "High-quality high density durable material",
//   //         "Reinforced edges & durable heavy zippers",
//   //         "Easy to carry & light-weight",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Sling Bags",
//   //       description:
//   //         "Compact and secure urban accessories for daily essentials and travel.",
//   //       image: "/products/lifestyle-sling.png",
//   //       features: [
//   //         "Multiple pockets & compartments",
//   //         "Durable & water resistant",
//   //         "Compact & lightweight",
//   //         "High-quality high density material",
//   //         "Premium quality handles & adjustable straps",
//   //         "Perfect for daily essentials",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Waist Bags",
//   //       alias: "Fanny Packs",
//   //       description:
//   //         "Hands-free convenience for an active, on-the-go modern lifestyle.",
//   //       image: "/products/lifestyle_waist-bag.png",
//   //       features: [
//   //         "Hands-free convenience",
//   //         "Secure & stable with easy-to-access",
//   //         "Compact & lightweight",
//   //         "Multiple pockets & compartments",
//   //         "Durable, water resistant, versatile & stylish",
//   //         "Perfect for active urban lifestyle",
//   //         "Ideal for travel & commute",
//   //       ],
//   //     },
//   //   ],
//   // },
//   // "kids-bags": {
//   //   id: "kids-bags",
//   //   name: "Kids Bags & Essentials",
//   //   title: "Ergonomics and Safety for the Next Generation",
//   //   description:
//   //     "Our kids collection includes School Backpacks, Self-Coloring Bags, Return-Gift Bags, Play Tents, and Diaper Bags designed for safety and creativity.",
//   //   fullDescription:
//   //     "Designed with pediatric ergonomics in mind, our kids' range ensures balanced weight distribution and uses only child-safe materials. From school essentials to creative play, we prioritize the safety and joy of the next generation.",
//   //   features: [
//   //     "BPA Free Materials",
//   //     "Reflective Safety Strips",
//   //     "Lightweight Frame",
//   //     "Easy-clean Lining",
//   //   ],
//   //   specs: "Safety: Non-Toxic Certified | Age range: 3 - 12 years",
//   //   color: "bg-yellow-50 text-yellow-600",
//   //   engineeringImage: "/products/delivery-engineering.png",
//   //   subProducts: [
//   //     {
//   //       name: "Kids Bags & Backpacks",
//   //       description:
//   //         "Vibrant and ergonomic backpacks designed for daily school and travel use.",
//   //       image: "/products/kids-backpack.png",
//   //       features: [
//   //         "Kids School Backpacks",
//   //         "Casual & Travel Backpacks",
//   //         "Ergonomic & Safety design",
//   //         "Durable & light weight",
//   //         "Vibrant colors & artistic prints",
//   //         "Easy to carry & Adjustable straps",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Self-Coloring Creative Bags",
//   //       description:
//   //         "Reusable bags featuring 'color-your-own' designs to encourage self-expression.",
//   //       image: "/products/kids-self-coloring.png",
//   //       features: [
//   //         "100% Cotton & Non-Woven fabric",
//   //         "DIY self-coloring creative design",
//   //         "Reusable & Eco-friendly",
//   //         "Durable & High-weight tolerance",
//   //         "Easy to carry & light-weight",
//   //         "Ideal for school projects & gifting",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Birthday Return-Gift Bags",
//   //       description:
//   //         "Customizable high-quality bags perfect for party favors and celebrations.",
//   //       image: "/products/kids-return-gift.png",
//   //       features: [
//   //         "Various themes like Superheroes/Princess",
//   //         "Non-woven & laminated quality fabric",
//   //         "Reusable packaging bags",
//   //         "Vibrant & eco-friendly print",
//   //         "Low MOQ starting from 50-100 bags",
//   //         "Customized corporate gifting & events",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Activity Aprons & Chef Caps",
//   //       description:
//   //         "Protective and durable gear for creative play, art, and cooking.",
//   //       image: "/products/kids_apron_and_chef_cap.png",
//   //       features: [
//   //         "Art & Play protective activity aprons",
//   //         "Durable & easy-to-wash material",
//   //         "Adjustable neck & waist straps",
//   //         "Includes matching chef caps",
//   //         "Multiple front pockets for tools",
//   //         "Promotes creative play & learning",
//   //         "Lightweight & high-quality construction",
//   //       ],
//   //     },
//   //     {
//   //       name: "Kids Play Tents",
//   //       description:
//   //         "Spacious and portable indoor/outdoor tents for safe imaginative play.",
//   //       image: "/products/kids-kids-tent.png",
//   //       features: [
//   //         "Spacious and cozy for multiple kids",
//   //         "Portable & quick-fold structure",
//   //         "Lightweight yet sturdy frame",
//   //         "High-quality weather resistant fabric",
//   //         "Stable structure for safety",
//   //         "Ideal for indoor & outdoor play",
//   //       ],
//   //     },
//   //     {
//   //       name: "Diaper Bags",
//   //       description:
//   //         "Organized and ergonomic solutions for the modern parent on the go.",
//   //       image: "/products/kids-engineering.png",
//   //       features: [
//   //         "Spacious & organized interior",
//   //         "Multiple pockets & dedicated compartments",
//   //         "Lightweight & easy to carry",
//   //         "High-quality durable fabric",
//   //         "Professional industrial construction",
//   //         "Ideal for travel & on the go",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //   ],
//   // },
//   // inflight: {
//   //   id: "inflight",
//   //   name: "Inflight Consumables",
//   //   title: "Aviation-Grade Compliance & Passenger Comfort",
//   //   description:
//   //     "Specialized cabin-ready solutions meeting stringent aviation safety and weight standards.",
//   //   fullDescription:
//   //     "Meeting global aviation standards, our inflight range focuses on hygiene, passenger comfort, and operational efficiency. From disposable headrest covers to insulated crew essentials, we provide a comprehensive portfolio for commercial and private aviation.",
//   //   features: [
//   //     "FAA/EASA Compliance",
//   //     "Fire Retardant Materials",
//   //     "Custom Branding",
//   //     "Lightweight Engineering",
//   //   ],
//   //   specs: "Material: Non-woven / Cotton / Recyclable Paper | Certified Safety",
//   //   color: "bg-sky-50 text-sky-600",
//   //    engineeringImage: "/products/delivery-engineering.png",
//   //   subProducts: [
//   //     {
//   //       name: "Non-woven Headrest Covers",
//   //       description:
//   //         "Disposable and hygienic headrest protection for airline and passenger safety.",
//   //       image: "/products/Inflight-Consumables-Non-woven-Headrest-Covers.png",
//   //       features: [
//   //         "High-quality non-woven fabric",
//   //         "Available in various colors and sizes",
//   //         "Customizable with airline branding",
//   //         "Soft and comfortable for passengers",
//   //         "Eco-friendly and cost-effective",
//   //         "Disposable & highly hygienic",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Pillow Covers / Linens",
//   //       description:
//   //         "Premium quality pillow covers designed for enhanced passenger comfort.",
//   //       image: "/products/inflight-Consumables__pillow_covers.png",
//   //       features: [
//   //         "Soft, breathable, and skin-friendly",
//   //         "High-weight tolerance and durability",
//   //         "Available in multiple sizes and fabrics",
//   //         "Hygienic and sterile packaging",
//   //         "Ideal for long-haul flights",
//   //         "Flame retardant technical standards",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Amenity Kits & Pouches",
//   //       description:
//   //         "Customizable premium pouches for luxury business and first-class travel.",
//   //          image: "/products/inflight_consumables_Amenity-Kits-Pouches.png",
//   //       features: [
//   //         "Durable and high-quality construction",
//   //         "Sophisticated and elegant designs",
//   //         "Multiple compartments for essentials",
//   //         "Eco-friendly and sustainable materials",
//   //         "Ideal for business and first-class",
//   //         "Custom branding and handle options",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Disposable Pillow Cases",
//   //       description:
//   //         "Lightweight and sterile pillow protection for high-volume cabin use.",
//   //          image: "/products/inflight_consumable_disposable_pillow.png",
//   //       features: [
//   //         "Hygienic and sterile pillow protection",
//   //         "Lightweight and easy to place",
//   //         "High-quality breathable non-woven",
//   //         "Available in custom sizes",
//   //         "Eco-friendly and biodegradable options",
//   //         "Cost-effective for bulk airline use",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Duty Free Paper Bags",
//   //       description:
//   //         "High-strength premium paper bags for luxury inflight retail.",
//   //          image: "/products/inflight_consumable_duty_free_bag.png",
//   //       features: [
//   //         "High-strength durable paper bags",
//   //         "Premium finish and luxury look",
//   //         "Environmentally friendly & recyclable",
//   //         "High weight tolerance for bottles/gifts",
//   //         "Vibrant and high-quality printing",
//   //         "Customized branding and handles",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Inflight Slippers",
//   //       description:
//   //         "Soft, comfortable hotel-style slippers for ultimate in-cabin relaxation.",
//   //          image: "/products/inflight_consumables_slipper.png",
//   //       features: [
//   //         "Soft and comfortable hotel-style slippers",
//   //         "Anti-slip and durable soles",
//   //         "Premium-quality fleece/washable fabric",
//   //         "Hygienic individual packaging",
//   //         "Available in standard and large sizes",
//   //         "Customizable with airline logos",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Toiletries & Kits",
//   //       description:
//   //         "Hygienically packed essential kits compliant with aviation standards.",
//   //          image: "/products/inflight_consumable_flight_kit.png",
//   //       features: [
//   //         "Complete set of essential toiletries",
//   //         "High-quality toothbrushes and soaps",
//   //         "Travel-sized lotions and sanitizers",
//   //         "Hygienically packed for passenger use",
//   //         "Compliant with aviation standards (TSA)",
//   //         "Ideal for overnight and luxury kits",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Cabin Crew Aprons",
//   //       description:
//   //         "Professional protective activity aprons designed for inflight service efficiency.",
//   //          image: "/products/inflight_consumable_apron.png",
//   //       features: [
//   //         "Professional grade inflight aprons",
//   //         "Durable and easy-to-wash material",
//   //         "Adjustable neck and waist straps",
//   //         "Uniform matching capabilities",
//   //         "Multiple front pockets for tools",
//   //         "Comfortable for long service hours",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Insulated Oven Mittens",
//   //       description:
//   //         "High-heat resistant protective gloves for safe galley food preparation.",
//   //          image: "/products/inflight_consumable_miitens.png",
//   //       features: [
//   //         "High-heat resistant protective gloves",
//   //         "Heavy-duty insulated cotton fabric",
//   //         "Long-lasting and durable construction",
//   //         "Ergonomic grip for safe handling",
//   //         "Easy to clean and maintain",
//   //         "Aviation industry-standard protection",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //     {
//   //       name: "Aluminum Cooler Bags",
//   //       description:
//   //         "Thermal isolation solutions for maintaining catering food integrity.",
//   //          image: "/products/inflight_consumables_cooler_bag.png",
//   //       features: [
//   //         "Food and beverage thermal isolation",
//   //         "High-performance insulated lining",
//   //         "Water-resistant and durable exterior",
//   //         "Available in various capacities",
//   //         "Ergonomic handles and shoulder straps",
//   //         "Ideal for catering and meal service",
//   //         "Worldwide door delivery service",
//   //       ],
//   //     },
//   //   ],
//   // },
//   // storage: {
//   //   id: "storage",
//   //   name: "Storage Organizers & Utility Bags",
//   //   title: "Streamlined Industrial & Home Organization",
//   //   description:
//   //     "Industrial-grade storage solutions for home, office, and warehouse management.",
//   //   fullDescription:
//   //     "Our organizers are built for high-volume use. We utilize high-density materials to provide stackable, durable storage for any environment. These solutions are designed to be dust-proof, breathable, and exceptionally durable for long-term storage.",
//   //   features: [
//   //     "Stackable Design",
//   //     "Clear Vision Panels",
//   //     "Dual Handle Support",
//   //     "Dust Proof",
//   //   ],
//   //   specs: "Material: PP / PVC / PE Textured | Load: Up to 25kg",
//   //   color: "bg-slate-50 text-slate-600",
//   //    engineeringImage: "/products/delivery-engineering.png",
//   //   subProducts: [
//   //     {
//   //       name: "Laundry Bags & Baskets",
//   //       description:
//   //         "Durable and collapsible textile containers for high-volume laundry management.",
//   //          image: "/products/Laundry-Bags-Baskets.png",
//   //       features: [
//   //         "Heavy-duty fabric with reinforced structural stitching",
//   //         "Collapsible frames for space-optimized storage",
//   //         "Moisture-resistant lining to prevent odors",
//   //         "Dual handle support for easy transport",
//   //         "Available in various sizes and textile options",
//   //         "Industrial-grade durability for long-term use",
//   //       ],
//   //     },
//   //     {
//   //       name: "Multi-Utility Storage Pouches",
//   //       description:
//   //         "Clear-panel organizers for easy identification and secure storage.",
//   //          image: "/products/Multi-Utility Storage-Pouches.png",
//   //       features: [
//   //         "Clear vision panels for rapid item identification",
//   //         "Durable industrial-grade zippers and closures",
//   //         "High-density fabric protecting against dust",
//   //         "Space-saving stackable design profile",
//   //         "Custom sizing and branding available",
//   //         "Versatile for industrial, office, and home use",
//   //       ],
//   //     },
//   //     {
//   //       name: "Blanket & Wardrobe Covers",
//   //       description:
//   //         "Breathable and dust-proof protection for garments and household textiles.",
//   //          image: "/products/Blanket-Wardrobe-Covers.png",
//   //       features: [
//   //         "Dust-proof environmental protection for textiles",
//   //         "Breathable fabric keeps garments fresh and clean",
//   //         "Full-length secure zipper closures",
//   //         "Integrated handle support for easy handling",
//   //         "See-through window for rapid content viewing",
//   //         "Reusable and eco-friendly material choice",
//   //       ],
//   //     },
//   //     {
//   //       name: "Industrial Storage Cubes",
//   //       description:
//   //         "Stackable high-density cubes for organized warehouse and closet management.",
//   //          image: "/products/Industrial-Storage-Cubes.png",
//   //       features: [
//   //         "High-density material for stackable strength",
//   //         "Structured frame ensuring shape retention",
//   //         "Airtight or breathable fabric options",
//   //         "Triple-seal technology for vacuum versions",
//   //         "Protect against moisture, insects, and dust",
//   //         "Industrial load-bearing capacity",
//   //       ],
//   //     },
//   //   ],
//   // },
// };
