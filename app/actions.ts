"use server";

import { site } from "@/lib/site";

export type BookingState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
  reference?: string;
};

// Trimmed and capped, so one oversized field can't bloat the enquiry email.
const MAX_FIELD = 2000;
const required = (v: FormDataEntryValue | null) =>
  typeof v === "string" ? v.trim().slice(0, MAX_FIELD) : "";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function submitBooking(
  _prev: BookingState,
  formData: FormData,
): Promise<BookingState> {
  // Honeypot: bots fill hidden fields, humans don't.
  if (required(formData.get("company"))) {
    return { status: "success", reference: "TT-000000" };
  }

  const data = {
    firstName: required(formData.get("firstName")),
    lastName: required(formData.get("lastName")),
    email: required(formData.get("email")),
    phone: required(formData.get("phone")),
    country: required(formData.get("country")),
    tourType: required(formData.get("tourType")),
    tour: required(formData.get("tour")),
    startDate: required(formData.get("startDate")),
    duration: required(formData.get("duration")),
    adults: required(formData.get("adults")),
    children: required(formData.get("children")),
    accommodation: required(formData.get("accommodation")),
    budgetLevel: required(formData.get("budgetLevel")),
    addOns: (formData.getAll("addOns").filter((v) => typeof v === "string") as string[])
      .slice(0, 12)
      .map((v) => v.slice(0, 80)),
    message: required(formData.get("message")),
  };

  const errors: Record<string, string> = {};
  if (!data.firstName) errors.firstName = "Please tell us your first name.";
  if (!data.lastName) errors.lastName = "Please tell us your last name.";
  if (!data.email) errors.email = "We need an email to reply to.";
  else if (!EMAIL_RE.test(data.email)) errors.email = "That email doesn't look right.";
  if (!data.phone) errors.phone = "A phone or WhatsApp number, please.";
  if (!data.tourType) errors.tourType = "Choose the kind of trip you want.";
  if (!data.adults) errors.adults = "How many adults are travelling?";

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors,
    };
  }

  const reference = `TT-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  const lines = [
    `New booking enquiry: ${reference}`,
    "",
    `Name:            ${data.firstName} ${data.lastName}`,
    `Email:           ${data.email}`,
    `Phone/WhatsApp:  ${data.phone}`,
    `Country:         ${data.country || "Not given"}`,
    "",
    `Tour type:       ${data.tourType}`,
    `Tour / route:    ${data.tour || "Not specified"}`,
    `Preferred start: ${data.startDate || "Flexible"}`,
    `Duration:        ${data.duration || "Not specified"}`,
    `Adults:          ${data.adults}`,
    `Children:        ${data.children || "0"}`,
    `Accommodation:   ${data.accommodation || "No preference"}`,
    `Budget level:    ${data.budgetLevel || "Not specified"}`,
    `Add-ons:         ${data.addOns.length ? data.addOns.join(", ") : "None"}`,
    "",
    "Message:",
    data.message || "None",
  ].join("\n");

  // Deliver by email when a provider key is configured; otherwise the enquiry
  // is logged server-side and the client still gets a reference plus the
  // WhatsApp / email fallbacks shown on the confirmation screen.
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.BOOKING_FROM_EMAIL ?? "bookings@triptrailadventure.com",
          to: [process.env.BOOKING_TO_EMAIL ?? site.email],
          reply_to: data.email,
          subject: `${reference} · ${data.tourType} enquiry from ${data.firstName} ${data.lastName}`,
          text: lines,
        }),
      });
      if (!res.ok) {
        console.error("[booking] email provider responded", res.status, await res.text());
      }
    } catch (err) {
      console.error("[booking] email delivery failed", err);
    }
  } else {
    console.info(`[booking] ${lines}`);
  }

  return {
    status: "success",
    reference,
    message: `Thank you, ${data.firstName}. Your enquiry is with our team.`,
  };
}
