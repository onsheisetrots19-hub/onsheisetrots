"use client";

import type { FormEvent } from "react";

export function ContactForm({ email }: { email: string }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const replyTo = String(form.get("email") || "");
    const message = String(form.get("message") || "");
    const subject = encodeURIComponent("Bericht via website van " + name);
    const body = encodeURIComponent(
      "Naam: " + name + "\nE-mailadres: " + replyTo + "\n\nBericht:\n" + message
    );
    window.location.href =
      "mailto:" + email + "?subject=" + subject + "&body=" + body;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>Je naam<input name="name" autoComplete="name" required /></label>
      <label>Je e-mailadres<input name="email" type="email" autoComplete="email" required /></label>
      <label>Waar kunnen we je mee helpen?<textarea name="message" rows={5} required /></label>
      <button className="button button--orange" type="submit">Open e-mail om te versturen <span>↗</span></button>
      <p>Je e-mailprogramma opent met je bericht. De website bewaart je gegevens niet.</p>
    </form>
  );
}




