/**
 * Blog / guides content. Add a new object to `blogPosts` to publish a new guide;
 * /blog, /blog/:slug and the sitemap all pick it up automatically.
 */

export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
};

export type BlogFaq = { question: string; answer: string };

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  region: "India" | "UAE & Saudi";
  publishedAt: string; // ISO date
  updatedAt: string; // ISO date
  readMinutes: number;
  /** Short direct answer shown at the top — this is what AI answers quote. */
  quickAnswer: string;
  sections: BlogSection[];
  faqs: BlogFaq[];
  cta: { label: string; to: string; whatsapp: string };
};

export const blogPosts: BlogPost[] = [
  {
    slug: "website-cost-in-hyderabad",
    title: "How Much Does a Website Cost in Hyderabad? (2026 Guide)",
    metaTitle: "Website Cost in Hyderabad 2026 | Packages from ₹999 | DEVGRONIX",
    metaDescription:
      "Clear 2026 guide to website development cost in Hyderabad: what changes the price, what each package includes, and DEVGRONIX packages from ₹999 to ₹7,500 with admin panel, GBP and SEO.",
    excerpt:
      "What actually changes the price of a business website, what you should get at each budget, and how DEVGRONIX packages compare.",
    category: "Pricing Guide",
    region: "India",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    readMinutes: 6,
    quickAnswer:
      "At DEVGRONIX (Gachibowli, Hyderabad), a business website starts at ₹999 for a 1–4 page site, ₹1,999 for 5–7 pages, ₹2,499 for up to 10 pages with a blog, and ₹7,500 for the Complete Business Launch package: a custom website, admin panel, Google Business Profile setup and on-page + local SEO. The final price depends on number of pages, design, features like bookings or e-commerce, and whether you need an admin panel.",
    sections: [
      {
        heading: "What decides the cost of a website?",
        paragraphs: [
          "Two websites can look similar and still have very different prices. These are the factors that change the quote the most:",
        ],
        bullets: [
          "Number of pages — a 4-page brochure site is much less work than a 15-page company site.",
          "Design — a ready layout adapted to your brand costs less than a fully custom design.",
          "Features — contact forms and WhatsApp buttons are simple; bookings, payments, product catalogues or member logins add development time.",
          "Admin panel — if you want to update products, prices or enquiries yourself without a developer.",
          "SEO and Google Business Profile — technical setup so customers can find you on Google Search and Maps.",
          "Domain and hosting — the yearly cost of your web address and server.",
        ],
      },
      {
        heading: "DEVGRONIX website packages in Hyderabad",
        paragraphs: [
          "These are our current starting prices. Every project gets a written scope before work starts, so you know exactly what is included.",
        ],
        table: {
          head: ["Package", "Price", "Best for", "Includes"],
          rows: [
            ["Basic", "₹999", "Individuals & small shops", "1–4 pages, mobile responsive, contact form, 1-year domain & hosting"],
            ["Professional", "₹1,999", "Businesses & startups", "5–7 pages, modern design, contact form + WhatsApp, basic SEO"],
            ["Business", "₹2,499", "Growing businesses", "Up to 10 pages, premium design, blog/news section, basic SEO"],
            ["Complete Business Launch & Growth", "₹7,500", "Businesses that want leads", "Custom website + admin panel + Google Business Profile + on-page & local SEO"],
            ["Custom", "On request", "Portals, e-commerce, booking systems", "Scoped and quoted per phase"],
          ],
        },
      },
      {
        heading: "Which package should you choose?",
        bullets: [
          "Just need to be online with your details and a WhatsApp button → Basic.",
          "Want to show services, gallery and testimonials properly → Professional or Business.",
          "Want customers to find you on Google and update the site yourself → Complete Business Launch (₹7,500).",
          "Need bookings, online orders, student or member portals → Custom quote.",
        ],
      },
      {
        heading: "Questions to ask any web developer before you pay",
        bullets: [
          "Who will own the domain and the website code after launch?",
          "Is hosting included, and what is the renewal cost after the first year?",
          "Can I update content myself, or do I pay for every change?",
          "Is the site set up with Google Search Console and a sitemap?",
          "How many revision rounds are included?",
          "Can I see live websites you have built?",
        ],
      },
      {
        heading: "See our work",
        paragraphs: [
          "We have built e-commerce catalogues, service company sites, scholarship management platforms, a bearing shop with admin panel and a guest-house booking system. You can browse live projects on our Works page before deciding.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the cheapest website package at DEVGRONIX?",
        answer: "Our Basic package starts at ₹999 for a 1–4 page mobile-responsive website with a contact form and one year of domain and hosting.",
      },
      {
        question: "What is included in the ₹7,500 Complete Business Launch package?",
        answer: "A custom business website for mobile, tablet and desktop, a dedicated admin panel, Google Business Profile setup, on-page and local SEO with Schema and Google Search Console, one year of domain and hosting, WhatsApp lead buttons and an admin training session.",
      },
      {
        question: "Do you only work with businesses in Hyderabad?",
        answer: "No. We are based in Gachibowli, Hyderabad and work with clients across India, the UAE and Saudi Arabia, fully online over WhatsApp, calls and email.",
      },
      {
        question: "How do I get an exact quote?",
        answer: "Send us your requirement on WhatsApp at +91 70705 19128 or through the contact form, and we share a written scope and price.",
      },
    ],
    cta: {
      label: "View website packages",
      to: "/pricing/web-development",
      whatsapp: "Hi DEVGRONIX, I read your Hyderabad website cost guide. I want a quote for my business website.",
    },
  },
  {
    slug: "small-business-website-cost-dubai-uae",
    title: "How Much Does a Small Business Website Cost in Dubai & the UAE? (2026 Guide)",
    metaTitle: "Small Business Website Cost in Dubai & UAE 2026 | From AED 249 | DEVGRONIX",
    metaDescription:
      "2026 guide to website cost for small businesses in Dubai, Abu Dhabi, Sharjah and Riyadh: what affects price, Arabic + English sites, and DEVGRONIX packages from AED 249 / SAR 255.",
    excerpt:
      "A practical guide for UAE and Saudi small businesses: what drives website cost, bilingual sites, and our AED / SAR packages.",
    category: "Pricing Guide",
    region: "UAE & Saudi",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    readMinutes: 6,
    quickAnswer:
      "DEVGRONIX builds small business websites for Dubai, Abu Dhabi, Sharjah and Riyadh starting at AED 249 / SAR 255 for a Starter Presence site, AED 599 / SAR 615 for a Business Growth website, and from AED 1,999 / SAR 2,050 for custom web apps and e-commerce. We build in Arabic and English, invoice in AED, SAR or USD, and work fully online.",
    sections: [
      {
        heading: "What affects website cost for a UAE small business?",
        bullets: [
          "Languages — an Arabic + English site with right-to-left layout takes more work than English only.",
          "Number of pages and services you want to show.",
          "Features — WhatsApp enquiry, booking, product catalogue, online orders or customer portals.",
          "Admin panel — to update products, prices and offers yourself.",
          "Google Business Profile and local SEO — so customers in your emirate can find you on Google Maps.",
          "Domain and hosting renewal every year.",
        ],
      },
      {
        heading: "DEVGRONIX packages for UAE & Saudi businesses",
        table: {
          head: ["Package", "Price", "Best for"],
          rows: [
            ["Starter Presence", "AED 249 / SAR 255", "New businesses that need a professional online presence fast"],
            ["Business Growth Web", "AED 599 / SAR 615", "Companies that want a complete multi-page site to get enquiries"],
            ["Custom Web App / E-commerce", "AED 1,999+ / SAR 2,050+", "Online stores, booking systems and portals"],
          ],
        },
        paragraphs: [
          "Starter Presence websites typically launch in 48 to 72 hours, and complete 5-page corporate websites are delivered within 4 to 7 business days. Billing is milestone-based: 50% advance and 50% at launch.",
        ],
      },
      {
        heading: "Do you need an Arabic website?",
        paragraphs: [
          "Many UAE businesses do well with English, especially in B2B. If your customers are Arabic-speaking locals or you sell in Saudi Arabia, a bilingual Arabic + English site helps them trust you faster. We build both, with proper right-to-left layout for Arabic.",
        ],
      },
      {
        heading: "Why work with a team based in India?",
        bullets: [
          "Affordable packages starting at AED 249 / SAR 255.",
          "Similar time zone — India is only 1.5 hours ahead of the UAE.",
          "Communication on WhatsApp, calls and email, with Arabic + English website content.",
          "Live portfolio including a UAE e-commerce catalogue built for LightnGear.",
        ],
      },
      {
        heading: "Before you hire anyone, check",
        bullets: [
          "Will the domain be registered in your company's name?",
          "Is hosting included and what does renewal cost?",
          "Can you edit content yourself?",
          "Is Google Business Profile and basic SEO included?",
          "Can they show live websites, not only designs?",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the starting price for a website in Dubai with DEVGRONIX?",
        answer: "Our Starter Presence website starts at AED 249 (SAR 255 in Saudi Arabia).",
      },
      {
        question: "Do you build Arabic and English websites?",
        answer: "Yes. We build bilingual Arabic and English websites with proper right-to-left layout for Arabic.",
      },
      {
        question: "How fast can my website be ready?",
        answer: "Starter Presence websites usually launch in 48 to 72 hours. Complete 5-page corporate websites are delivered within 4 to 7 business days.",
      },
      {
        question: "Which currencies do you accept?",
        answer: "We invoice in AED, SAR and USD with milestone billing: 50% advance and 50% at launch.",
      },
    ],
    cta: {
      label: "See UAE & Saudi packages",
      to: "/uae",
      whatsapp: "Hello DEVGRONIX, I read your Dubai website cost guide. I want a quote for my business website.",
    },
  },
];

export const publishedBlogPosts = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
