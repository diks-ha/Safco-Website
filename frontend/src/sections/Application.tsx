"use client";
import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function Application({
  description,
  applications,
}: {
  description: string;
  applications: Array<string>;
}) {
  return (
    <section className="pt-10 pb-20">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="max-w-6xl mx-auto px-6"
      >
        <motion.div variants={fadeUp} className="text-center">
          <span className="text-[10px] font-black bg-secondary border border-brand-yellow px-5 py-2.5 rounded-full  text-brand-yellow uppercase tracking-[0.4em]">
            Applications
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mt-6">
            Where We <span className="text-secondary">Deliver Solutions</span> 
          </h2>

          <p className="text-text-secondary font-medium text-lg mt-3">
            {description}
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="grid md:grid-cols-3 gap-5 mt-12"
        >
          {applications.map((item, i) => (
            <div
              key={i}
              className="bg-white border rounded-xl p-5 flex items-center gap-3 transition-transform duration-300 hover:scale-105"
            >
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-secondary" />
              </div>

              <span className="font-medium text-text-secondary">{item}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
