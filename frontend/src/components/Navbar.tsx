"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Clock3, Mail, MapPin, Menu, Phone, X } from "lucide-react";

const categories = [
  { name: "Paper Bags", href: "/products/paper-bags" },
  { name: "Foil Rolls & Foil", href: "/products/foil-roll-and-foil" },
  { name: "Paper Sheets", href: "/products/paper-sheets" },
  { name: "Paper Plates", href: "/products/paper-plates" },
];

const menuLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Certifications", href: "/company/certifications" },
  { name: "Our Gallery", href: "/company/gallery" },
  { name: "Our History", href: "/company/our-history" },
  { name: "Directors Profile", href: "/company/directors-profile" },
  { name: "CSR", href: "/company/csr" },
  { name: "Future Plans", href: "/company/future-plans" },
  { name: "Blog", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-white shadow-sm">
        <div className="hidden bg-[#34342f] text-white md:block">
          <div className="container-width flex min-h-9 items-center justify-between gap-5 text-[11px]">
            <span className="inline-flex items-center gap-2"><MapPin size={13} />4215/1A Ansari Road, Daryaganj, New Delhi 110002</span>
            <div className="flex items-center gap-5">
              <a href="mailto:safco@safco.in" className="inline-flex items-center gap-2 hover:text-[#d8d4bf]"><Mail size={13} />safco@safco.in</a>
              <span className="inline-flex items-center gap-2"><Clock3 size={13} />Mon – Friday, 09am – 05pm</span>
              <a href="tel:+918510063748" className="inline-flex items-center gap-2 hover:text-[#d8d4bf]"><Phone size={13} />+91 85100 63748</a>
              <Link href="/contact" className="rounded bg-[#a6a182] px-3 py-1.5 font-semibold text-white transition-colors hover:bg-[#89856a]">Contact Us</Link>
            </div>
          </div>
        </div>

        <div className="container-width flex min-h-[82px] items-center justify-between">
          <Link href="/" className="shrink-0" aria-label="Safco home">
            <Image
              src="/images/safco-logo.png"
              alt="Safco — Singhania Alu-foil Containers Mfg. Co."
              width={176}
              height={56}
              priority
              className="h-auto w-[138px] sm:w-[158px]"
            />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex items-center gap-2 rounded-md border border-[#e8e6df] px-4 py-2.5 text-sm font-semibold text-[#34342f] transition-colors hover:bg-[#f3f2ed]"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            <Menu size={20} /> <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            className="absolute inset-0 h-full w-full bg-black/45"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          />
          <aside className="absolute right-0 top-0 h-full w-[min(92vw,420px)] overflow-y-auto bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e8e6df] px-6 py-4">
              <Link href="/" onClick={closeMenu} aria-label="Safco home">
                <Image src="/images/safco-logo.png" alt="Safco" width={150} height={48} className="h-auto w-[132px]" />
              </Link>
              <button type="button" onClick={closeMenu} aria-label="Close menu" className="rounded-md p-2 text-[#34342f] hover:bg-[#f3f2ed]">
                <X size={23} />
              </button>
            </div>

            <nav aria-label="Main navigation" className="px-6 py-4">
              {menuLinks.slice(0, 2).map((link) => (
                <Link key={link.name} href={link.href} onClick={closeMenu} className="safco-mobile-link">
                  {link.name}
                </Link>
              ))}

              <button
                type="button"
                onClick={() => setCategoriesOpen((open) => !open)}
                className="safco-mobile-link flex w-full items-center justify-between"
                aria-expanded={categoriesOpen}
              >
                Our Category <ChevronDown size={17} className={categoriesOpen ? "rotate-180 transition-transform" : "transition-transform"} />
              </button>
              {categoriesOpen && (
                <div className="mb-2 border-l-2 border-[#a6a182] pl-4">
                  {categories.map((category) => (
                    <Link key={category.href} href={category.href} onClick={closeMenu} className="safco-mobile-sublink">
                      {category.name}
                    </Link>
                  ))}
                </div>
              )}

              {menuLinks.slice(2).map((link) => (
                <Link key={link.name} href={link.href} onClick={closeMenu} className="safco-mobile-link">
                  {link.name}
                </Link>
              ))}

              <Link href="/contact" onClick={closeMenu} className="mt-5 inline-flex w-full justify-center rounded-md bg-[#a6a182] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#89856a]">
                Contact Us
              </Link>

              <div className="mt-6 border-t border-[#e8e6df] pt-5 text-sm leading-6 text-[#68675e]">
                <p>4215/1A Ansari Road, Daryaganj, New Delhi 110002</p>
                <a className="block hover:text-[#89856a]" href="mailto:safco@safco.in">safco@safco.in</a>
                <a className="block hover:text-[#89856a]" href="tel:+918510063748">+91 85100 63748</a>
              </div>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
