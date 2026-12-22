import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { TextureReferenceStrip } from "@/components/texture-reference-strip";
import { UnsplashImage } from "@/components/unsplash-image";
import { lookbookEntries } from "@/data/lookbook";
import { unsplashPhotos } from "@/lib/unsplash";

export const metadata: Metadata = {
  title: "Design Lookbook",
  description: "Explore MYTRAS style references for blouse design, bridal and occasionwear, and custom tailoring.",
};

export default function LookbookPage() {
  return (
    <>
      <PageHeading
        eyebrow="Visual references · Made to measure"
        title="The design lookbook."
        description="Explore color, embroidery, and silhouette ideas. These are inspiration references—not off-the-rack products. Bring a look you like to a one-to-one consultation with Sudha."
      />
      <section className="section-wrap py-12 sm:py-16">
        <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
          {lookbookEntries.map((entry, index) => (
            <Link className={`group ${index % 2 === 1 ? "sm:mt-16" : ""}`} href={`/products/${entry.slug}`} key={entry.slug}>
              <div className="relative aspect-[1.1] overflow-hidden bg-[#E9DFD1]">
                <UnsplashImage
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                  loading={index === 0 ? "eager" : "lazy"}
                  photo={entry.photo}
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 42vw"
                />
              </div>
              <div className="flex items-start justify-between gap-5 border-b border-[#D3CCBD] py-5">
                <div>
                  <p className="eyebrow">{entry.category} · Visual inspiration · Unsplash</p>
                  <h2 className="font-editorial mt-2 text-3xl sm:text-4xl">{entry.title}</h2>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-[#6A6B60]">{entry.description}</p>
                </div>
                <ArrowRight aria-hidden="true" className="mt-2 shrink-0 text-[#7C2638] transition-transform group-hover:translate-x-1" size={18} />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <TextureReferenceStrip
        description="Explore tactile references for color, finish, and the details you might bring to a consultation."
        eyebrow="Materials and making"
        references={[
          { photo: unsplashPhotos.satinFabric, caption: "Satin textile · fabric reference" },
          { photo: unsplashPhotos.wovenTextile, caption: "Woven textile · pattern reference" },
        ]}
        title="Inspiration beyond the silhouette."
      />
      <section className="border-t border-[#D3CCBD] bg-[#292522] text-[#F8F5EF]">
        <div className="section-wrap flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E9DFD1]">Your fabric, your fit</p>
            <h2 className="font-editorial mt-2 text-4xl sm:text-5xl">Let’s make it personal.</h2>
          </div>
          <Link className="button-primary" href="/book-appointment">Plan a fitting <ArrowRight size={14} /></Link>
        </div>
      </section>
    </>
  );
}
