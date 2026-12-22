import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = {
  title: "Custom Stitching",
  description: "Bring fabric or a design reference to MYTRAS Design Studio for one-on-one consultation, custom stitching, measurements, and fittings.",
};

const steps = [
  { title: "Bring your fabric or idea", description: "Bring the material, a garment, or reference images to the studio." },
  { title: "Talk it through with Sudha", description: "Discuss the design, fit, finishing, and what is possible with your fabric." },
  { title: "Take measurements", description: "Measurements and fittings are arranged at the Saravanampatti studio." },
  { title: "Confirm the details", description: "Agree the work, pricing, and delivery timing directly with the studio before proceeding." },
  { title: "Fit and delivery", description: "Try the garment at the studio. Delivery is available; confirm the arrangement when you place the order." },
];

export default function CustomizationPage() {
  return (
    <>
      <PageHeading eyebrow="Custom stitching · Coimbatore" title="Made to your measure." description="A clear, practical process: bring the fabric, speak with Sudha, agree the design, then fit and finish it at the studio." />
      <section className="section-wrap grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <figure>
          <div className="relative aspect-[1.05] overflow-hidden bg-[#343c31]">
            <Image alt="MYTRAS couture styling and tailoring" className="object-cover" fill sizes="(max-width: 1024px) 90vw, 42vw" src="/gallery/img1 (3).png" />
          </div>
          <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#6A6B60]">Bring your own fabric or a design reference.</figcaption>
        </figure>
        <div>
          <p className="eyebrow">How a stitching order works</p>
          <ol className="mt-4 border-t border-[#D3CCBD]">
            {steps.map((step, index) => (
              <li className="grid grid-cols-[2.4rem_1fr] gap-4 border-b border-[#D3CCBD] py-4 sm:py-5" key={step.title}>
                <span className="font-editorial text-2xl text-[#B14D34]">0{index + 1}</span>
                <div>
                  <h2 className="font-editorial text-3xl">{step.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-[#6A6B60]">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link className="button-primary mt-7" href="/book-appointment">Plan a studio visit <ArrowRight size={14} /></Link>
        </div>
      </section>
      <section className="border-t border-[#D3CCBD] bg-[#E7E2D7] py-12 sm:py-16">
        <div className="section-wrap grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="eyebrow">Start with a note</p>
            <h2 className="font-editorial mt-3 text-5xl leading-[0.98] sm:text-6xl">What would you like made?</h2>
            <p className="mt-4 text-sm leading-6 text-[#6A6B60]">The form is a visual demo and doesn’t send or store submissions. Message the studio on Instagram for a direct conversation.</p>
          </div>
          <div className="border border-[#D3CCBD] bg-[#F2EFE7] p-5 sm:p-8">
            <InquiryForm kind="customization" />
          </div>
        </div>
      </section>
    </>
  );
}
