import type { Metadata } from "next";
export const origin = "https://cyntax.org";
const entries = {
  "/": [
    "Software Engineering & Cloud Infrastructure",
    "Cyntax Inc. builds web applications, automates software delivery and manages cloud infrastructure.",
  ],
  "/support": [
    "Support",
    "Get technical help with Cyntax services or access your Cyntax Cloud account.",
  ],
  "/policy": [
    "Policies",
    "Review the privacy policy and terms of service for Cyntax Inc.",
  ],
  "/policy/privacy": [
    "Privacy Policy",
    "Learn how Cyntax handles information you share when using our website and services.",
  ],
  "/policy/termsofservice": [
    "Terms of Service",
    "Review the terms for accessing and using Cyntax services.",
  ],
  "/about": [
    "About Cyntax",
    "We build software and run the infrastructure behind it. Our work spans the first architecture review, production deployment and ongoing support.",
  ],
  "/careers": [
    "Careers",
    "Interested in working on software that you also help operate? Tell us about a system you built, a decision you made and what changed after launch.",
  ],
  "/status": [
    "Service status",
    "Live monitoring data is unavailable on this page. For a service update, contact support with the affected domain and the time the issue began.",
  ],
  "/contact": [
    "Contact us",
    "Tell us what you need to build, improve or maintain. For help with an existing service, contact technical support.",
  ],
};
export const paths = Object.keys(entries);
export function pageMeta(path: keyof typeof entries): Metadata {
  const [name, description] = entries[path];
  const title = name + " | Cyntax Inc.";
  const url = origin + path;
  const images = [
    { url: origin + "/images/logo/cyntax-inc-logo.png", alt: "Cyntax Inc." },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Cyntax Inc.",
      type: "website",
      images,
    },
    twitter: { card: "summary", title, description, images },
  };
}
