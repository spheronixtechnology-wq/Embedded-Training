"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronDown, ArrowRight } from "lucide-react";
import { NavItem } from "@/data/site";
import BrandLogo from "./BrandLogo";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
}

export default function MobileMenu({ open, onClose, items }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>("Learning");

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#020D17]/80 backdrop-blur-xs lg:hidden"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation drawer"
            className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-[340px] flex-col border-l border-white/10 bg-[#020C16] lg:hidden"
          >
            <div className="flex h-[83px] items-center justify-between border-b border-white/10 px-5">
              <Link href="/" onClick={onClose}>
                <BrandLogo compact />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-[6px] border border-white/15 text-[#D1D5DB] hover:border-[#147BFF] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <div className="divide-y divide-white/10">
                {items.map((item) => {
                  const hasDropdown = !!item.dropdown?.length;
                  const isOpen = expanded === item.label;

                  if (!hasDropdown) {
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={onClose}
                        className="flex items-center justify-between py-4 text-[16px] font-semibold text-white hover:text-[#147BFF] transition-colors"
                      >
                        {item.label}
                        <ArrowRight className="h-4 w-4 text-[#4D6A8F]" />
                      </Link>
                    );
                  }

                  return (
                    <div key={item.label} className="py-1">
                      <button
                        type="button"
                        onClick={() => setExpanded(isOpen ? null : item.label)}
                        className="flex w-full items-center justify-between py-3 text-[16px] font-semibold text-white"
                        aria-expanded={isOpen}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#147BFF] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-1 pb-3 pl-2">
                              {item.dropdown!.map((sub) => (
                                <Link
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={onClose}
                                  className="block rounded-[6px] px-3 py-2 text-[14px] font-medium text-[#B8C9DF] hover:bg-[#071829] hover:text-white"
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-white/10 p-5 space-y-2.5 bg-[#071829]">
              <Link
                href="/courses"
                onClick={onClose}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-[6px] bg-[#005BFF] text-[14px] font-semibold text-white transition-colors hover:bg-[#0045D8]"
              >
                Explore Training Programs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/corporate-training"
                onClick={onClose}
                className="flex h-12 w-full items-center justify-center rounded-[6px] border border-[#147BFF] text-[14px] font-semibold text-white transition-colors hover:bg-[#005BFF]/20"
              >
                Train Your Team
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

