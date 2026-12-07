"use client";

import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsApp() {
  const phoneNumber = "919667419020";
  const message = "Hello! I'm interested in your products.";

  return (
    <Link
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-green-600">
        <FaWhatsapp className="h-9 w-9" />
      </div>

      {/* Ping Animation */}
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-green-500 opacity-30"></span>
    </Link>
  );
}
