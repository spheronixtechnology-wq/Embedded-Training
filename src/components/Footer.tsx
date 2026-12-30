"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Globe, Mail, MapPin, Phone } from "lucide-react";
import { FOOTER_COLUMNS, SITE_CONFIG } from "@/data/site";
import BrandLogo from "./BrandLogo";

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "linkedin":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "youtube":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "github":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );
    case "instagram":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const openCookieModal = () => {
    window.dispatchEvent(new CustomEvent("open-cookie-preferences"));
  };

  return (
    <footer className="bg-[#020D17] text-[#D1D5DB] border-t border-white/10">
      <div className="container-wide py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Company Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="mt-5 max-w-sm text-[14.5px] leading-[1.65] text-[#9FB7D6]">
              Dedicated embedded systems, firmware engineering, RTOS, and IoT training division of{" "}
              <span className="text-white font-medium">{SITE_CONFIG.companyName}</span>.
            </p>

            <ul className="mt-6 space-y-2.5 text-[13.5px] text-[#B8C9DF]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#147BFF]" />
                <span>
                  {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2},{" "}
                  {SITE_CONFIG.address.city}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#147BFF]" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#147BFF]" />
                <a
                  href={SITE_CONFIG.website}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  spheronixtechnology.in
                </a>
              </li>
              {SITE_CONFIG.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#147BFF]" />
                  <span>{SITE_CONFIG.phone}</span>
                </li>
              )}
            </ul>

            {SITE_CONFIG.socials.length > 0 && (
              <div className="mt-6 flex items-center gap-2.5">
                {SITE_CONFIG.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="flex h-9 w-9 items-center justify-center rounded-[6px] border border-white/15 bg-[#071829] text-[#B8C9DF] transition-all duration-200 hover:border-[#147BFF] hover:bg-[#005BFF] hover:text-white"
                  >
                    <SocialIcon name={s.icon} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* 4 Navigation Columns (collapsible on mobile) */}
          <div className="grid gap-2 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:gap-8">
            {FOOTER_COLUMNS.map((col) => {
              const isOpen = openSection === col.title;
              return (
                <div
                  key={col.title}
                  className="border-b border-white/10 pb-2 sm:border-none sm:pb-0"
                >
                  <button
                    type="button"
                    onClick={() => setOpenSection(isOpen ? null : col.title)}
                    className="flex w-full items-center justify-between py-2.5 text-left text-[15px] font-bold text-white sm:pointer-events-none sm:py-0"
                    aria-expanded={isOpen}
                  >
                    <span>{col.title}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#147BFF] transition-transform sm:hidden ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <ul
                    className={`mt-2 space-y-2.5 overflow-hidden sm:mt-4 sm:block ${
                      isOpen ? "block pb-3" : "hidden"
                    }`}
                  >
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-[14px] text-[#9FB7D6] transition-colors duration-200 hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#020A12]">
        <div className="container-wide flex flex-col items-center justify-between gap-4 py-6 text-[13px] text-[#8FA5C1] md:flex-row">
          <p>© 2026 {SITE_CONFIG.companyName} — All Rights Reserved test 1 hello.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/refund-policy" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
            <span className="text-white/20">|</span>
            <button
              type="button"
              onClick={openCookieModal}
              className="hover:text-white transition-colors"
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

