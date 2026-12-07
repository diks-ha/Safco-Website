"use client";
import React from "react";
import {
  Globe,
  Leaf,
  Package,
  TrendingUp,
} from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function Advantage2() {
 
  const advantages = [
    {
      icon: Globe,
      title: "Global Manufacturing",
      description:
        "ISO-certified facilities serving 50+ countries with consistent quality and on-time delivery at scale.",
    },
    {
      icon: Leaf,
      title: "Sustainable Materials",
      description:
        "High-quality materials and dependable manufacturing processes for durable, professionally made food delivery and tote bags.",
    },
    {
      icon: Package,
      title: "Custom Branding",
      description:
        "Full-colour printing, embossing, and custom finishing to express every airline and airport brand requirement.",
    },
    {
      icon: TrendingUp,
      title: "Scalable Production",
      description:
        "From small MOQs to enterprise-scale orders with rapid turnaround and dedicated account management.",
    },
  ];
  return (
    <section className="pb-20">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="max-w-6xl mx-auto px-6"
      >
        <motion.div variants={fadeUp} className="text-center">
          <span className="text-[10px] font-black bg-secondary border border-brand-yellow px-5 py-2.5 rounded-full  text-brand-yellow uppercase tracking-[0.4em]">
            Our Advantage
          </span>

          <h2 className="text-4xl font-bold mt-4 text-primary">Why <span className="text-secondary"> Safco</span></h2>

          <p className="text-text-secondary mt-3">
           Durable, customizable food delivery and tote bags manufactured to meet your business requirements.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="grid md:grid-cols-4 gap-6 mt-14"
        >
          {advantages.map((item, i) => {
            return (
              <div
                key={i}
                className="bg-white rounded-2xl border p-6 transition-transform duration-300 hover:scale-105"
              >
                <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center">
                  <item.icon className="text-green-700" size={24} />
                </div>

                <h3 className="font-bold text-lg mt-5">{item.title}</h3>

                <p className="text-sm text-text-secondary font-medium mt-3 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
