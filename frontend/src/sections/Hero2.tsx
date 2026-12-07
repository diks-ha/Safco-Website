"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";
import { FileText, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

interface Hero2Props {
  badge: string;
  title: React.ReactElement;
  description: string;
  bulletPoint: string[];
  whatsappLink: string;
  imgUrl: string;
  imgAlt: string;
}

export default function Hero2({
  badge,
  title,
  description,
  bulletPoint,
  whatsappLink,
  imgUrl,
  imgAlt,
}: Hero2Props) {
  return (
    <section className="relative bg-primary text-white/60">
      <div className="absolute inset-0 bg-dot-pattern opacity-10" />

      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative max-w-7xl mx-auto px-6 py-20"
      >
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left Content */}
          <div>
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center rounded-full bg-brand-yellow/10 text-brand-yellow px-4 py-2 text-[10px] font-black tracking-[0.5em]">
                {badge}
              </span>

              {title}
            </motion.div>

            <motion.div variants={fadeUp}>
              <p className="mt-6 text-white/60 text-lg">
                {description}
              </p>

              <ul className="mt-6 space-y-3 pl-4 text-white/60">
                {bulletPoint.map((current, i) => (
                  <li key={i} className="list-disc">
                    {current}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-6"
            >
              <Link
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2"
              >
                <MessageCircle size={20} />
                WhatsApp Inquiry
              </Link>

              <Link
                href="/contact"
                className="btn-secondary text-white hover:text-black flex items-center gap-2"
              >
                <FileText size={20} />
                Request Quote
              </Link>
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div variants={fadeUp}>
            {imgUrl && (
              <Image
                src={imgUrl}
                alt={imgAlt || "Safco product"}
                className="rounded-3xl"
                width={1000}
                height={1000}
              />
            )}
          </motion.div>
        </div>
      </motion.div>

      <div className="h-16 bg-white rounded-t-[100%]" />
    </section>
  );
}
