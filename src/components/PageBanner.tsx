import React from "react";
import Breadcrumb, { BreadcrumbItem } from "./Breadcrumb";
import { CircuitCornerAccent } from "./CircuitAccent";

interface PageBannerProps {
  label?: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  image?: string;
  children?: React.ReactNode;
}

export default function PageBanner({
  label,
  title,
  description,
  breadcrumbs,
  image = "/images/hero-pcb.jpg",
  children,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#020D17] py-16 md:py-20 border-b border-white/10">
      {/* Subtle hardware background */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-right opacity-25"
        style={{ backgroundImage: `url(${image})` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020D17] via-[#020D17]/95 to-[#020D17]/60"
        aria-hidden="true"
      />
      {/* Subtle technical grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #147BFF 1px, transparent 1px), linear-gradient(to bottom, #147BFF 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />
      <CircuitCornerAccent className="absolute top-0 right-0 w-[260px]" opacity={0.2} />

      <div className="container-content relative z-10">
        <Breadcrumb items={breadcrumbs} dark />
        {label && (
          <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.14em] text-[#147BFF]">
            {label}
          </p>
        )}
        <h1 className="max-w-3xl text-[34px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[42px] md:text-[48px]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-[17px] leading-[1.6] text-[#D1D5DB] md:text-[18px]">
          {description}
        </p>
        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}

