"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Award,
  Zap,
  Shield,
  Recycle,
  Handshake,
  Globe,
  Target,
  Cpu,
  Printer,
  Ruler,
  Package,
  Truck,
  Layers,
  CheckCircle2,
} from "lucide-react";
import CTA from "@/sections/CTA";
import Stats from "@/sections/Stats";
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb";

const pillars = [
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Unwavering Quality",
    description:
      "We employ skilled artisans and cutting-edge technology to create products built to last, meticulously considering every industrial detail.",
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Curated Solutions",
    description:
      "Bespoke manufacturing solutions that translate your unique vision into tangible products perfectly aligned with your brand.",
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: "Innovation First",
    description:
      "Our in-house design team explores new trends and materials, developing functional designs that make your brand stand apart.",
  },
  {
    icon: <Recycle className="w-8 h-8" />,
    title: "Global Supply Chain ",
    description:
      "Committed to minimizing environmental impact through responsible sourcing and ethical manufacturing practices.",
  },
  {
    icon: <Handshake className="w-8 h-8" />,
    title: "Strategic Partnership",
    description:
      "We are more than a manufacturer; we are your strategic partner, invested in your success through proactive communication.",
  },
];

const focusAreas = [
  { icon: <Globe />, text: "Global sourcing for best quality raw materials" },
  {
    icon: <Cpu />,
    text: "Latest manufacturing technology for efficient output",
  },
  { icon: <Ruler />, text: "In-house CAD based production processes" },
  { icon: <Printer />, text: "High-precision, best quality industrial prints" },
  {
    icon: <Package />,
    text: "Custom food delivery and tote bag manufacturing solutions",
  },
  { icon: <Layers />, text: "Specialized OEM manufacturing capabilities" },
  { icon: <Truck />, text: "Pan India and Global logistics solutions" },
];

