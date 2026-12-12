import { createFileRoute } from "@tanstack/react-router";

import { breadcrumbSchema, faqPageSchema, jsonLdScript, seoHead, serviceSchema } from "@/lib/seo";
import { LocalLandingPage, type LandingPageData } from "@/components/site/LocalLandingPage";

const PATH = "/local-seo-gbp-management";
const TITLE = "Affordable Local SEO & Google Business Profile Management | DEVGRONIX";
const DESCRIPTION =
  "Affordable local SEO and Google Business Profile (GBP) management for small businesses in Hyderabad, India, UAE and Saudi Arabia. Profile setup, weekly posts, review growth and Google Maps visibility.";

const data: LandingPageData = {
  label: "Local SEO · Google Business Profile",
  h1: "Affordable Local SEO & Google Business Profile Management",
  intro:
    "Get found when nearby customers search on Google and Google Maps. DEVGRONIX sets up, optimises and manages your Google Business Profile and local SEO at small-business prices — so more people call, message and visit you.",
  whatsappText:
    "Hi DEVGRONIX, I want local SEO / Google Business Profile management for my business. Business name & city: ___ . Please share details.",
  highlights: [
    "Google Business Profile setup, verification help & optimisation",
    "Regular posts, photos and offers on your profile",
    "Review growth with a review link and QR code for your customers",
    "Local SEO on your website: titles, schema & Search Console",
    "Simple monthly report: calls, website clicks & direction requests",
  ],
  audienceTitle: "For local businesses that want more calls and visits",
  audience: [
    { title: "No Google profile yet", body: "We create and verify your profile with the right category, services and hours." },
    { title: "Profile exists but no calls", body: "We fix categories, description, photos and services so you show for the right searches." },
    { title: "Few or no reviews", body: "We give you a review link, QR card and WhatsApp message to ask happy customers." },
    { title: "Website not on Google", body: "We fix titles, structured data and indexing so Google understands your site." },
    { title: "Multi-city or Gulf businesses", body: "Local SEO for Hyderabad and other Indian cities, plus UAE & Saudi Arabia." },
    { title: "Busy owners", body: "We post and manage everything; you just answer the customers." },
  ],
  packagesTitle: "Local SEO & GBP packages",
  packagesNote: "Pick a one-time setup or ongoing monthly management. GBP-only management is quoted on WhatsApp for your business.",
  packages: [
    {
      name: "SEO & GBP Audit",
      price: "₹1,999",
      note: "One-time",
      features: ["Google Business Profile review", "Website crawl & index check", "Keyword & local search map", "Prioritised fix list + walkthrough call"],
    },
    {
      name: "Complete Business Launch & Growth",
      price: "₹7,500",
      note: "One-time · website + GBP + SEO",
      popular: true,
      features: [
        "Complete business website + admin panel",
        "Google Business Profile setup & optimisation",
        "On-page & local SEO + Search Console",
        "1-click WhatsApp lead chat",
      ],
    },
    {
      name: "Growth SEO",
      price: "₹4,999",
      note: "Per month",
      features: ["Technical & on-page SEO fixes", "Content briefs & internal linking", "Local SEO & profile posts", "Monthly ranking & leads report"],
    },
  ],
  pricingLink: { to: "/pricing/seo-and-search-optimization", label: "See all SEO plans" },
  stepsTitle: "How we grow your Google visibility",
  steps: [
    { title: "Free check", body: "Send your business name and city on WhatsApp; we review your profile and site." },
    { title: "Fix & optimise", body: "Categories, services, description, photos, website titles and schema." },
    { title: "Post & collect reviews", body: "Regular updates on your profile and a simple review system for customers." },
    { title: "Report & improve", body: "Each month we look at calls, clicks and searches and adjust." },
  ],
  areasTitle: "Local SEO for Hyderabad, India & the Gulf",
  areas: [
    "Hyderabad", "Gachibowli", "Madhapur", "HITEC City", "Kondapur", "Secunderabad", "Bengaluru", "Mumbai",
    "Delhi NCR", "Pune", "Chennai", "All of India", "Dubai", "Abu Dhabi", "Sharjah", "Riyadh", "Jeddah",
  ],
  faqs: [
    {
      question: "What is Google Business Profile management?",
      answer:
        "It means keeping your Google Business Profile (the listing that shows on Google Search and Maps) complete and active: correct category and services, photos, regular posts, answering reviews and tracking calls, website clicks and direction requests.",
    },
    {
      question: "How much do local SEO services cost?",
      answer:
        "Our SEO & GBP audit is ₹1,999 one-time and ongoing Growth SEO is ₹4,999 per month. The ₹7,500 package includes a full website, admin panel, Google Business Profile setup and SEO. GBP-only monthly management is quoted on WhatsApp based on your business.",
    },
    {
      question: "How long does local SEO take to show results?",
      answer:
        "Profile fixes can improve visibility within weeks, but rankings depend on your competition, location and reviews. We don't promise a fixed position; we focus on the actions that move calls and visits and report them monthly.",
    },
    {
      question: "Can you help get more Google reviews?",
      answer:
        "Yes — we give you a direct review link, a QR card and a WhatsApp message to send to real customers. We never post fake reviews, as that can get a profile suspended.",
    },
    {
      question: "Do you work with businesses outside Hyderabad?",
      answer: "Yes. We work online with businesses across India, the UAE and Saudi Arabia.",
    },
  ],
  related: [
    { to: "/website-designer-hyderabad", label: "Website designer in Hyderabad" },
    { to: "/services/seo-and-search-optimization", label: "SEO services" },
    { to: "/services/digital-marketing", label: "Digital marketing" },
    { to: "/uae", label: "UAE services" },
    { to: "/contact", label: "Contact us" },
  ],
};

export const Route = createFileRoute("/local-seo-gbp-management")({
  staticData: { sitemap: true },
  head: () => ({
    ...seoHead({ title: TITLE, description: DESCRIPTION, path: PATH }),
    scripts: [
      jsonLdScript([
        serviceSchema({ name: "Local SEO & Google Business Profile Management", description: DESCRIPTION, path: PATH, category: "Local SEO" }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Local SEO & GBP Management", path: PATH },
        ]),
        faqPageSchema(data.faqs),
      ]),
    ],
  }),
  component: () => <LocalLandingPage data={data} />,
});
