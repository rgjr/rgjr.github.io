# Portfolio site: rgjr.github.io

A one-page site for Raul Gutierrez, a full-stack engineer. A visitor picks what they're hiring for, and the page answers with matching work.

The design is **6K, With Backend and Frontend**, in grayscale and hot pink. Keep an exported image of it at `docs/design.png` and match it.

## 1. Goals

1. A recruiter understands what Raul does within 10 seconds.
2. Every claim points to a job or project that backs it up.
3. The code is small, tidy, and worth reading.

### Not in scope

- Blog, CMS, contact form, or analytics
- Animated backgrounds, skill bars, or logo walls
- A `/control-tower` page. That address belongs to the Control Tower repo.

## 2. Stack

| Area | Choice |
|---|---|
| App | Vite, React, TypeScript in strict mode |
| Styling | CSS Modules, with colors as CSS custom properties |
| Font | Red Hat Display, self-hosted through `@fontsource-variable/red-hat-display` |
| Tests | Vitest, React Testing Library, Playwright with axe |
| Hosting | GitHub Pages, deployed by GitHub Actions |

Vite's `base` is `'/'`. No router, state library, or component library.

## 3. Page structure

1. **Header:** name, Resume, GitHub, LinkedIn, and the light or dark mode button
2. **Topic picker:** a short intro, "What are you hiring for?", and six topics. The answer and its evidence sit beside it, or below it on a phone.
3. **Projects:** on the lighter panel, one featured project and any others beside it
4. **Footer:** "Hiring for something else? Ask me." and an email link

## 4. Colors

| Token | Dark | Light | Used for |
|---|---|---|---|
| `--bg` | `#1c1c1c` | `#f0f0f0` | Page |
| `--panel` | `#2b2b2b` | `#ffffff` | Projects section |
| `--ink` | `#d9d9d9` | `#3a3a3a` | Text |
| `--line` | `#5a5a5a` | `#b8b8b8` | Dividers and borders |
| `--accent` | `#fb3376` | `#c4124f` | Answer, selected topic, main button, email |

- Text on an accent background uses `--bg`.
- In dark mode, accent text on `--bg` has a contrast of 4.74 to 1, just above the 4.5 minimum. Use it only for text that is at least 20px and bold.
- Never use accent-colored text on `--panel` in dark mode. Links there use `--ink` with an underline.

## 5. Type and layout

- Content is at most 1080px wide, with 20px side padding on phones and 40px on desktop.
- The answer is `clamp(32px, 4.2vw, 54px)`, weight 700, line height 1.1.
- Body text is 18px, weight 500, line height 1.55.
- Corners are 4px. No shadows or gradients.
- Topic buttons are at least 54px tall. Every other control is at least 44px.
- The answer area keeps a minimum height, so the page doesn't jump between topics.

## 6. Behavior

### Topic picker

- Integrations is selected by default.
- Choosing a topic updates the URL, for example `/?for=backend`. Opening that link starts on that topic, so Raul can send each employer a tailored link.
- An unknown topic falls back to Integrations.
- Update the URL with `history.replaceState`, so the Back button still leaves the site.
- Topics are real buttons with `aria-pressed`. The answer area is an `aria-live="polite"` region.

Topic keys: `integrations`, `backend`, `frontend`, `industry`, `leadership`, `legacy`.

These extra links also open a topic, and the address stays as typed until the visitor picks another one:

| Link | Opens |
|---|---|
| `/?for=fintech`, `/?for=logistics`, `/?for=healthcare`, `/?for=ecommerce` | Industry experience |
| `/?for=react` | Frontend |

### Light and dark mode

- The first visit follows the visitor's system setting. After they use the button, remember their choice.
- Apply the theme in a small inline script in `<head>`, so the wrong colors never flash.
- Wrap `localStorage` in try/catch. The button must still work when storage is blocked.
- The button shows an icon for what it switches to: a sun in dark mode, a moon in light mode. Its accessible name says the same: "Light mode" or "Dark mode".

## 7. Content

All copy lives in one typed file, `src/content.ts`. Components contain no copy of their own beyond labels.

```ts
type TopicKey = 'integrations' | 'backend' | 'frontend' | 'industry' | 'leadership' | 'legacy';

interface Evidence {
  where: string;
  what: string;
}

interface Topic {
  key: TopicKey;
  name: string;
  answer: string;
  evidence: Evidence[];
}

interface Project {
  slug: string;
  name: string;
  summary: string;
  codeUrl: string;
  demoUrl?: string;
  published: boolean;
}
```

Only published projects appear in the projects section. The first published project is the featured one, so **Multi-Docker is featured at launch** and Control Tower takes over when it's ready. No "coming soon" cards.

