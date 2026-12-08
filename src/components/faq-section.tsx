import { serializeJsonLd } from "@/lib/seo";

type FaqItem = {
  question: string;
  answer: string;
};

export function FaqSection({ items }: { items: FaqItem[] }) {
  if (items.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <section id="frequently-asked-questions" className="mt-12 scroll-mt-6 border-t-2 border-primary pt-8">
        <h2 className="font-heading text-xl font-bold uppercase text-foreground">
          Frequently asked questions
        </h2>
        <dl className="mt-5 max-w-measure space-y-6 text-lg leading-8">
          {items.map((item, i) => (
            <div key={i}>
              <dt className="font-semibold text-foreground">{item.question}</dt>
              <dd className="mt-1 text-foreground/90">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
