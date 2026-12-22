import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-wrap flex min-h-[58vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">Wrong turn in the cutting room</p>
      <h1 className="font-editorial mt-3 text-7xl text-[#B14D34] sm:text-8xl">404</h1>
      <h2 className="font-editorial mt-2 text-4xl">This page isn’t on the pattern.</h2>
      <p className="mt-3 max-w-md text-sm leading-6 text-[#6A6B60]">The page may have moved. Start again from the studio home or browse what we stitch.</p>
      <Link className="button-primary mt-7" href="/"><ArrowLeft size={14} /> Back to MYTRAS</Link>
    </section>
  );
}
