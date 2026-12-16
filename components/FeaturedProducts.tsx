
import Image from "next/image";

export default function FeaturedProducts() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14">
          <p className="text-sm font-bold uppercase tracking-[4px] text-[#168BCB]">
            Punjabi Dairy Delight
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#07549A] md:text-5xl">
            Made for Everyday Goodness.
          </h2>

          <p className="mt-4 max-w-xl text-base leading-7 text-gray-500">
            Discover our featured dairy product.
          </p>
        </div>

        {/* Premium Product Showcase */}
        <div className="grid overflow-hidden rounded-[28px] bg-[#F0F7FC] lg:grid-cols-2">

          {/* Left Content */}
          <div className="flex flex-col justify-center px-8 py-14 md:px-16 md:py-20">

            <span className="w-fit rounded-full bg-[#DCEFFA] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#07549A]">
              Featured Product
            </span>

            <h3 className="mt-7 text-4xl font-extrabold leading-tight text-[#07549A] md:text-5xl">
              Shudh A2
              <span className="block text-[#168BCB]">
                Cow Ghee
              </span>
            </h3>

            <div className="mt-6 h-1 w-16 rounded-full bg-[#168BCB]" />

            <p className="mt-6 max-w-md text-base leading-8 text-gray-600">
              Explore Punjabi Dairy Delight's Shudh A2 Cow Ghee,
              presented in its distinctive packaging.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="rounded-xl border border-blue-100 bg-white px-6 py-4">
                <p className="text-xs font-medium text-gray-400">
                  Product Size
                </p>
                <p className="mt-1 text-xl font-bold text-[#07549A]">
                 500 Ml
                </p>
              </div>
            </div>

            <a
              href="/contact"
              className="mt-9 flex w-fit items-center gap-3 rounded-full bg-[#07549A] px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#063D70] hover:shadow-lg"
            >
              Enquire About Product
              <span>→</span>
            </a>
          </div>

          {/* Right Product Visual */}
          <div className="relative min-h-[380px] overflow-hidden bg-gradient-to-br from-[#D9F0FC] to-[#A8DDF4] lg:min-h-[540px]">

            <Image
              src="/images/hero-dairy.png"
              alt="Punjabi Dairy Delight Shudh A2 Cow Ghee"
              fill
              priority={false}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[78%_center] transition-transform duration-700 hover:scale-105"
            />

          </div>
        </div>
      </div>
    </section>
  );
}
