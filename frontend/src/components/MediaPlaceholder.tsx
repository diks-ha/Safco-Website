"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface MediaPlaceholderProps {
  aspect?: "video" | "square" | "wide" | "tall";
  className?: string;
  icon?: React.ReactNode;
  src?: string;
  alt?: string;
}

export default function MediaPlaceholder({
  aspect = "video",
  className = "",
  icon,
  src,
  alt = "Media Content",
}: MediaPlaceholderProps) {
  const aspectClasses = {
    video: "aspect-video",
    square: "aspect-square",
    wide: "aspect-[21/9]",
    tall: "aspect-[3/4]",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={`
        relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-50 to-gray-100/50 
        border border-gray-100 shadow-xl group
        ${aspectClasses[aspect]}
        ${className}
      `}
    >
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] bg-grid-subtle" />

      {/* Soft Glow */}
      <div className="absolute -top-[20%] -right-[20%] w-[50%] h-[50%] bg-brand-yellow/10 blur-[80px] rounded-full" />

      {src ? (
        <Image
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-gray-300">
          {icon ? (
            <div className="scale-150 transform transition-transform duration-500 group-hover:scale-[1.7]">
              {icon}
            </div>
          ) : (
            <div className="w-12 h-12 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">
                Safco
              </span>
            </div>
          )}
        </div>
      )}

      {/* Decorative Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-6 left-6 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-brand-yellow/50 animate-pulse" />
        <div className="w-12 h-1 bg-gray-200/50 rounded-full" />
      </div>
    </motion.div>
  );
}
