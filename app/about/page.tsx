
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Read the story, mission and values behind Punjabi Dairy Delight and our premium A2 Cow Ghee.",
};

const values = [
  {
    icon: "✦",
    title: "Quality",
    desc: "A commitment to quality in everyday dairy essentials.",
  },
  {
    icon: "♡",
    title: "Trust",
    desc: "Building lasting relationships through trust and care.",
  },
  {
    icon: "❋",
    title: "Care",
    desc: "Putting care and attention into everything we do.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-[#183B60]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#EAF3FF]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-40 sm:pt-44 lg:grid-cols-2 lg:pb-28 lg:pt-44">
          <div>
            <span className="inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#07549A] shadow-sm">
              ABOUT PUNJABI DAIRY DELIGHT
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Bringing the Goodness
              <span className="block text-[#0876C9]">
                of Dairy to Every Home
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
              Discover Punjabi Dairy Delight, where dairy products
              meet everyday goodness. Our journey begins with
              premium A2 Cow Ghee.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-block rounded-full bg-[#07549A] px-8 py-4 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#0876C9]"
            >
              Explore Our Products →
            </Link>
          </div>

          <div className="relative h-[380px] overflow-hidden rounded-[32px] shadow-xl sm:h-[480px]">
            <Image
              src="/images/about.png"
              alt="Punjabi Dairy Delight dairy products"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

        </div>
      </section>

      {/* OUR STORY */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">

        <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[28px] bg-[#F1F7FF] p-3 sm:min-h-[480px] sm:p-8">
          <div className="absolute left-0 top-0 h-48 w-48 rounded-full bg-blue-100/60 blur-3xl" />

          <div className="relative grid w-full grid-cols-2 items-center gap-3">

            <div className="relative h-[240px] overflow-hidden rounded-2xl sm:h-[360px]">
              <Image
                src="/images/ghee-jar-500ml.webp"
                alt="Punjabi Dairy Delight 500ml A2 Cow Ghee"
                fill
                sizes="(max-width: 640px) 290px, 400px"
                className="scale-[1.15] object-cover"
              />
            </div>

            <div className="relative h-[240px] overflow-hidden rounded-2xl sm:h-[360px]">
              <Image
                src="/images/ghee-jar-1l.png"
                alt="Punjabi Dairy Delight 1 Litre A2 Cow Ghee"
                fill
                sizes="(max-width: 640px) 240px, 360px"
                className="object-cover"
              />
            </div>

            <div className="relative col-span-2 aspect-[3/2] overflow-hidden rounded-2xl">
              <Image
                src="/images/ghee-jar-5l.png"
                alt="Punjabi Dairy Delight 5 Litre A2 Cow Ghee tin"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

          </div>
        </div>

        <div>
          <span className="text-sm font-bold uppercase tracking-[3px] text-[#0876C9]">
            Our Story
          </span>

          <h2 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
            A Journey Rooted in Dairy Goodness
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            Punjabi Dairy Delight brings together the goodness
            of dairy and a passion for quality. Starting with
            our premium A2 Cow Ghee, we aim to make dairy
            products a delightful part of everyday life.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            With a focus on quality and customer trust,
            we look forward to bringing more dairy goodness
            to homes.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <div className="rounded-2xl bg-[#EAF3FF] px-6 py-4">
              <p className="text-2xl font-extrabold text-[#07549A]">
                500ml
              </p>
              <p className="mt-1 text-sm text-gray-600">
                Ghee Jar
              </p>
            </div>

            <div className="rounded-2xl bg-[#EAF3FF] px-6 py-4">
              <p className="text-2xl font-extrabold text-[#07549A]">
                1 Litre
              </p>
              <p className="mt-1 text-sm text-gray-600">
                Ghee Jar
              </p>
            </div>

            <div className="rounded-2xl bg-[#EAF3FF] px-6 py-4">
              <p className="text-2xl font-extrabold text-[#07549A]">
                5 Litre
              </p>
              <p className="mt-1 text-sm text-gray-600">
                Ghee Tin
              </p>
            </div>
          </div>
        </div>

      </section>

      {/* MISSION AND VISION */}
      <section className="bg-[#F1F7FF] px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">

          <span className="text-sm font-bold uppercase tracking-[3px] text-[#0876C9]">
            What Drives Us
          </span>

          <h2 className="mt-5 text-4xl font-extrabold sm:text-5xl">
            Our Mission & Vision
          </h2>

          <div className="mt-14 grid gap-8 md:grid-cols-2">

            <div className="rounded-3xl bg-white p-10 text-left shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="text-4xl text-[#0876C9]">✦</div>

              <h3 className="mt-6 text-2xl font-bold">
                Our Mission
              </h3>

              <p className="mt-4 leading-8 text-gray-600">
                To bring quality dairy products to everyday
                households with care and commitment.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-10 text-left shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="text-4xl text-[#0876C9]">✧</div>

              <h3 className="mt-6 text-2xl font-bold">
                Our Vision
              </h3>

              <p className="mt-4 leading-8 text-gray-600">
                To build a trusted dairy brand that becomes
                a part of every family's everyday life.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-[3px] text-[#0876C9]">
            Our Promise
          </span>

          <h2 className="mt-5 text-4xl font-extrabold sm:text-5xl">
            What We Believe In
          </h2>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-3">

          {values.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-blue-100 bg-white p-9 text-center transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
            >
              <div className="text-4xl text-[#0876C9]">
                {item.icon}
              </div>

              <h3 className="mt-5 text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-[#07549A] px-6 py-20 text-center text-white">

        <h2 className="text-3xl font-extrabold sm:text-4xl">
          Discover the Goodness of Dairy
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">
          Explore our products and discover Punjabi Dairy Delight.
        </p>

        <Link
          href="/products"
          className="mt-8 inline-block rounded-full bg-white px-9 py-4 font-bold text-[#07549A] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-100"
        >
          Explore Products →
        </Link>

      </section>

    </main>
  );
}
