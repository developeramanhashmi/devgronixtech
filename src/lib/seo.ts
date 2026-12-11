/**
 * Central SEO helpers.
 *
 * One source of truth for the site name, production origin and the default
 * share image, so every route emits consistent, self-referencing metadata.
 */

export const SITE = "DEVGRONIX";

/**
 * Production origin used for canonical URLs, og:url, JSON-LD and the sitemap.
 * Change this single constant when a custom domain is connected.
 */
export const SITE_URL = "https://www.devgronix.com";

/** Branded default share image (1200x630). */
export const OG_IMAGE = `${SITE_URL}/og-image.png?v=2`;

export const LOGO_URL = `${SITE_URL}/favicon.png`;

export function absoluteUrl(path: string) {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export interface SeoInput {
  /** Full <title>. Written per page, already including "| DEVGRONIX" when wanted. */
  title: string;
  description: string;
  /** Absolute path of this page, e.g. "/services/web-development". */
  path: string;
  /** og:type — "website" for hubs, "article" for project pages. */
  type?: string;
  image?: string;
  noindex?: boolean;
}

/** Builds the full head metadata (meta + canonical link) for an indexable page. */
/** Builds the full head metadata (meta + canonical link) for an indexable page. */
export function seoHead({
  title,
  description,
  path,
  type = "website",
  image = OG_IMAGE,
  noindex = false,
}: SeoInput) {
  const url = absoluteUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: noindex ? "noindex, nofollow" : "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE },
      { property: "og:image", content: image },
      { property: "og:image:secure_url", content: image },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "DEVGRONIX - Software, Web Development & Digital Growth Agency" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "image_src", href: image },
    ],
  };
}


/** Metadata for a "record not found" state — never indexable. */
export function notFoundHead(title: string) {
  return {
    meta: [
      { title: `${title} | ${SITE}` },
      { name: "robots", content: "noindex, nofollow" },
    ],
  };
}

/* ---------------------------------- JSON-LD --------------------------------- */

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * The DEVGRONIX organization & professional service entity.
 * Anchors the business physically in Hyderabad for Google Trust & Local Search,
 * while officially declaring service delivery for Saudi Arabia, UAE & Worldwide.
 */
export const organizationSchema = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORGANIZATION_ID,
  name: SITE,
  alternateName: "Devgronix",
  url: `${SITE_URL}/`,
  logo: LOGO_URL,
  image: OG_IMAGE,
  slogan: "Create. Develop. Grow.",
  description:
    "DEVGRONIX is a digital technology and software engineering company based in Gachibowli, Hyderabad, building high-performance business websites, cloud software applications (Library, Ledger, Staff & CRM), custom merchandise, and local SEO services for India and the Gulf (UAE & Saudi Arabia).",
  telephone: "+91-7070519128",
  email: "admin@devgronix.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Maulana Azad National Urdu University, Gachibowli",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500032",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 17.4401,
    longitude: 78.3489,
  },
  founder: {
    "@type": "Person",
    name: "Aman Alam",
    alternateName: ["Aman Hashmi", "Developer Aman Hashmi"],
    jobTitle: "Founder & Lead Architect",
    url: "https://www.devgronix.com/about",
    image: "https://www.devgronix.com/aman-alam.jpg",
    sameAs: [
      "https://www.linkedin.com/in/hashmiaman",
      "https://github.com/developeramanhashmi",
    ],
  },
  knowsAbout: [
    "Website Development",
    "Custom Software Engineering",
    "Smart Library Management Systems",
    "Digital Khata and Business Ledger",
    "Staff Attendance and Payroll Management",
    "WhatsApp CRM and Lead Automation",
    "Custom Printing and Corporate Merchandise",
    "Local SEO and Google Business Profile Optimization",
    "UI/UX Design",
  ],
  priceRange: "₹₹",
  currenciesAccepted: "INR, SAR, AED, USD",
  paymentAccepted: "UPI, Bank Transfer, Credit Card, Debit Card",
  sameAs: [
    "https://www.linkedin.com/company/devgronix",
    "https://maps.google.com/maps?cid=17469300509196028399",
    "https://www.linkedin.com/in/hashmiaman",
    "https://search.google.com/local/writereview?placeid=ChIJ30euZCiTyzsR7wkuvUFsb_I",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "2",
    bestRating: "5",
    worstRating: "1",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software Products & Digital Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Complete Business Launch & Growth",
          description: "Complete Custom Business Website + Dedicated Admin Panel + Google Business Profile Setup + Full SEO",
        },
        price: "7500",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/pricing/web-development`,
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "SoftwareApplication",
          name: "Smart Library Management System",
          description: "Seat booking, shift management, fee dues & automated WhatsApp reminders for reading rooms",
        },
        price: "149",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/products/library-management`,
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "SoftwareApplication",
          name: "Digital Khata & Shop Ledger",
          description: "Daily cash book, customer balance logs, udhar ledger & payment reminders",
        },
        price: "99",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/products/ledger-management`,
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "SoftwareApplication",
          name: "Staff Attendance & Payroll Manager",
          description: "Daily staff attendance, overtime calculation, leave management & salary slips",
        },
        price: "99",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/products/staff-management`,
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "SoftwareApplication",
          name: "Sales & WhatsApp Lead CRM",
          description: "Lead capture, follow-up scheduler, pipeline stages & automated chat messaging",
        },
        price: "199",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/products/crm-leads`,
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Basic Business Website",
          description: "1-4 Pages Website with Free Domain & Hosting",
        },
        price: "999",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/pricing/web-development`,
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Printing & Corporate Merchandise",
          description: "T-Shirts, Hoodies, Mugs, Business Stationery, Stickers & Marketing Materials",
        },
        price: "499",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/services/custom-printing-branding`,
      },
    ],
  },
  areaServed: [
    { "@type": "City", name: "Hyderabad" },
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "Saudi Arabia" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "AdministrativeArea", name: "Worldwide" },
  ],
};



export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE,
  description:
    "Technology, design and digital growth services from DEVGRONIX — web and app development, custom software, AI automation, cloud, design, branding, marketing and SEO.",
  publisher: { "@id": ORGANIZATION_ID },
  inLanguage: "en",
};

/** Wraps one or more nodes in a single @graph document. */
export function jsonLdScript(nodes: Record<string, unknown>[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema({
  name,
  description,
  path,
  category,
}: {
  name: string;
  description: string;
  path: string;
  category: string;
}) {
  return {
    "@type": "Service",
    name,
    description,
    serviceType: name,
    category,
    url: absoluteUrl(path),
    provider: { "@id": ORGANIZATION_ID },
    areaServed: ["Hyderabad", "India", "Saudi Arabia", "United Arab Emirates", "Worldwide"],
  };
}

/** Rich Snippet FAQ Schema for Google Search */
export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function creativeWorkSchema({
  name,
  description,
  path,
  genre,
  keywords,
}: {
  name: string;
  description: string;
  path: string;
  genre: string;
  keywords: string[];
}) {
  return {
    "@type": "CreativeWork",
    name,
    description,
    genre,
    keywords: keywords.join(", "),
    url: absoluteUrl(path),
    creator: { "@id": ORGANIZATION_ID },
    creditText: "In-house concept project by DEVGRONIX",
  };
}

export function pageMeta({
  title,
  description,
  withSite = true,
}: {
  title: string;
  description: string;
  withSite?: boolean;
}) {
  const fullTitle = withSite ? `${title} | ${SITE}` : title;
  return seoHead({ title: fullTitle, description, path: "/" }).meta;
}
