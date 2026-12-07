import Image from "next/image";
import Link from "next/link";

const productLinks = [
  { name: "Paper Bags", href: "/products/paper-bags" },
  { name: "Foil Rolls & Foil", href: "/products/foil-roll-and-foil" },
  { name: "Paper Sheets", href: "/products/paper-sheets" },
  { name: "Paper Plates", href: "/products/paper-plates" },
];

const companyLinks = [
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

export default function Footer() {
  return (
    <footer className="bg-primary py-14 text-gray-300">
      <div className="container-width">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="mb-5 inline-flex rounded-md bg-white p-2">
              <Image
                src="/images/safco-logo.png"
                alt="Safco — Singhania Alu-foil Containers Mfg. Co."
                width={176}
                height={56}
                className="h-auto w-[150px]"
              />
            </Link>
            <p className="max-w-sm leading-7 text-gray-300">
              Paper bags, foil rolls, paper sheets, and food packaging for retail
              and food service businesses.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-bold text-white">Our Category</h2>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm transition-colors hover:text-accent">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-bold text-white">Contact Info</h2>
            <address className="space-y-3 text-sm not-italic leading-6">
              <p>4215/1A Ansari Road, Daryaganj, New Delhi 110002, India</p>
              <p>
                <a href="mailto:safco@safco.in" className="transition-colors hover:text-accent">
                  safco@safco.in
                </a>
              </p>
              <p>
                <a href="tel:+918510063748" className="transition-colors hover:text-accent">
                  +91 85100 63748
                </a>
              </p>
            </address>
            <Link href="/contact" className="mt-5 inline-flex rounded-md bg-accent px-5 py-2.5 font-semibold text-white transition-colors hover:bg-secondary">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-gray-400 sm:flex-row sm:items-center sm:justify-between">
          <p>Safco © {new Date().getFullYear()}. All rights reserved.</p>
          <nav aria-label="Footer links" className="flex flex-wrap gap-x-5 gap-y-2">
            {companyLinks.map((link) => (
              <Link key={link.name} href={link.href} className="transition-colors hover:text-white">
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
