"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { NAV_ITEMS } from "@/data/site";
import BrandLogo from "./BrandLogo";
import NavigationMenu from "./NavigationMenu";
import MobileMenu from "./MobileMenu";
import GlobalSearch from "./GlobalSearch";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-[83px] border-b transition-all duration-300 ${
          scrolled
            ? "border-[#1B3452] bg-[#020C16]/98 shadow-lg shadow-black/30 backdrop-blur-sm"
            : "border-white/10 bg-[#020C16]"
        }`}
      >
        <div className="container-wide flex h-full items-center justify-between gap-4">
          <Link
            href="/"
            className="shrink-0 focus:outline-none focus:ring-2 focus:ring-[#147BFF] rounded-[6px]"
            aria-label="Spheronix Embedded Academy Home"
          >
            <BrandLogo />
          </Link>

          <div className="flex items-center gap-2.5">
            <NavigationMenu items={NAV_ITEMS} />
            <GlobalSearch />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-white/15 text-white transition-colors hover:border-[#147BFF] hover:text-[#147BFF] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} items={NAV_ITEMS} />
    </>
  );
}

