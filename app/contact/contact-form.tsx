"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import {
  CONTACT_EMAIL,
  ENQUIRY_TYPES,
  LIMITS,
  PROJECTS_ON_GITHUB,
  type EnquiryState,
} from "../lib/contact";
import { sendEnquiry } from "./actions";

const initial: EnquiryState = { status: "idle" };

const field =
  "mt-2 block w-full rounded-[0.75rem] border border-white/[0.12] bg-night-2 px-4 py-3 text-base text-ink placeholder:text-ink-muted/70 transition-colors focus:border-copper focus:outline-none focus:ring-2 focus:ring-copper/30 aria-[invalid=true]:border-[#f07a6a]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-[#f4a097]">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendEnquiry, initial);
  const [type, setType] = useState("");
  const mountedAt = useRef(0);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status === "sent") heading.current?.focus();
  }, [state.status]);

  if (state.status === "sent") {
    return (
      <div className="rounded-[1.25rem] bg-night-2 p-8 sm:p-10">
        <h2
          ref={heading}
          tabIndex={-1}
          className="text-3xl font-semibold tracking-[-0.03em] focus:outline-none"
        >
          Thanks, your message is on its way.
        </h2>
        <p className="mt-4 max-w-[32rem] text-lg leading-relaxed text-ink-muted">
          I&apos;ll reply to the email address you gave, usually within 2–3 days.
        </p>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.errors ?? {};
  const selected = type || v.type || "";

  return (
    <form
      // Submitting through onSubmit (not the action prop) skips React's
      // automatic form reset, so nothing the visitor typed is lost on an error.
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        formData.set("elapsed", String(mountedAt.current ? Date.now() - mountedAt.current : 0));
        startTransition(() => formAction(formData));
      }}
      noValidate
      className="grid gap-6"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-ink">
            Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            defaultValue={v.name}
            aria-invalid={!!e.name}
            aria-describedby={e.name ? "name-error" : undefined}
            className={field}
          />
          <FieldError id="name-error" message={e.name} />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            defaultValue={v.email}
            aria-invalid={!!e.email}
            aria-describedby={e.email ? "email-error" : undefined}
            className={field}
          />
          <FieldError id="email-error" message={e.email} />
        </div>
      </div>

      <div>
        <label htmlFor="type" className="text-sm font-medium text-ink">
          What is it about?
        </label>
        <select
          id="type"
          name="type"
          required
          value={selected}
          onChange={(event) => setType(event.target.value)}
          aria-invalid={!!e.type}
          aria-describedby={[e.type && "type-error", selected === ENQUIRY_TYPES[3] && "type-hint"]
            .filter(Boolean)
            .join(" ") || undefined}
          className={`${field} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2016%2016'%20fill='none'%20stroke='%23a2a7b0'%20stroke-width='1.6'%3E%3Cpath%20d='M4%206l4%204%204-4'/%3E%3C/svg%3E")] bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-12`}
        >
          <option value="" disabled>
            Choose one
          </option>
          {ENQUIRY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <FieldError id="type-error" message={e.type} />
        {selected === ENQUIRY_TYPES[3] && (
          <p id="type-hint" className="mt-2 text-sm text-ink-muted">
            Found a bug?{" "}
            <a
              href={PROJECTS_ON_GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline decoration-copper/60 underline-offset-4 hover:text-copper-soft"
            >
              GitHub Issues
            </a>{" "}
            gets it fixed faster.
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={7}
          maxLength={LIMITS.message}
          defaultValue={v.message}
          aria-invalid={!!e.message}
          aria-describedby={e.message ? "message-error" : undefined}
          className={`${field} resize-y leading-relaxed`}
        />
        <FieldError id="message-error" message={e.message} />
      </div>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 shrink-0 items-center whitespace-nowrap rounded-full bg-copper px-7 text-base font-semibold text-night transition-[background-color,transform] duration-200 hover:bg-copper-soft active:scale-[0.98] disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
        <p aria-live="polite" className="text-sm text-[#f4a097]">
          {state.status === "failed" && (
            <>
              Something went wrong sending that. Please email me at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                {CONTACT_EMAIL}
              </a>
              .
            </>
          )}
          {state.status === "unconfigured" && (
            <>
              Sending isn&apos;t set up yet — email me at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                {CONTACT_EMAIL}
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
}
