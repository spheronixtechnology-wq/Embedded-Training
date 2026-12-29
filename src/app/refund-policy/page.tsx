import PageBanner from "@/components/PageBanner";
import { SITE_CONFIG } from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Cohort transfer and refund policy outline for Spheronix Embedded Academy.",
};

export default function RefundPolicyPage() {
  return (
    <>
      <PageBanner
        label="Legal"
        title="Refund & Rescheduling Policy"
        description="Transparent guidelines for batch transfers, cancellations, and hardware kit orders."
        breadcrumbs={[{ label: "Refund Policy" }]}
      />
      <section className="bg-white py-16">
        <div className="container-content max-w-3xl space-y-6 text-[15.5px] leading-[1.75] text-[#526174]">
          <p>
            Standard cancellation and cohort-transfer policies are confirmed in writing inside your official enrolment offer before fee payment.
          </p>
          <h2 className="text-[22px] font-bold text-[#0B1B30]">1. Batch Transfers</h2>
          <p>
            Learners requesting a transfer to a subsequent cohort prior to session commencement may do so without penalty subject to seat availability.
          </p>
          <h2 className="text-[22px] font-bold text-[#0B1B30]">2. Hardware Kits</h2>
          <p>
            Dispatched or opened electronics development kits cannot be refunded once unsealed, except in the event of manufacturing defects reported within 7 days of receipt.
          </p>
          <h2 className="text-[22px] font-bold text-[#0B1B30]">3. Enquiries</h2>
          <p>
            Contact{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[#005BFF]">
              {SITE_CONFIG.email}
            </a>{" "}
            for policy clarifications.
          </p>
        </div>
      </section>
    </>
  );
}

