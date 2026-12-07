"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function CTA() {
  return (
    <section className="section-padding bg-primary relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03] bg-grid-subtle" />
        <div className="absolute top-0 left-1/4 w-[500px] h-full bg-accent/5 -rotate-12 blur-[120px]" />
      </div>

      <div className="container-width relative z-10">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="glass-panel-dark p-12 md:p-24 rounded-[4rem] text-center max-w-5xl mx-auto border border-white/5"
        >
          <motion.div
            variants={fadeUp}
            className="inline-block text-[6px] md:text-[10px] px-4 py-1 bg-brand-yellow/10 border border-brand-yellow/20 rounded-full mb-10"
          >
            <span className="font-black text-brand-yellow uppercase tracking-[0.5em]">
              Start Your Logistics Evolution
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-6xl font-black text-white mb-10 leading-[1] tracking-tighter"
          >
            Ready for <br />
            <span className="text-brand-yellow italic">Scaling up ?</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-white/60 text-lg md:text-xl font-medium mb-16 mx-auto max-w-2xl leading-relaxed italic"
          >
            "Partner with a trusted manufacturer of high-quality bags built for
            businesses across the globe"
          </motion.p>

          <motion.div variants={fadeUp}>
            <Link
              href="/contact"
              className="btn-primary py-4 text-xl rounded-2xl shadow-glow transition-all duration-500 scale-110 hover:scale-115 active:scale-105"
            >
              Start Collaboration
            </Link>
          </motion.div>

          {/* Site-wide Compliance Tags */}
          <div className="mt-20 flex flex-wrap items-center justify-start sm:justify-center gap-x-12 gap-y-6 text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-brand-yellow" />
              <span>SEDEX</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-brand-yellow" />
              <span>ISO 9001: 2015</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-brand-yellow" />
              <span>Zed Certified</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
