"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeUp, viewportConfig, staggerContainer } from "@/lib/animations";
import Image from "next/image";

const stats = [
  { value: "PAPER", label: "BAGS" },
  { value: "FOIL", label: "ROLLS & BAGS" },
  { value: "PAPER", label: "SHEETS" },
  { value: "PAPER", label: "PLATES" },
];

export default function Stats() {
  return (
    <section className="px-5 py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20 bg-dot-pattern pointer-events-none" />

      <div className="container-width relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative mb-6">
                <span className="text-3xl md:text-4xl lg:text-5xl font-black text-text-primary tracking-tighter">
                  {stat.value}
                </span>
                {/* Yellow Highlight */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={viewportConfig}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="absolute -bottom-1 left-0 h-2 bg-brand-yellow/30 -rotate-1 origin-left group-hover:bg-brand-yellow/60 group-hover:h-3 transition-all duration-300"
                />
              </div>

              <h4 className="text-sm font-bold text-text-secondary uppercase tracking-[0.25em] leading-tight">
                {stat.label}
              </h4>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <Image
        className="pt-20 w-full h-auto object-cover"
        width={1920}
        height={800}
        src="/images/safco-paper-bags.jpg"
        alt="Safco paper bags"
      />
    </section>
  );
}
