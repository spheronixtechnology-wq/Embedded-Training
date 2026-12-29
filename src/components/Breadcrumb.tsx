import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  dark?: boolean;
}

export default function Breadcrumb({ items, dark = true }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium">
        <li>
          <Link
            href="/"
            className={`transition-colors duration-200 ${
              dark ? "text-[#9FB7D6] hover:text-white" : "text-[#526174] hover:text-[#005BFF]"
            }`}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
            <ChevronRight
              className={`h-3.5 w-3.5 ${dark ? "text-[#4D6A8F]" : "text-[#9FB0C4]"}`}
            />
            {item.href ? (
              <Link
                href={item.href}
                className={`transition-colors duration-200 ${
                  dark
                    ? "text-[#9FB7D6] hover:text-white"
                    : "text-[#526174] hover:text-[#005BFF]"
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span className={dark ? "text-white" : "text-[#0B1B30]"}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

