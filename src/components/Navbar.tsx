"use client";

import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "#" },
  { label: "Facilities Management", href: "#" },
  { label: "Investment & Partnerships", href: "#" },
  { label: "Insights", href: "#" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sw-animate relative z-20 w-full">
      <nav className="mx-auto flex max-w-350 items-center justify-between px-6 py-6 md:px-10 lg:px-14">
        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 text-sm font-semibold tracking-[0.22em] text-charcoal"
          aria-label="STARNOR WEISE home"
        >
          STARNOR
          <span className="block text-[0.6rem] font-normal tracking-[0.42em] text-muted">
            WEISE
          </span>
        </Link>

        {/* Centre links (desktop) */}
        <ul className="hidden items-center gap-7 xl:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-[0.82rem] text-muted transition-colors duration-200 hover:text-charcoal"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Contact + mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden rounded-full bg-charcoal px-5 py-2.5 text-[0.8rem] font-medium text-white transition-opacity duration-200 hover:opacity-85 sm:inline-block"
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center xl:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 block h-[1.5px] w-5 bg-charcoal transition-transform duration-300 ${
                  open ? "top-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 block h-[1.5px] w-5 bg-charcoal transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-[1.5px] w-5 bg-charcoal transition-transform duration-300 ${
                  open ? "top-1/2 -rotate-45" : "top-full"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="border-t border-line bg-background px-6 py-4 xl:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-sm text-muted transition-colors hover:text-charcoal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <a
                href="#"
                className="inline-block rounded-full bg-charcoal px-5 py-2.5 text-sm font-medium text-white"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
