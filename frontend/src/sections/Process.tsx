"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Factory,
  ShieldCheck,
  Van,
  FileText,
} from "lucide-react";

import { fadeUp, staggerContainer, viewportConfig } from "@/lib/animations";

const steps = [
  {
    number: "01",
    title: "Requirement Understanding",
    description:
      "We deep-dive into your specific product requirement and brand goals to define the perfect path.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Design & Prototyping",
    description:
      "Our team develops custom CAD designs and physical prototypes for your testing and approval.",
    icon: ShoppingBag,
  },
  {
    number: "03",
    title: "Manufacturing",
    description:
      "High-scale production begins in our certified facility using premium sustainable materials.",
    icon: Factory,
  },
  {
    number: "04",
    title: "Quality Check",
    description:
      "Every batch undergoes rigorous multi-point inspections to ensure zero-defect delivery standards.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Global Delivery",
    description:
      "Streamlined logistics ensuring your order reaches your global facility on time, every time.",
    icon: Van,
  },
];

export default function Process() {
  return (
    <section className="section-padding bg-gray-50/50 relative overflow-hidden">
      {/* Blueprint Background Elements */}
      <div className="absolute inset-0 bg-grid-subtle opacity-10 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

      <div className="container-width relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 bg-brand-yellow/10 border border-brand-yellow/20 rounded-full mb-6"
          >
            <span className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em]">
              Operational Pipeline
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-primary leading-tight mb-8"
          >
            <span className="text-secondary italic">
              Manufacturing Workflow
            </span>
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-brand-yellow mx-auto rounded-full"
          />
        </div>

        <div className="relative">
          {/* Connecting Blueprint Line - Desktop */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-gray-200 to-transparent z-0" />

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 relative z-10"
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                className="flex flex-col items-center group text-center lg:items-start lg:text-left"
              >
                {/* Technical Node */}
                <div className="w-32 h-32 rounded-[2rem] bg-white border-2 border-yellow-300 flex items-center justify-center mb-10 relative transition-all duration-500 group-hover:border-brand-yellow group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.06)] group-hover:-translate-y-2 group-hover:rotate-6 shadow-sm overflow-hidden bg-gradient-to-br from-white to-gray-50">
                  {/* Step Number Backdrop */}
                  <span className="absolute -bottom-4 -right-4 text-7xl font-black text-gray-50/50 -rotate-12 transition-colors duration-500 group-hover:text-brand-yellow/10">
                    {step.number}
                  </span>

                  {/* Icon Node */}
                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-yellow-300 flex items-center justify-center text-primary/70 group-hover:bg-brand-yellow group-hover:text-primary transition-all duration-500">
                    {Array.isArray(step.icon) ? (
                      <div className="relative flex items-center justify-center">
                        {/* Globe */}
                        <Van className="w-7 h-7" />
                      </div>
                    ) : (
                      <step.icon className="w-7 h-7" />
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:pl-2">
                  <h3 className="text-xl font-black text-primary mb-4 leading-tight group-hover:text-secondary transition-colors uppercase tracking-tight">
                    {step.title}
                  </h3>

                  <p className="text-text-secondary text-sm font-medium leading-relaxed max-w-[240px] lg:max-w-full italic transition-colors group-hover:text-primary">
                    "{step.description}"
                  </p>
                </div>

                {/* Blueprint Dot */}
                {/* 
                <div className="hidden lg:block absolute top-[53px] lg:left-[calc(50%-8px)] w-4 h-4 rounded-full bg-white border-4 border-gray-100 group-hover:border-brand-yellow group-hover:scale-125 transition-all duration-500 pointer-events-none" />
                */}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