const certifications = [
  { name: "M.S.M.E.", image: "/images/msme-logo.png" },
  { name: "SEDEX", image: "/images/sedex-logo.png" },
  { name: "ISO 9001:2015", image: "/images/iso-logo-v2.png" },

  // "ISO 13485:2016", "EU 2016/425 (C.E)", "EN 166:2002", "ANSI:ISEA Z87.1-2015",
  // "86/686/EEC", "NITRA", "SITRA"
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } },
};
export default function AboutClient() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-10 pb-28 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        {/* Dynamic Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-grid-subtle opacity-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(250,204,21,0.15)_0%,transparent_50%)]"
          />
        </div>

        <div className="container-width relative z-10">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={fadeUp}>
              <Breadcrumb />
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-12 h-[2px] bg-brand-yellow" />
              <span className="text-xs font-black text-brand-yellow uppercase tracking-[0.4em]">
                Legacy of Excellence
              </span>
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-8xl font-black text-white mb-10 leading-[0.9] tracking-tighter"
            >
              Crafting Bags <br />
              <span className="text-brand-yellow italic">
                at Global Standard.
              </span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-xl text-white/70 leading-relaxed max-w-2xl font-medium"
            >
              Since 2010, Safco has been a trusted manufacturer of
              durable food delivery bags and custom tote bags for businesses
              across India.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats Quick View */}
      <section className="relative z-20 -mt-16">
        <div className="container-width">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: "Founded", value: "2010" },
              { label: "Market Reach", value: "Global" },
              { label: "Quality Rating", value: "100%" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="glass-panel-dark p-10 rounded-[2.5rem] border border-white/10"
              >
                <p className="text-brand-yellow text-sm font-black uppercase tracking-widest mb-2">
                  {stat.label}
                </p>
                <p className="text-white text-4xl font-black italic">
                  {stat.value}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Philosophy Section */}
      <section className="section-padding bg-white relative">
        <div className="container-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-gray-100 rounded-[3rem] overflow-hidden relative group shadow-2xl">
                <div className="absolute inset-0 bg-brand-yellow/10 group-hover:bg-brand-yellow/5 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center ">
                  {/* <Globe className="w-full h-full text-brand-yellow/20 -rotate-12" /> */}
                  <Image
                    alt="Safco paper bags"
                    src="/images/safco-paper-bags.jpg"
                    width={1000}
                    height={1000}
                  />
                </div>
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="bg-white/90 backdrop-blur-md p-4 sm:p-6 rounded-3xl shadow-lg border border-white">
                    <h3 className="text-4xl font-black text-primary mb-2">
                      10+
                    </h3>
                    <p className="text-sm font-bold text-text-secondary uppercase tracking-widest">
                      Years of Manufacturing Mastery
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-28 h-28 bg-accent rounded-full flex items-center justify-center text-white shadow-xl rotate-12">
                <Award className="w-16 h-16" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="heading-lg mb-8">
                Trusted by Global Brands, <br />
                <span className="text-secondary italic">
                  Driven by Quality.
                </span>
              </h2>
              <div className="space-y-6 text-muted text-lg leading-relaxed">
                <p>
                  Since 2010, we've built a reputation for delivering
                  exceptional value through meticulous craftsmanship and
                  unwavering commitment to ethical sourcing.
                </p>
                <p>
                  From food delivery bags to custom tote bags, we manufacture
                  practical and durable products using suitable materials and
                  reliable manufacturing processes.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full border border-gray-100">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                  <span className="text-xs font-bold text-primary uppercase">
                    B2B Specialty
                  </span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full border border-gray-100">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                  <span className="text-xs font-bold text-primary uppercase">
                    OEM Manufacturing
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section
        id="sustainability"
        className="section-padding bg-white relative"
      >
        <div className="container-width">
          <div className="text-center max-w-3xl mx-auto mb-20 md:mb-32">
            <h2 className="text-4xl md:text-6xl font-black text-primary mb-6">
              Our Core <span className="text-secondary italic">Pillars</span>
            </h2>
            <div className="w-20 h-1.5 bg-brand-yellow mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-12 rounded-[3.5rem] border border-gray-100 hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] hover:border-brand-yellow/30 transition-all duration-700 group h-full flex flex-col"
              >
                <div className="w-20 h-20 rounded-[2rem] bg-gray-50 flex items-center justify-center mb-10 group-hover:bg-brand-yellow transition-colors duration-500 shadow-inner">
                  {React.cloneElement(pillar.icon as React.ReactElement, {
                    className:
                      "w-10 h-10 text-brand-yellow group-hover:text-primary transition-colors duration-500",
                  })}
                </div>
                <h3 className="text-2xl font-black text-primary mb-6 uppercase tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-text-secondary leading-relaxed font-medium italic group-hover:text-primary transition-colors">
                  "{pillar.description}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus & Technology Section */}
      <section className="section-padding bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] -mr-40 -mt-40" />
        <div className="container-width relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-10 leading-tight">
                Our Operational <br />
                <span className="text-brand-yellow italic">Focus</span>
              </h2>
              <div className="grid grid-cols-1 gap-6">
                {focusAreas.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-brand-yellow group-hover:bg-brand-yellow group-hover:text-primary transition-all duration-300">
                      {React.cloneElement(item.icon as React.ReactElement, {
                        className: "w-5 h-5",
                      })}
                    </div>
                    <span className="text-white/80 font-medium group-hover:text-white transition-colors">
                      {item.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-12 rounded-[3.5rem] shadow-2xl">
              <h3 className="text-xl font-bold text-brand-yellow uppercase tracking-[0.2em] mb-10">
                Industrial Excellence
              </h3>
              <div className="space-y-8">
                <div>
                  <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Bespoke Manufacturing
                  </h4>
                  <p className="text-white/60 text-sm leading-relaxed pl-3.5">
                    We offer tailored solutions that perfectly align with your
                    brand identity and target audience requirements.
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Cutting-Edge CAD Process
                  </h4>
                  <p className="text-white/60 text-sm leading-relaxed pl-3.5">
                    Utilizing the latest CAD based production processes to
                    ensure micron-perfect precision and efficiency.
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="mt-12 btn-primary w-full py-5 rounded-2xl shadow-glow effect-hover scale-105 transform"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section - Prestige View */}
      <section
        id="certifications"
        className="section-padding bg-gradient-to-b from-white to-gray-50 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid-subtle opacity-5" />
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand-yellow/10 blur-3xl" />
        <div className="container-width relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/3">
              <h2 className="text-4xl font-black text-primary mb-8 leading-tight">
                Global <br />
                <span className="text-secondary italic">Compliance</span>
              </h2>
              <p className="text-text-secondary font-medium leading-relaxed mb-10">
                Our manufacturing facilities adhere to the most stringent
                international standards, ensuring your brand is protected
                globally.
              </p>
              <div className="flex items-center gap-4 py-6 border-t border-gray-200">
                <div className="w-12 h-12 rounded-full bg-brand-yellow flex items-center justify-center font-black text-primary">
                  ✓
                </div>
                <span className="text-sm font-black text-primary uppercase tracking-widest">
                  Audited & Certified
                </span>
              </div>
            </div>

            <div className="lg:w-2/3 grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-3xl border border-primary/10 bg-white p-5 text-center shadow-[0_8px_30px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-yellow/70 hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)]"
                >
                  <div className="flex h-36 items-center justify-center rounded-2xl bg-gray-50 p-5 transition-colors duration-300 group-hover:bg-brand-yellow/5">
                    <Image
                      src={cert.image}
                      alt={`${cert.name} logo`}
                      width={240}
                      height={140}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="mx-auto mb-3 mt-5 h-1 w-10 rounded-full bg-brand-yellow transition-all duration-300 group-hover:w-16" />
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-primary">
                    {cert.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Stats />
      <CTA />
    </main>
  );
}
