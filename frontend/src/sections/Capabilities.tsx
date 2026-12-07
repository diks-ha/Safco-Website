"use client";
import {
  Shield,
  Briefcase,
  Package,
  ShoppingBag,
  Plane,
  BadgeCheck,
  Layers3,
  Cog,
  Factory,
  ShieldCheck,
  Globe,
  Box,
  PenTool,
  Boxes,
  Recycle,
  
} from "lucide-react";
import React from "react";
import { motion, Variants } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

const icons = {
  shield: Shield,
  briefcase: Briefcase,
  package: Package,
  shoppingBag: ShoppingBag,
  plane: Plane,
  badgeCheck: BadgeCheck,
  layers3: Layers3,
  cog:Cog,
  factory:Factory,
  shieldCheck:ShieldCheck,
  globe:Globe,
  box:Box,
  penTool:PenTool,
  boxes:Boxes,
  recycle:Recycle
};


export default function Capabilities({
  capabilities,
}: {
  capabilities: { title: string; description: string; icon: string }[];
}) {
  return (
    <section className="pb-20 pt-10">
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
              Capabilities
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold leading-tight text-primary">
            Manufacturing <span className="text-secondary">Capabilities</span>
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="grid md:grid-cols-3 gap-6 mt-14"
        >
          {capabilities.map((item, i) => {
            const Icon = icons[item.icon as keyof typeof icons];
            return (
              <div
                key={i}
                className="bg-background border p-8 rounded-lg shadow-md transition-transform duration-300 hover:scale-105"
              >
                <Icon className="w-8 h-8 text-green-800" />

                <h3 className="font-bold uppercase mt-6">{item.title}</h3>

                <p className=" mt-4 text-sm leading-7">{item.description}</p>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
