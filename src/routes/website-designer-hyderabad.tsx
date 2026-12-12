import { createFileRoute } from "@tanstack/react-router";

import { breadcrumbSchema, faqPageSchema, jsonLdScript, seoHead, serviceSchema } from "@/lib/seo";
import { LocalLandingPage, type LandingPageData } from "@/components/site/LocalLandingPage";

const PATH = "/website-designer-hyderabad";
const TITLE = "Website Designer in Hyderabad | Business Websites from ₹999 | DEVGRONIX";
const DESCRIPTION =
  "Affordable website designer in Hyderabad (Gachibowli). Mobile-friendly business websites from ₹999, or a complete website + admin panel + Google Business Profile + SEO for ₹7,500. Free quote on WhatsApp.";

const data: LandingPageData = {
  label: "Website Designer · Hyderabad",
  h1: "Website Designer in Hyderabad for Small Businesses",
  intro:
    "DEVGRONIX is a Gachibowli-based web design studio. We build fast, mobile-friendly websites for shops, clinics, coaching centres, restaurants, startups and service businesses across Hyderabad — at prices small businesses can afford.",
  whatsappText:
    "Hi DEVGRONIX, I need a website for my business in Hyderabad. Business type: ___ . Please share price and timeline.",
  highlights: [
    "Business websites from ₹999 with 1 year free domain & hosting",
    "₹7,500 complete package: website + admin panel + Google Business Profile + SEO",
    "Click-to-WhatsApp and contact forms so customers can reach you",
    "Mobile-first design, built for speed",
    "Founder-led: you talk directly to the person building your site",
  ],
  audienceTitle: "Built for Hyderabad businesses that need customers online",
  audience: [
    { title: "Shops & local stores", body: "Show products, timings and location, and take enquiries on WhatsApp." },
    { title: "Clinics & salons", body: "Services, prices, doctor/staff details and an easy call or booking button." },
    { title: "Coaching & libraries", body: "Courses, fees, batches and admission enquiries in one simple site." },
    { title: "Restaurants & cafés", body: "Menu, photos, Google Maps directions and order links." },
    { title: "Startups & freelancers", body: "A professional landing page or portfolio that builds trust fast." },
    { title: "Businesses without a website", body: "Go from zero to a live site with your own domain, quickly and affordably." },
  ],
  packagesTitle: "Website design packages in Hyderabad",
  packagesNote: "One-time price. Free domain and hosting for the first year on all plans below.",
  packages: [
    {
      name: "Basic Website",
      price: "₹999",
      note: "1–4 pages",
      features: ["Mobile responsive design", "Contact form", "Free domain & hosting (1 year)", "Free advice & support"],
    },
    {
      name: "Complete Business Launch & Growth",
      price: "₹7,500",
      note: "Website + admin panel + GBP + SEO",
      popular: true,
      features: [
        "Complete custom business website",
        "Admin panel to manage content & enquiries",
        "Google Business Profile setup & optimisation",
        "On-page & local SEO + Google Search Console",
        "1-click WhatsApp lead chat",
      ],
    },
    {
      name: "Business Website",
      price: "₹2,499",
      note: "Up to 10 pages",
      features: ["Premium custom design", "Contact form + WhatsApp", "Basic SEO setup", "Blog / news section"],
    },
  ],
  pricingLink: { to: "/pricing/web-development", label: "See all website plans" },
  stepsTitle: "From first message to live website",
  steps: [
    { title: "Tell us on WhatsApp", body: "Share your business type, pages you need and any reference sites." },
    { title: "Fixed quote", body: "You get a clear price and timeline before any work starts." },
    { title: "Design & build", body: "We design, build and share a preview link for your feedback." },
    { title: "Launch & Google setup", body: "We connect your domain, submit to Google and hand over everything." },
  ],
  areasTitle: "Website design across Hyderabad & beyond",
  areas: [
    "Gachibowli", "Madhapur", "HITEC City", "Kondapur", "Manikonda", "Tolichowki", "Mehdipatnam",
    "Kukatpally", "Miyapur", "Banjara Hills", "Jubilee Hills", "Ameerpet", "Begumpet", "Secunderabad",
    "LB Nagar", "Dilsukhnagar", "Old City", "All of India (online)", "UAE & Saudi Arabia (online)",
  ],
  faqs: [
    {
      question: "How much does a website cost in Hyderabad?",
      answer:
        "At DEVGRONIX, a basic 1–4 page business website starts at ₹999 including the first year of domain and hosting. Our most popular complete package — website, admin panel, Google Business Profile setup and SEO — is ₹7,500.",
    },
    {
      question: "How long does it take to build a website?",
      answer:
        "A simple business website is usually ready in a few days once we have your content. Larger sites with an admin panel take longer; we confirm the timeline in your quote.",
    },
    {
      question: "Do I need to visit your office?",
      answer:
        "No. Most clients work with us over WhatsApp and calls. If you are in Hyderabad and prefer to meet, we are based in Gachibowli.",
    },
    {
      question: "Will my website show on Google?",
      answer:
        "We set up basic SEO, submit your site to Google Search Console and can set up your Google Business Profile. Rankings depend on competition and take time, so we don't promise a position — but we make sure Google can find and understand your site.",
    },
    {
      question: "Can I update the website myself?",
      answer: "Yes. With the ₹7,500 package you get an admin panel and a training session so you can update content and see enquiries.",
    },
  ],
  related: [
    { to: "/local-seo-gbp-management", label: "Local SEO & Google Business Profile" },
    { to: "/services/web-development", label: "Web development services" },
    { to: "/works", label: "Our work" },
    { to: "/uae", label: "Website design for UAE" },
    { to: "/contact", label: "Contact us" },
  ],
};

export const Route = createFileRoute("/website-designer-hyderabad")({
  staticData: { sitemap: true },
  head: () => ({
    ...seoHead({ title: TITLE, description: DESCRIPTION, path: PATH }),
    scripts: [
      jsonLdScript([
        serviceSchema({ name: "Website Design in Hyderabad", description: DESCRIPTION, path: PATH, category: "Web Design" }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Website Designer in Hyderabad", path: PATH },
        ]),
        faqPageSchema(data.faqs),
      ]),
    ],
  }),
  component: () => <LocalLandingPage data={data} />,
});
