"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function CTA2({
  title,
  description,
}: {
  title?: React.ReactNode;
  description?: string;
}) {
  const whatsappLink =
    "https://wa.me/919811986166?text=Hello%20Safco,%20I%20would%20like%20to%20know%20more%20about%20your%20food%20delivery%20bags%20and%20custom%20tote%20bags.";

  return (
    <section className="bg-primary py-20 text-white">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="max-w-4xl mx-auto px-6 text-center"
      >
        <motion.div variants={fadeUp}>
          <span className="inline-block bg-brand-yellow/10 border border-brand-yellow/20 font-black text-brand-yellow uppercase px-4 py-2 rounded-full text-[10px] tracking-[0.5em]">
            GET STARTED
          </span>

          {title ? (
            title
          ) : (
            <h2 className="text-5xl font-bold mt-6 text-white">
              Ready to Partner{" "}
              <span className="text-brand-yellow">with Safco?</span>
            </h2>
          )}

          {description ? (
            description
          ) : (
            <p className="text-white/60 mt-5 text-lg md:text-xl font-medium leading-relaxed italic max-w-2xl mx-auto">
              "Tell us your food delivery bag or tote bag requirements, and our
              specialists will get back to you within 24 hours with a customized
              solution for your business."
            </p>
          )}
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="flex justify-center gap-12 mt-10 flex-wrap"
        >
          <Link
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-6 py-3 rounded-lg shadow-glow transition-all duration-500 scale-110 hover:scale-115 active:scale-105"
          >
            WhatsApp Inquiry
          </Link>

          <Link
            href="/contact"
            className="btn-secondary text-white hover:text-black px-6 py-3 rounded-lg shadow-glow transition-all duration-500 scale-110 hover:scale-115 active:scale-105"
          >
            Request a Quote
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
