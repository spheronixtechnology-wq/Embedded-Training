import { MapPin, Mail, Globe, Clock } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import EnquiryForm from "@/components/EnquiryForm";
import { SITE_CONFIG } from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Spheronix Embedded Academy in Electronic City, Bengaluru for courses, internships, college partnerships, and corporate training.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        label="Get In Touch"
        title="Contact Spheronix Embedded Academy"
        description="Have questions about upcoming batches, hardware kits, campus workshops, or custom corporate cohorts? Reach out to our Bengaluru team."
        breadcrumbs={[{ label: "Contact" }]}
        image="/images/hero-pcb.jpg"
      />

      <section className="bg-[#F5F8FC] py-14 lg:py-20">
        <div className="container-content grid gap-10 lg:grid-cols-12">
          {/* Contact Info Cards */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#EBF2FF] text-[#005BFF]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-[16.5px] font-bold text-[#0B1B30]">Training Center</h2>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#526174]">
                    {SITE_CONFIG.address.line1}
                    <br />
                    {SITE_CONFIG.address.line2}
                    <br />
                    {SITE_CONFIG.address.city}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#EBF2FF] text-[#005BFF]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-[16.5px] font-bold text-[#0B1B30]">Email</h2>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="mt-1 block text-[14.5px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#EBF2FF] text-[#005BFF]">
                  <Globe className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-[16.5px] font-bold text-[#0B1B30]">Official Website</h2>
                  <a
                    href={SITE_CONFIG.website}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block text-[14.5px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
                  >
                    spheronixtechnology.in
                  </a>
                  <p className="text-[12.5px] text-[#526174]">
                    {SITE_CONFIG.companyName}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#EBF2FF] text-[#005BFF]">
                  <Clock className="h-5 w-5" />
                </span>
                <div className="w-full">
                  <h2 className="text-[16.5px] font-bold text-[#0B1B30]">Office Timings</h2>
                  <ul className="mt-2 space-y-1.5 text-[13.5px] text-[#526174]">
                    {SITE_CONFIG.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-2">
                        <span className="font-medium text-[#0B1B30]">{h.day}</span>
                        <span>{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm
              title="Send Us a Message"
              subtitle="We typically respond within one business day to training enquiries."
              submitLabel="Send Message"
            />
          </div>
        </div>

        {/* Clean Location Map Card */}
        <div className="container-content mt-10">
          <div className="overflow-hidden rounded-[12px] border border-[#DFE6EF] bg-white shadow-xs">
            <iframe
              title="Spheronix Technology Electronic City Bengaluru location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.658%2C12.835%2C77.688%2C12.855&layer=mapnik"
              className="h-[320px] w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

