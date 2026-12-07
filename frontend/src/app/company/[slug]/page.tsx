import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const sections = [
  {
    slug: "certifications",
    title: "Certifications",
    description: "View Safco’s certifications and quality credentials.",
  },
  {
    slug: "gallery",
    title: "Our Gallery",
    description: "Explore Safco’s products, people, and facilities.",
  },
  {
    slug: "our-history",
    title: "Our History",
    description: "Learn about Safco’s background and company journey.",
  },
  {
    slug: "directors-profile",
    title: "Directors Profile",
    description: "Meet the leadership of Safco.",
  },
  {
    slug: "csr",
    title: "CSR",
    description: "Read about Safco’s community and sustainability initiatives.",
  },
  {
    slug: "future-plans",
    title: "Future Plans",
    description: "Discover Safco’s plans for the future.",
  },
] as const;

type SectionSlug = (typeof sections)[number]["slug"];

export function generateStaticParams() {
  return sections.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const section = sections.find((item) => item.slug === slug);
  return { title: section ? `${section.title} | Safco` : "Safco" };
}

export default async function CompanySectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const section = sections.find((item) => item.slug === slug as SectionSlug);
  if (!section) notFound();

  return (
    <main>
      <section className="bg-[#f3f2ed]">
        <div className="container-width py-16 md:py-24">
          <p className="mb-3 font-semibold uppercase tracking-[0.18em] text-secondary">
            Safco
          </p>
          <h1 className="text-4xl font-bold text-primary md:text-6xl">
            {section.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-text-secondary">
            {section.description}
          </p>
        </div>
      </section>
      <section className="container-width py-14 md:py-20">
        <p className="max-w-3xl leading-8 text-text-secondary">
          Add Safco’s approved {section.title.toLowerCase()} information here.
          This page uses the same responsive structure and Safco color theme as
          the rest of the site.
        </p>
        <Link href="/contact" className="btn-primary mt-8">
          Contact Us
        </Link>
      </section>
    </main>
  );
}
