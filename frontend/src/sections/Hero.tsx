"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeIn, fadeUp, staggerContainer } from "@/lib/animations";
import MediaPlaceholder from "@/components/MediaPlaceholder";
import { Package } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const stats = [
    { label: "Paper Bags", value: "01" },
    { label: "Foil Rolls", value: "02" },
    { label: "Paper Sheets", value: "03" },
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white">
      {/* Dynamic Animated Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-yellow/10 rounded-full blur-[140px]"
        />
        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, 60, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]"
        />
      </div>

      <div className="container-width section-padding relative z-10">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {/* Left Content */}
          <div className="flex flex-col items-start translate-y-[-20px]">
            {/* Tag Label */}
            {/* <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-3 bg-gray-50 border border-gray-100 px-4 py-2 rounded-full mb-8 shadow-sm"
            >
              <div className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse" />
              <span className="text-[10px] font-extrabold text-primary uppercase tracking-[0.2em]">
                Standardizing Industrial Packaging
              </span>
            </motion.div> */}

            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-7xl lg:text-6xl font-black text-primary mb-8 leading-[0.95] tracking-tight"
            >
              Food Packaging <br />
              <span className="text-secondary italic">Made for Business</span> <br />
              <span className="relative inline-block">
                 by Safco.
                <div className="absolute -bottom-2 left-0 w-full h-2 bg-brand-yellow/20 -rotate-1" />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-text-secondary text-lg md:text-xl leading-relaxed mb-12 max-w-xl font-medium"
            >
              Discover Safco’s paper bags, foil rolls, paper sheets, and plates for food service and retail packaging.
            </motion.p>

            {/* Buttons Row */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-6 w-full mb-12"
            >
              <Link href="/contact" className="btn-primary group">
                Contact Us
              </Link>
              <Link
                href="/products"
                className="btn-secondary group flex items-center gap-2"
              >
                Browse Products
              </Link>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-10 pt-10 border-t border-gray-100"
            >
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-2xl font-black text-primary">
                    {stat.value}
                  </span>
                  <span className="text-[9px] font-bold text-text-secondary uppercase tracking-widest">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Visual Representation */}
          <motion.div variants={fadeIn} className="relative w-full">
            <div className="relative group">
              <div className="relative z-10 rounded-[3.5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.08)] border-8 border-white transition-all duration-700 group-hover:shadow-[0_60px_120px_rgba(0,0,0,0.12)] bg-gray-50 ">
                <MediaPlaceholder
                  aspect="square"
                  src="/images/safco-paper-bags.jpg"
                  alt="Safco paper bags for food and retail packaging"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Decorative overlay shadow */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>

              {/* Technical Grid Pattern behind */}
              <div className="absolute -inset-10 bg-grid-subtle opacity-40 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
            </div>

            {/* Floating Trust Card - Glassmorphism */}
            {/* <motion.div
              initial={{ opacity: 0, scale: 0.9, x: -30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              className="glass-card absolute -bottom-10 -left-8 lg:-left-20 p-8 rounded-[2rem] max-w-[280px] z-20 border border-white/50"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white bg-brand-yellow/20 flex items-center justify-center text-[10px] font-black text-primary"
                    >
                      EP
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest leading-none">
                    Global Tier-1
                  </p>
                  <p className="text-[9px] font-bold text-text-secondary mt-1 tracking-tighter">
                    Certified Partner
                  </p>
                </div>
              </div>
              <p className="text-xs font-bold text-primary italic leading-relaxed">
                "Precision engineering the future of B2B packaging since 2010."
              </p>
            </motion.div> */}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
