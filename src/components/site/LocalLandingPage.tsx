import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone, Star } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { CtaSection } from "@/components/site/CtaSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface LandingPackage {
  name: string;
  price: string;
  note?: string;
  features: string[];
  popular?: boolean;
}

export interface LandingPageData {
  label: string;
  h1: string;
  intro: string;
  whatsappText: string;
  highlights: string[];
  audienceTitle: string;
  audience: { title: string; body: string }[];
  packagesTitle: string;
  packagesNote: string;
  packages: LandingPackage[];
  pricingLink: { to: string; label: string };
  stepsTitle: string;
  steps: { title: string; body: string }[];
  areasTitle: string;
  areas: string[];
  faqs: { question: string; answer: string }[];
  related: { to: string; label: string }[];
}

const WA_BASE = "https://wa.me/917070519128?text=";

export function LocalLandingPage({ data }: { data: LandingPageData }) {
  const waUrl = WA_BASE + encodeURIComponent(data.whatsappText);

  return (
    <>
      <PageHero
        label={data.label}
        title={data.h1}
        description={data.intro}
        rightContent={
          <div className="rounded-3xl border border-brand/25 bg-card/90 p-6 shadow-xl backdrop-blur-xl">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              5.0 on Google · 25+ projects delivered
            </div>
            <ul className="mt-5 space-y-3">
              {data.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="size-3.5 text-brand" />
              Gachibowli, Hyderabad · Serving India, UAE &amp; Saudi Arabia
            </div>
          </div>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-lg"
          >
            <MessageCircle className="size-4" />
            Get a free quote on WhatsApp
          </a>
          <a
            href="tel:+917070519128"
            className="interactive inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-6 py-3 text-sm font-semibold text-foreground"
          >
            <Phone className="size-4" />
            Call +91 70705 19128
          </a>
        </div>
      </PageHero>

      {/* Who it's for */}
      <Section className="py-14 sm:py-16 lg:py-20">
        <SectionHeading label="Who this is for" title={data.audienceTitle} />
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.audience.map((a, i) => (
            <Reveal key={a.title} delay={i * 60}>
              <div className="h-full rounded-2xl border border-border bg-card/80 p-5">
                <h3 className="font-display text-base font-semibold text-foreground">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Packages */}
      <Section className="border-y border-border bg-muted/30 py-14 sm:py-16 lg:py-20">
        <SectionHeading label="Transparent pricing" title={data.packagesTitle} description={data.packagesNote} />
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.packages.map((p, i) => (
            <Reveal key={p.name} delay={i * 60}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border bg-card p-6 ${
                  p.popular ? "border-brand shadow-xl" : "border-border"
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-0.5 text-[11px] font-semibold text-brand-foreground">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold text-foreground">{p.name}</h3>
                <div className="mt-2 font-display text-3xl font-extrabold text-foreground">{p.price}</div>
                {p.note && <div className="text-xs text-muted-foreground">{p.note}</div>}
                <ul className="mt-5 flex-1 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={WA_BASE + encodeURIComponent(`Hi DEVGRONIX, I'm interested in the ${p.name} (${p.price}). Please share details.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`interactive mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold ${
                    p.popular ? "bg-brand text-brand-foreground" : "border border-border text-foreground"
                  }`}
                >
                  Enquire on WhatsApp
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-6 text-sm">
          <Link to={data.pricingLink.to as any} className="font-semibold text-brand hover:underline">
            {data.pricingLink.label} →
          </Link>
        </div>
      </Section>

      {/* Steps */}
      <Section className="py-14 sm:py-16 lg:py-20">
        <SectionHeading label="How it works" title={data.stepsTitle} />
        <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <li className="h-full rounded-2xl border border-border bg-card/80 p-5">
                <span className="font-display text-sm font-bold text-brand">0{i + 1}</span>
                <h3 className="mt-2 font-display text-base font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Areas */}
      <Section className="border-y border-border bg-muted/30 py-12 sm:py-14">
        <SectionHeading label="Areas we serve" title={data.areasTitle} />
        <div className="mt-6 flex flex-wrap gap-2">
          {data.areas.map((a) => (
            <span key={a} className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
              {a}
            </span>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section className="py-14 sm:py-16 lg:py-20">
        <SectionHeading label="FAQ" title="Questions people ask before starting" />
        <Accordion type="single" collapsible className="mt-8 max-w-3xl">
          {data.faqs.map((f, i) => (
            <AccordionItem key={f.question} value={`faq-${i}`}>
              <AccordionTrigger className="text-left">{f.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-10 flex flex-wrap gap-2">
          {data.related.map((r) => (
            <Link
              key={r.to}
              to={r.to as any}
              className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:border-brand hover:text-brand"
            >
              {r.label}
            </Link>
          ))}
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
