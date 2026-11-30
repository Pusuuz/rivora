import { lazy, Suspense } from "react";
import { SiteProvider, type Locale } from "@/lib/site-context";
import { Navbar } from "@/components/site/navbar";
import { ScrollChrome } from "@/components/site/scroll-chrome";
import { Hero } from "@/components/site/hero";
import { TrustedBy } from "@/components/site/trusted";
import { Services } from "@/components/site/services";
import { Process } from "@/components/site/process";
import { Products } from "@/components/site/products";

const WhyRivora = lazy(() =>
  import("@/components/site/why").then((m) => ({ default: m.WhyRivora })),
);
const Stats = lazy(() => import("@/components/site/stats").then((m) => ({ default: m.Stats })));
const RoiCalculator = lazy(() =>
  import("@/components/site/roi-calculator").then((m) => ({ default: m.RoiCalculator })),
);
const Testimonials = lazy(() =>
  import("@/components/site/testimonials").then((m) => ({ default: m.Testimonials })),
);
const Pricing = lazy(() =>
  import("@/components/site/pricing").then((m) => ({ default: m.Pricing })),
);
const Faq = lazy(() => import("@/components/site/faq").then((m) => ({ default: m.Faq })));
const Contact = lazy(() =>
  import("@/components/site/contact").then((m) => ({ default: m.Contact })),
);
const Footer = lazy(() => import("@/components/site/footer").then((m) => ({ default: m.Footer })));

export function LandingPage({ initialLocale }: { initialLocale?: Locale | undefined }) {
  return (
    <SiteProvider initialLocale={initialLocale}>
      <div className="relative min-h-screen bg-background">
        <ScrollChrome />
        <Navbar />
        <main lang={initialLocale}>
          <Hero />
          <TrustedBy />
          <Services />
          <Process />
          <Products />
          <Suspense fallback={<div className="min-h-[400px]" aria-hidden="true" />}>
            <WhyRivora />
            <Stats />
            <RoiCalculator />
            <Testimonials />
            <Pricing />
            <Faq />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </SiteProvider>
  );
}
