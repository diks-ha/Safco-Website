"use client"
import { CheckCircle } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";


export default function Benefit({
  benefits,
  description,
}: {
  benefits: Array<string>;
  description: string;
}) {
  return (
    <section className="py-10">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}  className="max-w-6xl mx-auto px-6">
        <motion.div variants={fadeUp} className="text-center">
          <span className="text-[10px] font-black bg-secondary border border-brand-yellow px-5 py-2.5 rounded-full  text-brand-yellow uppercase tracking-[0.4em]">
            Key Benefits
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-primary">
            Why Businesses <span className="text-secondary"> Choose Safco</span>
          </h2>

          <p className="text-text-secondary font-medium mt-3">{description}</p>
        </motion.div>

        <motion.div variants={fadeUp} className="grid md:grid-cols-3 gap-5 mt-12">
          {benefits.map((benefit,i) => (
            <div
              key={i}
              className="bg-white border rounded-xl p-5 flex items-center gap-4 transition-transform duration-300 hover:scale-105"
            >
              <CheckCircle className="text-secondary" />
              <span className="font-medium text-text-secondary">{benefit}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
