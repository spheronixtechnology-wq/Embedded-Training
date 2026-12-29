"use client";

import { useEffect, useState } from "react";
import { X, ShieldCheck } from "lucide-react";

export default function CookiePreferences() {
  const [open, setOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [preferences, setPreferences] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const listener = () => setOpen(true);
    window.addEventListener("open-cookie-preferences", listener);
    return () => window.removeEventListener("open-cookie-preferences", listener);
  }, []);

  if (!open) return null;

  const save = () => {
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      setOpen(false);
    }, 900);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020D17]/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-title"
    >
      <div className="w-full max-w-md rounded-[12px] border border-[#DFE6EF] bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#005BFF]" />
            <h2 id="cookie-title" className="text-[18px] font-bold text-[#0B1B30]">
              Cookie Preferences
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close cookie preferences"
            className="text-[#526174] hover:text-[#0B1B30]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-[14px] leading-[1.6] text-[#526174]">
          Control which client-side preferences this website stores. Note: this frontend build does not send tracking data to any external server.
        </p>

        <div className="mt-5 space-y-3">
          <label className="flex items-center justify-between rounded-[8px] border border-[#DFE6EF] bg-[#F5F8FC] p-3.5">
            <div>
              <p className="text-[14px] font-semibold text-[#0B1B30]">Essential Storage</p>
              <p className="text-[12px] text-[#526174]">Required for core navigation & accessibility.</p>
            </div>
            <input type="checkbox" checked disabled className="h-4 w-4 accent-[#005BFF]" />
          </label>

          <label className="flex items-center justify-between rounded-[8px] border border-[#DFE6EF] p-3.5 cursor-pointer">
            <div>
              <p className="text-[14px] font-semibold text-[#0B1B30]">UI Preferences</p>
              <p className="text-[12px] text-[#526174]">Remembers filters and roadmap view state.</p>
            </div>
            <input
              type="checkbox"
              checked={preferences}
              onChange={(e) => setPreferences(e.target.checked)}
              className="h-4 w-4 accent-[#005BFF]"
            />
          </label>

          <label className="flex items-center justify-between rounded-[8px] border border-[#DFE6EF] p-3.5 cursor-pointer">
            <div>
              <p className="text-[14px] font-semibold text-[#0B1B30]">Analytics (Disabled)</p>
              <p className="text-[12px] text-[#526174]">Optional aggregate usage insights when connected.</p>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="h-4 w-4 accent-[#005BFF]"
            />
          </label>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="h-10 rounded-[6px] border border-[#DFE6EF] px-4 text-[13.5px] font-semibold text-[#526174] hover:border-[#0B1B30] hover:text-[#0B1B30]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={save}
            className="h-10 rounded-[6px] bg-[#005BFF] px-5 text-[13.5px] font-semibold text-white hover:bg-[#0045D8]"
          >
            {savedNotice ? "Saved!" : "Save Preferences"}
          </button>
        </div>
      </div>
    </div>
  );
}

