import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { TextureReferenceStrip } from "@/components/texture-reference-strip";
import { UnsplashImage } from "@/components/unsplash-image";
import { collectionUnsplashPhotos } from "@/data/collection-unsplash";
import { lookbookEntries } from "@/data/lookbook";
import { unsplashPhotos } from "@/lib/unsplash";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore made-to-measure blouse, bridal, festive, and occasionwear references from MYTRAS Design Studio.",
};

export default function CollectionsPage() {
  const collections = [
    {
      title: "Designer blouses",
      description: "Saree pairings, blouse silhouettes, and embroidery ideas to shape around your fabric.",
      href: "/categories/custom-blouses",
      photo: collectionUnsplashPhotos["custom-blouses"],
    },
    {
      title: "Bridal and festive",
      description: "Personal occasionwear planned around your celebration, preferred details, and fit.",
      href: "/categories/bridal-and-festive",
      photo: collectionUnsplashPhotos["bridal-and-festive"],
    },
    {
      title: "Lehengas and gowns",
      description: "Explore flowing and structured silhouettes as inspiration for a made-to-measure piece.",
      href: "/categories/lehengas-and-gowns",
      photo: collectionUnsplashPhotos["lehengas-and-gowns"],
    },
    {
      title: "Saree and blouse styling",
      description: "A silk-and-gold palette to start a conversation about fabric and finishing.",
      href: `/products/${lookbookEntries[3].slug}`,
      photo: collectionUnsplashPhotos["saree-and-blouse-styling"],
    },
  ];

  return (
    <>
      <PageHeading
        eyebrow="Made to measure in Coimbatore"
        title="Collections"
        description="Explore silhouettes, embroidery, and occasionwear references. Each garment is discussed and made to order around your fabric and fit."
      />
      <section className="section-wrap py-12 sm:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:gap-10">
          {collections.map((collection, index) => (
            <Link className="group" href={collection.href} key={collection.title}>
              <div className="relative aspect-[1.25] overflow-hidden bg-[#E9DFD1]">
                <UnsplashImage
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                  photo={collection.photo}
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 42vw"
                />
              </div>
              <div className="flex items-start justify-between gap-5 border-b border-[#D3CCBD] py-5">
                <div>
                  <p className="eyebrow">0{index + 1} · Visual inspiration · Unsplash</p>
                  <h2 className="font-editorial mt-2 text-3xl sm:text-4xl">{collection.title}</h2>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-[#6A6B60]">{collection.description}</p>
                </div>
                <ArrowRight aria-hidden="true" className="mt-2 shrink-0 text-[#7C2638] transition-transform group-hover:translate-x-1" size={18} />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <TextureReferenceStrip
        description="A little inspiration from the fabrics and handwork that inform a made-to-measure design."
        eyebrow="Texture and detail"
        references={[
          { photo: unsplashPhotos.goldFabric, caption: "Gold fabric · texture reference" },
          { photo: unsplashPhotos.beadedFabric, caption: "Beadwork · detail reference" },
        ]}
        title="Details worth noticing."
      />
      <section className="border-t border-[#D3CCBD] bg-[#E7E2D7]">
        <div className="section-wrap flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Looking for something specific?</p>
            <h2 className="font-editorial mt-2 text-4xl sm:text-5xl">Browse all studio categories.</h2>
          </div>
          <Link className="button-primary" href="/categories">Explore categories <ArrowRight size={14} /></Link>
        </div>
      </section>
    </>
  );
}
