"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface CodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
}

export default function CodeBlock({
  code,
  filename = "firmware.c",
  language = "c",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-[10px] border border-[#1E3552] bg-[#020D17]">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#071829] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-[#147BFF]" />
          <span className="font-mono text-[12px] font-medium text-[#D1D5DB]">
            {filename}
          </span>
          <span className="rounded bg-[#005BFF]/20 px-1.5 py-0.5 font-mono text-[10px] uppercase text-[#7AB4FF]">
            {language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-[4px] border border-white/15 px-2.5 py-1 text-[11px] font-medium text-[#D1D5DB] transition-colors duration-200 hover:border-[#147BFF] hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy code
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.65] text-[#E6EEF8]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

