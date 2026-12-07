"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Package } from "lucide-react";
import Image from "next/image";

import { fadeUp } from "@/lib/animations";
import type { SubProduct } from "@/lib/product-data";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadGenerationForm from "@/components/Leadgenerationform";
import MediaPlaceholder from "@/components/MediaPlaceholder";

type Props = {
  product: any;
  categoryId: string;
  slug: string;
};

export default function ProductDetailsClient({
  product,
  categoryId,
  slug,
}: Props) {
  const images = product.images && product.images.length > 0
    ? product.images
    : product.image
      ? [product.image]
      : [];

  const [activeImage, setActiveImage] = useState(images[0] || product.image);

  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{
        once: true,
        margin: "-100px",
      }}
      variants={fadeUp}
      className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white p-8 md:p-16 border border-gray-100 shadow-[0_20px_50px_rgb(0,0,0,0.04)] hover:shadow-[0_40px_80px_rgb(0,0,0,0.08)] transition-all duration-700 group overflow-hidden relative scroll-mt-32"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-brand-yellow/10 transition-colors" />

      {/* Product Image */}
      <div className="relative lg:order-2">
        <div className="aspect-square h-full rounded-[3rem] overflow-hidden bg-gray-50 group-hover:bg-gray-100 transition-colors duration-500">
          <MediaPlaceholder
            aspect="square"
            src={product.assets[0]}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Floating Info Tag */}
          <div className="absolute bottom-8 hidden md:block left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-2xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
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
                {[1, 2, 3].map((i) => (
                  <Image
                    key={i}
                    width={40}
                    height={40}
                    src={`/users/user-${i}.png`}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-white"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnail strip */}
        {images.length > 1 && (
          <div className="flex gap-3 mt-4 justify-center lg:justify-start">
            {images.map((img: string, i: number) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImage(img)}
                className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${activeImage === img
                  ? "border-brand-yellow"
                  : "border-transparent opacity-70 hover:opacity-100"
                  }`}
              >
                <img
                  src={img}
                  alt={`${product.name} ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Content */}
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-brand-yellow">
            <Package className="w-6 h-6" />
          </div>

          <div>
            <span className="text-[10px] font-bold text-brand-yellow uppercase tracking-[0.2em] block mb-1">
              {categoryId || "Professional Grade"}
            </span>

            <h1 className="text-2xl md:text-3xl font-extrabold text-primary">
              {product.name}
            </h1>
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
          {product.features.map((feature: string, index: number) => (
            <div key={index} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
              <span className="text-sm font-medium text-primary/80">
                {feature}
              </span>
            </div>
          ))}
        </div>
        <div className="space-y-8">
          <div className="text-left">
            <WhatsAppButton
              productName={`Inquiry: ${product.name}`}
              productId={slug}
              className="w-full sm:w-auto shadow-xl shadow-accent/20"
            />
          </div>

          <div className="w-full flex justify-start">
            <LeadGenerationForm productName={product.name} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}