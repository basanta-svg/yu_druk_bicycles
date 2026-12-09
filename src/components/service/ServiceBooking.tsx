"use client";

import { useState } from "react";
import { servicePackages } from "@/data/service";
import { LOCATIONS, whatsappLink } from "@/data/site";
import { formatPrice } from "@/lib/format";
import { ChatIcon } from "@/components/icons";
import FormSelect from "@/components/FormSelect";

type Errors = Partial<Record<"name" | "phone" | "bike", string>>;

// Service booking form — sends the booking to the shop on WhatsApp (no server needed)
export default function ServiceBooking() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const v = (k: string) => String(data.get(k) ?? "").trim();
    const form = { service: v("service"), centre: v("centre"), date: v("date"), name: v("name"), phone: v("phone"), bike: v("bike"), notes: v("notes") };

    const next: Errors = {};
    if (!form.name) next.name = "Please enter your name.";
    if (form.phone.replace(/\D/g, "").length < 8) next.phone = "Please enter a phone number we can reach you on.";
    if (!form.bike) next.bike = "Please tell us which bike (make / type).";
    setErrors(next);
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    const message = [
      "Hi YuDruk Bicycles, I'd like to book a service.",
      "",
      `- *Service:* ${form.service}`,
      `- *Service centre:* ${form.centre}`,
      ...(form.date ? [`- *Preferred date:* ${form.date}`] : []),
      `- *Bike:* ${form.bike}`,
      `- *Name:* ${form.name}`,
      `- *Phone:* ${form.phone}`,
      ...(form.notes ? ["", `*Notes:* ${form.notes}`] : []),
      "",
      "Please confirm a time. Thank you.",
    ].join("\n");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const field = "mt-2 w-full rounded-[17px] border bg-white px-5 py-3.5 font-sans text-[14px] focus:border-accent focus:outline-none";
  const ok = "border-neutral-300";
  const bad = "border-red-500";
  const label = "uppercase text-[10px] font-semibold";
  const err = (k: keyof Errors) =>
    errors[k] && (
      <p id={`book-${k}-error`} className="mt-1.5 text-[14px] text-red-600">
        {errors[k]}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="border border-neutral-200 bg-card p-7 md:p-10">
      <h3 className="t-h4">Book a service</h3>
      <p className="mt-3 font-sans text-[14px] text-muted">Your booking opens in WhatsApp, ready to send. We&apos;ll reply to confirm a time.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <FormSelect
          name="service"
          label="Service"
          defaultValue={servicePackages.find((p) => p.popular)?.name}
          options={[
            ...servicePackages.map((p) => ({ value: p.name, label: p.name, hint: `from ${formatPrice(p.price)}` })),
            { value: "Repair / not sure", label: "Repair / not sure" },
          ]}
        />
        <FormSelect name="centre" label="Service centre" options={LOCATIONS.map((l) => ({ value: l.name, label: l.name }))} />
        <label className="block">
          <span className={label}>Name *</span>
          <input name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "book-name-error" : undefined} className={`${field} ${errors.name ? bad : ok}`} />
          {err("name")}
        </label>
        <label className="block">
          <span className={label}>Phone *</span>
          <input name="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "book-phone-error" : undefined} className={`${field} ${errors.phone ? bad : ok}`} />
          {err("phone")}
        </label>
        <label className="block">
          <span className={label}>Your bike *</span>
          <input name="bike" placeholder="e.g. Hardtail MTB, e-bike…" aria-invalid={!!errors.bike} aria-describedby={errors.bike ? "book-bike-error" : undefined} className={`${field} ${errors.bike ? bad : ok}`} />
          {err("bike")}
        </label>
        <label className="block">
          <span className={label}>Preferred date</span>
          <input name="date" type="date" className={`${field} ${ok}`} />
        </label>
        <label className="block sm:col-span-2">
          <span className={label}>What needs doing?</span>
          <textarea name="notes" rows={4} placeholder="Noises, problems, anything we should know…" className={`${field} ${ok} resize-y`} />
        </label>
      </div>

      <button type="submit" className="btn btn-primary mt-8 w-full sm:w-auto">
        <ChatIcon size={16} /> Book on WhatsApp
      </button>
      {sent && (
        <p role="status" className="uppercase mt-4 text-[11px] font-medium text-accent">
          WhatsApp opened in a new tab — press send there to request your booking.
        </p>
      )}
    </form>
  );
}
