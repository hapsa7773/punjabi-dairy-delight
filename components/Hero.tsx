
import Image from "next/image";
import Link from "next/link";

// With object-cover the image is drawn wider than the screen, so ask for more than
// 100vw. Both heroes share this value so that only one file is preloaded.
const heroSizes =
  "(max-width: 639px) 228vw, (max-width: 767px) 171vw, (max-width: 1023px) 128vw, 100vw";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#07549A]">

      {/* MOBILE HERO */}
      <div className="bg-[#07549A] pt-24 lg:hidden">

        {/* Product Image */}
        <div className="relative aspect-square w-full sm:aspect-[4/3] md:aspect-[16/9] overflow-hidden bg-[#0876C9]">
          <Image
            src="/images/hero-dairy.png"
            alt="Punjabi Dairy Delight A2 Cow Ghee"
            fill
            priority
            sizes={heroSizes}
            className="object-cover object-[84%_center]"
          />
        </div>

        {/* Text Content */}
        <div className="px-6 pb-12 pt-8 text-center text-white">

          <span className="inline-block rounded-full border border-white/40 bg-white/10 px-4 py-3 text-xs font-medium">
            Welcome to Punjabi Dairy Delight
          </span>

          <h1 className="mt-7 text-3xl font-extrabold leading-tight sm:text-4xl">
            Experience the
            <span className="mt-2 block text-sky-200">
              Goodness of Pure Ghee
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-base leading-7 text-white/90">
            Discover the richness of our dairy range,
            starting with our premium A2 Cow Ghee.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4">

            <Link
              href="/products"
              className="w-full max-w-sm rounded-full bg-white px-7 py-4 font-bold text-[#07549A]"
            >
              Explore Products →
            </Link>

            <Link
              href="/contact"
              className="w-full max-w-sm rounded-full border border-white/80 px-7 py-4 font-bold text-white"
            >
              Contact Us
            </Link>

          </div>
        </div>
      </div>

      {/* DESKTOP HERO */}
      <div className="relative hidden min-h-[650px] overflow-hidden bg-[#07549A] lg:block">

        <Image
          src="/images/hero-dairy.png"
          alt="Punjabi Dairy Delight Premium A2 Cow Ghee"
          fill
          priority
          sizes={heroSizes}
          className="scale-[0.88] object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#064B8C]/50 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[650px] max-w-7xl items-center px-6 py-20">

          <div className="w-full max-w-[570px] translate-y-10 text-white">

            <span className="inline-block rounded-full border border-white/50 bg-white/10 px-5 py-3 text-sm font-medium backdrop-blur-sm">
              Welcome to Punjabi Dairy Delight
            </span>

            <h1 className="mt-8 text-5xl font-extrabold leading-[1.15] tracking-tight xl:text-6xl">
              Experience the
              <span className="mt-2 block text-sky-200">
                Goodness of Pure Ghee
              </span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-8 text-white/90">
              Discover the richness of our dairy range,
              starting with our premium A2 Cow Ghee.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                href="/products"
                className="rounded-full bg-white px-8 py-4 font-bold text-[#07549A] shadow-lg transition hover:-translate-y-1 hover:bg-sky-100"
              >
                Explore Products →
              </Link>

              <Link
                href="/contact"
                className="rounded-full border border-white/80 px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-white hover:text-[#07549A]"
              >
                Contact Us
              </Link>

            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
