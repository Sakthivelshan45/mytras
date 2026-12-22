import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/page-heading";
import { studio } from "@/data/studio";

const policies = {
  shipping: {
    title: "Delivery & payments",
    description: "What to confirm with the studio when you discuss an order.",
    sections: [
      ["Delivery", "Delivery is available. The destination, method, and timing are agreed directly with the studio for each order."],
      ["Timing", "Stitching and fitting timelines depend on the garment and current workload. Confirm the expected date with Sudha before placing an order."],
      ["Payment", `The studio accepts ${studio.payments.join(" and ")}.`],
    ],
  },
  returns: {
    title: "Fittings & alterations",
    description: "Discuss fit and adjustment requirements with the studio.",
    sections: [
      ["Before stitching", "Review the design, measurements, fit requirements, price, and timing with the studio before work begins."],
      ["Fittings", "Fittings and measurements are arranged at the Saravanampatti studio. Bring the garment or fabric so the team can assess it in person."],
      ["Alterations", "Alteration options and timing depend on the garment. The studio will assess the work and discuss it with you before proceeding."],
    ],
  },
  privacy: {
    title: "Privacy",
    description: "How this demo website handles information.",
    sections: [
      ["Website forms", "The forms on this site are a front-end demo only. They do not send or store your name, contact details, measurements, or message."],
      ["Contacting the studio", "If you choose to message the studio on Instagram or use a third-party listing, those services handle your information under their own privacy policies."],
      ["Questions", "For privacy questions about this website, please use the MYTRAS Design Studio Instagram link in the footer."],
    ],
  },
  terms: {
    title: "Studio information",
    description: "Website details are a starting point for a conversation with MYTRAS.",
    sections: [
      ["Services", "The website describes the studio’s tailoring services. The final design, materials, fit, price, and availability are discussed directly with Sudha."],
      ["Hours and listings", "Google and Justdial currently show slightly different closing times. The studio is closed Sundays; please message ahead to confirm hours before travelling."],
      ["Payments", `The studio accepts ${studio.payments.join(" and ")}. Confirm the price and payment details with the studio before placing an order.`],
    ],
  },
} as const;

type PolicySlug = keyof typeof policies;
type PolicyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PolicyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const policy = policies[slug as PolicySlug];
  return policy ? { title: policy.title, description: policy.description } : { title: "Studio information" };
}

export default async function PolicyPage({ params }: PolicyPageProps) {
  const { slug } = await params;
  if (!(slug in policies)) notFound();
  const policy = policies[slug as PolicySlug];

  return (
    <>
      <PageHeading eyebrow="Useful details" title={policy.title} description={policy.description} />
      <article className="section-wrap max-w-4xl py-10 sm:py-14">
        <div className="grid gap-8">
          {policy.sections.map(([heading, text]) => (
            <section className="border-t border-[#D3CCBD] pt-5" key={heading}>
              <h2 className="font-editorial text-3xl">{heading}</h2>
              <p className="mt-3 text-sm leading-7 text-[#6A6B60]">{text}</p>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
