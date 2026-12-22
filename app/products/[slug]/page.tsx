import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { UnsplashImage } from "@/components/unsplash-image";
import { lookbookEntries } from "@/data/lookbook";

type LookbookDetailProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return lookbookEntries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: LookbookDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = lookbookEntries.find((item) => item.slug === slug);
  return entry
    ? { title: entry.title, description: entry.description }
    : { title: "Design lookbook" };
}

export default async function LookbookDetailPage({ params }: LookbookDetailProps) {
  const { slug } = await params;
  const entry = lookbookEntries.find((item) => item.slug === slug);
  if (!entry) notFound();

  return (
    <>
      <PageHeading eyebrow={`${entry.category} · Style reference`} title={entry.title} description={entry.description} />
      <section className="section-wrap grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <figure>
          <div className="relative aspect-[1.1] overflow-hidden bg-[#E9DFD1]">
            <UnsplashImage
              className="object-cover"
              photo={entry.photo}
              sizes="(max-width: 1024px) 90vw, 55vw"
            />
          </div>
          <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#6A6B60]">Unsplash inspiration for a made-to-measure conversation.</figcaption>
        </figure>
        <div>
          <Link className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#6A6B60] hover:text-[#7C2638]" href="/products">
            <ArrowLeft aria-hidden="true" size={14} /> Back to the lookbook
          </Link>
          <p className="eyebrow mt-8">Made to order</p>
          <h2 className="font-editorial mt-3 text-5xl leading-[0.98] sm:text-6xl">Bring the details you love.</h2>
          <p className="mt-5 text-sm leading-7 text-[#6A6B60]">
            This page is for inspiration, not online purchasing. Sudha can discuss a similar color story, embroidery direction, and fit using your own fabric and occasion.
          </p>
          <div className="mt-7 border-t border-[#D3CCBD] py-5">
            <p className="eyebrow">At your consultation</p>
            <ul className="mt-3 grid gap-3 text-sm leading-6 text-[#6A6B60]">
              <li>Bring your fabric, reference, or garment.</li>
              <li>Discuss the design, measurements, and fitting in person.</li>
              <li>Confirm pricing and timing directly with the studio.</li>
            </ul>
          </div>
          <Link className="button-primary mt-2" href="/book-appointment">Plan a studio visit <ArrowRight size={14} /></Link>
        </div>
      </section>
    </>
  );
}
