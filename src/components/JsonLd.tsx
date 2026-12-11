/**
 * Reusable JSON-LD Schema components for SEO structured data.
 * These inject <script type="application/ld+json"> into the page head.
 */

import { SITE_NAME, SITE_URL } from "@/lib/site-config";

// ── WebSite + Organization (Homepage) ──
export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description:
          "A comprehensive encyclopaedia and educational platform for Islamic sciences, jurisprudence, theology, and Sunni scholarly tradition.",
        inLanguage: "en",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate:
              `${SITE_URL}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.png`,
        },
        sameAs: [
          "https://x.com/sugemadinah",
          "https://www.instagram.com/q.sunnahh_/",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ── Article Schema ──
export function ArticleSchema({
  title,
  description,
  slug,
  author,
  datePublished,
  dateModified,
  image,
}: {
  title: string;
  description: string;
  slug: string;
  author?: string;
  datePublished?: string;
  dateModified?: string;
  image?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: description,
    url: `${SITE_URL}/articles/${slug}`,
    image: image || `${SITE_URL}/og-image.png`,
    datePublished: datePublished || undefined,
    dateModified: dateModified || datePublished || undefined,
    author: {
      "@type": "Person",
      name: author || SITE_NAME,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/articles/${slug}`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ── BreadcrumbList Schema ──
export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ── Person Schema (Scholar) ──
export function PersonSchema({
  name,
  slug,
  description,
  birthDate,
  deathDate,
  birthPlace,
  image,
  notableWorks,
}: {
  name: string;
  slug: string;
  description: string;
  birthDate?: string;
  deathDate?: string;
  birthPlace?: string;
  image?: string;
  notableWorks?: string[];
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: name,
    url: `${SITE_URL}/scholars/${slug}`,
    description: description,
    image: image || undefined,
    birthDate: birthDate || undefined,
    deathDate: deathDate || undefined,
    birthPlace: birthPlace
      ? { "@type": "Place", name: birthPlace }
      : undefined,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/scholars/${slug}`,
    },
  };

  if (notableWorks && notableWorks.length > 0) {
    schema.knowsAbout = notableWorks;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ── FAQPage Schema (for Q&A page) ──
export function FAQPageSchema({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const schema = {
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
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
