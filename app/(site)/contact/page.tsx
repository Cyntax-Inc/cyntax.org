import Link from "next/link";
import Inquiry from "@/components/Inquiry";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/contact");

const input =
  "mt-2 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-4 py-3 text-base font-normal text-black outline-none placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-400/30 dark:border-slate-600 dark:bg-black dark:text-white dark:placeholder:text-slate-400";
const fields = [
  ["fullName", "Full name", "text", "name", 120],
  ["email", "Email address", "email", "email", 254],
  ["subject", "Subject", "text", "off", 200],
  ["phone", "Phone number", "tel", "tel", 40],
] as const;

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6 sm:pt-32 lg:pt-40">
      <div className="grid overflow-hidden rounded-2xl border border-stroke bg-white shadow-[0_16px_60px_rgba(25,24,70,0.07)] dark:border-strokedark dark:bg-blacksection lg:grid-cols-[38%_1fr]">
        <section className="relative isolate flex flex-col overflow-hidden bg-gradient-to-br from-[#21184b] via-[#202044] to-[#152d51] p-6 text-white sm:p-10 lg:p-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-48 -top-52 -z-10 h-96 w-96 rounded-full border border-white/10 shadow-[0_0_0_32px_#ffffff06,0_0_0_64px_#ffffff06,0_0_0_96px_#ffffff06]"
          />
          <h1 className="text-4xl font-semibold tracking-tight text-white lg:text-5xl">
            Contact us
          </h1>
          <p className="mt-4 leading-7 text-slate-200">
            Tell us what you’re building or where you need help. We’ll follow up
            by email.
          </p>
          <dl className="my-8 grid gap-5 sm:grid-cols-2 lg:my-12 lg:grid-cols-1 lg:gap-7">
            {[
              ["Email", "info@cyntax.org", "mailto:info@cyntax.org"],
              ["Phone", "+1 (864) 256-1502", "tel:+18642561502"],
              [
                "Office",
                "141 Traction Street #2014, Greenville, SC 29611, USA",
                "",
              ],
            ].map(([label, value, href]) => (
              <div
                key={label}
                className={href ? "" : "sm:col-span-2 lg:col-span-1"}
              >
                <dt className="mb-1 text-sm font-medium text-brandice">
                  {label}
                </dt>
                <dd className="leading-7">
                  {href ? (
                    <a className="hover:underline" href={href}>
                      {value}
                    </a>
                  ) : (
                    <address className="not-italic">
                      {value.split(", ")[0]}
                      <br />
                      {value.split(", ").slice(1).join(", ")}
                    </address>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto border-t border-white/20 pt-5 text-sm text-slate-200">
            Need help with an existing service?{" "}
            <Link
              className="mt-1 block font-medium text-white hover:underline"
              href="/support"
            >
              Contact support →
            </Link>
          </div>
        </section>
        <section
          aria-label="Project inquiry"
          className="min-w-0 p-5 text-sm font-medium text-black dark:text-white sm:p-10 lg:p-11"
        >
          <Inquiry kind="contact">
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map(([name, label, type, autoComplete, maxLength]) => (
                <label key={name} className="min-w-0">
                  {label}
                  {name === "phone" && (
                    <span className="font-normal text-slate-500 dark:text-slate-300">
                      {" "}
                      (optional)
                    </span>
                  )}
                  <input
                    className={input}
                    {...{ name, type, autoComplete, maxLength }}
                    required={name !== "phone"}
                  />
                </label>
              ))}
              <label className="sm:col-span-2">
                Message
                <textarea
                  className={input + " resize-y"}
                  name="message"
                  rows={5}
                  required
                  maxLength={5000}
                  placeholder="What would you like to discuss?"
                />
              </label>
            </div>
            <label className="my-6 flex items-start gap-3 font-normal leading-6 text-slate-600 dark:text-slate-300">
              <input
                type="checkbox"
                required
                name="consent"
                className="mt-1 h-4 w-4 shrink-0 accent-violet-700"
              />
              <span>
                I agree to the{" "}
                <Link
                  className="underline underline-offset-2"
                  href="/policy/privacy"
                >
                  Privacy Policy
                </Link>{" "}
                and consent to being contacted about this request.
              </span>
            </label>
            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-4 rounded-full bg-[#48369b] px-7 py-3 text-base text-white transition hover:bg-[#35267d] focus-visible:outline-offset-4 sm:w-auto"
            >
              Send message <span aria-hidden="true">→</span>
            </button>
          </Inquiry>
        </section>
      </div>
    </main>
  );
}
