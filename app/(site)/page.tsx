import { Metadata } from "next";
import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import Feature from "@/components/Features";
import About from "@/components/About";
import FeaturesTab from "@/components/FeaturesTab";
import FunFact from "@/components/FunFact";
import Integration from "@/components/Integration";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Testimonial from "@/components/Testimonial";

export const metadata: Metadata = {
  metadataBase: new URL("https://cyntax.org"),

  title: "Cyntax Inc. | Software Engineering & Cloud Infrastructure",

  description:
    "Cyntax Inc. develops secure, scalable software and cloud infrastructure. Specializing in full-stack development, DevOps, AI integration and managed hosting.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Cyntax Inc. | Software Engineering & Cloud Infrastructure",
    description:
      "Custom software engineering, cloud architecture, DevOps and managed infrastructure solutions.",
    url: "https://cyntax.org",
    siteName: "Cyntax Inc.",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Cyntax Inc. | Software Engineering & Cloud Infrastructure",
    description:
      "Custom software engineering, cloud architecture, DevOps and managed infrastructure solutions.",
  },
};

export default function Home() {
  return (
    <main>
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
