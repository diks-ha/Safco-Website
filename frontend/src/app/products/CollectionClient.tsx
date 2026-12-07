"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Box, ChevronRight, CheckCircle2 } from "lucide-react";
import { getCategoryIcon } from "@/lib/category-icons";
import CTA from "@/sections/CTA";
import MediaPlaceholder from "@/components/MediaPlaceholder";
import React, { useState, useEffect } from "react";
import { productData, ProductCategory } from "@/lib/product-data";
import { getCollections, getProducts } from "@/lib/api";
import { WEBSITE_CATEGORIES } from "@/lib/default-categories";
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb";

export default function ProductsClient() {
  const [collection, setCollection] = useState<ProductCategory[]>([]);
  const [products, setProducts] = useState<any>([]);

  useEffect(() => {
    async function loadData() {
      const dynamicData = await getCollections("isLive=true");
      const products = await getProducts();
      setProducts(products);
      setCollection(
        dynamicData.length > 0
          ? dynamicData
          : WEBSITE_CATEGORIES.map((category) => ({
              id: category.id,
              name: category.name,
              title: category.name,
              slug: category.slug,
              description: `${category.name} manufactured for food service and retail applications.`,
              fullDescription: `Explore our range of ${category.name.toLowerCase()} for retail, food service, and business use.`,
              features: [
                "Custom Manufacturing",
                "Bulk Production",
                "Quality Assurance",
              ],
              specs: "",
              subProducts: [],
              engineeringImage: category.imgUrl,
              image: category.imgUrl,
            })),
      );
    }
    loadData();
  }, []);

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.1 } },
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-10 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />

        <div className="grid lg:grid-cols-3">
          <div className="col-span-2">
            <div className="container-width relative z-10">
              <motion.div
                initial="initial"
                animate="animate"
                variants={staggerContainer}
              >
                <Breadcrumb />
                <motion.div
                  variants={fadeUp}
                  className="flex items-center gap-2 text-brand-yellow mb-6"
                >
                  <span className="h-px w-8 bg-brand-yellow" />
                  <span className="text-sm font-black uppercase tracking-[0.3em]">
                    Industrial Excellence
                  </span>
                </motion.div>
                <motion.h1
                  variants={fadeUp}
                  className="text-5xl md:text-7xl font-black text-white mb-8 leading-[0.95] tracking-tight"
                >
                  Engineered{" "}
                  <span className="text-brand-yellow italic">Solutions</span>{" "}
                  <br />
                  For Global Brands.
                </motion.h1>
                <motion.p
                  variants={fadeUp}
                  className="text-xl md:text-2xl text-white/70 mb-10 leading-relaxed font-medium"
                >
                  Explore our range of custom-manufactured paper bags
                  and tote bags, crafted to meet the specific requirements of
                  restaurants, retailers, brands, and businesses.
                </motion.p>
              </motion.div>
            </div>
          </div>
          <div className="pl-3 bg-brand-yellow rounded-l-full hidden lg:block">
            <Image
              src="/images/product_page_image_v2.png"
              alt="Safco paper bag packaging"
              width={1000}
              height={500}
              style={{ height: "-webkit-fill-available" }}
              className="rounded-l-full pr-0"
            />
          </div>
        </div>
      </section>

      {/* Product Categories Grid */}
      <section className="section-padding bg-white">
        <div className="container-width">
          <div className="space-y-32">
            {collection.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-xl font-bold text-primary mb-4">
                  No live products yet
                </p>
                <p className="text-text-secondary">
                  Publish products from the admin dashboard to display them
                  here.
                </p>
              </div>
            ) : null}
            {collection.map((collection, index) => {
              const categoryIcon = getCategoryIcon(collection.slug??"");
              // Use first subproduct image as category cover
              const filterProdcuts = products.find(
                (product:any) => product.collectionSlug == collection.slug,
              );
              const coverImage =
                filterProdcuts?.assets?.[0] ||
                collection.engineeringImage ||
                collection.image ||
                "";

              return (
                <motion.div
                  key={collection.id || collection.slug}
                  id={collection.slug || collection.id}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUp}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${index % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
                >
                  {/* Image Section */}
                  <div className={`${index % 2 !== 0 ? "lg:order-2" : ""}`}>
                    <Link
                      href={`/products/${collection.slug}`}
                      className="block group/image"
                    >
                      <MediaPlaceholder
                        aspect="square"
                        src={coverImage}
                        icon={React.cloneElement(categoryIcon, {
                          className:
                            "w-16 h-16 opacity-20 group-hover/image:opacity-40 transition-opacity",
                        })}
                        className="shadow-2xl group-hover/image:shadow-[0_40px_100px_rgba(0,0,0,0.1)] transition-all duration-700"
                      />
                    </Link>
                  </div>

                  {/* Content Section */}
                  <div className={index % 2 !== 0 ? "lg:order-1" : ""}>
                    <div
                      className={`p-4 rounded-2xl inline-block mb-6 bg-green-50 text-green-600 shadow-sm`}
                    >
                      {categoryIcon}
                    </div>
                    <Link
                      href={`/products/${collection.slug}`}
                      className="group mb-6"
                    >
                      <h2 className="text-3xl md:text-5xl font-black text-primary leading-tight transition-colors group-hover:text-secondary">
                        {collection.name}
                      </h2>
                      <div className="h-1.5 w-12 bg-brand-yellow mt-2 rounded-full transition-all duration-500 group-hover:w-full" />
                    </Link>
                    <p className="text-text-secondary mt-3 text-lg mb-10 leading-relaxed font-medium italic">
                      "{collection.description}"
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 mb-12">
                      {(Array.isArray(collection.features)
                        ? collection.features
                        : collection.features?.split("\n") || []
                      ).map((feature, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-brand-yellow shrink-0" />

                          <span className="text-sm font-bold text-primary/80 uppercase tracking-wide">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-12">
                      <Link
                        href={`/products/${collection.slug}`}
                        className="group bg-gray-50 px-8 py-5 rounded-2xl border border-gray-100 flex items-center justify-between hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all duration-500"
                      >
                        <div>
                          <span className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] block mb-1">
                            Technical Portfolio
                          </span>
                          <span className="text-sm font-black text-primary block">
                            Explore Collection Page
                          </span>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-brand-yellow flex items-center justify-center text-primary group-hover:rotate-12 transition-transform duration-500">
                          <ChevronRight className="w-5 h-5" />
                        </div>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Excellence Section */}
      <section className="bg-gray-50 py-32 border-t border-gray-100">
        <div className="container-width">
          <div className="bg-primary rounded-[4rem] p-10 lg:p-24 relative overflow-hidden shadow-2xl glass-panel-dark">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-yellow/5 rounded-full blur-[140px] -mr-48 -mt-48" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="inline-block px-4 py-1.5 bg-white/5 border border-white/10 rounded-full mb-8"
                >
                  <span className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em]">
                    Scale & Precision
                  </span>
                </motion.div>
                <h2 className="text-4xl md:text-6xl font-black text-white mb-10 leading-tight">
                  Custom Engineered <br />
                  <span className="text-brand-yellow italic">
                    To Your Specs
                  </span>
                </h2>
                <div className="space-y-8">
                  <p className="text-white/60 text-xl leading-relaxed italic">
                    "Don't see exactly what you need? Our engineering team
                    specializes in creating bespoke bag solutions for unique
                    technical challenges."
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[
                      "Bespoke Material Selection",
                      "Prototyping & Sampling",
                      "ISO Certified Production",
                      "Global Logistics Support",
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 text-white/90 font-bold text-sm uppercase tracking-wider"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-center lg:justify-end">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className="glass-card bg-white/10 p-8 lg:p-12 rounded-[3.5rem] border border-white/20 max-w-sm w-full text-center"
                >
                  <div className="w-20 h-20 bg-brand-yellow rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-glow">
                    <Box className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">
                    OEM / ODM Services
                  </h3>
                  <p className="text-white/40 text-xs font-bold uppercase tracking-[0.3em] mb-10">
                    Premium Industrial Manufacturing
                  </p>
                  <Link
                    href="/contact"
                    className="btn-primary w-full shadow-none border-0"
                  >
                    Get Expert Advice
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
