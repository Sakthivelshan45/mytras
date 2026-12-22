import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ConsultationForm } from "@/components/contact-consultation-form";
import { studio } from "@/data/studio";

export const metadata: Metadata = {
  title: "Contact & Visit the Studio",
  description:
    "Visit MYTRAS Design Studio in Saravanampatti, Coimbatore. Find studio hours, directions, and book a one-to-one consultation with designer Sudha.",
};

const phoneNumber = `+${studio.whatsapp.replace("https://wa.me/", "")}`;
const readablePhoneNumber = `${phoneNumber.slice(0, 3)} ${phoneNumber.slice(3, 8)} ${phoneNumber.slice(8)}`;
const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(studio.address)}&z=15&output=embed`;

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: studio.name,
  description:
    "Women's custom tailoring and blouse stitching studio in Saravanampatti, Coimbatore.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "First Floor, ARR Complex, 88/7, Thudiyalur Road, Next to KCT",
    addressLocality: "Saravanampatti, Coimbatore",
    addressRegion: "Tamil Nadu",
    postalCode: "641035",
    addressCountry: "IN",
  },
  telephone: phoneNumber,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "20:30",
    },
  ],
  paymentAccepted: studio.payments.join(", "),
  sameAs: [studio.instagram, studio.justdial, studio.youtube],
  hasMap: studio.map,
};

const studioDetails = [
  {
    label: "Address",
    content: (
      <a href={studio.map} rel="noreferrer" target="_blank">
        {studio.address}
      </a>
    ),
  },
  {
    label: "Phone / WhatsApp",
    content: (
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <a href={`tel:${phoneNumber}`}>{readablePhoneNumber}</a>
        <a
          className="contact-link"
          href={studio.whatsapp}
          rel="noreferrer"
          target="_blank"
        >
          Message on WhatsApp <ArrowUpRight aria-hidden="true" size={14} />
        </a>
      </div>
    ),
  },
  { label: "Email", content: <span>Email address not provided</span> },
  {
    label: "Hours",
    content: (
      <>
        <span>Monday to Saturday, 10:00 AM to 8:30 PM. Sunday closed.</span>
        <span className="contact-detail-note">
          Hours differ across listings; please message before travelling.
        </span>
      </>
    ),
  },
  { label: "Payment", content: <span>Cash and UPI</span> },
  {
    label: "Parking",
    content: <span>Free parking at the studio; paid parking nearby.</span>,
  },
  {
    label: "Social",
    content: (
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <a href={studio.instagram} rel="noreferrer" target="_blank">
          Instagram <ArrowUpRight aria-hidden="true" size={13} />
        </a>
        <a href={studio.justdial} rel="noreferrer" target="_blank">
          Justdial <ArrowUpRight aria-hidden="true" size={13} />
        </a>
        <a href={studio.youtube} rel="noreferrer" target="_blank">
          YouTube <ArrowUpRight aria-hidden="true" size={13} />
        </a>
      </div>
    ),
  },
];

const assurances = [
  "Stitched to your measurements",
  "One-to-one with our designer",
  "Alterations support",
  "Rated 5.0 from 65+ reviews",
];

export default function ContactPage() {
  return (
    <div className="contact-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c"),
        }}
      />

      <section aria-labelledby="contact-title" className="contact-hero">
        <div className="section-wrap contact-hero-inner">
          <p className="contact-eyebrow">MYTRAS Design Studio · Coimbatore</p>
          <h1 className="font-editorial" id="contact-title">
            Visit the studio
          </h1>
          <p className="contact-hero-copy">
            One-to-one consultations with designer Sudha.
          </p>
          <div aria-hidden="true" className="contact-stitch">
            <svg fill="none" viewBox="0 0 116 18">
              <path
                d="M1 9h70c9 0 10-6 19-6h10m0 0-5-2m5 2-4 4"
                stroke="currentColor"
                strokeDasharray="2 4"
                strokeLinecap="round"
                strokeWidth="1"
              />
              <path
                d="m100 3 12 6-12 6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1"
              />
            </svg>
          </div>
        </div>
      </section>

      <section
        aria-label="Studio details"
        className="section-wrap contact-details-section contact-fade-in"
      >
        <dl className="contact-details-grid">
          {studioDetails.map(({ label, content }) => (
            <div className="contact-detail" key={label}>
              <dt>{label}</dt>
              <dd>{content}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-labelledby="consultation-title"
        className="contact-booking-section"
      >
        <div className="section-wrap contact-booking-grid">
          <figure className="contact-photo contact-fade-in">
            <div className="contact-photo-frame">
              <Image
                alt="Close-up of fabric being sewn at a sewing machine"
                className="object-cover"
                fill
                sizes="(max-width: 1023px) 90vw, 42vw"
                src="/video/stitch-poster.jpg"
              />
              <span className="contact-photo-placeholder">
                Studio portrait pending · /images/shop.jpg
              </span>
            </div>
            <figcaption>
              <span>A stitch in progress</span>
              <span>MYTRAS · Saravanampatti</span>
            </figcaption>
          </figure>

          <div className="contact-form-wrap contact-fade-in">
            <p className="contact-eyebrow contact-eyebrow-light">
              Start with a conversation
            </p>
            <h2 className="font-editorial" id="consultation-title">
              Book a consultation
            </h2>
            <p className="contact-form-intro">
              Tell Sudha a little about what you have in mind. Your details will
              open in WhatsApp for you to review and send.
            </p>
            <ConsultationForm />
          </div>
        </div>
      </section>

      <section aria-label="Our studio promises" className="contact-assurances">
        <div className="section-wrap contact-assurances-grid">
          {assurances.map((assurance) => (
            <p key={assurance}>{assurance}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="map-title" className="contact-map-section">
        <div className="section-wrap">
          <div className="contact-map-heading">
            <div>
              <p className="contact-eyebrow contact-eyebrow-light">
                Saravanampatti · Coimbatore
              </p>
              <h2 className="font-editorial" id="map-title">
                Find your way here
              </h2>
            </div>
          </div>
          <div className="contact-map">
            <iframe
              aria-label="Map showing MYTRAS Design Studio in Saravanampatti, Coimbatore"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={mapEmbed}
              title="MYTRAS Design Studio location map"
            />
            <div className="contact-map-panel">
              <MapPin aria-hidden="true" size={18} />
              <div>
                <p>{studio.address}</p>
                <a href={studio.map} rel="noreferrer" target="_blank">
                  Get directions <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
