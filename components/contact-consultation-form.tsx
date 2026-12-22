"use client";

import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";
import { studio } from "@/data/studio";

const services = [
  "Designer saree blouse",
  "Bridal and festive wear",
  "Lehenga or gown",
  "Salwar and chudidar",
  "Kids' occasion wear",
  "Alterations",
  "Other",
];

function getLocalDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function ConsultationForm() {
  const [minimumDate, setMinimumDate] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    setMinimumDate(getLocalDate());
  }, []);

  function handleDateChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.currentTarget.value;
    if (value && new Date(`${value}T00:00:00`).getDay() === 0) {
      event.currentTarget.value = "";
      setStatus("The studio is closed on Sundays. Please choose another date.");
      return;
    }

    setStatus(null);
  }

  function submitConsultation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const phoneField = form.elements.namedItem("phone");
    const dateField = form.elements.namedItem("date");

    if (!(phoneField instanceof HTMLInputElement) || !(dateField instanceof HTMLInputElement)) {
      setStatus("We couldn’t read the form details. Please refresh and try again.");
      return;
    }

    const rawPhoneNumber = phoneField.value.trim();
    const enteredDigits = rawPhoneNumber.replace(/\D/g, "");
    const nationalNumber =
      enteredDigits.length === 12 && enteredDigits.startsWith("91")
        ? enteredDigits.slice(2)
        : enteredDigits;

    if (!/^(?:\+?91 ?)?[6-9]\d{4} ?\d{5}$/.test(rawPhoneNumber)) {
      phoneField.setCustomValidity("Enter a valid 10-digit Indian mobile number.");
      phoneField.reportValidity();
      setStatus("Please enter a valid Indian mobile number.");
      return;
    }

    phoneField.setCustomValidity("");

    if (dateField.value && new Date(`${dateField.value}T00:00:00`).getDay() === 0) {
      dateField.value = "";
      setStatus("The studio is closed on Sundays. Please choose another date.");
      return;
    }

    if (!form.reportValidity()) {
      setStatus("Please complete the required fields before continuing.");
      return;
    }

    const values = new FormData(form);
    const message = [
      "Hello MYTRAS, I’d like to book a consultation.",
      `Name: ${values.get("name")}`,
      `Phone: +91 ${nationalNumber}`,
      `Service: ${values.get("service")}`,
      `Preferred date: ${values.get("date")}`,
      values.get("message") ? `Message: ${values.get("message")}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `${studio.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setStatus("Your message is ready in WhatsApp. Review it there and tap Send.");
  }

  return (
    <form className="contact-form" onSubmit={submitConsultation}>
      <div className="contact-form-grid">
        <label className="contact-label" htmlFor="consultation-name">
          Name <span aria-hidden="true">*</span>
          <input
            autoComplete="name"
            className="contact-field"
            id="consultation-name"
            name="name"
            required
          />
        </label>
        <label className="contact-label" htmlFor="consultation-phone">
          Phone <span aria-hidden="true">*</span>
          <input
            autoComplete="tel"
            className="contact-field"
            id="consultation-phone"
            inputMode="tel"
            name="phone"
            pattern="[+]?(91 ?)?[6-9][0-9]{4} ?[0-9]{5}"
            placeholder="+91 98765 43210"
            required
            title="Enter a valid 10-digit Indian mobile number, with or without +91."
            type="tel"
            onChange={(event) => {
              event.currentTarget.setCustomValidity("");
              setStatus(null);
            }}
          />
        </label>
        <label className="contact-label" htmlFor="consultation-service">
          Service <span aria-hidden="true">*</span>
          <select
            className="contact-field contact-select"
            defaultValue=""
            id="consultation-service"
            name="service"
            required
          >
            <option disabled value="">
              Choose a service
            </option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </label>
        <label className="contact-label" htmlFor="consultation-date">
          Preferred date <span aria-hidden="true">*</span>
          <input
            className="contact-field"
            id="consultation-date"
            min={minimumDate}
            name="date"
            onChange={handleDateChange}
            required
            type="date"
          />
        </label>
        <label className="contact-label contact-message-label" htmlFor="consultation-message">
          Message <span className="contact-optional">(optional)</span>
          <textarea
            className="contact-field contact-textarea"
            id="consultation-message"
            name="message"
            placeholder="A little about the garment, occasion, or fit you have in mind"
            rows={3}
          />
        </label>
      </div>
      <button className="contact-submit" type="submit">
        Send on WhatsApp
      </button>
      <p aria-live="polite" className="contact-form-status" role="status">
        {status}
      </p>
    </form>
  );
}
