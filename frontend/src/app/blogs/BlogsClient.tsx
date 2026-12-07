"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight, BookOpen } from "lucide-react";
import { BlogData } from "@/lib/api";
import MediaPlaceholder from "@/components/MediaPlaceholder";
import CTA from "@/sections/CTA";
import Breadcrumb from "@/components/Breadcrumb";

import Image from "next/image";
export default function BlogsClient() {
 const [blogs, setBlogs] = useState<BlogData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBlogs() {
      const blogsResponse = await fetch(`/api/blogs?status=Published`);

      const data = await blogsResponse?.json();
      setBlogs(data);
      setLoading(false);
    }
    loadBlogs();
  }, []);

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.1 } },
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-10 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <div className="container-width relative z-10">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeUp}>
              <Breadcrumb />
              <div className="flex items-center gap-2 text-brand-yellow mb-6">
                <span className="h-px w-8 bg-brand-yellow" />
                <span className="text-sm font-black uppercase tracking-[0.3em]">
                  Insights & Innovation
                </span>
              </div>
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-7xl font-black text-white mb-8 leading-[0.95] tracking-tight"
            >
              The <span className="text-brand-yellow italic">Safco</span>{" "}
              <br />
              Chronicles.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-xl text-white/70 leading-relaxed font-medium"
            >
              Explore the latest trends in food delivery bags, custom tote bags,
              manufacturing techniques, and branded bag solutions. global
              logistics through our curated technical insights.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Blogs Grid */}
      <section className="section-padding bg-white">
        <div className="container-width">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-40">
              <div className="w-16 h-16 border-4 border-brand-yellow border-t-transparent rounded-full animate-spin mb-6" />
              <p className="text-primary font-bold uppercase tracking-widest text-sm">
                Loading Chronicles...
              </p>
            </div>
          ) : blogs.length > 0 ? (
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {blogs.map((blog) => (
                <motion.div
                  key={blog._id}
                  variants={fadeUp}
                  className="group bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-black/5 transition-all duration-500" >
                  <Link href={`/blogs/${blog.slug}`} className="block">
                    <div className="relative aspect-video w-full overflow-hidden rounded-t-3xl">
                      <MediaPlaceholder
                        aspect="video"
                        src={blog.image}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-6 left-6">
                        <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 shadow-sm">
                          <BookOpen className="w-3 h-3 text-brand-yellow" />
                          <span className="text-[10px] font-black text-primary uppercase tracking-widest">
                            Industry News
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-8 md:p-10">
                      <div className="flex items-center gap-6 mb-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3 h-3 text-brand-yellow" />
                          {blog.date}
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="w-3 h-3 text-brand-yellow" />
                          {blog.author}
                        </div>
                      </div>

                      <h2 className="text-2xl font-black text-primary mb-4 leading-tight group-hover:text-secondary transition-colors">
                        {blog.title}
                      </h2>

                      <p className="text-text-secondary text-sm leading-relaxed mb-8 line-clamp-3 font-medium">
                        {blog.excerpt}
                      </p>

                      <div className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest group/link">
                        Read Full Insight
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-2 text-brand-yellow" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-40 bg-gray-50 rounded-[4rem] border-2 border-dashed border-gray-200">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-black text-primary mb-2">
                No Chronicles Yet
              </h3>
              <p className="text-text-secondary">
                We're currently drafting our next set of industrial insights.
              </p>
            </div>
          )}
        </div>
      </section>

      <CTA />
    </main>
  );
}
