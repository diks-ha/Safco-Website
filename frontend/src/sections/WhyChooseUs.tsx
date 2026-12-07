"use client";

import React from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import {
  fadeUp,
  viewportConfig,
  staggerContainer,
  fadeIn,
} from "@/lib/animations";
import MediaPlaceholder from "@/components/MediaPlaceholder";
import { ShieldCheck, Zap, Globe, Leaf, Clock, Award } from "lucide-react";
import Image from "next/image";

const reasons = [
  {
    title: "Custom Manufacturing",
    description:
      "Curated designs to match your specifications and brand requirements.",
    icon: Award,
  },
  {
    title: "Bulk Production",
    description:
      "High-production facility capable of scaling production without compromising on speed or quality.",
    icon: Zap,
  },
  {
    title: "Quality Assurance",
    description:
      "Rigorous multi-point inspection process ensuring every batch meets international standards.",
    icon: ShieldCheck,
  },
  {
    title: "Sustainable Materials",
    description:
      "Commitment to using eco-friendly, biodegradable materials for a greener supply chain.",
    icon: Leaf,
  },
   {
    title: "Global Logistics Solutions ",
    description:
      "Delivering world wide at buyers warehouse till the end point .",
    icon:Globe,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-40 bg-dot-pattern pointer-events-none" />

      <div className="container-width relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
            variants={fadeUp}
            className="space-y-8"
          >
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="max-w-3xl mb-16 md:mb-24"
            >
              <motion.h2 variants={fadeUp} className="heading-lg mb-6">
                Why Choose<br/> <span className="text-secondary">Safco?</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted">
                We are more than just a manufacturer. We are your partner in
                sustainable growth, providing quality and reliability in every
                bag.
              </motion.p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              className="grid grid-cols-1 sm:grid-cols-2 gap-8"
            >
              {reasons.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  className="flex flex-col gap-4 p-6 rounded-2xl bg-white shadow-sm border border-gray-100 hover:border-brand-yellow/40 hover:shadow-xl hover:-translate-y-[5px] transition-all duration-300 group"
                >
                  <div className="w-16 h-16 bg-brand-yellow/10 rounded-2xl flex items-center justify-center mb-8 text-primary group-hover:bg-brand-yellow transition-all duration-500 group-hover:scale-110 shadow-sm overflow-hidden relative">
                    <item.icon className="w-8 h-8 relative z-10" />
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-text-primary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-square bg-primary rounded-[3rem] overflow-hidden relative group border-4 border-white shadow-2xl">
              <MediaPlaceholder
                aspect="square"
                src="/images/safco-paper-bags.jpg"
                alt="Manufacturing Excellence"
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />

              <div className="absolute bottom-10 left-10 right-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-[2px] w-12 bg-accent" />
                  <span className="text-white text-xs font-bold uppercase tracking-widest">
                    Our Commitment
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-white leading-tight">
                  Excellence in every fiber, <br />
                  Every bag, Every time.
                </h3>
              </div>
            </div>

            {/* Accent Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
