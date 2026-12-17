
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Punjabi Dairy Delight in Pathankot, Punjab by phone, WhatsApp, email or Instagram to enquire about our Shudh A2 Cow Ghee.",
};

const googleMapsLink =
  "https://maps.app.goo.gl/xF46VXGcsYLLnX3s8?g_st=iw";

export default function ContactPage() {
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
            Have a question about Punjabi Dairy Delight?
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
              href="tel:+916283575797"
              className="flex items-start gap-5 rounded-2xl bg-[#F1F7FF] p-6 transition hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl">
                ☎
              </div>

              <div>
                <h3 className="font-bold">Call Us</h3>
                <p className="mt-1 text-gray-600">
                  +91 6283575797
                </p>
                <p className="mt-2 text-sm font-semibold text-[#0876C9]">
                  Call Now →
                </p>
              </div>
            </a>

            {/* EMAIL */}
            <a
              href="mailto:customercare.pdd@outlook.com"
              className="flex items-start gap-5 rounded-2xl bg-[#F1F7FF] p-6 transition hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl">
                ✉
              </div>

              <div className="min-w-0">
                <h3 className="font-bold">Email Us</h3>
                <p className="mt-1 break-all text-gray-600">
                  customercare.pdd@outlook.com
                </p>
                <p className="mt-2 text-sm font-semibold text-[#0876C9]">
                  Send Email →
                </p>
              </div>
            </a>

            {/* GOOGLE MAPS LOCATION */}
            <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-md transition hover:shadow-xl">

              <div className="relative h-[220px] w-full bg-[#EAF3FF]">
                <iframe
                  src="https://maps.google.com/maps?q=Parmanand%2C%20Pathankot%2C%20Punjab&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="Punjabi Dairy Delight Google Map"
                  className="pointer-events-none"
                />

                <a
                  href={googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-3 top-3 rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#07549A] shadow-md transition hover:bg-blue-50"
                >
                  View Larger Map ↗
                </a>
              </div>

              <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EAF3FF] text-2xl">
                    📍
                  </div>

                  <div>
                    <h3 className="font-bold text-[#183B60]">
                      Punjabi Dairy Delight
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      Parmanand, Pathankot,
                      Punjab – 143534
                    </p>
                  </div>
                </div>

                <a
                  href={googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#07549A] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#168BCB]"
                >
                  Get Directions →
                </a>

              </div>
            </div>

            {/* INSTAGRAM */}
            <a
              href="https://www.instagram.com/punjabidairydelight/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-5 rounded-2xl bg-[#F1F7FF] p-6 transition hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="30"
                  height="30"
                >
                  <defs>
                    <linearGradient
                      id="instagramLogo"
                      x1="0%"
                      y1="100%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#FEDA75" />
                      <stop offset="35%" stopColor="#FA7E1E" />
                      <stop offset="65%" stopColor="#D62976" />
                      <stop offset="100%" stopColor="#962FBF" />
                    </linearGradient>
                  </defs>

                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    fill="none"
                    stroke="url(#instagramLogo)"
                    strokeWidth="2"
                  />

                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    fill="none"
                    stroke="url(#instagramLogo)"
                    strokeWidth="2"
                  />

                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1.2"
                    fill="#D62976"
                  />
                </svg>

              </div>

              <div>
                <h3 className="font-bold">Instagram</h3>
                <p className="mt-1 text-gray-600">
                  @punjabidairydelight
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

          <ContactForm />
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
          href="https://wa.me/916283575797"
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
