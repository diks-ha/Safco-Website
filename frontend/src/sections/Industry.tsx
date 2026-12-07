"use client"
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";


export default function Industry({
  specData,
}: {
  specData: { title: string; description: string }[];
}) {
  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="bg-primary rounded-3xl text-white overflow-hidden shadow-xl"
        >
          <motion.div
            variants={fadeUp}
            className="p-8 border-b border-white/10"
          >
            <span className="text-yellow-400 text-xs font-black uppercase tracking-[0.4em]">
              Technical Overview
            </span>

            <h3 className="text-3xl md:text-4xl text-white font-bold mt-2">
              Industry Specifications
            </h3>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="grid md:grid-cols-2 gap-5 p-8"
          >
            {specData.map((item, i) => (
              <div key={i} className="bg-white/10 rounded-xl p-5">
                <p className="text-yellow-400 uppercase text-xs tracking-wider">
                  {item.title}
                </p>

                <p className="mt-3 font-medium">{item.description}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="flex justify-between px-8 pb-8 text-sm text-gray-300"
          >
            <span>Custom specifications available on request</span>

            <Link href="/contact" className="text-yellow-400 font-medium">
              Request Datasheet →
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
