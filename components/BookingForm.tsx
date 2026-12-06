"use client";

import { FormEvent, useState } from "react";
import { services, site } from "@/lib/site";

type Errors = Partial<Record<"name" | "phone" | "service", string>>;

export default function BookingForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const name = get("name");
    const phone = get("phone");
    const service = get("service");
    const car = get("car");
    const date = get("date");
    const notes = get("notes");

    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (phone.replace(/\D/g, "").length < 9) next.phone = "Enter a valid phone number.";
    if (!service) next.service = "Please choose a service.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const lines = [
      `Hello ${site.name}, I would like to book a service.`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      car && `Car: ${car}`,
      date && `Preferred date: ${date}`,
      notes && `Notes: ${notes}`,
    ].filter(Boolean);

    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Your name *</label>
        <input id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="phone">Phone number *</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="07XX XXX XXX" aria-invalid={!!errors.phone} />
        {errors.phone && <p className="error">{errors.phone}</p>}
      </div>

      <div className="field">
        <label htmlFor="service">Service *</label>
        <select id="service" name="service" defaultValue="" aria-invalid={!!errors.service}>
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((s) => (
            <option key={s.id} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
        {errors.service && <p className="error">{errors.service}</p>}
      </div>

      <div className="field">
        <label htmlFor="car">Car make, model and year</label>
        <input id="car" name="car" placeholder="e.g. Toyota Axio 2014" />
      </div>

      <div className="field">
        <label htmlFor="date">Preferred date</label>
        <input id="date" name="date" type="date" />
      </div>

      <div className="field">
        <label htmlFor="notes">Anything we should know?</label>
        <textarea id="notes" name="notes" rows={3} placeholder="Describe the problem or what you need" />
      </div>

      <button className="btn btn-primary" type="submit">
        Send booking on WhatsApp
      </button>
      {sent && (
        <p className="success" role="status">
          WhatsApp should have opened with your details. Press send there to finish booking.
        </p>
      )}
    </form>
  );
}
