
"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Products", href: "/products" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute left-0 top-0 z-50 w-full px-3 pt-3 sm:px-5 sm:pt-5">

      <nav className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between rounded-full border border-white/70 bg-white/90 px-3 shadow-[0_10px_35px_rgba(0,0,0,0.15)] backdrop-blur-xl sm:px-6 lg:px-8">

        {/* ORIGINAL 3D LOGO */}
        <Link
          href="/"
          aria-label="Punjabi Dairy Delight Home"
          className="relative z-20 flex h-[74px] w-[100px] shrink-0 items-center justify-center"
        >
          <iframe
            src="/logo3d.html"
            title="Punjabi Dairy Delight 3D Logo"
            className="h-[74px] w-[100px] shrink-0 border-0 bg-transparent"
            scrolling="no"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-5 md:flex lg:gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="whitespace-nowrap text-sm font-semibold text-[#263B50] transition hover:text-[#07549A] lg:text-[15px]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* ENQUIRE BUTTON */}
        <a
          href="https://wa.me/916283575797"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden whitespace-nowrap rounded-full bg-gradient-to-r from-[#07549A] to-[#168BCB] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105 md:block lg:px-7"
        >
          Enquire Now →
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-3xl text-[#07549A] md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>

      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="mx-2 mt-3 rounded-2xl border border-blue-100 bg-white/95 p-5 shadow-xl backdrop-blur-xl md:hidden">

          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 font-semibold text-[#263B50] hover:bg-[#EAF3FF]"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <a
            href="https://wa.me/916283975797"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-full bg-[#07549A] px-5 py-3 text-center font-bold text-white"
          >
            Enquire Now →
          </a>

        </div>
      )}

    </header>
  );
}
