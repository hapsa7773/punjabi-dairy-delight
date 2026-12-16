"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "916283975797";

export default function ContactForm() {
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();

    const message = [
      "Hello Punjabi Dairy Delight, I have an enquiry.",
      "",
      `Name: ${field("name")}`,
      `Email: ${field("email")}`,
      `Phone: ${field("phone")}`,
      `Message: ${field("message")}`,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappUrl(url);
  }

  if (whatsappUrl) {
    return (
      <div className="mt-8 rounded-2xl bg-[#EAF3FF] p-6 text-center">
        <div className="text-4xl text-[#0876C9]">✓</div>

        <h3 className="mt-3 text-xl font-bold">Almost Done!</h3>

        <p className="mt-2 text-gray-600">
          Your details are ready in WhatsApp. Press send there to
          complete your enquiry.
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block rounded-full bg-[#07549A] px-7 py-3 font-bold text-white transition hover:bg-[#0876C9]"
        >
          WhatsApp didn&apos;t open? Tap here →
        </a>

        <button
          type="button"
          onClick={() => setWhatsappUrl(null)}
          className="mx-auto mt-5 block font-bold text-[#0876C9]"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">

      <div>
        <label className="mb-2 block text-sm font-semibold">
          Full Name
        </label>
        <input
          type="text"
          name="name"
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
          name="email"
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
          name="phone"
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
          name="message"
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
  );
}
