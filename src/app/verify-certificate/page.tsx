"use client";

import { useState } from "react";
import { Award, Search, CheckCircle2, Info } from "lucide-react";
import PageBanner from "@/components/PageBanner";

const DEMO_CERTS: Record<string, { holder: string; course: string; date: string; grade: string }> = {
  "SPH-2026-STM-0104": {
    holder: "Demo Learner Profile",
    course: "STM32 Microcontroller Programming",
    date: "November 2026",
    grade: "Verified Demonstration Record",
  },
  "SPH-2026-RTOS-0218": {
    holder: "Demo Learner Profile",
    course: "FreeRTOS",
    date: "October 2026",
    grade: "Verified Demonstration Record",
  },
};

export default function VerifyCertificatePage() {
  const [code, setCode] = useState("SPH-2026-STM-0104");
  const [searched, setSearched] = useState(false);

  const normalized = code.trim().toUpperCase();
  const match = DEMO_CERTS[normalized];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
  };

  return (
    <>
      <PageBanner
        label="Credential Portal (UI Preview)"
        title="Certificate Verification"
        description="Verify Spheronix Embedded Academy training and internship credentials by entering the unique certificate ID."
        breadcrumbs={[{ label: "Verify Certificate" }]}
      />

      <section className="bg-[#F5F8FC] py-16 lg:py-20">
        <div className="container-content max-w-2xl">
          <form
            onSubmit={handleSubmit}
            className="rounded-[12px] border border-[#DFE6EF] bg-white p-6 shadow-sm sm:p-8"
          >
            <label
              htmlFor="cert-id"
              className="block text-[14px] font-bold text-[#0B1B30]"
            >
              Enter Certificate ID
            </label>
            <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#526174]" />
                <input
                  id="cert-id"
                  type="text"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setSearched(false);
                  }}
                  placeholder="e.g. SPH-2026-STM-0104"
                  className="h-12 w-full rounded-[6px] border border-[#DFE6EF] bg-[#F5F8FC] pl-10 pr-4 font-mono text-[14px] text-[#0B1B30] uppercase focus:border-[#005BFF] focus:bg-white focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-12 rounded-[6px] bg-[#005BFF] px-7 text-[14.5px] font-semibold text-white hover:bg-[#0045D8]"
              >
                Verify
              </button>
            </div>
            <p className="mt-3 text-[12.5px] text-[#526174]">
              Frontend demo IDs to test:{" "}
              <code className="rounded bg-[#F5F8FC] px-1.5 py-0.5 font-mono text-[#0B1B30]">
                SPH-2026-STM-0104
              </code>{" "}
              or{" "}
              <code className="rounded bg-[#F5F8FC] px-1.5 py-0.5 font-mono text-[#0B1B30]">
                SPH-2026-RTOS-0218
              </code>
            </p>
          </form>

          {searched && (
            <div className="mt-6">
              {match ? (
                <div className="rounded-[12px] border border-emerald-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-2.5 text-emerald-700 font-bold text-[15px]">
                    <CheckCircle2 className="h-5 w-5" />
                    Demo Credential Matched
                  </div>
                  <div className="mt-4 grid gap-3 text-[14px] sm:grid-cols-2">
                    <div className="rounded-[8px] bg-[#F5F8FC] p-3">
                      <p className="text-[12px] text-[#526174]">Certificate ID</p>
                      <p className="font-mono font-bold text-[#0B1B30]">{normalized}</p>
                    </div>
                    <div className="rounded-[8px] bg-[#F5F8FC] p-3">
                      <p className="text-[12px] text-[#526174]">Program</p>
                      <p className="font-bold text-[#0B1B30]">{match.course}</p>
                    </div>
                    <div className="rounded-[8px] bg-[#F5F8FC] p-3">
                      <p className="text-[12px] text-[#526174]">Recipient</p>
                      <p className="font-bold text-[#0B1B30]">{match.holder}</p>
                    </div>
                    <div className="rounded-[8px] bg-[#F5F8FC] p-3">
                      <p className="text-[12px] text-[#526174]">Issue Date</p>
                      <p className="font-bold text-[#0B1B30]">{match.date}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-[12px] border border-amber-200 bg-amber-50 p-6 text-[14.5px] text-amber-900">
                  No demonstration record matched <strong>{normalized}</strong>. Live credential lookup requires future backend database integration.
                </div>
              )}
            </div>
          )}

          <div className="mt-6 flex items-start gap-2.5 rounded-[10px] border border-[#CFE0FF] bg-[#EBF2FF] p-4 text-[13.5px] text-[#0B1B30]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#005BFF]" />
            <span>
              <Award className="inline h-3.5 w-3.5 mr-1 text-[#005BFF]" />
              This verification screen is a static frontend UI preview using local sample records only.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

