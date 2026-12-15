
"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Products", href: "/products" },
  // { name: "Quality", href: "/quality" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 z-50 w-full bg-transparent">
      <nav className="mx-auto mt-5 flex h-[76px] max-w-[1400px] items-center justify-between rounded-full border border-white/70 bg-white/85 px-8 shadow-[0_10px_35px_rgba(0,0,0,0.18)] backdrop-blur-xl">

       
          {/* 3D Logo */}
<div className="relative z-10 flex h-[110px] w-[150px] shrink-0 items-center justify-center">
  <iframe
    src="/logo3d.html"
    title="Punjab Dairy Delight 3D Logo"
    className="h-[115px] w-[145px] shrink-0 border-0 bg-transparent"
    scrolling="no"
  />
</div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[15px] font-semibold text-[#263B50] transition duration-300 hover:text-[#07549A]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Enquire Now */}
        <a
          href="https://wa.me/"
          className="hidden rounded-full border border-white/40 bg-gradient-to-r from-[#07549A] to-[#168BCB] px-8 py-3 text-sm font-bold text-white shadow-lg transition duration-300 hover:scale-105 md:block"
        >
          Enquire Now <span className="ml-1 text-yellow-300">●</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-[#07549A] md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="mx-5 mt-3 flex flex-col gap-4 rounded-2xl border border-white/70 bg-white/95 px-6 py-5 shadow-xl backdrop-blur-xl md:hidden">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-[#263B50] hover:text-[#07549A]"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/"
            className="rounded-full bg-[#07549A] px-5 py-3 text-center font-semibold text-white"
          >
            Enquire Now
          </a>
        </div>
      )}
    </header>
  );
}
