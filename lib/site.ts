export const site = {
  name: "Trip Trail Adventures",
  shortName: "Trip Trail",
  legalName: "Trip Trail Adventures",
  tagline: "Tanzania Safaris & Kilimanjaro Treks",
  description:
    "Tailor-made Tanzania safaris, Kilimanjaro treks and Zanzibar escapes from Arusha. Northern and Southern Circuit itineraries led by expert local guides.",
  url: "https://www.triptrailadventure.com",
  phone: "+255 765 603 466",
  phoneHref: "tel:+255765603466",
  phoneE164: "+255765603466",
  whatsapp: "255765603466",
  email: "info@triptrailadventure.com",
  base: "Arusha, Tanzania",
  address: {
    locality: "Arusha",
    region: "Arusha",
    country: "TZ",
  },
  geo: { latitude: -3.3869, longitude: 36.683 },
} as const;

/**
 * Social profiles. The accounts don't exist yet, so `url` is null and the
 * icons render unlinked. Drop the profile URL in here when it's live and the
 * icon becomes a link everywhere (and is added to the JSON-LD sameAs).
 */
export const socials: ReadonlyArray<{
  name: "Instagram" | "Facebook" | "TikTok" | "YouTube";
  url: string | null;
}> = [
  { name: "Instagram", url: null },
  { name: "Facebook", url: null },
  { name: "TikTok", url: null },
  { name: "YouTube", url: null },
];

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Destinations", href: "/destinations" },
  { label: "Packages", href: "/packages" },
  { label: "Kilimanjaro", href: "/kilimanjaro" },
  { label: "Contact", href: "/contact" },
] as const;

export const partners = [
  { name: "TripAdvisor", src: "/logos/partners/tripadvisor.png" },
  { name: "SafariBookings", src: "/logos/partners/safaribookings.png" },
  { name: "GetYourGuide", src: "/logos/partners/getyourguide.webp" },
  { name: "Trustpilot", src: "/logos/partners/trustpilot.svg" },
  { name: "Google Reviews", src: "/logos/partners/google-reviews.png" },
  { name: "TANAPA", src: "/logos/partners/tanapa.jpg" },
  { name: "Tanzania Tourist Board", src: "/logos/partners/ttb.png" },
] as const;

export const paymentMethods = [
  { name: "Visa", src: "/logos/payments/visa.png" },
  { name: "Mastercard", src: "/logos/payments/mastercard.svg" },
  { name: "Discover", src: "/logos/payments/discover.png" },
  { name: "Pesapal", src: "/logos/payments/pesapal.png" },
  { name: "M-Pesa", src: "/logos/payments/mpesa.png" },
  { name: "Airtel Money", src: "/logos/payments/airtel-money.png" },
  { name: "Mixx by Yas", src: "/logos/payments/mixx-tigopesa.png" },
] as const;

/** Trims copy to a search-friendly meta description (about 160 characters),
    cutting at the last full sentence that fits, else at a word boundary. */
export function metaDescription(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const sentence = cut.lastIndexOf(". ");
  if (sentence > 80) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}
