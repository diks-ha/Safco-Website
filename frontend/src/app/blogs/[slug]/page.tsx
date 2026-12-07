"use client";

import React, { useState, useEffect } from "react";
import { notFound, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, User, ArrowLeft, Share2, Bookmark } from "lucide-react";
import Link from "next/link";
import MediaPlaceholder from "@/components/MediaPlaceholder";
import CTA from "@/sections/CTA";
import TextEditor from "@/components/TextEditor";
import { BlogData } from "@/lib/api";

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [blog, setBlog] = useState<BlogData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBlog() {
      const blogsResponse = await fetch(`/api/blogs?slug=${slug}`);

      const data = await blogsResponse?.json();
      setBlog(data[0]);
      setLoading(false);
    }
    loadBlog();
  }, [slug]);

  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: blog?.title,
          text: blog?.seoDescription,
          url,
        });
      } catch (error) {
        // User cancelled share dialog
        console.log("Share cancelled");
      }
    } else {
      // Desktop/browser fallback
      await navigator.clipboard.writeText(url);
      alert("Blog link copied!");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-yellow border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!blog) {
    return notFound();
  }

  return (
    <>
      <section>
        <title>{blog.seoTitle || "Safco - Blog"}</title>
        <meta name="description" content={blog.seoDescription} />
      </section>

      <main className="min-h-screen bg-background">
        {/* Premium Hero Section */}
        <section className="relative py-20 bg-primary overflow-hidden bg-premium-glow">
          <div className="absolute inset-0 bg-dot-pattern opacity-5" />
          <div className="container-width relative z-10">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-white/50 hover:text-brand-yellow transition-colors mb-12 group md:mb-16"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">
                Back to Chronicles
              </span>
            </Link>

            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-6 mb-8 text-[10px] font-black text-brand-yellow uppercase tracking-[0.3em]"
              >
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {blog.date}
                </div>
                <div className="h-4 w-px bg-white/20" />
                <div className="flex items-center gap-2 text-white/60">
                  <User className="w-4 h-4" />
                  {blog.author}
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-extrabold text-white mb-10 leading-[1.1]"
              >
                {blog.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl text-white/70 max-w-3xl leading-relaxed italic border-l-4 border-brand-yellow pl-8"
              >
                "{blog.excerpt}"
              </motion.p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-24 bg-white relative">
          <div className="container-width">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              {/* Sidebar/Actions */}
              <div className="lg:col-span-1 flex lg:flex-col gap-6 items-center lg:sticky lg:top-40 h-fit">
                <button className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-primary hover:bg-brand-yellow hover:border-brand-yellow transition-all group">
                  <Share2
                    className="w-5 h-5 group-hover:scale-110 transition-transform"
                    onClick={() => handleShare()}
                  />
                </button>
                <button className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-primary hover:bg-brand-yellow hover:border-brand-yellow transition-all group">
                  <Bookmark className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-8 lg:col-start-3">
                {blog.image && (
                  <div className="mb-16 rounded-[3rem] overflow-hidden shadow-2xl">
                    <MediaPlaceholder
                      aspect="video"
                      src={blog.image}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="prose prose-xl max-w-none prose-primary">
                  {/* 
                   Normally we would use a library like react-markdown or dangerouslySetInnerHTML 
                   if the CMS sends HTML. For now, we'll display the content.
                */}

                  <style jsx global>{`
                    .bn-editor {
                      padding-inline: 10px !important;
                    }
                  `}</style>
                  <TextEditor initialContent={blog.content} editable={false} />
                </div>

                {/* Tag/Footer */}
                <div className="mt-20 pt-10 border-t border-gray-100 flex flex-wrap gap-4">
                  {[
                    "Sustainability",
                    "Engineering",
                    "Innovation",
                    "Future",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-gray-50 rounded-full text-[10px] font-black text-primary uppercase tracking-widest border border-gray-100"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTA />
      </main>
    </>
  );
}
