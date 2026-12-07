import { Metadata } from "next"
import BlogsClient from "./BlogsClient"
import JsonLd from "@/components/JsonLd"

export const metadata: Metadata = {
  title: "Sustainable Packaging Blog | Safco Insights",
  description: "Tips, trends & news on sustainable packaging and eco-friendly bags from India's trusted manufacturer since 1985. Read more.",
     alternates: {
  canonical: "https://www.safco.com/blogs",
}
}

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      name: "Safco Blog",
      url: "https://www.safco.com/blogs",
      description: "Tips, trends and news on sustainable packaging and eco-friendly bags from India's trusted manufacturer since 1985.",
      publisher: {
        "@id": "https://www.safco.com/#organization",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.safco.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blogs",
            item: "https://www.safco.com/blogs",
          },
        ],
      },
    },
  ],
};

export default function BlogsPage() {
  return (
    <>
      <JsonLd data={schema} />
      <BlogsClient />
    </>
  );
}