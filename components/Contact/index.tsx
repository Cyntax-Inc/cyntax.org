"use client";
import Inquiry from "../Inquiry";
import { motion } from "framer-motion";
import Image from "next/image";
import SocialIcons from "../Common/SocialIcons";

const Contact = () => {
  return (
    <>
      {/* <!-- ===== Contact Start ===== --> */}
      <section id="support" className="px-3 sm:px-4 md:px-8 2xl:px-0">
        <div className="relative mx-auto max-w-c-1390 pt-10 md:px-7.5 lg:px-15 lg:pt-15 xl:px-20 xl:pt-20">
          <div className="absolute left-0 top-0 -z-1 h-2/3 w-full rounded-lg bg-gradient-to-t from-transparent to-[#dee7ff47] dark:bg-gradient-to-t dark:to-[#252A42]"></div>
          <div className="absolute bottom-[-255px] left-0 -z-1 h-full w-full">
            <Image
              src="/images/shape/shape-dotted-light.svg"
              alt=""
              className="dark:hidden"
              fill
            />
            <Image
              src="/images/shape/shape-dotted-dark.svg"
              alt=""
              className="hidden dark:block"
              fill
            />
          </div>

          <div className="flex flex-col-reverse flex-wrap gap-8 md:flex-row md:flex-nowrap md:justify-between xl:gap-20">
            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  y: -20,
                },

                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_top min-w-0 w-full rounded-lg bg-white p-4 sm:p-6 md:p-7.5 shadow-solid-8 dark:border dark:border-strokedark dark:bg-black md:w-3/5 lg:w-3/4 xl:p-15"
            >
              <h2 className="mb-8 text-3xl font-semibold text-black dark:text-white md:mb-15 xl:text-sectiontitle2">
                Send a message
              </h2>

              <Inquiry kind="contact">
                <div className="mb-7.5 flex flex-col gap-6 lg:flex-row lg:justify-between lg:gap-14">
                  <input
                    type="text"
                    aria-label="Full name"
                    name="fullName"
                    maxLength={120}
                    required
                    placeholder="Full name"
                    className="min-w-0 w-full border-b border-stroke bg-transparent pb-3.5 text-base focus:border-waterloo focus:placeholder:text-black focus-visible:outline-none dark:border-strokedark dark:focus:border-manatee dark:focus:placeholder:text-white lg:w-1/2"
                  />

                  <input
                    type="email"
                    aria-label="Email address"
                    name="email"
                    maxLength={254}
                    required
                    placeholder="Email address"
                    className="min-w-0 w-full border-b border-stroke bg-transparent pb-3.5 text-base focus:border-waterloo focus:placeholder:text-black focus-visible:outline-none dark:border-strokedark dark:focus:border-manatee dark:focus:placeholder:text-white lg:w-1/2"
                  />
                </div>

                <div className="mb-7.5 flex flex-col gap-6 lg:mb-12.5 lg:flex-row lg:justify-between lg:gap-14">
                  <input
                    type="text"
                    aria-label="Subject"
                    name="subject"
                    maxLength={200}
                    required
                    placeholder="Subject"
                    className="min-w-0 w-full border-b border-stroke bg-transparent pb-3.5 text-base focus:border-waterloo focus:placeholder:text-black focus-visible:outline-none dark:border-strokedark dark:focus:border-manatee dark:focus:placeholder:text-white lg:w-1/2"
                  />

                  <input
                    type="text"
                    aria-label="Phone number"
                    name="phone"
                    maxLength={40}
                    placeholder="Phone number"
                    className="min-w-0 w-full border-b border-stroke bg-transparent pb-3.5 text-base focus:border-waterloo focus:placeholder:text-black focus-visible:outline-none dark:border-strokedark dark:focus:border-manatee dark:focus:placeholder:text-white lg:w-1/2"
                  />
                </div>

                <div className="mb-7.5 flex lg:mb-11.5">
                  <textarea
                    aria-label="Message"
                    name="message"
                    maxLength={5000}
                    required
                    placeholder="Message"
                    rows={4}
                    className="min-w-0 w-full border-b border-stroke bg-transparent text-base focus:border-waterloo focus:placeholder:text-black focus-visible:outline-none dark:border-strokedark dark:focus:border-manatee dark:focus:placeholder:text-white"
                  ></textarea>
                </div>

                <div className="flex flex-wrap gap-4 xl:justify-between">
                  <div className="mb-4 flex md:mb-0">
                    <label className="flex items-start gap-3">
                      <input
                        className="mt-1"
                        name="consent"
                        type="checkbox"
                        required
                      />
                      <span>
                        I agree to the{" "}
                        <a className="underline" href="/policy/privacy">
                          Privacy Policy
                        </a>{" "}
                        and consent to being contacted about this request.
                      </span>
                    </label>
                  </div>

                  <button
                    aria-label="send message"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-black px-6 py-3 font-medium text-white duration-300 ease-in-out hover:bg-blackho dark:bg-btndark sm:w-auto"
                    type="submit"
                  >
                    Send Message
                    <svg
                      className="fill-white"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10.4767 6.16664L6.00668 1.69664L7.18501 0.518311L13.6667 6.99998L7.18501 13.4816L6.00668 12.3033L10.4767 7.83331H0.333344V6.16664H10.4767Z"
                        fill=""
                      />
                    </svg>
                  </button>
                </div>
              </Inquiry>
            </motion.div>

            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  y: -20,
                },

                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 2, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_top w-full px-4 sm:px-6 md:w-2/5 md:p-7.5 lg:w-[26%] xl:pt-15"
            >
              <h2 className="mb-12.5 text-3xl font-semibold text-black dark:text-white xl:text-sectiontitle2">
                Find us
              </h2>

              <div className="5 mb-7">
                <h3 className="mb-4 text-metatitle3 font-medium text-black dark:text-white">
                  Our Loaction
                </h3>
                <p>141 Traction Street #2014,</p>
                <p>Greenville, S.C. 29611, USA</p>
              </div>
              <div className="5 mb-7">
                <h3 className="mb-4 text-metatitle3 font-medium text-black dark:text-white">
                  Email Address
                </h3>
                <p>
                  <a href="mailto:info@cyntax.org">info@cyntax.org</a>
                </p>
              </div>
              <div>
                <h4 className="mb-4 text-metatitle3 font-medium text-black dark:text-white">
                  Phone Number
                </h4>
                <p>
                  <a href="tel:+18642561502">+1 (864) 256-1502</a>
                </p>
              </div>

              <div className="mt-8">
                <h4 className="mb-4 text-metatitle3 font-medium text-black dark:text-white">
                  Follow Us
                </h4>
                <SocialIcons />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* <!-- ===== Contact End ===== --> */}
    </>
  );
};

export default Contact;
