"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Mail, Twitter, Instagram, Linkedin, Github } from "lucide-react";

const Footer = () => {
  const router = useRouter();
  const pathname = usePathname();

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const hash = href.split("#")[1];

    if (pathname !== "/") {
      router.push(`/#${hash}`);
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          window.scrollTo({ top: element.offsetTop - 80, behavior: "smooth" });
        }
      }, 300);
    } else {
      window.location.hash = hash;
      const element = document.getElementById(hash);
      if (element) {
        window.scrollTo({ top: element.offsetTop - 80, behavior: "smooth" });
      }
    }
  };

  const links = {
    product: [
      { name: "Features", href: "/#features", isAnchor: true },
      { name: "How It Works", href: "/#how-it-works", isAnchor: true },
      { name: "MVP Modules", href: "/#mvp-modules", isAnchor: true },
      { name: "Upcoming", href: "/#upcoming", isAnchor: true },
      { name: "Marketplace", href: "/marketplace", isAnchor: false },
      { name: "FAQ", href: "/faq", isAnchor: false },
    ],
    company: [
      { name: "About Us", href: "/team", isAnchor: false },
      { name: "Student Network", href: "/student-network", isAnchor: false },
      { name: "Referral Program", href: "/referral", isAnchor: false },
      { name: "Vendor Partners", href: "/vendors", isAnchor: false },
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy", isAnchor: false },
      { name: "Terms of Service", href: "/privacy", isAnchor: false },
    ],
  };

  return (
    <footer className="bg-black text-white py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute -top-32 right-0 h-64 w-64 rounded-full bg-emerald-500/30 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-blue-500/30 blur-3xl" />
      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 sm:gap-10 mb-10 sm:mb-12">
          <div className="lg:col-span-2 sm:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div>
                <Image
                  src="/logo.png"
                  alt="Apna Kharcha"
                  width={180}
                  height={80}
                  className="h-12 sm:h-14 w-auto"
                />
              </div>
            </Link>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6 max-w-md">
              Student-first expense and room management. Build rooms, split
              bills, assign tasks, and stay organized together. MVP launches Aug
              15, 2026.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors duration-300"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-base sm:text-lg">Product</h3>
            <ul className="space-y-3">
              {links.product.map((link, idx) => (
                <li key={idx}>
                  {link.isAnchor ? (
                    <a
                      href={link.href}
                      onClick={(e) => handleAnchorClick(e, link.href)}
                      className="text-white/60 hover:text-white transition-colors text-sm cursor-pointer"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-base sm:text-lg">Company</h3>
            <ul className="space-y-3">
              {links.company.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors text-sm"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-base sm:text-lg">Resources</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/faq"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  Help Center
                </Link>
              </li>
              <li>
                <a
                  href="mailto:support@apnakharcha.com"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Contact Support
                </a>
              </li>
              <li>
                <a
                  href="mailto:partnerships@apnakharcha.com"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                >
                  Partnerships
                </a>
              </li>
              <li>
                <Link
                  href="/student-network"
                  className="text-white/60 hover:text-white transition-colors text-sm"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  Join Network
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-base sm:text-lg">Legal</h3>
            <ul className="space-y-3">
              {links.legal.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors text-sm"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 sm:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <p className="text-white/60 text-sm">
              © {new Date().getFullYear()} Apna Kharcha. All rights reserved.
            </p>
            <div className="flex flex-col items-start md:items-end gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-white/60" />
                <a
                  href="mailto:support@apnakharcha.com"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  support@apnakharcha.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-white/60" />
                <a
                  href="mailto:vendors@apnakharcha.com"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  vendors@apnakharcha.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-white/60" />
                <a
                  href="mailto:partnerships@apnakharcha.com"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  partnerships@apnakharcha.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
