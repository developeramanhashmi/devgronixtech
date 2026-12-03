import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, Clock, MessageCircle, Sparkles } from "lucide-react";

import { breadcrumbSchema, faqPageSchema, jsonLdScript, notFoundHead, seoHead, SITE_URL } from "@/lib/seo";
import { getBlogPostBySlug, publishedBlogPosts } from "@/lib/content/blog";
import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/site/Section";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/blog/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const post = getBlogPostBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.post) return notFoundHead("Article Not Found");
    const { post } = loaderData;
    const url = `${SITE_URL}/blog/${post.slug}`;
    return {
      ...seoHead({
        title: post.metaTitle,
        description: post.metaDescription,
        path: `/blog/${post.slug}`,
        type: "article",
      }),
      scripts: [
        jsonLdScript([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: post.title,
            description: post.metaDescription,
            url,
            mainEntityOfPage: url,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            inLanguage: "en",
            image: `${SITE_URL}/og-image.png`,
            author: { "@type": "Person", name: "Aman Alam", url: "https://www.linkedin.com/in/hashmiaman" },
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
          faqPageSchema(post.faqs),
        ]),
      ],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const waUrl = `https://wa.me/917070519128?text=${encodeURIComponent(post.cta.whatsapp)}`;
  const others = publishedBlogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <PageHero label={`${post.category} · ${post.region}`} title={post.title} description={post.excerpt}>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" /> {post.readMinutes} min read
          </span>
          <span>·</span>
          <span>By Aman Alam, Founder</span>
          <span>·</span>
          <span>Updated {new Date(post.updatedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
        </div>
      </PageHero>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <article className="min-w-0 lg:col-span-8">
              <Link to="/blog" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-brand">
                <ArrowLeft className="size-4" /> All guides
              </Link>

              {/* Quick answer — the paragraph AI search tools quote */}
              <div className="relative overflow-hidden rounded-2xl border border-brand/30 bg-brand/5 p-5 sm:p-6">
                <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand">
                  <Sparkles className="size-3.5" /> Quick answer
                </div>
                <p className="text-base leading-relaxed text-foreground sm:text-lg">{post.quickAnswer}</p>
              </div>

              {post.sections.map((section) => (
                <section key={section.heading} className="mt-10">
                  <h2 className="font-display text-2xl font-bold text-foreground sm:text-[1.7rem]">{section.heading}</h2>
                  {section.paragraphs?.map((p) => (
                    <p key={p} className="mt-4 leading-relaxed text-muted-foreground">{p}</p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-4 space-y-2.5">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5 leading-relaxed text-muted-foreground">
                          <CheckCircle2 className="mt-1 size-4 shrink-0 text-brand" />
                          <span className="min-w-0">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.table && (
                    <div className="mt-5 overflow-x-auto rounded-xl border border-border">
                      <table className="w-full min-w-[560px] text-left text-sm">
                        <thead className="bg-surface-strong/70">
                          <tr>
                            {section.table.head.map((h) => (
                              <th key={h} className="px-4 py-3 font-semibold text-foreground">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row[0]} className="border-t border-border/70">
                              {row.map((cell, ci) => (
                                <td key={ci} className={ci === 1 ? "px-4 py-3 font-semibold text-brand whitespace-nowrap" : "px-4 py-3 text-muted-foreground"}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}

              <section className="mt-12">
                <h2 className="font-display text-2xl font-bold text-foreground">Frequently asked questions</h2>
                <div className="mt-5 divide-y divide-border rounded-2xl border border-border bg-surface">
                  {post.faqs.map((faq, i) => {
                    const open = openFaq === i;
                    return (
                      <div key={faq.question}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(open ? null : i)}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-foreground"
                          aria-expanded={open}
                        >
                          <span className="min-w-0">{faq.question}</span>
                          <ChevronDown className={`size-4 shrink-0 transition-transform ${open ? "rotate-180 text-brand" : ""}`} />
                        </button>
                        {open && <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{faq.answer}</p>}
                      </div>
                    );
                  })}
                </div>
              </section>
            </article>

            <aside className="min-w-0 lg:col-span-4">
              <div className="space-y-5 lg:sticky lg:top-28">
                <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
                  <p className="font-display text-lg font-bold text-foreground">Get an exact quote</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Share your requirement and we reply with a written scope and price.
                  </p>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground shadow-md transition hover:opacity-90"
                  >
                    <MessageCircle className="size-4" /> Chat on WhatsApp
                  </a>
                  <a
                    href={post.cta.to}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-strong px-5 py-3 text-sm font-semibold text-foreground transition hover:border-brand hover:text-brand"
                  >
                    {post.cta.label} <ArrowRight className="size-4" />
                  </a>
                </div>

                {others.length > 0 && (
                  <div className="rounded-2xl border border-border bg-surface p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">More guides</p>
                    <ul className="mt-3 space-y-3">
                      {others.map((o) => (
                        <li key={o.slug}>
                          <Link to="/blog/$slug" params={{ slug: o.slug }} className="text-sm font-semibold leading-snug text-foreground hover:text-brand">
                            {o.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
