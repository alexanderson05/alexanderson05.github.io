# Alex Anderson — Personal Website

Personal portfolio of **Alex Anderson** — Digital Creator | Language, Translation & Technology: biography, education, freelance services (English voice-over, video editing, translation, websites, Telegram bots), categorized portfolio, skills, an interactive terminal, a Telegram inquiry builder, and a printable resume with PDF download.

- **Live site:** https://alexanderson05.github.io/
- **GitHub:** https://github.com/alexanderson05
- **Public Telegram:** https://t.me/alexanderson05
- **Languages:** Persian (default, RTL), English
- **Themes:** Dark graphite/violet and light violet/silver
- **Stack:** Semantic HTML, modern CSS, vanilla JavaScript modules, Node.js tests, GitHub Actions, GitHub Pages

## What is included

- Editorial hero with original AA monogram and live public GitHub statistics with verified fallback values
- Personal biography, education, languages, values, and experience path
- Ten honestly classified freelance service categories with scope, deliverables, skills, related work, and inquiry links
- Separate categories: Personal Projects, Freelance Work, Websites & Digital Projects, Open-Source Projects, In Development — with real repository screenshots where available
- Projects include AlexiRay, PassAnder, AnderX VPN Bot, Anonymous Bot + Admin Panel, Automantion Alex, Kollbarbot Discord, Nexo Gadget, Asannio, ZHE / ژ, and Asanshekan (in development)
- Skills grouped by demonstrated experience, working knowledge, familiarity, and learning — no invented percentages
- Personal interests and personality section
- Simulated terminal: `help`, `whoami`, `about`, `skills`, `projects`, `services`, `education`, `languages`, `github`, `contact`, `clear`
- Project inquiry builder with validation, localized errors, honeypot/timing spam checks, copy, `.txt` download, and copy-and-open-Telegram
- Persistent language and theme preferences
- Responsive navigation, keyboard focus states, reduced-motion support, printable resume page (`resume.html`) and PDF download, back-to-top, and custom 404
- SEO metadata, canonical/hreflang links, Open Graph/Twitter cards, JSON-LD, favicon, web manifest, sitemap, and robots.txt
- No analytics or tracking scripts

## Honesty and privacy rules

This site intentionally does **not** invent:

- Legal name, private email, phone number, precise location, or private accounts
- Graduation date, GPA, awards, certificates, or CEFR levels
- Clients, testimonials, ratings, prices, guarantees, or delivery timelines
- Collaborators or responsibilities
- Production claims for projects still under development

Personal projects are never relabelled as paid client work. Client and collaboration sections remain elegant empty states until verified, publicly approved entries are added.

## Project inquiry behavior

GitHub Pages is static. No public email is published, and this repository contains no private API keys. Therefore the inquiry form does not pretend to silently deliver messages. It validates the request and generates a structured brief locally in the browser. The visitor can copy or download the brief and send it through the public Telegram channel linked from the GitHub profile, or another agreed channel.

If a real form endpoint is approved later, set `formEndpoint` in `src/data/content.js`. The form will POST JSON to that endpoint while still producing the local brief as a fallback. Never place private API keys or secrets in client-side code.

## Local development

Requirements: Node.js 20 or newer. There are no runtime dependencies to install.

```bash
npm test
npm run build
npm run serve
```

Then open `http://localhost:4173`.

`npm run check` runs the test suite and production build together.

## Content management

Content is separated from presentation:

- `src/data/content.js` — site identity, services, projects, client projects, collaborations, skills, interests
- `src/locales/en.js` — English interface and long-form copy
- `src/locales/fa.js` — Persian interface and long-form copy
- `src/scripts/app.js` — rendering and interactions
- `src/scripts/core.js` — testable validation, terminal, and brief logic
- `src/styles/main.css` — design tokens, responsive layout, themes, print styles

To add a project, append an object to `projects`, `clientProjects`, or `collaborations` in `src/data/content.js` with English and Persian title/status/description/highlights. To add a service, append to `services` and classify it as `practical`, `available`, `complementary`, or `development`.

## Deployment

The workflow in `.github/workflows/pages.yml`:

1. Checks out the repository.
2. Runs the Node.js test suite.
3. Builds `dist/`.
4. Uploads the GitHub Pages artifact.
5. Deploys with `actions/deploy-pages`.

For the user site, the repository must be named `alexanderson05.github.io`, and GitHub Pages must use **GitHub Actions** as its source. Pushes to `main` deploy automatically after tests pass.

## Verification notes

Public facts were checked against the GitHub profile and repositories on 2026-12-18 (Asia/Tehran). Notes:

- `alexanderson05.github.io` had no public repository or published site before this project.
- Automantion Alex repository: `automantion-alex`.
- AnderX README identifies version 3.0.0; its embedded screenshots are captioned as 2.3.2.
- PassAnder identifies version 1.0.0 for Android.
- Asanshekan has no public repository in the account list and is labelled ongoing.
- `https://biazhe.ir` did not resolve from the verification browser at check time, so ZHE is presented only as an education/learning platform with the provided public link and no unsupported ownership or role claim.

## Accessibility

- Semantic landmarks and headings
- Skip link
- Visible focus states
- Labelled form fields and error messages
- Keyboard-operable navigation, filters, tabs, terminal history, and form
- RTL Persian layout
- Reduced-motion support
- Print stylesheet
