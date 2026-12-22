import Link from "next/link";
export default function CompanyPage({
  title,
  intro,
  cta,
  href,
  items,
}: {
  title: string;
  intro: string;
  cta: string;
  href: string;
  items: string[][];
}) {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-32 lg:pt-40">
      <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#101e38] via-[#122c50] to-[#164c81] px-7 py-12 text-white sm:p-16">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100">
          {intro}
        </p>
        <Link
          className="mt-9 inline-flex rounded-full bg-white px-6 py-3 font-medium text-[#132848] hover:bg-blue-100"
          href={href}
        >
          {cta}
          <span aria-hidden className="ml-4">
            →
          </span>
        </Link>
      </section>
      <div className="mt-12 grid gap-9 md:grid-cols-3">
        {items.map(([heading, copy]) => (
          <section
            key={heading}
            className="border-t border-stroke pt-6 dark:border-strokedark"
          >
            <h2 className="mb-3 text-xl font-semibold text-black dark:text-white">
              {heading}
            </h2>
            <p className="leading-7 text-slate-700 dark:text-slate-300">
              {copy}
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}
