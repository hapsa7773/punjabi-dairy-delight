
import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Products", href: "/products" },
  { name: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#062F59] text-white">

      {/* MAIN FOOTER */}
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">

        {/* BRAND */}
        <div>
          <Link href="/" className="inline-block">
            <div className="relative h-20 w-52">
              <Image
                src="/images/logo.png"
                alt="Punjab Dairy Delight Logo"
                fill
                sizes="208px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-blue-100">
            Punjab Dairy Delight brings you the goodness of
            Shudh A2 Cow Ghee. Discover our products and
            connect with us.
          </p>

          <a
            href="https://www.instagram.com/punjabidairydelight/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold transition hover:bg-white hover:text-[#07549A]"
          >
            <span className="text-lg">◎</span>
            Follow us on Instagram
          </a>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-lg font-bold">
            Quick Links
          </h3>

          <div className="mt-6 flex flex-col gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-blue-100 transition hover:translate-x-1 hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* PRODUCTS */}
        <div>
          <h3 className="text-lg font-bold">
            Our Products
          </h3>

          <div className="mt-6 flex flex-col gap-4 text-sm text-blue-100">
            <Link href="/products" className="transition hover:text-white">
              Shudh A2 Cow Ghee – 500ml
            </Link>

            <Link href="/products" className="transition hover:text-white">
              Shudh A2 Cow Ghee – 1 Litre
            </Link>

            <Link href="/products" className="transition hover:text-white">
              Shudh A2 Cow Ghee – 5 Litre
            </Link>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-bold">
            Get In Touch
          </h3>

          <div className="mt-6 space-y-5 text-sm text-blue-100">

            <a
              href="tel:+916283975797"
              className="flex items-start gap-3 transition hover:text-white"
            >
              <span className="text-lg">☎</span>
              <span>+91 6283975797</span>
            </a>

            <a
              href="mailto:punjabidairydelight@gmail.com"
              className="flex items-start gap-3 break-all transition hover:text-white"
            >
              <span className="text-lg">✉</span>
              <span>punjabidairydelight@gmail.com</span>
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Taragarh-Parmanand+Road%2C+Pathankot%2C+Punjab+143534"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 leading-7 transition hover:text-white"
            >
              <span className="text-lg">📍</span>
              <span>
                Taragarh-Parmanand Road,
                Pathankot, Punjab – 143534
              </span>
            </a>
            <div className="flex items-start gap-3">
  <span className="text-lg">✦</span>
  <div>
    <p className="font-semibold text-white">
      FSSAI Licence No.
    </p>
    <p className="mt-1 tracking-wide">
      10721999000343
    </p>
  </div>
</div>

          </div>
        </div>

      </div>

      {/* BOTTOM FOOTER */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center sm:flex-row sm:text-left">

          <p className="text-sm text-blue-100">
           © 2026 Punjab Dairy Delight. All Rights Reserved.
            All Rights Reserved.
          </p>

          <p className="text-sm text-blue-100">
            Taste the Origin of Purity
          </p>

        </div>
      </div>

    </footer>
  );
}
