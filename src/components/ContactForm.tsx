"use client";

import { useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { SITE } from "@/data/site";

export function ContactForm() {
  const [state, handleSubmit, reset] = useForm(SITE.formspreeKey);

  useEffect(() => {
    if (!state.succeeded) return;
    const t = setTimeout(reset, 5000);
    return () => clearTimeout(t);
  }, [state.succeeded, reset]);

  if (state.succeeded) {
    return (
      <div className="contact-success" role="status">
        Thanks! Your message has been sent. I&apos;ll get back to you soon.
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="field">
        <span>Email</span>
        <input type="email" name="email" required placeholder="you@example.com" autoComplete="email" />
        <ValidationError prefix="Email" field="email" errors={state.errors} className="field-error" />
      </label>
      <label className="field">
        <span>Message</span>
        <textarea name="message" required rows={4} placeholder="Tell me about your project…" />
        <ValidationError prefix="Message" field="message" errors={state.errors} className="field-error" />
      </label>
      <button type="submit" className="btn btn-blue" disabled={state.submitting}>
        {state.submitting ? "Sending…" : "Send message →"}
      </button>
    </form>
  );
}
