import Link from "next/link";

export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="border-b border-[#D3CCBD] bg-[#E7E2D7] py-12 sm:py-16">
      <div className="section-wrap">
        <nav aria-label="Breadcrumb" className="mb-6 text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-[#6A6B60]">
          <Link className="hover:text-[#B14D34]" href="/">Home</Link>
          <span aria-hidden="true" className="mx-2 text-[#B14D34]">/</span>
          <span>{title}</span>
        </nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="font-editorial mt-2 text-5xl leading-tight sm:text-7xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#6A6B60] sm:text-base">{description}</p>
      </div>
    </div>
  );
}
