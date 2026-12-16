
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Products - A2 Cow Ghee 500ml, 1 Litre & 5 Litre",
  description:
    "Explore Punjabi Dairy Delight Shudh A2 Cow Ghee in 500ml and 1 Litre jars and a 5 Litre tin. Enquire now for your pack.",
};

const products = [
  {
    name: "Shudh A2 Cow Ghee",
    size: "500ml",
    image: "/images/ghee-jar-500ml.webp",
    description:
      "Discover the richness of Punjabi Dairy Delight Shudh A2 Cow Ghee.",
    tag: "500ml Pack",
  },
  {
    name: "Shudh A2 Cow Ghee",
    size: "1 Litre",
    image: "/images/ghee-jar-1l.png",
    description:
      "Enjoy our A2 Cow Ghee in a convenient family-sized pack.",
    tag: "1 Litre Pack",
  },
  {
    name: "Shudh A2 Cow Ghee",
    size: "5 Litre",
    image: "/images/ghee-jar-5l.png",
    description:
      "Explore our Shudh Bilona A2 Cow Ghee in a convenient 5 Litre tin pack.",
    tag: "5 Litre Pack",
  },
];

export default function ProductsPage() {
  return (
    <main className="bg-white text-[#183B60]">

      {/* HERO SECTION */}
      <section className="bg-[#EAF3FF] px-5 pb-16 pt-40 text-center sm:px-6 sm:pb-20 sm:pt-44 lg:pt-40">

        <span className="inline-block rounded-full bg-white px-5 py-2 text-xs font-bold text-[#0876C9] shadow-sm sm:text-sm">
          OUR PRODUCTS
        </span>

        <h1 className="mx-auto mt-7 max-w-4xl text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          Goodness in Every
          <span className="block text-[#0876C9]">
            Drop of Dairy
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8">
          Explore the Punjabi Dairy Delight collection,
          beginning with our Shudh A2 Cow Ghee.
        </p>

      </section>

      {/* PRODUCT COLLECTION */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-20 lg:py-24">

        <div className="mb-9 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#0876C9] sm:text-sm">
            Our Collection
          </span>

          <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">
            Shudh A2 Cow Ghee
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">

          {products.map((product) => (
            <div
              key={product.size}
              className="group overflow-hidden rounded-[24px] border border-blue-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:rounded-[28px]"
            >

              {/* PRODUCT IMAGE */}
              <div className="relative flex h-[300px] items-center justify-center overflow-hidden bg-[#F1F7FF] p-6 sm:h-[360px] sm:p-7 lg:h-[380px]">

                <span className="absolute left-4 top-4 z-10 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#07549A] shadow-sm sm:left-5 sm:top-5">
                  {product.tag}
                </span>

                <div className="relative h-full w-full transition duration-500 group-hover:scale-105">
                  <Image
                    src={product.image}
                    alt={`${product.name} ${product.size}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain"
                  />
                </div>

              </div>

              {/* PRODUCT DETAILS */}
              <div className="p-6 sm:p-7">

                <p className="text-xs font-bold uppercase tracking-wider text-[#0876C9]">
                  Punjabi Dairy Delight
                </p>

                <h3 className="mt-3 text-xl font-extrabold sm:text-2xl">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm font-semibold text-gray-500">
                  Pack Size: {product.size}
                </p>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {product.description}
                </p>

                <Link
                  href="/contact"
                  className="mt-6 flex w-full items-center justify-center rounded-full bg-[#07549A] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#0876C9] sm:mt-7"
                >
                  Enquire Now →
                </Link>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#F1F7FF] px-5 py-16 text-center sm:px-6 sm:py-20">

        <h2 className="mx-auto max-w-3xl text-2xl font-extrabold sm:text-4xl">
          Bringing Dairy Goodness Closer to You
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
          Connect with us to know more about Punjabi Dairy Delight products.
        </p>

        <Link
          href="/contact"
          className="mt-8 inline-flex rounded-full bg-[#07549A] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#0876C9] sm:px-9"
        >
          Contact Us →
        </Link>

      </section>

    </main>
  );
}
