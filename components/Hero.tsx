
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative isolate min-h-[650px] overflow-hidden bg-[#07549A]">

      {/* Background Product Image */}
      <Image
        src="/images/hero-dairy.png"
        alt="Punjab Dairy Delight Shudh A2 Cow Ghee"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Text readability overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#064B8C]/35 via-transparent to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-[650px] max-w-7xl items-center px-6 py-20">

        <div className="w-full max-w-[570px] translate-y-10 text-white">

          <span className="inline-block rounded-full border border-white/50 bg-white/10 px-5 py-3 text-sm font-medium backdrop-blur-sm">
            Welcome to Punjab Dairy Delight
          </span>

          <h1 className="mt-8 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            Experience the
            <span className="mt-2 block text-sky-200">
              Goodness of Pure Ghee
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-white/90 md:text-lg">
            Discover the richness of our dairy range, starting with
            our premium A2 Cow Ghee.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">

            <a
              href="/products"
              className="rounded-full bg-white px-8 py-4 font-bold text-[#07549A] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-sky-100"
            >
              Explore Products →
            </a>

            <a
              href="/contact"
              className="rounded-full border border-white/80 px-8 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#07549A]"
            >
              Contact Us
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}
