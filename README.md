# yh.Labs website

The site for [yh.Labs](https://www.yhlabs.io.vn): free, open source Flutter,
Android, iOS and Rust projects. It is a single page with a hero, the
organisation's repositories from the GitHub API, and a short introduction to
the maintainer.

Built with Next.js (App Router, Cache Components), TypeScript, Tailwind CSS v4
and [motion](https://motion.dev), and deployed on Vercel.

## Run it

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Configuration

| Variable       | Required | Purpose                                                                                                 |
| -------------- | -------- | ------------------------------------------------------------------------------------------------------- |
| `GITHUB_TOKEN` | No       | Raises the GitHub API rate limit for the projects list. A fine-grained token with no extra scopes works. |
| `GMAIL_USER`   | For the contact form | The Gmail address that sends enquiries.                                                  |
| `GMAIL_APP_PASSWORD` | For the contact form | A Google [App password](https://myaccount.google.com/apppasswords) for that account (needs 2-step verification). |

Without a token the site still builds. If the GitHub API can't be reached,
the projects list falls back to the entries in `app/lib/github.ts`. Without
the Gmail variables, the contact form asks visitors to email directly instead.

## Where things are

| Path                         | What                                                                  |
| ---------------------------- | --------------------------------------------------------------------- |
| `app/page.tsx`               | Page layout: header, sections, footer                                 |
| `app/components/hero.tsx`    | Hero copy and the device scene                                        |
| `app/components/devices.tsx` | Phone mockups, screens, and the Rust terminal and code cards           |
| `app/components/skyline.tsx` | Generated night skyline (also used by the share image)                |
| `app/components/projects.tsx`| Repository grid                                                       |
| `app/components/about.tsx`   | "Made by" section                                                     |
| `app/contact/`               | Contact page, form, and the server action that emails each enquiry   |
| `app/lib/github.ts`          | GitHub API fetch, cached for an hour                                  |
| `app/icon.svg`, `app/apple-icon.tsx`, `app/opengraph-image.tsx` | Favicon, home-screen icon and link preview image |

Terms used across the site and code are defined in `GLOSSARY.md`.

A repository appears in the grid when it is public, not a fork, not archived,
and has a description on GitHub.

## License

Code is MIT unless stated otherwise. The Geist font in `assets/` is under the
SIL Open Font License.
