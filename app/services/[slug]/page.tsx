import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { studioServices } from "@/data/services";
import { studio } from "@/data/studio";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return studioServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = studioServices.find((item) => item.slug === slug);
  return service
    ? { title: service.name, description: `${service.summary} Available at MYTRAS Design Studio, Saravanampatti, Coimbatore.` }
    : { title: "Studio service" };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = studioServices.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHeading eyebrow="MYTRAS Design Studio · Coimbatore" title={service.name} description={service.summary} />
      <section className="section-wrap grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_0.7fr] lg:gap-20">
        <div>
          <Link className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#6A6B60] hover:text-[#B14D34]" href="/services">
            <ArrowLeft size={14} /> All services
          </Link>
          <h2 className="font-editorial mt-8 max-w-2xl text-5xl leading-[0.98] sm:text-6xl">Made around the garment you have in mind.</h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#6A6B60]">{service.description}</p>
          <div className="mt-8 border-t border-[#D3CCBD]">
            {service.details.map((detail, index) => (
              <div className="flex items-start gap-4 border-b border-[#D3CCBD] py-4" key={detail}>
                <span className="font-editorial text-2xl text-[#B14D34]">0{index + 1}</span>
                <p className="pt-1 text-sm">{detail}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="h-fit border-l-2 border-[#B14D34] bg-[#E7E2D7] p-6 sm:p-8">
          <p className="eyebrow">Talk it through in person</p>
          <h2 className="font-editorial mt-3 text-4xl leading-tight">Meet Sudha at the studio.</h2>
          <p className="mt-4 text-sm leading-6 text-[#6A6B60]">Measurements and fittings are in studio. Delivery is available; confirm the timing and details when you discuss your order.</p>
          <Link className="button-primary mt-6 w-full" href="/book-appointment">Plan a visit <ArrowRight size={14} /></Link>
          <a className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.06em] text-[#B14D34]" href={studio.instagram} rel="noreferrer" target="_blank">
            Ask a question on Instagram <ArrowUpRight size={14} />
          </a>
        </aside>
      </section>
    </>
  );
}
