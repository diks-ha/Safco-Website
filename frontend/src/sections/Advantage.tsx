"use client";
import { CheckCircle } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";


export default function Advantage({
  advantages,
}: {
  advantages: { title: string; description: string }[];
}) {
  return (
    <section className="bg-primary text-white/60 py-20">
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
              Value Proposition
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white">
            Key Advantages
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="grid md:grid-cols-2 gap-8 mt-14"
        >
          {advantages.map((item, i) => (
            <div key={i} className="flex gap-4">
              <CheckCircle size={40} className="text-yellow-400" />
              <div>
                <h3 className="font-bold uppercase text-brand-yellow">
                  {item.title}
                </h3>

                <p className="text-gray-300 mt-2 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
