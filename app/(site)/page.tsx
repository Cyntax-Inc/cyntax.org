import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("/");
import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import Feature from "@/components/Features";
import About from "@/components/About";
import FeaturesTab from "@/components/FeaturesTab";
import FunFact from "@/components/FunFact";
import Integration from "@/components/Integration";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";

import Contact from "@/components/Contact";
import Testimonial from "@/components/Testimonial";

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Cyntax Inc.",
            url: "https://cyntax.org",
            logo: "https://cyntax.org/images/logo/cyntax-inc-logo.png",
            email: "info@cyntax.org",
          }),
        }}
      />
      <Hero />
      <Brands />
      <Feature />
      <About />
      <FeaturesTab />
      <FunFact />
      <Integration />
      <CTA />
      <FAQ />
      <Testimonial />
      <Contact />
    </main>
  );
}
