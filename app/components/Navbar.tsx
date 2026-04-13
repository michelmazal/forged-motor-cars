"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "Inventory", href: "/inventory" },
  { label: "Consignment", href: "/consignment" },
  { label: "Find My Car", href: "/find-my-car" },
  { label: "About Us", href: "/about-us" },
  { label: "Meet the Team", href: "/meet-the-team" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/90 backdrop-blur-sm border-b border-line">
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="https://cdn.prod.website-files.com/69af5b1342cfb8fbbc6467e2/69b04ccd9fc982542934265e_ForgedMotorCars%20LOGO.png"
              alt="Forged Motor Cars"
              width={78}
              height={40}
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted hover:text-cream text-xs tracking-widest uppercase transition-colors font-body"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <a
              href="sms:+18176067537"
              className="hidden md:flex items-center border border-gold text-gold text-xs tracking-widest uppercase px-4 py-2 hover:bg-gold hover:text-bg transition-colors font-body"
            >
              Text Us
            </a>

            {/* Hamburger */}
            <button
              className="flex flex-col gap-1.5 p-2 md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <span className="block w-6 h-px bg-cream" />
              <span className="block w-6 h-px bg-cream" />
              <span className="block w-6 h-px bg-cream" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] bg-bg flex flex-col">
          <div className="flex justify-end p-6">
            <button
              onClick={() => setMobileOpen(false)}
              className="text-cream text-2xl font-body"
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>
          <div className="flex flex-col items-center justify-center flex-1 gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-4xl tracking-widest text-cream hover:text-gold transition-colors"
              >
                {link.label.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
