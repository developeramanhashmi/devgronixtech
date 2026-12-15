import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { LeadPopup } from "@/components/site/LeadPopup";

import appCss from "../styles.css?url";
import { jsonLdScript, organizationSchema, websiteSchema } from "@/lib/seo";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Toaster } from "@/components/ui/sonner";
import { MobileActionBar } from "@/components/site/MobileActionBar";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=5" },
      { title: "DEVGRONIX | Technology, Design & Digital Growth" },
      {
        name: "description",
        content:
          "DEVGRONIX builds websites, software, mobile apps and AI-assisted tools for ambitious businesses in India and international markets.",
      },
      { name: "author", content: "DEVGRONIX" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "DEVGRONIX" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      // Fonts load without blocking first paint (stylesheet is attached by the inline script in RootShell)
      { rel: "preload", as: "style", href: FONT_CSS },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
    scripts: [
      {
        children:
          // "try{if(localStorage.getItem('devgronix-theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}",
          "try{const t=localStorage.getItem('devgronix-theme');if(t==='dark'){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}",
      },
      jsonLdScript([organizationSchema, websiteSchema]),
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const FONT_CSS =
  "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=DM+Sans:opsz,wght@9..40,300..700&display=swap";

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <head>
        {/* Google Analytics (gtag.js) — loaded after the page finishes loading so it doesn't slow first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-NKMN1MCEZB');
              (function(){
                function loadGa(){
                  var s=document.createElement('script');
                  s.async=true;
                  s.src='https://www.googletagmanager.com/gtag/js?id=G-NKMN1MCEZB';
                  document.head.appendChild(s);
                }
                // Load analytics on first interaction or ~4s after page load, so it never slows the first screen
                var done=false;
                function go(){if(done)return;done=true;loadGa();}
                ['pointerdown','keydown','touchstart','scroll'].forEach(function(e){window.addEventListener(e,go,{once:true,passive:true});});
                function later(){setTimeout(go,4000);}
                if(document.readyState==='complete'){later();}
                else{window.addEventListener('load',later,{once:true});}
              })();
              (function(){
                var l=document.createElement('link');
                l.rel='stylesheet';
                l.href='${FONT_CSS}';
                document.head.appendChild(l);
              })();
            `,
          }}
        />
        <HeadContent />
        <noscript>
          <link rel="stylesheet" href={FONT_CSS} />
        </noscript>
      </head>
      <body className="overflow-x-hidden w-full max-w-full">
        {children}
        <Scripts />
      </body>
    </html>
  );
}


function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="pb-16 md:pb-0 overflow-x-hidden">
        <Outlet />
      </main>
      <Footer />
      <MobileActionBar />
      <LeadPopup />
      <Toaster />
    </QueryClientProvider>
  );
}
