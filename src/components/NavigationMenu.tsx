"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  BookOpen,
  Route,
  Briefcase,
  Compass,
  Grid2x2,
  Cpu,
  Code2,
  Zap,
  Wifi,
  Bug,
  Terminal,
  Building2,
  GraduationCap,
  Presentation,
  Wrench,
} from "lucide-react";
import { NavItem } from "@/data/site";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "book-open": BookOpen,
  route: Route,
  briefcase: Briefcase,
  compass: Compass,
  grid: Grid2x2,
  cpu: Cpu,
  code: Code2,
  zap: Zap,
  wifi: Wifi,
  bug: Bug,
  terminal: Terminal,
  building: Building2,
  "graduation-cap": GraduationCap,
  presentation: Presentation,
  wrench: Wrench,
};

interface NavigationMenuProps {
  items: NavItem[];
}

export default function NavigationMenu({ items }: NavigationMenuProps) {
  const pathname = usePathname();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleOpen = (idx: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenIndex(idx);
  };

  const handleClose = () => {
    timeoutRef.current = setTimeout(() => setOpenIndex(null), 140);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const isActive = (item: NavItem) => {
    if (pathname === item.href) return true;
    if (item.dropdown) {
      return item.dropdown.some((sub) => pathname.startsWith(sub.href.split("?")[0].split("#")[0]) && sub.href !== "/#technologies");
    }
    return item.href !== "/" && pathname.startsWith(item.href);
  };

  return (
    <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
      {items.map((item, idx) => {
        const active = isActive(item);
        const hasDropdown = !!item.dropdown?.length;
        const isOpen = openIndex === idx;

        return (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => hasDropdown && handleOpen(idx)}
            onMouseLeave={() => hasDropdown && handleClose()}
          >
            {hasDropdown ? (
              <div className="flex items-center">
                <Link
                  href={item.href}
                  onClick={() => setOpenIndex(null)}
                  className={`inline-flex items-center gap-1 px-2 py-2 text-[13px] font-medium whitespace-nowrap rounded-[6px] transition-colors duration-200 xl:px-3.5 xl:text-[14.5px] ${
                    active || isOpen
                      ? "text-white"
                      : "text-[#D1D5DB] hover:text-white"
                  }`}
                >
                  <span className="relative">
                    {item.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] bg-[#147BFF] transition-all duration-200 ${
                        active || isOpen ? "w-full" : "w-0"
                      }`}
                    />
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#147BFF]" : "text-[#8FA5C1]"
                    }`}
                  />
                </Link>
              </div>
            ) : (
              <Link
                href={item.href}
                className={`relative inline-flex items-center px-2 py-2 text-[13px] font-medium whitespace-nowrap rounded-[6px] transition-colors duration-200 xl:px-3.5 xl:text-[14.5px] ${
                  active ? "text-white" : "text-[#D1D5DB] hover:text-white"
                }`}
              >
                <span className="relative">
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-[#147BFF] transition-all duration-200 ${
                      active ? "w-full" : "w-0"
                    }`}
                  />
                </span>
              </Link>
            )}

            <AnimatePresence>
              {hasDropdown && isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute top-full pt-3 z-50 ${
                    idx >= 2 ? "right-0" : "left-0"
                  }`}
                >
                  <div className="w-[340px] rounded-[12px] border border-white/15 bg-[#071829] p-2.5 shadow-2xl shadow-black/50">
                    <div className="grid gap-1">
                      {item.dropdown!.map((sub) => {
                        const Icon = ICON_MAP[sub.icon] ?? Cpu;
                        return (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setOpenIndex(null)}
                            className="group flex items-start gap-3 rounded-[8px] px-3 py-2.5 transition-colors duration-200 hover:bg-[#0E2845]"
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#005BFF]/15 text-[#147BFF] transition-colors duration-200 group-hover:bg-[#005BFF] group-hover:text-white">
                              <Icon className="h-4 w-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[14px] font-semibold text-white group-hover:text-[#7AB4FF] transition-colors">
                                {sub.label}
                              </span>
                              <span className="mt-0.5 block text-[12px] leading-[1.4] text-[#9FB7D6]">
                                {sub.description}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}

