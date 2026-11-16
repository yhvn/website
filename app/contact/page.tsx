import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/site-chrome";
import { CONTACT_EMAIL } from "../lib/contact";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact — yh.Labs",
  description:
    "Work with Andrew Do on Flutter, Android, iOS or Rust projects, or ask about a yh.Labs project.",
  alternates: { canonical: "/contact" },
};

const links = [
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: "LinkedIn", value: "in/tungdevpro", href: "https://www.linkedin.com/in/tungdevpro" },
  { label: "GitHub", value: "tungdevpro", href: "https://github.com/tungdevpro" },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-night pb-28 pt-36 sm:pb-40 sm:pt-44">
        {/* DOM order is intro, form, links, so phones reach the form first.
            On large screens the links sit under the intro, left of the form. */}
        <div className="mx-auto grid w-full max-w-[1400px] gap-14 px-4 sm:px-8 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-12">
          <div className="lg:col-span-5">
            <h1
              style={{ "--i": 0 } as React.CSSProperties}
              className="rise text-[clamp(2.75rem,7vw,5rem)] font-semibold leading-[0.95] tracking-[-0.045em] [text-wrap:balance]"
            >
              Work with me
            </h1>
            <p
              style={{ "--i": 1 } as React.CSSProperties}
              className="rise mt-8 max-w-[30rem] text-lg leading-relaxed text-ink sm:text-xl"
            >
              I build mobile apps in Flutter and native Android and iOS, and
              small, fast tools in Rust. If you have a project, a role, or an
              idea to build together, tell me about it. Questions about a
              yh.Labs project are welcome too.
            </p>
            <p
              style={{ "--i": 2 } as React.CSSProperties}
              className="rise mt-6 text-base text-ink-muted"
            >
              I usually reply within 2–3 days.
            </p>
          </div>

          <div
            style={{ "--i": 2 } as React.CSSProperties}
            className="rise lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:pt-3"
          >
            <ContactForm />
          </div>

          <dl
            style={{ "--i": 3 } as React.CSSProperties}
            className="rise grid content-start gap-5 lg:col-span-5"
          >
            {links.map((l) => (
              <div key={l.label}>
                <dt className="text-sm text-ink-muted">{l.label}</dt>
                <dd className="mt-1">
                  <a
                    href={l.href}
                    {...(l.href.startsWith("http") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="text-lg text-ink underline decoration-copper/60 underline-offset-[6px] transition-colors hover:text-copper-soft"
                  >
                    {l.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
