"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Info, AlertCircle } from "lucide-react";

interface EnquiryFormProps {
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  variant?: "general" | "corporate" | "college" | "internship" | "course";
  defaultTopic?: string;
}

export default function EnquiryForm({
  title = "Send an Enquiry",
  subtitle = "Share your goals and our academic team will outline the right training plan.",
  submitLabel = "Submit Enquiry",
  variant = "general",
  defaultTopic = "",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [org, setOrg] = useState("");
  const [topic, setTopic] = useState(defaultTopic);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "Enter a valid email address.";
    if (phone.trim().length > 0 && phone.trim().length < 8)
      next.phone = "Enter a valid phone number.";
    if (message.trim().length < 10)
      next.message = "Please add at least a short note (10+ characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const orgLabel =
    variant === "corporate"
      ? "Company / Organization"
      : variant === "college"
        ? "College / Department"
        : variant === "internship"
          ? "College & Current Semester"
          : "College / Company (Optional)";

  if (submitted) {
    return (
      <div className="rounded-[12px] border border-[#005BFF]/25 bg-[#F5F8FC] p-7">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#005BFF]" />
          <div>
            <h3 className="text-[20px] font-bold text-[#0B1B30]">
              Enquiry Validated (Frontend Preview)
            </h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#526174]">
              Thank you, <span className="font-semibold text-[#0B1B30]">{name}</span>. Your form input passed all client-side validation checks.
            </p>
            <div className="mt-4 flex items-start gap-2 rounded-[8px] border border-[#DFE6EF] bg-white p-3.5 text-[13.5px] text-[#526174]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#005BFF]" />
              <span>
                This project is strictly a frontend UI build with no connected backend API or database. For real submissions, wire this form handler to your server endpoint or email directly at{" "}
                <strong className="text-[#0B1B30]">support@spheronixtechnology.in</strong>.
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName("");
                setEmail("");
                setPhone("");
                setOrg("");
                setMessage("");
              }}
              className="mt-5 text-[14px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
            >
              Send another preview enquiry →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[12px] border border-[#DFE6EF] bg-white p-6 shadow-sm sm:p-8"
    >
      <h3 className="text-[22px] font-bold text-[#0B1B30]">{title}</h3>
      <p className="mt-1.5 text-[14.5px] text-[#526174]">{subtitle}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13.5px] font-semibold text-[#0B1B30]">
            Full Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="h-11 w-full rounded-[6px] border border-[#DFE6EF] bg-[#F5F8FC] px-3.5 text-[14.5px] text-[#0B1B30] focus:border-[#005BFF] focus:bg-white focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
              <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-[13.5px] font-semibold text-[#0B1B30]">
            Email Address *
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="h-11 w-full rounded-[6px] border border-[#DFE6EF] bg-[#F5F8FC] px-3.5 text-[14.5px] text-[#0B1B30] focus:border-[#005BFF] focus:bg-white focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
              <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-[13.5px] font-semibold text-[#0B1B30]">
            Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 9XXXXXXXXX"
            className="h-11 w-full rounded-[6px] border border-[#DFE6EF] bg-[#F5F8FC] px-3.5 text-[14.5px] text-[#0B1B30] focus:border-[#005BFF] focus:bg-white focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
              <AlertCircle className="h-3.5 w-3.5" /> {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-[13.5px] font-semibold text-[#0B1B30]">
            {orgLabel}
          </label>
          <input
            type="text"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            placeholder={variant === "corporate" ? "Engineering team name" : "Institution or company"}
            className="h-11 w-full rounded-[6px] border border-[#DFE6EF] bg-[#F5F8FC] px-3.5 text-[14.5px] text-[#0B1B30] focus:border-[#005BFF] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-[13.5px] font-semibold text-[#0B1B30]">
          Program / Area of Interest
        </label>
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="h-11 w-full rounded-[6px] border border-[#DFE6EF] bg-[#F5F8FC] px-3.5 text-[14.5px] text-[#0B1B30] focus:border-[#005BFF] focus:bg-white focus:outline-none"
        >
          <option value="">Select a topic...</option>
          <option value="Embedded C & STM32">Embedded C & STM32 Programming</option>
          <option value="FreeRTOS & Architecture">FreeRTOS & ARM Cortex-M Architecture</option>
          <option value="IoT & ESP32">ESP32 & IoT Development</option>
          <option value="Embedded Linux">Embedded Linux & Device Drivers</option>
          <option value="Corporate Upskilling">Corporate Team Training</option>
          <option value="College / FDP">College Workshop / Faculty Development</option>
          <option value="Internship / Projects">Internship & Final-Year Projects</option>
          <option value="General">General Enquiry</option>
        </select>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-[13.5px] font-semibold text-[#0B1B30]">
          Requirements / Message *
        </label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your current experience, team size, target timeline, or preferred batch mode."
          className="w-full rounded-[6px] border border-[#DFE6EF] bg-[#F5F8FC] p-3.5 text-[14.5px] text-[#0B1B30] focus:border-[#005BFF] focus:bg-white focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
            <AlertCircle className="h-3.5 w-3.5" /> {errors.message}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-[6px] bg-[#005BFF] px-7 text-[15px] font-semibold text-white transition-all duration-200 hover:bg-[#0045D8]"
        >
          {submitLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
        <span className="text-[12px] text-[#526174]">
          Frontend validation demo — no backend connected.
        </span>
      </div>
    </form>
  );
}

