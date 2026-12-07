"use client";
import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function WhyChooseUs2({
  title,
  whyChoosePoint,
}: {
  title: React.ReactElement;
  whyChoosePoint: Array<string>;
}) {
  return (
    <section className="py-20">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12"
      >
        <div>
          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[2px] bg-brand-yellow " />
              <span className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em]">
                Differentiator
              </span>
            </div>
            {title}
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-8 mt-10">
            <div>
              <h3 className="text-4xl font-black text-primary">100+</h3>
              <p className="uppercase text-gray-500 text-sm font-medium">
                Global Clients
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-primary">10+</h3>
              <p className="uppercase text-gray-500 text-sm font-medium">
                Years Experience
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-primary">ISO 9001: 2015</h3>
              <p className="uppercase text-gray-500 text-sm font-medium">
                Certified Facility
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div variants={fadeUp} className="space-y-5">
          {whyChoosePoint.map((item, i) => (
            <div
              key={i}
              className="bg-white border-l-4 border-brand-yellow font-medium p-8"
            >
              "{item}"
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
