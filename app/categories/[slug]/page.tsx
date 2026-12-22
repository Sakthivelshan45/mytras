import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { UnsplashImage } from "@/components/unsplash-image";
import { categoryUnsplashPhotos } from "@/data/category-unsplash";
import { studioServices } from "@/data/services";
import { studio } from "@/data/studio";

const categoryAliases: Record<string, string> = {
  blouses: "custom-blouses",
  lehengas: "lehengas-and-gowns",
  sarees: "bridal-and-festive",
  "kids-wear": "kids-occasion-wear",
};

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

function findCategory(slug: string) {
  const serviceSlug = categoryAliases[slug] ?? slug;
  return studioServices.find((service) => service.slug === serviceSlug);
}

export function generateStaticParams() {
  return [
    ...studioServices.map(({ slug }) => ({ slug })),
    ...Object.keys(categoryAliases).map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = findCategory(slug);
  return service
    ? { title: service.name, description: `${service.summary} Available at MYTRAS Design Studio, Coimbatore.` }
    : { title: "Studio category" };
}

export default async function LegacyCategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const service = findCategory(slug);
  if (!service) notFound();
  const photo = categoryUnsplashPhotos[service.slug];

  return (
    <>
      <PageHeading
        eyebrow="Made to measure · MYTRAS Design Studio"
        title={service.name}
        description={service.summary}
      />
      <section className="section-wrap grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div>
          <Link className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#6A6B60] hover:text-[#7C2638]" href="/categories">
            <ArrowLeft aria-hidden="true" size={14} /> All categories
          </Link>
          <p className="eyebrow mt-8">Start with what you have in mind</p>
          <h2 className="font-editorial mt-3 max-w-2xl text-5xl leading-[0.98] sm:text-6xl">Made around your fabric and fit.</h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#6A6B60]">{service.description}</p>
          <div className="mt-7 border-t border-[#D3CCBD]">
            {service.details.map((detail, index) => (
              <div className="flex items-start gap-4 border-b border-[#D3CCBD] py-4" key={detail}>
                <span className="font-editorial text-2xl text-[#7C2638]">0{index + 1}</span>
                <p className="pt-1 text-sm leading-6">{detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link className="button-primary" href="/book-appointment">Plan a studio visit <ArrowRight size={14} /></Link>
            <Link className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.06em] text-[#7C2638]" href="/products">
              Browse the lookbook <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
        <figure>
          <div className="relative aspect-[0.9] overflow-hidden bg-[#E9DFD1]">
            <UnsplashImage
              className="object-cover"
              loading="eager"
              photo={photo}
              sizes="(max-width: 1024px) 90vw, 42vw"
            />
          </div>
          <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#6A6B60]">Visual inspiration · Unsplash</figcaption>
        </figure>
      </section>
      <section className="border-t border-[#D3CCBD] bg-[#E7E2D7]">
        <div className="section-wrap flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-6 text-[#6A6B60]">All garments are planned individually. Discuss materials, fittings, timing, and pricing with the studio before placing an order.</p>
          <a className="inline-flex shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-[0.06em] text-[#7C2638]" href={studio.instagram} rel="noreferrer" target="_blank">
            Ask Sudha a question <ArrowUpRight size={14} />
          </a>
        </div>
      </section>
    </>
  );
}
