// Shared between the contact form (client) and its server action.

export const CONTACT_EMAIL = "tungdm.work@gmail.com";

// Kept here (not in github.ts, which is server-only) for the client form.
export const PROJECTS_ON_GITHUB = "https://github.com/yhvn";

export const ENQUIRY_TYPES = [
  "Freelance",
  "Full-time role",
  "Collaboration",
  "Question about a project",
  "Other",
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export type EnquiryField = "name" | "email" | "type" | "message";

export type EnquiryState = {
  status: "idle" | "sent" | "invalid" | "failed" | "unconfigured";
  errors?: Partial<Record<EnquiryField, string>>;
  values?: Partial<Record<EnquiryField, string>>;
};

export const LIMITS = { name: 100, email: 200, message: 5000 } as const;
