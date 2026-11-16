import Link from "next/link";
import { GITHUB_URL } from "../lib/github";
import { Logo } from "./logo";

const nav = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

const link = "transition-colors hover:text-copper-soft";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav
        aria-label="Main"
        className="mx-auto flex h-20 w-full max-w-[1400px] items-center justify-between px-4 sm:px-8"
      >
        <Link href="/" className="block transition-opacity hover:opacity-80">
          <Logo className="h-7 w-auto sm:h-8" />
        </Link>
        <ul className="flex items-center gap-5 text-[0.95rem] text-ink sm:gap-6">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={link}>
                {item.label}
              </Link>
            </li>
          ))}
          <li className="hidden sm:block">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={link}>
              GitHub
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-night pb-10 pt-16">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-8">
        <Logo className="h-auto w-full max-w-[56rem]" />
        <div className="mt-8 flex flex-col justify-between gap-2 text-sm text-ink-muted sm:flex-row">
          <p>Every project here is free and open source.</p>
          <p className="flex gap-6">
            <Link href="/contact" className="text-ink transition-colors hover:text-copper-soft">
              Work with me
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink transition-colors hover:text-copper-soft"
            >
              github.com/yhvn
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
