"use client";
import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function Process2({
  workflow,
}: {
  workflow: { step: string; title: string; description: string }[];
}) {
  return (
    <section className="py-20">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="max-w-7xl mx-auto px-6"
      >
        <motion.div variants={fadeUp}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-brand-yellow " />
            <span className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em]">
              Workflow
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl text-primary">
            Process <span className="text-secondary">Overview</span>
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="grid md:grid-cols-3 gap-6 mt-14"
        >
          {workflow.map((item, i) => (
            <div
              key={i}
              className="bg-background border rounded-md shadow-md p-8 transition-transform duration-300 hover:scale-105"
            >
              <div className="bg-primary  text-brand-yellow w-12 h-12 flex items-center justify-center font-bold rounded-full">
                {item.step}
              </div>

              <h3 className="font-bold uppercase mt-5 text-primary">
                {item.title}
              </h3>

              <p className="font-medium text-sm leading-relaxed mt-3">
                {item.description}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
