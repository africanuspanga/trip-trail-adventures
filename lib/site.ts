export const site = {
  name: "Green Mile Safari",
  shortName: "Green Mile",
  tagline: "Tanzania Safaris & Kilimanjaro Treks",
  description:
    "Tailor-made Northern and Southern Circuit safaris and Kilimanjaro treks across Tanzania, led by expert local guides.",
  url: "https://greenmile.net",
  phone: "+255 788 005 002",
  phoneHref: "tel:+255788005002",
  whatsapp: "255788005002",
  email: "greenmilesafari.tz@gmail.com",
  base: "Arusha & Dar es Salaam, Tanzania",
  instagram: "officialgreenmile",
  instagramUrl: "https://www.instagram.com/officialgreenmile/",
} as const;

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
  { name: "UnionPay", src: "/logos/payments/unionpay.png" },
  { name: "PayPal", src: "/logos/payments/paypal.webp" },
  { name: "Pesapal", src: "/logos/payments/pesapal.png" },
  { name: "M-Pesa", src: "/logos/payments/mpesa.png" },
  { name: "Airtel Money", src: "/logos/payments/airtel-money.png" },
  { name: "Mixx by Yas", src: "/logos/payments/mixx-tigopesa.png" },
] as const;
