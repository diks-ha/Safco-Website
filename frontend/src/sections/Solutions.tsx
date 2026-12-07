"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeIn, fadeUp, staggerContainer } from "@/lib/animations";
import MediaPlaceholder from "@/components/MediaPlaceholder";
import {
  ShoppingBag,
  Box,
  Zap,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

const solutions = [
  {
    title: "Bag Manufacturing Solutions",
    description:
      "Bespoke manufacturing of high-quality industrial and retail bags. Our state-of-the-art facility handles complex designs with precision and scale.",
    bullets: [
      "Custom material sourcing",
      "Advanced production lines",
      "Scalable manufacturing capacity",
    ],
    href: "/contact",
    icon: ShoppingBag,
  },
  {
    title: "Custom Bag Manufacturing Solutions",
    description:
      "Custom-made food delivery and tote bags designed for durability, functionality, and strong brand visibility.",
    bullets: [
      "Eco-friendly & Recyclable materials",
      "Proprietary branding & design",
      "Industrial-grade durability",
    ],
    href: "/contact",
    icon: Box,
  },
  // {
  //   title: 'Aviation Consumables',
  //   description: 'High-compliance security bags and disposal solutions meeting stringent international aviation and safety regulations.',
  //   bullets: [
  //     'Tamper-evident security seals',
  //     'STEB & ICAO compliant products',
  //     'Reliable aviation supply chain',
  //   ],
  //   href: '/solutions/aviation',
  //   icon: Zap,
  // },
];

export default function Solutions() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-100 to-transparent" />
      <div className="absolute inset-0 opacity-[0.02] bg-grid-subtle pointer-events-none" />

      <div className="container-width relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16 md:mb-24">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-10 h-[2px] bg-brand-yellow" />
              <span className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.3em]">
                Core Expertise
              </span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-4xl md:text-6xl font-black text-primary leading-tight tracking-tight"
            >
              Industrial <br />
              <span className="text-secondary italic">Manufacturing</span>
            </motion.h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <Link
              href="/products"
              className="group flex items-center gap-4 bg-gray-50 px-8 py-4 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all duration-500"
            >
              <span className="text-sm font-black text-primary uppercase tracking-widest">
                Explore Full Catalog
              </span>
              <div className="w-10 h-10 rounded-xl bg-brand-yellow flex items-center justify-center text-primary transition-transform duration-500 group-hover:rotate-12">
                <ChevronRight className="w-5 h-5" />
              </div>
            </Link>
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10"
        >
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              className="glass-card p-10 rounded-[3rem] border border-gray-100/50 hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] hover:border-brand-yellow/30 transition-all duration-700 group flex flex-col h-full relative overflow-hidden"
            >
              {/* Industrial Index Number */}
              <div className="absolute top-10 right-10 text-5xl font-black text-gray-50 group-hover:text-brand-yellow/10 transition-colors duration-700 pointer-events-none">
                0{index + 1}
              </div>

              <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-10 group-hover:bg-brand-yellow transition-colors duration-500 relative z-10">
                <solution.icon className="w-8 h-8 text-brand-yellow group-hover:text-primary transition-colors duration-500" />
              </div>

              <h3 className="text-2xl font-black text-primary mb-6 group-hover:text-secondary transition-colors duration-500">
                {solution.title}
              </h3>

              <p className="text-text-secondary leading-relaxed mb-10 text-base italic grow">
                "{solution.description}"
              </p>

              <div className="mb-12 space-y-4">
                {solution.bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-brand-yellow shrink-0 mt-1" />
                    <span className="text-sm font-bold text-primary/70">
                      {bullet}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href={solution.href}
                className="btn-primary w-full shadow-none group/btn"
              >
                Inquiry Details
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
