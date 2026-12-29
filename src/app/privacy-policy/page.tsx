import PageBanner from "@/components/PageBanner";
import { SITE_CONFIG } from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Spheronix Embedded Academy.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        label="Legal"
        title="Privacy Policy"
        description={`How ${SITE_CONFIG.companyName} handles visitor and enquiry information.`}
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="bg-white py-16">
        <div className="container-content max-w-3xl space-y-6 text-[15.5px] leading-[1.75] text-[#526174]">
          <p className="text-[13px] font-semibold text-[#005BFF]">
            Effective Date: December 2026
          </p>
          <p>
            This policy outlines how {SITE_CONFIG.companyName} (&ldquo;Spheronix Embedded Academy&rdquo;) collects, uses, and protects personal information shared through enquiries, training registrations, and website interactions.
          </p>
          <h2 className="text-[22px] font-bold text-[#0B1B30]">1. Information We Collect</h2>
          <p>
            When production backend forms are enabled, we may collect contact details you voluntarily submit, such as your name, email address, phone number, college/organization name, and training preferences.
          </p>
          <h2 className="text-[22px] font-bold text-[#0B1B30]">2. Purpose of Use</h2>
          <p>
            Information is used solely to respond to course enquiries, share syllabi, coordinate corporate/campus workshops, and issue training certificates. We do not sell personal contact data to third parties.
          </p>
          <h2 className="text-[22px] font-bold text-[#0B1B30]">3. Contact</h2>
          <p>
            For privacy questions, write to{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[#005BFF]">
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}

