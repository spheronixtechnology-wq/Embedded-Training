import { Award, Mail, ShieldCheck } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { SITE_CONFIG } from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certificate Verification",
  description:
    "How employers and colleges can verify genuine Spheronix Embedded Academy training and internship certificates.",
};

export default function VerifyCertificatePage() {
  return (
    <>
      <PageBanner
        label="Credential Verification"
        title="Certificate Verification"
        description="Confirm authenticity of Spheronix Embedded Academy training and internship certificates issued by Spheronix Technology Pvt. Ltd."
        breadcrumbs={[{ label: "Verify Certificate" }]}
      />

      <section className="bg-[#F5F8FC] py-16 lg:py-20">
        <div className="container-content max-w-2xl">
          <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-7 shadow-sm sm:p-10">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#EBF2FF] text-[#005BFF]">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-[22px] font-bold text-[#0B1B30]">
                  Official Verification Process
                </h2>
                <p className="text-[13.5px] text-[#526174]">
                  No mock or demo records are shown on this page.
                </p>
              </div>
            </div>

            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#526174]">
              Automated online lookup is not yet connected to a live credential database in this frontend release. To verify a genuine training or internship certificate right now, please send the recipient&apos;s full name and certificate ID to our team:
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { step: "1", title: "Send Details", desc: "Share the certificate ID and full learner name." },
                { step: "2", title: "Record Check", desc: "Our team verifies against official cohort records." },
                { step: "3", title: "Confirmation", desc: "Receive written authenticity confirmation by email." },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-[8px] border border-[#DFE6EF] bg-[#F5F8FC] p-4"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#005BFF] text-[12px] font-bold text-white">
                    {s.step}
                  </span>
                  <h3 className="mt-2.5 text-[14.5px] font-bold text-[#0B1B30]">{s.title}</h3>
                  <p className="mt-1 text-[12.5px] leading-[1.5] text-[#526174]">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[10px] border border-[#CFE0FF] bg-[#EBF2FF]/70 p-5">
              <p className="flex items-center gap-2 text-[14.5px] font-bold text-[#0B1B30]">
                <Mail className="h-4.5 w-4.5 text-[#005BFF]" />
                <a
                  href={`mailto:${SITE_CONFIG.email}?subject=Certificate%20Verification%20Request`}
                  className="text-[#005BFF] hover:text-[#0045D8]"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="mt-2 flex items-start gap-2 text-[13.5px] text-[#526174]">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#005BFF]" />
                <span>
                  Include the certificate ID, full name on the certificate, program name, and your organization or college email for prompt confirmation.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
