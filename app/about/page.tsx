import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { studio } from "@/data/studio";

export const metadata: Metadata = {
  title: "About the Studio",
  description: "Meet designer Sudha and MYTRAS Design Studio, established in 2025 in Saravanampatti, Coimbatore.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeading eyebrow="A neighbourhood design studio" title="Meet Sudha." description="MYTRAS is a one-to-one design and stitching studio in Saravanampatti, Coimbatore—opened in 2025 and led by designer Sudha." />
      <section className="section-wrap grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-20">
        <div>
          <p className="eyebrow">The way we work</p>
          <h2 className="font-editorial mt-3 max-w-2xl text-5xl leading-[0.98] sm:text-7xl">Start with the fabric. Decide together.</h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#6A6B60]">
            Sudha handles one-on-one fabric and design consultations. Bring the material you want to use, a reference, or a garment you need adjusted. She’ll talk through what can be made and how it can fit.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#6A6B60]">
            Measurements and fittings are done at the studio. Delivery is available, and the details are agreed directly with the team.
          </p>
          <Link className="button-primary mt-7" href="/book-appointment">Plan a studio visit <ArrowRight size={14} /></Link>
        </div>
        <figure>
          <div className="relative aspect-[1.25] overflow-hidden bg-[#343c31]">
            <Image alt="MYTRAS couture and studio fashion" className="object-cover" fill sizes="(max-width: 1024px) 90vw, 42vw" src="/gallery/img1 (2).png" />
          </div>
          <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#6A6B60]">The work begins at the machine.</figcaption>
        </figure>
      </section>
      <section className="border-y border-[#D3CCBD] bg-[#E7E2D7]">
        <div className="section-wrap grid gap-0 sm:grid-cols-3">
          <div className="border-b border-[#D3CCBD] py-6 sm:border-b-0 sm:border-r sm:pr-7">
            <p className="eyebrow">Opened</p>
            <p className="font-editorial mt-1 text-4xl">{studio.established}</p>
          </div>
          <div className="border-b border-[#D3CCBD] py-6 sm:border-b-0 sm:border-r sm:px-7">
            <p className="eyebrow">Consultation</p>
            <p className="mt-2 text-sm leading-6">One-on-one with designer {studio.designer}</p>
          </div>
          <div className="py-6 sm:pl-7">
            <p className="eyebrow">At the studio</p>
            <p className="mt-2 text-sm leading-6">Measurements, fittings, cash or UPI payment</p>
          </div>
        </div>
      </section>
    </>
  );
}
