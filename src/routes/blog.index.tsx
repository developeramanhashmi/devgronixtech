import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Clock, Globe2, MapPin } from "lucide-react";

import { breadcrumbSchema, jsonLdScript, seoHead, SITE_URL } from "@/lib/seo";
import { publishedBlogPosts } from "@/lib/content/blog";
import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/blog/")({
  staticData: { sitemap: true },
  head: () => ({
    ...seoHead({
      title: "Guides & Insights on Websites, SEO and Software | DEVGRONIX Blog",
      description:
        "Practical guides from DEVGRONIX on website cost, Google Business Profile, SEO and business software for India, the UAE and Saudi Arabia.",
      path: "/blog",
    }),
    scripts: [
      jsonLdScript([
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]),
        {
          "@type": "Blog",
          "@id": `${SITE_URL}/blog#blog`,
          name: "DEVGRONIX Blog",
          url: `${SITE_URL}/blog`,
          publisher: { "@id": `${SITE_URL}/#organization` },
          blogPost: publishedBlogPosts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${SITE_URL}/blog/${p.slug}`,
            datePublished: p.publishedAt,
          })),
        },
      ]),
    ],
  }),
  component: BlogIndexPage,
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function BlogIndexPage() {
  return (
    <>
      <PageHero
        label="Guides & Insights"
        title="Straight answers for growing businesses"
        description="Honest pricing guides and practical advice on websites, Google visibility and business software, for India, the UAE and Saudi Arabia."
      />

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {publishedBlogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 80}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl sm:p-7"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand/10 opacity-0 blur-3xl transition-opacity group-hover:opacity-100"
                  />
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-brand/10 px-2.5 py-1 text-brand">{post.category}</span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-muted-foreground">
                      {post.region === "India" ? <MapPin className="size-3" /> : <Globe2 className="size-3" />}
                      {post.region}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold leading-snug text-foreground sm:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">{post.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-3.5" />
                      {post.readMinutes} min read · {formatDate(post.publishedAt)}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-brand">
                      Read
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
