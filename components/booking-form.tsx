"use client";

import { useActionState, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  AlertCircle,
  Check,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { submitBooking, type BookingState } from "@/app/actions";
import { site, whatsappLink } from "@/lib/site";
import { packages } from "@/lib/packages";
import { routes } from "@/lib/kilimanjaro";

const initialState: BookingState = { status: "idle" };

const TOUR_TYPES = [
  "Northern Circuit Safari",
  "Southern Circuit Safari",
  "Kilimanjaro Trek",
  "Zanzibar / Beach",
  "Safari + Kilimanjaro",
  "Custom / Not sure yet",
] as const;

const ADD_ONS = [
  "Zanzibar beach extension",
  "Hot-air balloon safari",
  "Maasai cultural visit",
  "Walking safari",
  "Boat safari",
  "Airport transfers",
  "Day room / extra hotel nights",
  "Photography-focused itinerary",
] as const;

export function BookingForm({ compact = false }: { compact?: boolean }) {
  const params = useSearchParams();
  const [state, formAction, pending] = useActionState(submitBooking, initialState);

  const preTour = params.get("tour") ?? "";
  const preType = params.get("type") ?? "";

  const [tourType, setTourType] = useState(
    TOUR_TYPES.includes(preType as (typeof TOUR_TYPES)[number]) ? preType : "",
  );

  const tourOptions = useMemo(() => {
    const safaris = packages.map((p) => ({
      group: p.circuit,
      value: `${p.title} (${p.subtitle})`,
    }));
    const treks = routes.map((r) => ({
      group: "Kilimanjaro Routes",
      value: `${r.name} (${r.length})`,
    }));
    const all = [...safaris, ...treks];
    const groups = Array.from(new Set(all.map((o) => o.group)));
    return groups.map((g) => ({
      group: g,
      options: all.filter((o) => o.group === g).map((o) => o.value),
    }));
  }, []);

  if (state.status === "success") {
    return <SuccessPanel state={state} />;
  }

  return (
    <form action={formAction} className="space-y-8">
      {state.status === "error" && state.message && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          {state.message}
        </div>
      )}

      {/* ── Who you are ─────────────────────────────────────────────── */}
      <Fieldset step="01" title="Who's travelling">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="First name" name="firstName" required error={state.errors?.firstName}>
            <input {...inputProps} id="firstName" name="firstName" autoComplete="given-name" />
          </Field>
          <Field label="Last name" name="lastName" required error={state.errors?.lastName}>
            <input {...inputProps} id="lastName" name="lastName" autoComplete="family-name" />
          </Field>
          <Field label="Email address" name="email" required error={state.errors?.email}>
            <input {...inputProps} id="email" type="email" name="email" autoComplete="email" inputMode="email" />
          </Field>
          <Field
            label="Phone / WhatsApp"
            name="phone"
            required
            hint="Include your country code"
            error={state.errors?.phone}
          >
            <input {...inputProps} id="phone" type="tel" name="phone" autoComplete="tel" inputMode="tel" />
          </Field>
          <Field label="Country of residence" name="country" className="sm:col-span-2">
            <input {...inputProps} id="country" name="country" autoComplete="country-name" />
          </Field>
        </div>
      </Fieldset>

      {/* ── The trip ────────────────────────────────────────────────── */}
      <Fieldset step="02" title="The trip you have in mind">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="What kind of trip?"
            name="tourType"
            required
            group
            className="sm:col-span-2"
            error={state.errors?.tourType}
          >
            <div className="flex flex-wrap gap-2">
              {TOUR_TYPES.map((t) => (
                <label key={t} className="cursor-pointer">
                  <input
                    type="radio"
                    name="tourType"
                    value={t}
                    checked={tourType === t}
                    onChange={() => setTourType(t)}
                    className="peer sr-only"
                  />
                  <span className="inline-block rounded-full border border-sand-300 bg-white px-4 py-2.5 text-sm font-semibold text-bark-700 transition-all peer-checked:border-olive-700 peer-checked:bg-olive-700 peer-checked:text-sand-50 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-beige-brand hover:border-beige-brand/60">
                    {t}
                  </span>
                </label>
              ))}
            </div>
          </Field>

          <Field
            label="Specific tour or route"
            name="tour"
            hint="Leave blank if you'd like us to suggest one"
            className="sm:col-span-2"
          >
            <select {...inputProps} id="tour" name="tour" defaultValue={preTour}>
              <option value="">No preference, please advise</option>
              {tourOptions.map((g) => (
                <optgroup key={g.group} label={g.group}>
                  {g.options.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>

          <Field label="Preferred start date" name="startDate">
            <input {...inputProps} id="startDate" type="date" name="startDate" />
          </Field>
          <Field label="Trip length" name="duration">
            <select {...inputProps} id="duration" name="duration" defaultValue="">
              <option value="">Select…</option>
              <option>2–3 days</option>
              <option>4–5 days</option>
              <option>6–8 days</option>
              <option>9–12 days</option>
              <option>13+ days</option>
              <option>Flexible</option>
            </select>
          </Field>

          <Field label="Adults" name="adults" required error={state.errors?.adults}>
            <input {...inputProps} id="adults" type="number" name="adults" min={1} max={40} defaultValue={2} />
          </Field>
          <Field label="Children (under 16)" name="children">
            <input {...inputProps} id="children" type="number" name="children" min={0} max={20} defaultValue={0} />
          </Field>
        </div>
      </Fieldset>

      {/* ── Preferences ─────────────────────────────────────────────── */}
      <Fieldset step="03" title="Preferences">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Accommodation style" name="accommodation">
            <select {...inputProps} id="accommodation" name="accommodation" defaultValue="">
              <option value="">No strong preference</option>
              <option>Tented camps</option>
              <option>Lodges</option>
              <option>Mix of camps and lodges</option>
              <option>Premium / luxury</option>
              <option>Budget-conscious</option>
            </select>
          </Field>
          <Field label="Comfort level" name="budgetLevel">
            <select {...inputProps} id="budgetLevel" name="budgetLevel" defaultValue="">
              <option value="">Please advise</option>
              <option>Value</option>
              <option>Mid-range</option>
              <option>Premium</option>
              <option>Luxury</option>
            </select>
          </Field>

          <Field label="Add anything you'd like included" name="addOns" group className="sm:col-span-2">
            <div className="flex flex-wrap gap-2">
              {ADD_ONS.map((a) => (
                <label key={a} className="cursor-pointer">
                  <input type="checkbox" name="addOns" value={a} className="peer sr-only" />
                  <span className="inline-block rounded-full border border-sand-300 bg-white px-4 py-2.5 text-sm font-medium text-bark-700 transition-all peer-checked:border-olive-700 peer-checked:bg-olive-800 peer-checked:text-sand-50 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-beige-brand hover:border-olive-700/50">
                    {a}
                  </span>
                </label>
              ))}
            </div>
          </Field>

          <Field
            label="Anything else we should know?"
            name="message"
            hint="Dietary needs, mobility, celebrations, wildlife you're hoping to see…"
            className="sm:col-span-2"
          >
            <textarea
              {...inputProps}
              id="message"
              name="message"
              rows={compact ? 3 : 5}
              className={`${inputProps.className} resize-y`}
            />
          </Field>
        </div>
      </Fieldset>

      {/* Honeypot */}
      <div aria-hidden className="hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-4 border-t border-sand-300 pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-sm leading-relaxed text-bark-600">
          We reply to every enquiry within 24 hours with a tailored itinerary.
          No obligation, and nothing is charged at this stage. See how we use your
          details in our{" "}
          <Link href="/privacy" className="font-semibold text-olive-800 underline underline-offset-4">
            privacy policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-olive-700 px-8 py-4 text-[15px] font-bold text-sand-50 shadow-lg shadow-olive-900/20 transition-all hover:-translate-y-0.5 hover:bg-olive-800 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send my enquiry
              <Send className="size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

/* ── Success state ─────────────────────────────────────────────────────── */
function SuccessPanel({ state }: { state: BookingState }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-[28px] border border-olive-700/20 bg-olive-950 p-8 text-center md:p-14"
    >
      <span className="mx-auto grid size-16 place-items-center rounded-full bg-beige-brand">
        <Check className="size-8 text-olive-950" strokeWidth={3} />
      </span>
      <h3 className="mt-7 text-3xl text-sand-50 md:text-4xl">Enquiry received</h3>
      <p className="mx-auto mt-4 max-w-lg text-[17px] leading-relaxed text-sand-100/75">
        {state.message} One of our safari planners will be in touch within 24 hours
        with a tailored itinerary and everything you need to know.
      </p>
      {state.reference && (
        <p className="mt-5 inline-block rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-semibold text-beige-brand">
          Reference {state.reference}
        </p>
      )}

      <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
        <a
          href={whatsappLink(
            `Hello ${site.shortName}! I've just submitted a booking enquiry${
              state.reference ? ` (ref ${state.reference})` : ""
            }.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-[15px] font-bold text-white transition-transform hover:-translate-y-0.5"
        >
          <MessageCircle className="size-4" />
          Continue on WhatsApp
        </a>
        <a
          href={`mailto:${site.email}`}
          className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 px-7 py-3.5 text-[15px] font-bold text-sand-50 transition-colors hover:border-beige-brand hover:text-beige-brand"
        >
          <Mail className="size-4" />
          {site.email}
        </a>
      </div>

      <Link
        href="/"
        className="mt-8 inline-block text-sm font-semibold text-sand-100/60 underline underline-offset-4 transition-colors hover:text-beige-brand"
      >
        Back to home
      </Link>
    </motion.div>
  );
}

/* ── Form primitives ───────────────────────────────────────────────────── */
const inputProps = {
  className:
    "w-full rounded-xl border border-sand-300 bg-white px-4 py-3.5 text-[15px] text-olive-950 transition-colors placeholder:text-bark-400 focus:border-beige-brand focus:outline-none focus:ring-2 focus:ring-beige-brand/25",
} as const;

function Fieldset({
  step,
  title,
  children,
}: {
  step: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset>
      <legend className="mb-6 flex items-center gap-3">
        <span className="grid size-8 place-items-center rounded-full bg-olive-900 font-sans text-[11px] font-bold text-beige-brand">
          {step}
        </span>
        <span className="font-display text-xl text-olive-950">{title}</span>
      </legend>
      {children}
    </fieldset>
  );
}

function Field({
  label,
  name,
  hint,
  required,
  error,
  group,
  className = "",
  children,
}: {
  label: string;
  name: string;
  hint?: string;
  required?: boolean;
  error?: string;
  /** Set for radio/checkbox collections, which have no single control to label. */
  group?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const labelClass =
    "mb-2 block text-[13px] font-bold uppercase tracking-[0.08em] text-bark-600";
  const labelContent = (
    <>
      {label}
      {required && <span className="ml-1 text-beige-600">*</span>}
    </>
  );

  const body = (
    <>
      {group ? (
        <span className={labelClass} id={`${name}-label`}>
          {labelContent}
        </span>
      ) : (
        <label htmlFor={name} className={labelClass}>
          {labelContent}
        </label>
      )}
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-bark-500">{hint}</p>}
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-700">
          <AlertCircle className="size-3" />
          {error}
        </p>
      )}
    </>
  );

  return group ? (
    <div role="group" aria-labelledby={`${name}-label`} className={className}>
      {body}
    </div>
  ) : (
    <div className={className}>{body}</div>
  );
}
