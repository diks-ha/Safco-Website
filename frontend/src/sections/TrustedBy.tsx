import Image from 'next/image';
import React from 'react';

const brands = [
  { name: 'Logistics Pro', logo: '/images/bag_manuf_solution.png' },
  { name: 'Fashion Hub', logo: '/images/bag_manuf_solution.png' },
  { name: 'Aviation Corp', logo: '/images/bag_manuf_solution.png' },
  { name: 'Global Retail', logo: '/images/bag_manuf_solution.png' },
  { name: 'Pack Systems', logo: '/images/bag_manuf_solution.png' },
  { name: 'Eco Tech', logo: '/images/bag_manuf_solution.png' },
];

export default function TrustedBy() {
  return (
    <section className="py-20 bg-gray-50/20 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.02] bg-grid-subtle pointer-events-none" />
      
      <div className="container-width text-center relative z-10">
        <p className="text-sm font-bold text-text-secondary uppercase tracking-[0.3em] mb-10 opacity-70">
          Trusted by Brands Across Industries
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-20">
          {brands.map((brand, i) => (
            <div key={i} className="group relative">
              <Image 
                src={brand.logo} 
                alt={brand.name} 
                width={200}
                height={50}
                className="h-8 md:h-10 w-auto object-contain transition-all duration-500 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110"
              />
              {/* Subtle accent dot on hover */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 bg-brand-yellow rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
