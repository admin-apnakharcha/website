"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isHomePage = pathname === "/";

  const navLinks = [
    { name: "Students", href: "/student-network" },
    { name: "Vendors", href: "/vendors" },
    { name: "About", href: "/team" },
    { name: "FAQ", href: "/faq" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mt-4 rounded-2xl border border-black/10 bg-white/70 backdrop-blur-xl shadow-[0_8px_40px_rgba(15,23,42,0.08)]">
          <div className="flex items-center justify-between h-16 md:h-20 px-4 md:px-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="leading-tight">
                <Image
                  src="/logo.png"
                  alt="Apna Kharcha"
                  width={180}
                  height={80}
                  className="h-15 w-auto"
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

              <Link
                href={isHomePage ? "#waitlist" : "/#waitlist"}
                className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-black hover:bg-gray-900 transition-colors"
              >
                Join MVP Waitlist
              </Link>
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
        <div className="lg:hidden mt-2 mx-4 rounded-2xl border border-black/10 bg-white shadow-lg">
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
            <Link
              href={isHomePage ? "#waitlist" : "/#waitlist"}
              onClick={() => setIsOpen(false)}
              className="w-full mt-4 px-6 py-3 bg-black text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300 text-center block"
            >
              Join MVP Waitlist
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
