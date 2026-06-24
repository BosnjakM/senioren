"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("loading");

    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          subject: data.get("subject"),
          message: data.get("message"),
        }),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "w-full rounded-[var(--radius)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 text-[0.95rem] text-[var(--color-text)] placeholder:text-[var(--color-text-soft)] transition-all duration-150 focus:border-[var(--color-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--color-primary)]/12";

  const labelCls =
    "mb-2 block text-[0.82rem] font-semibold text-[var(--color-primary-dark)]";

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>
            Name <span className="text-[var(--color-primary)]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Vor- und Nachname"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>
            Telefon <span className="text-[var(--color-primary)]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="044 ..."
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelCls}>
          E-Mail-Adresse <span className="text-[var(--color-primary)]">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="name@beispiel.ch"
          className={inputCls}
        />
      </div>

      <div>
        <label htmlFor="subject" className={labelCls}>
          Betreff
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder="Worum geht es?"
          className={inputCls}
        />
      </div>

      <div>
        <label htmlFor="message" className={labelCls}>
          Nachricht
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Erzählen Sie uns kurz, wobei wir Sie unterstützen können."
          className={`${inputCls} resize-y`}
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-[12px] border border-[var(--color-primary)] bg-[var(--color-primary)] px-7 py-3 text-[0.95rem] font-semibold text-white transition-colors duration-200 hover:bg-[var(--color-primary-hover)] hover:border-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        <Send className="h-4 w-4" strokeWidth={2} />
        {status === "loading" ? "Wird gesendet …" : "Nachricht senden"}
      </button>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-[var(--radius)] border border-[var(--color-primary)]/30 bg-[var(--color-primary-light)] p-4 text-[0.92rem] text-[var(--color-primary-dark)]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--color-primary)]" strokeWidth={2} />
          <p>
            Vielen Dank für Ihre Nachricht. Wir melden uns so bald wie möglich bei Ihnen.
          </p>
        </div>
      )}
      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-[var(--radius)] border border-red-200 bg-red-50 p-4 text-[0.92rem] text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" strokeWidth={2} />
          <p>
            Die Nachricht konnte nicht gesendet werden. Bitte rufen Sie uns unter{" "}
            <a href="tel:+41448304333" className="font-semibold underline">
              044 830 43 33
            </a>{" "}
            an oder schreiben Sie an info@senioren-unterhaltsreinigung.ch.
          </p>
        </div>
      )}
    </form>
  );
}
