import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { studioServices } from "@/data/services";
import { studio } from "@/data/studio";

export const metadata: Metadata = {
  title: "Stitching Services",
  description: "Explore custom blouses, bridal and festive wear, lehengas, gowns, salwar sets, kidswear, and alterations at MYTRAS Design Studio in Coimbatore.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeading eyebrow="Made to measure in Saravanampatti" title="What we stitch." description="Bring your fabric, a reference, or a rough idea. Sit down with designer Sudha and work out the design and fit together." />
      <section className="section-wrap py-12 sm:py-16">
        <div className="mb-9 flex flex-col gap-3 border-b border-[#D3CCBD] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-2xl text-sm leading-7 text-[#6A6B60]">MYTRAS is a neighbourhood design studio, not an online catalogue. Visit for fabric and design suggestions, in-studio measurements, and fittings.</p>
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B14D34]">7 studio services</span>
        </div>
        <div className="grid gap-x-12 sm:grid-cols-2">
          {studioServices.map((service, index) => (
            <Link className="group grid grid-cols-[2.4rem_1fr_auto] gap-4 border-b border-[#D3CCBD] py-6 sm:py-7" href={`/services/${service.slug}`} key={service.slug}>
              <span className="pt-1 text-[0.65rem] font-bold tabular-nums text-[#B14D34]">0{index + 1}</span>
              <span>
                <span className="font-editorial text-3xl leading-tight transition-colors group-hover:text-[#B14D34] sm:text-4xl">{service.name}</span>
                <span className="mt-2 block text-sm leading-6 text-[#6A6B60]">{service.summary}</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="mt-2 text-[#B14D34] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={18} />
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-[#55604C] text-[#F2EFE7]">
        <div className="section-wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#E2A36F]">Not sure where to start?</p>
            <h2 className="font-editorial mt-2 text-4xl sm:text-5xl">Bring the material. We’ll talk it through.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="button-primary !border-[#E2A36F] !bg-[#E2A36F] !text-[#252820] hover:!bg-[#F2EFE7]" href="/book-appointment">Plan a visit <ArrowRight size={14} /></Link>
            <a className="button-outline !border-white/60 !text-white hover:!bg-white hover:!text-[#252820]" href={studio.instagram} rel="noreferrer" target="_blank">Ask on Instagram <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </section>
    </>
  );
}
