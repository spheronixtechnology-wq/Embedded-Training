"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-[6px] bg-[#005BFF] text-white shadow-lg shadow-[#005BFF]/30 transition-all duration-200 hover:bg-[#0045D8] hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#147BFF] focus:ring-offset-2"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

