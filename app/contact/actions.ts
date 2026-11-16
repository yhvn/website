"use server";

import { checkBotId } from "botid/server";
import nodemailer from "nodemailer";
import {
  CONTACT_EMAIL,
  ENQUIRY_TYPES,
  LIMITS,
  type EnquiryField,
  type EnquiryState,
} from "../lib/contact";

// Forms sent faster than this were almost certainly not typed by a person.
const MIN_FILL_MS = 3000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
};

export async function sendEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const values = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    type: text(formData, "type"),
    message: text(formData, "message"),
  };

  // Honeypot filled, or submitted too fast: pretend it worked so bots move on.
  const elapsed = Number(text(formData, "elapsed"));
  if (text(formData, "website") || !(elapsed >= MIN_FILL_MS)) {
    return { status: "sent" };
  }

  const { isBot } = await checkBotId();
  if (isBot) return { status: "sent" };

  const errors: Partial<Record<EnquiryField, string>> = {};
  if (!values.name) errors.name = "Please tell me your name.";
  else if (values.name.length > LIMITS.name) errors.name = "That name is too long.";
  if (!EMAIL_RE.test(values.email) || values.email.length > LIMITS.email)
    errors.email = "Please enter an email address I can reply to.";
  if (!(ENQUIRY_TYPES as readonly string[]).includes(values.type))
    errors.type = "Please pick what this is about.";
  if (values.message.length < 10) errors.message = "Please write a little more.";
  else if (values.message.length > LIMITS.message)
    errors.message = `Please keep it under ${LIMITS.message} characters.`;

  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!user || !pass) {
    console.error("Contact form: GMAIL_USER or GMAIL_APP_PASSWORD is not set.");
    return { status: "unconfigured", values };
  }

  // Newlines in a subject line could be used to inject mail headers.
  const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

  try {
    await nodemailer.createTransport({ service: "gmail", auth: { user, pass } }).sendMail({
      from: { name: "yh.Labs website", address: user },
      to: CONTACT_EMAIL,
      replyTo: { name: oneLine(values.name), address: values.email },
      subject: `[yh.Labs] ${values.type} — ${oneLine(values.name)}`,
      text: [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        `About: ${values.type}`,
        "",
        values.message,
        "",
        "—",
        "Sent from the contact page at yhlabs.io.vn. Reply to answer them directly.",
      ].join("\n"),
    });
  } catch (error) {
    console.error("Contact form: sending failed.", error);
    return { status: "failed", values };
  }

  return { status: "sent" };
}
