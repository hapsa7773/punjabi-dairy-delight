
import Image from "next/image";
import Link from "next/link";

const products = [
  {
    name: "Shudh A2 Cow Ghee",
    size: "500ml",
    image: "/images/ghee-jar-500ml.webp",
    description:
      "Discover the richness of Punjab Dairy Delight Shudh A2 Cow Ghee.",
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

      <section className="bg-[#EAF3FF] px-6 py-24 text-center">
        <span className="rounded-full bg-white px-5 py-2 text-sm font-bold text-[#0876C9]">
          OUR PRODUCTS
        </span>

        <h1 className="mt-7 text-4xl font-extrabold sm:text-6xl">
          Goodness in Every
          <span className="block text-[#0876C9]">
            Drop of Dairy
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-600">
          Explore the Punjab Dairy Delight collection,
          beginning with our Shudh A2 Cow Ghee.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="mb-12">
          <span className="text-sm font-bold uppercase tracking-[3px] text-[#0876C9]">
            Our Collection
          </span>

          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Shudh A2 Cow Ghee
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {products.map((product) => (
            <div
              key={product.size}
              className="group overflow-hidden rounded-[28px] border border-blue-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative flex h-[380px] items-center justify-center bg-[#F1F7FF] p-7">

                <span className="absolute left-5 top-5 z-10 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#07549A] shadow-sm">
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

              <div className="p-7">

                <p className="text-xs font-bold uppercase tracking-wider text-[#0876C9]">
                  Punjab Dairy Delight
                </p>

                <h3 className="mt-3 text-2xl font-extrabold">
                  {product.name}
                </h3>

                <p className="mt-2 font-semibold text-gray-500">
                  Pack Size: {product.size}
                </p>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {product.description}
                </p>

                <Link
                  href="/contact"
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#07549A] px-6 py-4 font-bold text-white transition hover:bg-[#0876C9]"
                >
                  Enquire Now →
                </Link>

              </div>
            </div>
          ))}

        </div>
      </section>

      <section className="bg-[#F1F7FF] px-6 py-20 text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">
          Bringing Dairy Goodness Closer to You
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
          Connect with us to know more about Punjab Dairy Delight products.
        </p>

        <Link
          href="/contact"
          className="mt-8 inline-block rounded-full bg-[#07549A] px-9 py-4 font-bold text-white hover:bg-[#0876C9]"
        >
          Contact Us →
        </Link>
      </section>

    </main>
  );
}
