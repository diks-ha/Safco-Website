// "use client";
// import { fadeUp } from "@/lib/animations";
// import { productData, SubProduct } from "@/lib/product-data";
// import { notFound, useParams } from "next/navigation";
// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import { CheckCircle2, Package } from "lucide-react";
// import WhatsAppButton from "@/components/WhatsAppButton";
// import MediaPlaceholder from "@/components/MediaPlaceholder";
// import Image from "next/image";

// type Props = {
//   params: Promise<{ id: string; name: string }>;
// };

// export default async function Page({ params }: Props) {
//   const { id, name } = await params;

//   const [product, setProduct] = useState<SubProduct | null>(() => {
//     // Instantly load static data on initial mount to eliminate layout shifting and loading spinners
//     const category = productData[id];
// console.log(id, name)
//     useEffect(() => {
//       console.log(category, id);
//     }, []);

//     if (id) {
//       console.log(category, id);
//     }

//     if (!category) return null;

//     return (
//       category.subProducts.find(
//         (item) =>
//           item.name
//             .toLocaleLowerCase()
//             .replace(/[^a-zA-Z0-9\s]/g, "")
//             .replace(/\s+/g, "-") === name,
//       ) ?? null
//     );
//   });

//   //   if ( !product) {
//   //   return (
//   //     <div className="min-h-screen bg-primary flex items-center justify-center">
//   //       <div className="w-12 h-12 border-4 border-brand-yellow border-t-transparent rounded-full animate-spin" />
//   //     </div>
//   //   );
//   // }

//   if (!product) {
//     return notFound();
//   }

//   return product ? (
//     <motion.div
//       initial="initial"
//       whileInView="animate"
//       viewport={{ once: true, margin: "-100px" }}
//       variants={fadeUp}
//       className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white p-8 md:p-16 border border-gray-100 shadow-[0_20px_50px_rgb(0,0,0,0.04)] hover:shadow-[0_40px_80px_rgb(0,0,0,0.08)] transition-all duration-700 group overflow-hidden relative scroll-mt-32"
//     >
//       <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-brand-yellow/10 transition-colors" />

//       <div className="relative lg:order-2 aspect-square h-full rounded-[3rem] overflow-hidden bg-gray-50 group-hover:bg-gray-100 transition-colors duration-500">
//         <MediaPlaceholder
//           aspect="square"
//           src={product.image}
//           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//         />

//         {/* Floating Info Tag */}
//         <div className="absolute bottom-8 hidden md:block left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-2xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-1">
//                 Production
//               </p>
//               <p className="text-sm font-bold text-primary italic">
//                 High-Precision Build
//               </p>
//             </div>
//             <div className="flex -space-x-2">
//               {[1, 2, 3].map((i) => {
//                 const randomNumber = Math.floor(Math.random() * 6) + 1;

//                 return (
//                   <Image
//                     key={i}
//                     width={500}
//                     height={500}
//                     src={`/users/user-${randomNumber}.png`}
//                     alt=""
//                     className="w-10 h-10 rounded-full border-2 border-white"
//                   />
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="relative z-10">
//         <div className="flex items-center gap-4 mb-8">
//           <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-brand-yellow">
//             <Package className="w-6 h-6" />
//           </div>
//           <div>
//             <span className="text-[10px] font-bold text-brand-yellow uppercase tracking-[0.2em] block mb-1">
//               {id || "Professional Grade"}
//             </span>
//             <h3 className="text-2xl md:text-3xl font-extrabold text-primary">
//               {product.name}
//             </h3>
//           </div>
//         </div>

//         {product.alias && (
//           <p className="text-xs font-bold text-text-secondary uppercase tracking-widest mb-6 bg-gray-50 inline-block px-3 py-1 rounded-full">
//             {product.alias}
//           </p>
//         )}

//         <p className="text-text-secondary text-lg leading-relaxed mb-8">
//           {product.description}
//         </p>

//         <div className="space-y-4 mb-10">
//           {product.features.map((feature, fIndex) => (
//             <div key={fIndex} className="flex items-start gap-3">
//               <CheckCircle2 className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
//               <span className="text-sm font-medium text-primary/80">
//                 {feature}
//               </span>
//             </div>
//           ))}
//         </div>
//         <div className="text-center">
//           <WhatsAppButton
//             productName={`Inquiry: ${product.name}`}
//             productId={name.replace(/\s+/g, "-")}
//             className="w-full sm:w-auto shadow-xl shadow-accent/20"
//           />
//         </div>
//       </div>
//     </motion.div>
//   ) : (
//     ""
//   );
// }
