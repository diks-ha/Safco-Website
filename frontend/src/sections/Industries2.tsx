"use client";
import React from "react";
import { motion, Variants } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";


export default function Industries2({
  industries,
}: {
  industries: Array<string>;
}) {
  return (
    <section className="py-20">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="max-w-6xl mx-auto px-6 text-center"
      >
        <motion.div variants={fadeUp}>
          <div className="inline-block px-4 py-1.5 bg-brand-yellow/10 border border-brand-yellow/20 rounded-full mb-6">
            <span className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em]">
              Sectors
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-primary">
            Industries <span className="text-secondary">Served</span>
          </h2>
          <p className="max-w-3xl mx-auto text-text-secondary font-medium text-lg leading-relaxed mt-3">
            Delivering specialized aviation products tailored to regulatory,
            operational and passenger requirements.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="flex flex-wrap justify-center gap-4 mt-10"
        >
          {industries.map((industry, i) => (
            <div
              key={i}
              className="bg-white text-primary border-brand-yellow border-2 rounded-md px-6 py-3 text-sm font-semibold uppercase transition-transform duration-300 hover:scale-105"
            >
              {industry}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
