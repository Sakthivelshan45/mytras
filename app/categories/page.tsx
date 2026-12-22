import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { UnsplashImage } from "@/components/unsplash-image";
import { categoryUnsplashPhotos } from "@/data/category-unsplash";
import { studioServices } from "@/data/services";

export const metadata: Metadata = {
  title: "Studio Categories",
  description: "Browse made-to-measure blouse design, bridal and occasionwear, custom stitching, and alterations at MYTRAS Design Studio.",
};

export default function CategoriesPage() {
  return (
    <>
      <PageHeading
        eyebrow="Explore the studio"
        title="Browse by category."
        description="Choose a kind of garment to see how MYTRAS can help. Designs, fit, timing, and pricing are discussed with Sudha at the studio."
      />
      <section className="section-wrap py-12 sm:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {studioServices.map((service, index) => {
            const photo = categoryUnsplashPhotos[service.slug];
            return (
              <Link className="group" href={`/categories/${service.slug}`} key={service.slug}>
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E9DFD1]">
                  <UnsplashImage
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                    loading={index === 0 ? "eager" : "lazy"}
                    photo={photo}
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 30vw"
                  />
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-[#D3CCBD] py-5">
                  <div>
                    <p className="eyebrow">0{index + 1} · Visual inspiration · Unsplash</p>
                    <h2 className="font-editorial mt-2 text-3xl">{service.name}</h2>
                    <p className="mt-2 text-sm leading-6 text-[#6A6B60]">{service.summary}</p>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="mt-2 shrink-0 text-[#7C2638] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={18} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
