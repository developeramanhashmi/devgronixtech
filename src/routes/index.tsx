import { createFileRoute } from "@tanstack/react-router";

import { seoHead } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { ServicesSection } from "@/components/home/ServicesSection";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { WhySection } from "@/components/home/WhySection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TechnologySection } from "@/components/home/TechnologySection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    ...seoHead({
      title: "DEVGRONIX | Website Design, SEO & Google Business Profile Services in Hyderabad",
      description:
        "Affordable website design, local SEO and Google Business Profile management from Hyderabad for businesses in India, UAE and Saudi Arabia. Websites from ₹999, complete website + admin panel + GBP + SEO for ₹7,500.",
      path: "/",
    }),
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <FeaturedWork />
      <WhySection />
      <ProcessSection />
      <TechnologySection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
