import JsonLd from "@/components/JsonLd";
import Hero2 from "@/sections/Hero2";
import CTA2 from "@/sections/CTA2";
import { SITE_URL, type LocationPageData } from "@/lib/location-pages";

type Props = {
  data: LocationPageData;
};

export default function LocationLandingPage({ data }: Props) {
  const pageUrl = `${SITE_URL}/${data.slug}`;

  const whatsappLink =
    "https://wa.me/919811986166?text=" + encodeURIComponent(data.whatsappMessage);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `${data.productSingular} Manufacturing & Export to ${data.country}`,
        url: pageUrl,
        description: data.metaDescription,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: data.country },
        serviceType: `${data.productSingular} Manufacturing`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `${data.productSingular} Manufacturer in ${data.country}`,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: data.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  const heroTitle = (
    <h1 className="mt-6 text-4xl lg:text-5xl font-bold leading-tight text-white">
      {data.h1Prefix}
      <span className="text-brand-yellow"> {data.h1Highlight}</span>
    </h1>
  );

  const ctaTitle = (
    <h2 className="text-5xl font-bold mt-6 text-white">
      Ready to Source{" "}
      <span className="text-brand-yellow">
        {data.productLabel} for {data.country}?
      </span>
    </h2>
  );

  return (
    <main className="bg-white">
      <JsonLd data={schema} />

      <Hero2
        badge={data.eyebrow}
        title={heroTitle}
        description={data.heroDescription}
        whatsappLink={whatsappLink}
        imgUrl={data.heroImage}
        imgAlt={data.heroImageAlt}
        bulletPoint={[]}
      />

      {/* Why us */}
      <section className="py-16">
        <div className="container-width max-w-4xl">
          <h2 className="text-3xl font-bold text-primary mb-6">
            {data.whyHeading}
          </h2>
          <p className="text-text-secondary leading-relaxed mb-8">
            {data.whyIntro}
          </p>

          <h3 className="text-xl font-bold text-primary mb-4">
            What sets us apart
          </h3>
          <ul className="space-y-2 mb-8 text-text-secondary list-disc list-inside">
            {data.differentiators.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h3 className="text-xl font-bold text-primary mb-4">
            Who we supply in {data.country}
          </h3>
          <ul className="space-y-2 text-text-secondary list-disc list-inside">
            {data.audiences.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Product range */}
      <section className="py-16 bg-gray-50">
        <div className="container-width max-w-4xl">
          <h2 className="text-3xl font-bold text-primary mb-8">
            {data.rangeHeading}
          </h2>
          <div className="space-y-8">
            {data.range.map((item) => (
              <div key={item.title}>
                <h3 className="text-xl font-bold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16">
        <div className="container-width max-w-4xl">
          <h2 className="text-3xl font-bold text-primary mb-8">
            How We Manufacture & Export {data.productLabel} to {data.country}
          </h2>
          <ol className="space-y-4 text-text-secondary list-decimal list-inside">
            {data.process.map((step) => (
              <li key={step.title}>
                <strong>{step.title}:</strong> {step.text}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container-width max-w-4xl">
          <h2 className="text-3xl font-bold text-primary mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {data.faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="font-bold text-primary mb-1">{faq.q}</h3>
                <p className="text-text-secondary">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA2 title={ctaTitle} description={data.ctaDescription} />
    </main>
  );
}