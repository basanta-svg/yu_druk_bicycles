"use client";

import { useState } from "react";
import { CONTACT, contactEmail, mailtoLink } from "@/data/site";
import { ArrowRightIcon } from "@/components/icons";
import FormSelect from "@/components/FormSelect";

const subjects = ["General enquiry", "Bike purchase", "Service & repairs", "Order question", "Other"];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

// Contact form — on submit it opens the visitor's email app, addressed to the shop with everything filled in
// (no email server needed; swap for a server route later to send in the background)
export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (k: string) => String(data.get(k) ?? "").trim();
    const form = { name: value("name"), email: value("email"), phone: value("phone"), subject: value("subject"), message: value("message") };

    // Validate
    const next: Errors = {};
    if (!form.name) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please enter a valid email address.";
    if (form.message.length < 10) next.message = "Please write a message (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    const { subject, body } = contactEmail(form);
    window.location.href = mailtoLink(subject, body);
    setSent(true);
  };

  const field =
    "mt-2 w-full rounded-[17px] border bg-white px-5 py-3.5 font-sans text-[14px] transition-colors duration-300 focus:border-accent focus:outline-none";
  const border = (k: keyof Errors) => (errors[k] ? "border-red-500" : "border-neutral-300");
  const label = "uppercase text-[10px] font-semibold";
  const error = (k: keyof Errors) =>
    errors[k] && (
      <p id={`${k}-error`} className="mt-1.5 text-[14px] text-red-600">
        {errors[k]}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="border border-neutral-200 bg-card p-7 md:p-10">
      <h2 className="t-h4">Send us a message</h2>
      <p className="mt-3 font-sans text-[14px] text-muted">Fields marked * are required. Your message opens in your email app, addressed to {CONTACT.email} — just press send.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Name *</span>
          <input name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className={`${field} ${border("name")}`} />
          {error("name")}
        </label>
        <label className="block">
          <span className={label}>Email *</span>
          <input name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className={`${field} ${border("email")}`} />
          {error("email")}
        </label>
        <label className="block">
          <span className={label}>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" className={`${field} border-neutral-300`} />
        </label>
        <FormSelect name="subject" label="Subject" options={subjects.map((s) => ({ value: s, label: s }))} />

        <label className="block sm:col-span-2">
          <span className={label}>Message *</span>
          <textarea
            name="message"
            rows={6}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${field} ${border("message")} resize-y`}
          />
          {error("message")}
        </label>
      </div>

      <button type="submit" className="btn btn-primary mt-8 w-full sm:w-auto">
        Submit <ArrowRightIcon size={16} />
      </button>
      {sent && (
        <p role="status" className="uppercase mt-4 text-[11px] font-medium text-accent">
          Your email app should now be open — press send there to deliver your message. Nothing happened? Email us at{" "}
          <a href={`mailto:${CONTACT.email}`} className="normal-case underline">
            {CONTACT.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
