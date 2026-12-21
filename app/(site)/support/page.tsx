import type { Metadata } from "next";
import Support from "@/components/Support";

export const metadata: Metadata = {
  title: "Support | Cyntax Inc.",
  description:
    "Get help with your Cyntax services, access Cyntax Cloud, or contact our support team.",
};

export default function SupportPage() {
  return (
    <main className="pb-20 pt-24 sm:pt-28 lg:pb-25 lg:pt-32">
      <section
        aria-labelledby="support-heading"
        className="px-3 sm:px-4 md:px-8 2xl:px-0"
      >
        <div className="mx-auto max-w-c-1390 rounded-2xl border border-stroke bg-gradient-to-br from-[#f7f5ff] via-white to-[#eff8fc] px-5 py-10 text-center dark:border-strokedark dark:from-blacksection dark:via-black dark:to-blacksection sm:px-8 md:py-14">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary dark:text-brandice">
            Cyntax Support
          </p>
          <h1
            id="support-heading"
            className="text-3xl font-bold tracking-tight text-black dark:text-white sm:text-4xl lg:text-hero"
          >
            How can we help?
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed">
            Access your Cyntax Cloud account or get in touch with our support
            team for help with your services.
          </p>

          <div className="mx-auto mt-7 flex max-w-sm flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
            <a
              href="https://cyntax.cloud"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-brand-gradient px-6 py-3 font-medium text-brandink transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Sign in to Cyntax Cloud
            </a>
            <a
              href="#support"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-stroke bg-white px-6 py-3 font-medium text-black transition hover:border-primary hover:text-primary dark:border-strokedark dark:bg-black dark:text-white"
            >
              Get support
            </a>
          </div>
        </div>
      </section>
      <Support />
    </main>
  );
}
