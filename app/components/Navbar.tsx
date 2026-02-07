"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { name: "Students", href: "/student-network" },
    { name: "Vendors", href: "/vendors" },
    { name: "About", href: "/team" },
    { name: "FAQ", href: "/faq" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full overflow-x-hidden">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="mt-3 sm:mt-4 w-full rounded-2xl border border-black/10 bg-white/70 backdrop-blur-xl shadow-[0_8px_40px_rgba(15,23,42,0.08)]">
          <div className="flex items-center justify-between h-14 sm:h-16 md:h-20 px-3 sm:px-4 md:px-6 min-w-0">
            <Link href="/" className="flex items-center gap-3 min-w-0">
              <div className="leading-tight">
                <Image
                  src="/logo.png"
                  alt="Apna Kharcha"
                  width={180}
                  height={80}
                  className="h-9 sm:h-11 md:h-14 w-auto max-w-[140px] sm:max-w-[170px] md:max-w-[200px] object-contain"
                  priority
                />
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-mid hover:text-ink transition-colors"
                >
                  {link.name}
                </Link>
              ))}

              <a
                href="mailto:hello@apnakharcha.com"
                className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-black hover:bg-gray-900 transition-colors"
              >
                Join MVP Waitlist
              </a>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden mt-2 mx-3 sm:mx-4 rounded-2xl border border-black/10 bg-white shadow-lg">
          <div className="px-4 pt-3 pb-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-100 rounded-lg font-medium transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="mailto:hello@apnakharcha.com"
              onClick={() => setIsOpen(false)}
              className="w-full mt-4 px-6 py-3 bg-black text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300 text-center block"
            >
              Join MVP Waitlist
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
