import type { Metadata } from "next";
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHeading } from "@/components/page-heading";
import { studio } from "@/data/studio";

export const metadata: Metadata = {
  title: "Plan a Studio Visit",
  description: "Request an in-studio consultation with designer Sudha at MYTRAS Design Studio, Saravanampatti, Coimbatore.",
};

export default function BookAppointmentPage() {
  return (
    <>
      <PageHeading eyebrow="One-to-one consultation with Sudha" title="Plan a studio visit." description="Bring your fabric, garment, or reference. Use this form to prepare your request, then message the studio on Instagram to confirm a time." />
      <section className="section-wrap grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow">Before you come by</p>
          <h2 className="font-editorial mt-3 text-5xl leading-[0.98] sm:text-6xl">Bring what you’re working with.</h2>
          <p className="mt-4 text-sm leading-7 text-[#6A6B60]">The studio offers in-person fabric and design consultations, measurements, and fittings. Sudha will discuss your requirements with you directly.</p>
          <div className="mt-8 border-t border-[#D3CCBD]">
            <div className="flex gap-4 border-b border-[#D3CCBD] py-5">
              <MapPin aria-hidden="true" className="mt-0.5 shrink-0 text-[#B14D34]" size={19} />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.1em]">Where</h3>
                <p className="mt-2 text-sm leading-6 text-[#6A6B60]">{studio.shortAddress}. Next to KCT.</p>
                <a className="mt-2 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.06em] text-[#B14D34]" href={studio.map} rel="noreferrer" target="_blank">Directions <ArrowUpRight size={13} /></a>
              </div>
            </div>
            <div className="flex gap-4 border-b border-[#D3CCBD] py-5">
              <Clock3 aria-hidden="true" className="mt-0.5 shrink-0 text-[#B14D34]" size={19} />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.1em]">When</h3>
                <p className="mt-2 text-sm">{studio.hours}</p>
                <p className="mt-1 text-sm text-[#6A6B60]">Sunday · Closed</p>
                <p className="mt-2 text-xs leading-5 text-[#6A6B60]">{studio.hoursNote}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="border border-[#D3CCBD] bg-[#E7E2D7] p-5 sm:p-8">
          <InquiryForm kind="appointment" />
        </div>
      </section>
    </>
  );
}
