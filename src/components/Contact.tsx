"use client";

import { useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { LuCheck, LuMail, LuSend } from "react-icons/lu";
import { SITE } from "@/data/site";

export function Contact() {
  const [state, handleSubmit, reset] = useForm(SITE.formspreeKey);

  useEffect(() => {
    if (!state.succeeded) return;
    const t = setTimeout(reset, 4000);
    return () => clearTimeout(t);
  }, [state.succeeded, reset]);

  return (
    <section className="section" id="contact">
      <div className="container contact">
        <div className="contact-intro">
          <div className="section-head">
            <p className="section-index">04</p>
            <h2 className="section-title">Let&apos;s build something</h2>
          </div>
          <p className="section-sub">
            Have an app idea, a freelance mission, or just want to talk React Native? Send me a
            message and I&apos;ll get back to you.
          </p>
          {SITE.email && (
            <a href={`mailto:${SITE.email}`} className="contact-mail">
              <LuMail aria-hidden /> {SITE.email}
            </a>
          )}
        </div>

        {state.succeeded ? (
          <div className="contact-success" role="status">
            <LuCheck aria-hidden />
            <p>Thanks! Your message has been sent.</p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Email</span>
              <input type="email" name="email" required placeholder="you@example.com" autoComplete="email" />
              <ValidationError prefix="Email" field="email" errors={state.errors} className="field-error" />
            </label>

            <label className="field">
              <span>Message</span>
              <textarea name="message" required rows={5} placeholder="Tell me about your project…" />
              <ValidationError prefix="Message" field="message" errors={state.errors} className="field-error" />
            </label>

            <button type="submit" className="button button-primary" disabled={state.submitting}>
              {state.submitting ? "Sending…" : (
                <>
                  Send message <LuSend aria-hidden />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
