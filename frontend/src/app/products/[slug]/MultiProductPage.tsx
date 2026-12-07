"use client";

import { useState, useEffect } from "react";
import { notFound, useParams } from "next/navigation";
import { motion } from "framer-motion";

import {
  ChevronRight,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
  Factory,
  Zap,
  Package,
} from "lucide-react";
import Link from "next/link";
import { productData, ProductCategory } from "@/lib/product-data";
import { WEBSITE_CATEGORIES } from "@/lib/default-categories";
import { fadeUp, staggerContainer, fadeIn } from "@/lib/animations";
import WhatsAppButton from "@/components/WhatsAppButton";
import MediaPlaceholder from "@/components/MediaPlaceholder";
import CTA from "@/sections/CTA";
import Image from "next/image";
import { CollectionInterface } from "@/lib/interface";
import dynamic from "next/dynamic";
import Breadcrumb from "@/components/Breadcrumb";
const TextEditor = dynamic(() => import("@/components/TextEditor"), {
  ssr: false,
  loading: () => <p>Loading editor...</p>,
});

interface Props {
  collection: any;
  products: any;
  slug: string;
}

export default function MultiProductPage({
  collection,
  products,
  slug,
}: Props) {
  const users = [
    [2, 5, 1],
    [4, 3, 6],
    [1, 2, 5],
  ];

  const [loading, setLoading] = useState(() => {
    // If static fallback is available, render it immediately without waiting for API fetch
    return !products;
  });

  if (loading && !products && collection) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-yellow border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!products) {
    return notFound();
  }

  return (
    <>
      <main className="min-h-screen bg-background">
        {/* Premium Hero Section */}
        <section className="relative py-10 bg-primary overflow-hidden bg-premium-glow">
          <div className="absolute inset-0 bg-dot-pattern opacity-5" />
          <div className=" relative z-10">
            {/* <Link
              href="/products"
              className="inline-flex items-center gap-2 mx-4 text-white/50 hover:text-brand-yellow transition-colors mb-8 group md:mb-10 md:ml-8"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">
                Back to Categories
              </span>
            </Link> */}

            <div className="grid lg:grid-cols-3 ">
              <div className="lg:col-span-2 container-width">
                <motion.div
                  initial="initial"
                  animate="animate"
                  variants={staggerContainer}
                >
                  <Breadcrumb />
                  <motion.div
                    variants={fadeUp}
                    className="flex items-center gap-3 mb-6"
                  >
                    <div className="h-px w-10 bg-brand-yellow" />
                    <span className="text-brand-yellow text-sm font-bold uppercase tracking-widest">
                      Industrial Solutions
                    </span>
                  </motion.div>

                  <motion.h1
                    variants={fadeUp}
                    className="text-4xl md:text-7xl font-extrabold text-white mb-8 leading-[1.1]"
                  >
                    Building Better <br />
                    <span className="text-brand-yellow italic">
                      {collection?.name}
                    </span>
                  </motion.h1>

                  <motion.p
                    variants={fadeUp}
                    className="text-lg md:text-2xl text-white/70 leading-relaxed mb-12"
                  >
                    {collection?.fullDescription}
                  </motion.p>

                  <motion.div
                    variants={fadeUp}
                    className="flex flex-wrap gap-6 pt-8 border-t border-white/10"
                  >
                    {[
                      { icon: ShieldCheck, text: "ISO Certified" },
                      { icon: Factory, text: "Bulk Manufacturing" },
                      { icon: Zap, text: "Fast Fulfillment" },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-white/60 font-bold text-xs uppercase tracking-widest"
                      >
                        <item.icon className="w-4 h-4 text-brand-yellow" />
                        {item.text}
                      </div>
                    ))}
                  </motion.div>
                </motion.div>
              </div>

              <div className="pl-3 ml-3 bg-brand-yellow h-full rounded-l-full hidden lg:block">
                {collection?.image && (
                  <Image
                    style={{ height: "-webkit-fill-available" }}
                    width={1000}
                    height={1000}
                    src={collection?.image}
                    alt=""
                    className="rounded-l-full"
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Quick Navigation Bar */}
        {products
          ? products?.length > 1 && (
              <section className="sticky top-[85px] z-20 bg-white/80 backdrop-blur-md border-b border-gray-100 py-4 shadow-sm">
                <div className="overflow-x-auto no-scrollbar">
                  <div className="flex w-max gap-4 px-4 pr-8">
                    {products?.map((product: any, i: number) => (
                      <a
                        key={product.productId || product.categorySlug || i}
                        href={`/products/${slug}/${product.name
                          .toLowerCase()
                          .replace(/[^a-zA-Z0-9\s]/g, "")
                          .replace(/\s+/g, "-")}`}
                        className="px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest text-primary hover:bg-brand-yellow hover:text-primary transition-all duration-300 border border-gray-100 hover:border-brand-yellow bg-gray-50/50"
                      >
                        {product.subcategory || product.name}
                      </a>
                    ))}
                  </div>
                </div>
              </section>
            )
          : null}

        {/* Featured Collection Grid */}
        <section className="section-padding scroll-smooth">
          <div className="container-width">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="text-center mb-20"
            >
              <motion.div
                variants={fadeUp}
                className="inline-block px-4 py-1 bg-brand-yellow/10 border border-brand-yellow/20 rounded-full mb-6"
              >
                <span className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em]">
                  Portfolio Breakdown
                </span>
              </motion.div>
              <motion.h2
                variants={fadeUp}
                className="text-4xl md:text-6xl font-black text-primary mb-6 leading-tight"
              >
                The <span className="text-secondary italic">Collection</span>
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-text-secondary font-medium text-lg leading-relaxed max-w-2xl mx-auto italic"
              >
                "Precision-engineered artifacts designed for unique industrial
                and lifestyle applications."
              </motion.p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-1 gap-16 mb-24">
              {products?.map((product: any, index: number) => (
                <motion.div
                  key={product.productId || product.categorySlug || index}
                  id={product.categorySlug || `sub-${index}`}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUp}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white p-8 md:p-16 rounded-[4rem] border border-gray-100 shadow-[0_20px_50px_rgb(0,0,0,0.04)] hover:shadow-[0_40px_80px_rgb(0,0,0,0.08)] transition-all duration-700 group overflow-hidden relative scroll-mt-32"
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-brand-yellow/10 transition-colors" />

                  <div className="relative lg:order-2 aspect-auto h-full rounded-[3rem] overflow-hidden bg-gray-50 group-hover:bg-gray-100 transition-colors duration-500">
                    <MediaPlaceholder
                      aspect="square"
                      src={product.assets[0]}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Floating Info Tag */}
                    <div className="absolute hidden md:block bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-2xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-1">
                            Production
                          </p>
                          <p className="text-sm font-bold text-primary italic">
                            High-Precision Build
                          </p>
                        </div>
                        <div className="flex -space-x-2">
                          {users[index]?.map((number, i) => (
                            <Image
                              key={i}
                              width={500}
                              height={500}
                              src={`/users/user-${number}.png`}
                              alt=""
                              className="w-10 h-10 rounded-full border-2 border-white"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-brand-yellow">
                        <Package className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-brand-yellow uppercase tracking-[0.2em] block mb-1">
                          {slug || "Professional Grade"}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-extrabold text-primary">
                          {product.name}
                        </h3>
                      </div>
                    </div>

                    {product.alias && (
                      <p className="text-xs font-bold text-text-secondary uppercase tracking-widest mb-6 bg-gray-50 inline-block px-3 py-1 rounded-full">
                        {product.alias}
                      </p>
                    )}

                    <p className="text-text-secondary text-lg leading-relaxed mb-8">
                      {product.description}
                    </p>

                    <div className="space-y-4 mb-10">
                      {product.features.map(
                        (feature: string, fIndex: number) => (
                          <div key={fIndex} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
                            <span className="text-sm font-medium text-primary/80">
                              {feature}
                            </span>
                          </div>
                        ),
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <WhatsAppButton
                        productName={`Inquiry: ${product.name}`}
                        productId={`${product.id}-${index}`}
                        className="w-full sm:w-auto shadow-xl shadow-accent/20"
                      />
                      <Link
                        href={`/products/${slug}/${product.name
                          .toLowerCase()
                          .replace(/[^a-zA-Z0-9\s]/g, "")
                          .replace(/\s+/g, "-")}`}
                        className="btn-primary py-3 px-8 rounded-lg"
                      >
                        View Product
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Technical Section */}
            <div className="relative rounded-[3rem] overflow-hidden bg-white border border-gray-100 p-10 md:p-20 shadow-2xl">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-50/50 -skew-x-12 translate-x-1/4 pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-primary mb-10 flex items-center gap-4">
                    <div className="w-10 h-1 bg-brand-yellow" />
                    Engineering Details
                  </h2>

                  <div className="space-y-8 mb-12">
                    <div className="space-y-4">
                      <span className="text-[11px] font-bold text-text-secondary uppercase tracking-[0.2em] block">
                        Key Features
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {collection?.features
                          ?.split("\n")
                          .map((feature: string, i: number) => (
                            <div
                              key={i}
                              className="flex items-center gap-3 text-sm font-bold text-primary"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
                              {feature}
                            </div>
                          ))}
                      </div>
                    </div>

                    <div className="p-8 rounded-2xl bg-primary text-white space-y-3">
                      <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block">
                        Standard Specifications
                      </span>
                      <p className="text-lg font-bold text-brand-yellow">
                        {collection?.specs}
                      </p>
                      <p className="text-xs text-white/50 leading-relaxed pt-2 border-t border-white/10">
                        Our manufacturing standards strictly follow
                        international quality benchmarks. Custom weights and
                        materials are available upon request for bulk orders.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6 items-center">
                    <WhatsAppButton
                      productName={`Inquiry: ${collection?.name}`}
                      productId={""}
                      className="w-full sm:w-auto"
                    />
                    <div className="text-center sm:text-left">
                      <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1 items-center flex gap-2">
                        <CheckCircle2 className="w-3 h-3 text-[#25D366]" />{" "}
                        Expert Feedback
                      </p>
                      <p className="text-[10px] text-text-secondary">
                        Expected reply: Same business day
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative group">
                  <MediaPlaceholder
                    aspect="square"
                    src={collection?.engineeringImage}
                    className="rounded-[3rem] shadow-2xl transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-yellow/10 rounded-full blur-3xl" />
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* SEO Content */}
        <section className="section-padding scroll-smooth ">
          <div className="overflow-y-auto max-h-[250px]">
            {collection?.seoContent ? (
              <TextEditor
                initialContent={collection?.seoContent}
                editable={false}
              />
            ) : null}
          </div>
        </section>

        <CTA />
      </main>
    </>
  );
}
