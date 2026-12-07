"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumb() {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="mb-6 group md:mb-8 inline-block">
      <ol className="flex items-center gap-2 font-bold tracking-[0.1em] text-white/50">
        <li>
          <Link href="/" className="hover:text-brand-yellow transition-colors">
            Home
          </Link>
        </li>

        {segments.map((segment, index) => {
          const href = "/" + segments.slice(0, index + 1).join("/");

          const title = segment
            .replace(/-/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase());

          return (
            <li key={href} className="flex items-center gap-2">
              <span>/</span>

              {index === segments.length - 1 ? (
                <span>{title}</span>
              ) : (
                <Link
                  href={href}
                  className="hover:text-brand-yellow transition-colors"
                >
                  {title}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
