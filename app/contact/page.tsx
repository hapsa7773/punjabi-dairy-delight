
"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="overflow-hidden bg-white text-[#183B60]">

      {/* HERO */}
      <section className="relative bg-[#EAF3FF] px-6 pb-20 pt-40 text-center sm:pb-24 sm:pt-44 lg:pt-40">
        <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <span className="inline-block rounded-full bg-white px-5 py-2 text-sm font-bold tracking-wider text-[#0876C9] shadow-sm">
            GET IN TOUCH
          </span>

          <h1 className="mt-7 text-4xl font-extrabold sm:text-5xl lg:text-6xl">
            We'd Love to
            <span className="block text-[#0876C9]">
              Hear From You
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            Have a question about Punjab Dairy Delight?
            Connect with us. We would love to hear from you.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-2 lg:py-24">

        {/* CONTACT DETAILS */}
        <div>
          <span className="text-sm font-bold uppercase tracking-[3px] text-[#0876C9]">
            Contact Information
          </span>

          <h2 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
            Let's Start a
            <span className="block text-[#0876C9]">
              Conversation
            </span>
          </h2>

          <p className="mt-6 max-w-lg leading-8 text-gray-600">
            Whether you want to know more about our Shudh A2 Cow Ghee
            or have a general enquiry, get in touch with our team.
          </p>

          <div className="mt-10 space-y-5">

            {/* PHONE */}
            <a
              href="tel:+916283975797"
              className="flex items-start gap-5 rounded-2xl bg-[#F1F7FF] p-6 transition hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl">
                ☎
              </div>

              <div>
                <h3 className="font-bold">Call Us</h3>
                <p className="mt-1 text-gray-600">
                  +91 6283975797
                </p>
                <p className="mt-2 text-sm font-semibold text-[#0876C9]">
                  Call Now →
                </p>
              </div>
            </a>

            {/* EMAIL */}
            <a
              href="mailto:punjabidairydelight@gmail.com"
              className="flex items-start gap-5 rounded-2xl bg-[#F1F7FF] p-6 transition hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl">
                ✉
              </div>

              <div className="min-w-0">
                <h3 className="font-bold">Email Us</h3>
                <p className="mt-1 break-all text-gray-600">
                  punjabidairydelight@gmail.com
                </p>
                <p className="mt-2 text-sm font-semibold text-[#0876C9]">
                  Send Email →
                </p>
              </div>
            </a>

            {/* ADDRESS */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Taragarh-Parmanand+Road%2C+Pathankot%2C+Punjab+143534"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-5 rounded-2xl bg-[#F1F7FF] p-6 transition hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl">
                📍
              </div>

              <div>
                <h3 className="font-bold">Our Location</h3>
                <p className="mt-1 leading-7 text-gray-600">
                  Taragarh-Parmanand Rd,
                  Pathankot, Punjab – 143534
                </p>
                <p className="mt-2 text-sm font-semibold text-[#0876C9]">
                  Get Directions →
                </p>
              </div>
            </a>

            {/* INSTAGRAM */}
            <a
              href="https://www.instagram.com/punjabidairydelight/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-5 rounded-2xl bg-[#F1F7FF] p-6 transition hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl">
                ◎
              </div>

              <div>
                <h3 className="font-bold">Instagram</h3>
                <p className="mt-1 text-gray-600">
                  @punjabidairydelight
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  88 Followers
                </p>
                <p className="mt-2 text-sm font-semibold text-[#0876C9]">
                  Follow Us →
                </p>
              </div>
            </a>

          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="h-fit rounded-[30px] border border-blue-100 bg-white p-7 shadow-xl sm:p-10">

          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Send Us a Message
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            Fill in your details and share your enquiry with us.
          </p>

          {submitted ? (
            <div className="mt-8 rounded-2xl bg-[#EAF3FF] p-6 text-center">
              <div className="text-4xl text-[#0876C9]">✓</div>

              <h3 className="mt-3 text-xl font-bold">
                Thank You!
              </h3>

              <p className="mt-2 text-gray-600">
                Your form demo has been submitted.
                Email delivery is not connected yet.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="mt-5 font-bold text-[#0876C9]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl border border-blue-100 bg-[#F8FBFF] px-5 py-4 outline-none transition focus:border-[#0876C9]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  required
                  className="w-full rounded-xl border border-blue-100 bg-[#F8FBFF] px-5 py-4 outline-none transition focus:border-[#0876C9]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  required
                  className="w-full rounded-xl border border-blue-100 bg-[#F8FBFF] px-5 py-4 outline-none transition focus:border-[#0876C9]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Your Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Write your message here..."
                  required
                  className="w-full resize-none rounded-xl border border-blue-100 bg-[#F8FBFF] px-5 py-4 outline-none transition focus:border-[#0876C9]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#07549A] px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#0876C9]"
              >
                Submit Enquiry →
              </button>

            </form>
          )}
        </div>

      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#07549A] px-6 py-20 text-center text-white">
        <h2 className="text-3xl font-extrabold sm:text-4xl">
          Thank You for Choosing Punjabi Dairy Delight
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-8 text-blue-100">
          We look forward to connecting with you and sharing
          our dairy goodness.
        </p>

        <a
          href="https://wa.me/916283975797"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full bg-white px-9 py-4 font-bold text-[#07549A] transition hover:bg-blue-100"
        >
          Chat on WhatsApp →
        </a>
      </section>

    </main>
  );
}
