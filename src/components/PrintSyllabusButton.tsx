"use client";

import { Printer } from "lucide-react";

export default function PrintSyllabusButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print flex h-[48px] w-full items-center justify-center gap-2 rounded-[6px] border border-[#005BFF] bg-white text-[14.5px] font-semibold text-[#005BFF] transition-colors hover:bg-[#EBF2FF] cursor-pointer"
    >
      <Printer className="h-4 w-4" />
      Download / Print Syllabus (PDF)
    </button>
  );
}

