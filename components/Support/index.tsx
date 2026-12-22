"use client";
import Inquiry from "../Inquiry";

import Link from "next/link";

const inputClass =
  "w-full min-w-0 rounded-lg border border-stroke bg-transparent px-4 py-3 text-base text-black placeholder:text-waterloo focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-strokedark dark:text-white dark:placeholder:text-manatee dark:focus:border-primary";

const labelClass = "mb-2 block text-sm font-medium text-black dark:text-white";

export default function Support() {
  return (
    <section
      id="support"
      aria-labelledby="ticket-heading"
      className="scroll-mt-24 px-3 pt-8 sm:px-4 sm:pt-10 md:px-8 2xl:px-0"
    >
      <div className="mx-auto grid max-w-c-1390 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8">
        <div className="min-w-0 rounded-2xl border border-stroke bg-white p-4 shadow-solid-8 dark:border-strokedark dark:bg-black sm:p-6 md:p-7.5 lg:p-10">
          <h2
            id="ticket-heading"
            className="text-2xl font-semibold text-black dark:text-white sm:text-3xl"
          >
            Support request
          </h2>
          <p className="mb-6 mt-2 text-base">
            Tell us what you need help with, including any relevant details and
            troubleshooting steps.
          </p>

          <Inquiry kind="support">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="support-name" className={labelClass}>
                  Full name
                </label>
                <input
                  id="support-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  required
                  maxLength={120}
                  className={inputClass}
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="support-email" className={labelClass}>
                  Email address
                </label>
                <input
                  id="support-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  maxLength={254}
                  className={inputClass}
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="support-subject" className={labelClass}>
                  Subject
                </label>
                <input
                  id="support-subject"
                  name="subject"
                  type="text"
                  placeholder="Brief description of the issue"
                  required
                  maxLength={200}
                  className={inputClass}
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="support-phone" className={labelClass}>
                  Phone number (optional)
                </label>
                <input
                  id="support-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Phone number"
                  maxLength={40}
                  className={inputClass}
                />
              </div>

              <div className="min-w-0 sm:col-span-2">
                <label htmlFor="support-message" className={labelClass}>
                  Describe the issue
                </label>
                <textarea
                  id="support-message"
                  name="message"
                  placeholder="What happened, and what have you tried so far?"
                  rows={6}
                  required
                  maxLength={5000}
                  className={inputClass + " resize-y"}
                />
              </div>
            </div>

            <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
              <input
                name="consent"
                type="checkbox"
                required
                className="mt-1 h-5 w-5 shrink-0 accent-primary"
              />
              <span>
                I agree to the{" "}
                <Link
                  href="/policy/privacy"
                  className="font-medium underline hover:text-primary"
                >
                  Privacy Policy
                </Link>{" "}
                and consent to being contacted about this request.
              </span>
            </label>

            <div className="mt-6">
              <p
                id="support-submission-status"
                className="mb-4 text-sm leading-relaxed"
              >
                This form emails Cyntax. You can also{" "}
                <a
                  href="mailto:support@cyntax.org"
                  className="font-medium underline hover:text-primary"
                >
                  email our support team
                </a>{" "}
                or sign in to Cyntax Cloud.
              </p>
              <button
                type="submit"
                aria-describedby="support-submission-status"
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-brand-gradient px-7.5 py-3 font-medium text-brandink disabled:opacity-60 sm:w-auto"
              >
                Send support request
              </button>
            </div>
          </Inquiry>
        </div>

        <aside className="min-w-0 self-start rounded-2xl border border-stroke bg-white p-5 dark:border-strokedark dark:bg-blacksection sm:p-6 md:p-7.5">
          <h2 className="text-2xl font-semibold text-black dark:text-white">
            Contact support
          </h2>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className={labelClass}>Email</h3>
              <a
                href="mailto:support@cyntax.org"
                className="break-words hover:text-primary"
              >
                support@cyntax.org
              </a>
            </div>

            <div className="border-t border-stroke pt-5 dark:border-strokedark">
              <h3 className={labelClass}>Phone</h3>
              <a href="tel:+18642561502" className="hover:text-primary">
                +1 (864) 256-1502
              </a>
            </div>

            <div className="border-t border-stroke pt-5 dark:border-strokedark">
              <h3 className={labelClass}>Our location</h3>
              <address className="not-italic">
                141 Traction Street #2014
                <br />
                Greenville, SC 29611, USA
              </address>
            </div>

            <div className="border-t border-stroke pt-5 dark:border-strokedark">
              <h3 className={labelClass}>Client portal</h3>
              <p className="mb-3 text-sm leading-relaxed">
                Access your account and manage your Cyntax Cloud services.
              </p>
              <a
                href="https://cyntax.cloud"
                className="font-medium text-primary underline dark:text-brandice"
              >
                Visit Cyntax Cloud
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
