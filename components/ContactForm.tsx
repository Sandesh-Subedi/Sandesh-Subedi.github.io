"use client";

import { useRef, useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;
type State = "idle" | "sending" | "sent" | "failed";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (!v.name) errors.name = "Enter your name.";
  if (!v.email) errors.email = "Enter your email address.";
  else if (!EMAIL.test(v.email)) errors.email = "Enter a full email address, like name@example.com.";
  if (!v.message) errors.message = "Write a message.";
  else if (v.message.length > 4000) errors.message = "Keep the message under 4,000 characters.";
  return errors;
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>("idle");
  const [mailto, setMailto] = useState(`mailto:${SITE.email}`);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const data = new FormData(event.currentTarget);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const values = { name: text("name"), email: text("email"), message: text("message") };
    const found = validate(values);
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (text("_gotcha")) return setState("sent"); // a bot filled the hidden field

    setMailto(
      `mailto:${SITE.email}?subject=${encodeURIComponent(`Hello from ${values.name}`)}&body=${encodeURIComponent(values.message)}`,
    );
    setState("sending");
    try {
      const response = await fetch(SITE.formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(12_000),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.current?.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  const describe = (field: Field) =>
    ({ "aria-invalid": errors[field] ? true : undefined, "aria-describedby": errors[field] ? `${field}-error` : undefined });
  const error = (field: Field) =>
    errors[field] && (
      <p className="field-error" id={`${field}-error`}>
        {errors[field]}
      </p>
    );

  return (
    <form ref={form} className="contact-form" onSubmit={submit} noValidate action={SITE.formEndpoint} method="POST">
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required maxLength={120} {...describe("name")} />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} {...describe("email")} />
        {error("email")}
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required {...describe("message")} />
        {error("message")}
      </div>
      <input className="trap" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="button button-solid" type="submit" aria-disabled={state === "sending"}>
        {state === "sending" ? "Sending" : "Send message"}
      </button>
      <p role="status" className="form-status">
        {state === "sent" && "Message sent. Thank you."}
        {state === "failed" && (
          <>
            The message didn&apos;t go through. <a href={mailto}>Send it from your email app</a> instead. Your text is
            already in it.
          </>
        )}
      </p>
    </form>
  );
}