### Intro

I'm a full-stack engineer with 9+ years in fintech, logistics, healthcare, and SaaS.

### Topics

**Integrations: "It's most of what I do."**
- WeStack: Integrating payment vendors, including Stripe, Moonpay, and Plaid
- OneRail: Oversaw integration services for last-mile delivery and carriers
- Improving: Designed real-time order sync between merchant platforms, using webhooks and AWS Lambda

**Backend: "I've built backends for 9+ years."**
- WeStack: Founding backend engineer, working in Node.js, TypeScript, and PostgreSQL
- UpKeep: Replaced REST endpoints with GraphQL, and helped run the AWS environments
- Optima Tax Relief: Built public API endpoints and the AWS infrastructure behind them
- Hart: Designed and built a pipeline that processed product usage data

**Frontend: "I build the screens too."**
- codeSpark: Built internal and customer tools with React, Node.js, and GraphQL
- Verys: Rebuilt the Tespa Compete front end
- This page: React and TypeScript, with the source on GitHub

**Industry experience: "I've worked in fintech, logistics, and healthcare."**
- Fintech: WeStack: building the backend, with Stripe, Moonpay, and Plaid
- Logistics: OneRail: led work on last-mile delivery, supply chain, and carrier integrations
- Healthcare: Hart: maintained HIPAA-covered patient records and live vitals from Bluetooth heart and blood pressure monitors in a custom CRM
- E-commerce: Improving: synced customer orders between merchant platforms in real time

**Team leadership: "I've led two engineering teams."**
- OneRail: Led two different cross-functional teams, each with six to eight developers
- Day to day: One-on-ones, mentoring, code reviews, planning, and pair programming
- codeSpark: Led the rebuild of legacy servers in Node.js

**Legacy systems: "I replace old systems, and keep them running until then."**
- UpKeep: Replaced legacy REST endpoints with GraphQL
- codeSpark: Led the rebuild of legacy servers in Node.js
- Verys: Overhauled the Blizzard Tespa Compete esports site, front end and back end
- Hart: Solely responsible for maintaining and improving a legacy health records system

### Projects

**Control Tower** (`published: false`)
A live dashboard that turns updates from three unreliable carriers into one picture, and flags deliveries going wrong. Start a storm and watch it cope.
Demo: `https://rgjr.github.io/control-tower/`. Code: `https://github.com/rgjr/control-tower`

**Payment split** (`published: false`)
Where does the $100 go? See how a marketplace divides one payment, and what a refund really costs.
Demo: `https://rgjr.github.io/payment-split/`. Code: `https://github.com/rgjr/payment-split`

**Multi-Docker** (`published: true`)
Six containers working as one app, with a router, a queue, a worker, and automated image builds.
Code: `https://github.com/rgjr/multi-docker`

### Links

- GitHub: `https://github.com/rgjr`
- LinkedIn: `https://www.linkedin.com/in/rgutierrez`
- Email: `rdgutierrez@gmail.com`
- Resume: `/raul-gutierrez-resume.pdf`, stored in `public/`. Remove the phone number from this public copy.

## 8. Quality

- Works from 320px wide, with no sideways scrolling.
- Fully usable by keyboard, with a visible focus outline.
- One `h1`, headings in order, and landmarks for header, main, and footer.
- Lighthouse scores of 95 or higher in every category on mobile.
- Page title, description, favicon, and a social preview image.

### Tests

- Each topic shows its own answer and evidence.
- `/?for=healthcare` opens on Industry experience, `/?for=react` opens on Frontend, and `/?for=nonsense` opens on Integrations.
- Unpublished projects don't appear.
- The theme follows the system setting, and a saved choice overrides it.
- The page still works when `localStorage` throws.
- Playwright runs axe in both light and dark mode.

## 9. Milestones

Build one at a time, each in its own pull request into `rebuild`.

| # | Milestone | Done when |
|---|---|---|
| 1 | Setup | The old built files are gone, a blank Vite app runs, and CI runs lint, types, and tests |
| 2 | Page | All sections match the design in both modes, with content from `src/content.ts` |
| 3 | Behavior | Topic links and saved theme work, with tests |
| 4 | Launch | Accessibility and Lighthouse checks pass, the resume is in place, and the deploy workflow is ready |

## 10. Launching safely

The live site is currently served from built files on the `master` branch, so pushing source code there too early would break it.

1. Do all the work on a branch named `rebuild`. The current site stays up.
2. When milestone 4 is approved, go to **Settings → Pages** and change **Source** to **GitHub Actions**.
3. Merge `rebuild` into `master`. The workflow, which runs on pushes to `master`, builds and deploys `dist`.
4. Check the live site on a phone and a computer, in both modes.
