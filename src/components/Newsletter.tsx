"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("success");
    setMessage(
      "Validated locally. Backend newsletter subscription integration is not connected in this frontend-only build."
    );
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5">
      <label htmlFor="footer-newsletter" className="block text-[13px] font-semibold text-white">
        Engineering Insights Dispatch
      </label>
      <p className="mt-1 text-[12.5px] text-[#9FB7D6]">
        Occasional technical notes on STM32, RTOS, and firmware architecture.
      </p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          id="footer-newsletter"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="engineer@company.com"
          className="h-11 flex-1 rounded-[6px] border border-white/15 bg-[#071829] px-3.5 text-[14px] text-white placeholder:text-[#6E86A3] focus:border-[#147BFF] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-[6px] bg-[#005BFF] px-4 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#0045D8]"
        >
          Subscribe
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
      {status === "error" && (
        <p className="mt-2 flex items-center gap-1.5 text-[12px] text-amber-300">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {message}
        </p>
      )}
      {status === "success" && (
        <p className="mt-2 flex items-start gap-1.5 text-[12px] text-emerald-300">
          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {message}
        </p>
      )}
    </form>
  );
}

