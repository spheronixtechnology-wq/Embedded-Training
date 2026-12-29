import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export default function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Precision silicon-sphere geometric emblem */}
      <svg
        width={compact ? 36 : 42}
        height={compact ? 36 : 42}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="42"
          height="42"
          rx="8"
          fill="#071829"
          stroke="#147BFF"
          strokeWidth="1.5"
        />
        {/* IC pin traces */}
        <path
          d="M15 7V11M22 7V11M29 7V11M15 33V37M22 33V37M29 33V37M7 15H11M7 22H11M7 29H11M33 15H37M33 22H37M33 29H37"
          stroke="#147BFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Outer microchip frame */}
        <rect
          x="11"
          y="11"
          width="22"
          height="22"
          rx="4"
          fill="#005BFF"
          fillOpacity="0.18"
          stroke="#FFFFFF"
          strokeWidth="1.6"
        />
        {/* Inner Spheronix orbital node */}
        <circle cx="22" cy="22" r="5.5" stroke="#147BFF" strokeWidth="1.8" />
        <circle cx="22" cy="22" r="2.2" fill="#FFFFFF" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="flex items-baseline gap-1.5">
          <span
            className={`font-extrabold tracking-[0.04em] text-white ${
              compact ? "text-[16px]" : "text-[18px]"
            }`}
          >
            SPHERONIX
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#147BFF] inline-block" />
        </span>
        <span
          className={`mt-1 font-medium tracking-[0.14em] uppercase text-[#9FB7D6] ${
            compact ? "text-[9px]" : "text-[10px]"
          }`}
        >
          Embedded Academy
        </span>
      </span>
    </span>
  );
}

