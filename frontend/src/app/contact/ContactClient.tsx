"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send, MessageSquare } from "lucide-react";
import { submitContactQuery } from "@/lib/api";
import Breadcrumb from "@/components/Breadcrumb";

const contactInfo = [
  {
    icon: <Phone className="w-6 h-6" />,
    title: "Call Us",
    detail: "+91 85100 63748",
    subDetail: "",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Email Us",
    detail: "safco@safco.in",
    subDetail: "",
    color: "bg-green-50 text-green-600",
  },
  {
    
    icon: <MapPin className="w-6 h-6" />,
    title: "Visit Us",
    detail: (
      <span>
        4215/1A Ansari Road, Daryaganj,
        <br />
        New Delhi 110002
      </span>
    ),
    subDetail: "Uttar Pradesh, India",
    color: "bg-yellow-50 text-yellow-600",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function ContactClient() {
  const [formState, setFormState] = React.useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = React.useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("sending");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const result = await submitContactQuery({
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      company: String(formData.get("company") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    });

    if (!result.success) {
      setFormState("error");
      setErrorMessage(
        result.error || "Something went wrong. Please try again.",
      );
      return;
    }

    setFormState("success");
    form.reset();
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <div className="container-width relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
              Get in <span className="text-brand-yellow italic">Touch</span>
            </h1>
            <Breadcrumb />
            <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
              Looking for custom food delivery bags or tote bags? Our
              manufacturing team is ready to bring your requirements to life
              with quality, precision, and reliable production.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="py-10 relative z-20">
        <div className="container-width">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100 text-center hover:scale-[1.02] transition-transform cursor-pointer group"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6 ${item.color} group-hover:scale-110 transition-transform`}
                >
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-lg font-bold text-primary mb-1 text-wrap">
                  {item.detail}
                </p>
                <p className="text-sm text-text-secondary">{item.subDetail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Messaging Section */}
      <section className="section-padding">
        <div className="container-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left side: Why Contact Us */}
            <motion.div variants={fadeUp} initial="initial" animate="animate">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8">
                Ready to optimize your <br />
                <span className="text-accent underline decoration-brand-yellow">
                  Food delivery bags?
                </span>
              </h2>
              <div className="space-y-8">
                {[
                  {
                    title: "Rapid Response",
                    desc: "Our technical team responds promptly to industrial quotes.",
                  },
                  {
                    title: "Technical Expertise",
                    desc: "Direct access to engineers who understand microns, tensile strength, and material science.",
                  },
                  {
                    title: "OEM/ ODM manufacturing",
                    desc: "We are optimized for high-volume custom manufacturing for global brands.",
                  },
                   {
                    title: "Process orientated production",
                    desc: "We follow streamlined, process-driven manufacturing to ensure precision, consistent quality, and efficient production at every stage.",
                  },
                  {
                    title: "New Material creation",
                    desc: "We continuously develop innovative materials to meet evolving industry needs, ensuring durability, performance, and sustainability for every application.",
                  },
                  {
                    title: "Global Supply Chain ",
                    desc: "We ensure seamless global distribution through a reliable supply chain, delivering quality products efficiently to brands worldwide.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-brand-yellow/20 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-brand-yellow" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">
                        {item.title}
                      </h4>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-8 bg-gray-50 rounded-3xl border border-dashed border-gray-300">
                <div className="flex items-center gap-4 mb-4">
                  <MessageSquare className="w-6 h-6 text-primary" />
                  <h4 className="font-bold text-primary uppercase tracking-wider text-xs">
                    Direct Support
                  </h4>
                </div>
                <p className="text-sm text-text-secondary mb-0">
                  Prefer a quick chat? Click the WhatsApp icon to connect with
                  our team instantly, or call our head office for immediate
                  assistance.
                </p>
              </div>
            </motion.div>

            {/* Right side: Modern Form */}
            <motion.div
              variants={fadeUp}
              initial="initial"
              animate="animate"
              className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gray-100"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text-primary uppercase tracking-widest ml-1">
                      Full Name
                    </label>
                    <input
                      name="name"
                      type="text"
                      className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-yellow outline-none transition-all"
                      placeholder=""
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text-primary uppercase tracking-widest ml-1">
                      Email Address
                    </label>
                    <input
                      name="email"
                      type="email"
                      className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-yellow outline-none transition-all"
                      placeholder=""
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text-primary uppercase tracking-widest ml-1">
                      Company
                    </label>
                    <input
                      name="company"
                      type="text"
                      className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-yellow outline-none transition-all"
                      placeholder=""
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text-primary uppercase tracking-widest ml-1">
                      Phone Number
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-yellow outline-none transition-all"
                      placeholder=""
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-primary uppercase tracking-widest ml-1">
                    Describe Your Project Details
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-yellow outline-none transition-all resize-none"
                    placeholder=""
                    required
                  />
                </div>
                {formState === "error" && errorMessage ? (
                  <p className="text-sm font-semibold text-red-600">
                    {errorMessage}
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={formState === "sending" || formState === "success"}
                  className={`w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all ${
                    formState === "success"
                      ? "bg-accent text-white"
                      : "btn-primary"
                  }`}
                >
                  {formState === "idle" || formState === "error" ? (
                    <>
                      <span>Send Message</span>
                      <Send className="w-5 h-5" />
                    </>
                  ) : null}
                  {formState === "sending" && (
                    <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />
                  )}
                  {formState === "success" && (
                    <span>Message Sent — our team will respond shortly.</span>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full bg-gray-100 relative grayscale hover:grayscale-0 transition-all duration-700">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.6245991089636!2d77.24250027495727!3d28.6410111836964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfcd9726ddc83%3A0xfe421daad5bef218!2s4215%2F1a%2C%20Ansari%20Rd%2C%20Old%20Delhi%2C%20Daryaganj%2C%20Delhi%2C%20110002!5e0!3m2!1sen!2sin!4v1796625981218!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </main>
  );
}
