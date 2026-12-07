"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { ShoppingBag, Factory, ShieldCheck, Leaf } from "lucide-react";
import Link from "next/link";

const industries: {
  title: string;
  description: string;
  icon: React.ReactElement;
  href: string;
}[] = [
  {
    title: "E-commerce",
    description:
      "Durable, large capacity delivery bags for global logistics networks .",
    icon: <ShoppingBag className="w-8 h-8" />,
    href: "/industries/ecommerce",
  },
  {
    title: "Food Delivery",
    description:
      "Insulated &  large capacity bags to deliver food and grocery / essentials.",
    icon: <Factory className="w-8 h-8" />,
    href: "/industries/retail",
  },
  {
    title: "Retail & Fashion",
    description:
      "Premium, custom-branded food delivery bags and tote bags manufactured for restaurants, retail businesses, and growing brands.",
    icon: <ShieldCheck className="w-8 h-8" />,
    href: "/industries/aviation",
  },
  // {
  //   title: "FMCG & Packaging",
  //   description:
  //     "Innovative and sustainable flexible packaging solutions for high-velocity consumer goods.",
  //   icon: <Leaf className="w-8 h-8" />,
  //   href: "industries/fmcg",
  // },
];

export default function Industries() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-100 to-transparent" />
      <div className="absolute inset-0 opacity-[0.02] bg-grid-subtle pointer-events-none" />

      <div className="container-width relative z-10">
        <div className="text-center md:text-left max-w-3xl mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-[2px] bg-brand-yellow" />
            <span className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em]">
              Sector Alignment
            </span>
          </motion.div>
          {/* <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-primary leading-tight tracking-tight mb-8"
          >
            Industries<span className="text-secondary italic"> We Serve</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-text-secondary font-medium text-lg leading-relaxed max-w-xl"
          >
            "Custom food delivery bags and tote bags manufactured for restaurants, retailers, quick commerce and businesses across India."
          </motion.p> */}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry) => (
            // <Link href={industry.href} key={industry.href}>
              <motion.div key={industry.href}
                initial="initial"
                whileInView="animate"
                viewport={viewportConfig}
                variants={fadeUp}
                className="glass-card p-10 rounded-[2.5rem] border border-gray-100 hover:border-brand-yellow/40 hover:shadow-[0_30px_60px_rgba(0,0,0,0.06)] hover:-translate-y-2 transition-all duration-700 group flex flex-col items-center text-center md:items-start md:text-left"
              >
                <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-8 group-hover:bg-brand-yellow transition-colors duration-500 shadow-inner">
                  {React.cloneElement(industry.icon as React.ReactElement, {
                    className:
                      "w-8 h-8 text-brand-yellow group-hover:text-primary transition-colors duration-500",
                  })}
                </div>
                <h3 className="text-xl font-black text-primary mb-4 group-hover:text-secondary duration-500 transition-colors uppercase tracking-tight leading-snug">
                  {industry.title}
                </h3>
                <p className="text-text-secondary font-medium leading-relaxed text-sm italic group-hover:text-primary transition-colors duration-500">
                  "{industry.description}"
                </p>
              </motion.div>
            // </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
