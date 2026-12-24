# Vela AI — SaaS Launch Page

A dark, glowing AI-SaaS launch/waitlist page with a phone-mockup hero, real
photography, a bento feature grid, tabbed how-it-works, pricing toggle, FAQ
accordion and a validated waitlist form. Built with **React + Vite +
Tailwind CSS + Framer Motion**.

![Portfolio mockup](mockup.png)

`mockup.png` is a portfolio-ready presentation image composed from real
headless-Chromium screenshots of the built app (desktop hero in a browser
frame, mobile hero in a phone frame).

## Features

- Sticky glass header with animated mobile menu
- Hero with **CSS phone mockup** showing a fictional app UI (staggered tasks,
  chat bubbles, progress fill), floating notification cards, real lifestyle
  photo cards behind the phone, **spring pointer tilt + scroll
  parallax/zoom** (Framer Motion), animated stat counters and email capture
  with validation
- Invented logo/wordmark strip (fictional company names)
- **Features bento grid** — every card topped with a real bundled photo
  (hover zoom, pointer-tracked glow) plus mini UI vignettes
- **How-it-works tabs** (Connect → Teach → Delegate) with photo panels and
  glass overlays, animated tab underline, plus testimonials with real
  portrait photos
- **Pricing with monthly/yearly toggle** (spring pill, animated price swap)
- **FAQ accordion** (one item open at a time, height-animated, ARIA-expanded)
- **Waitlist form** over a team-photo backdrop, with full validation, error
  messaging and a personalised success state with queue position
- **Scroll reveals that never leave a section blank** (IntersectionObserver
  + scroll/resize checks + in-viewport sweep), living animated gradient,
  drifting ambient glows — all disabled under `prefers-reduced-motion`
- **Fully responsive** — verified at 360 / 390 / 768 / 1280 / 1440 px with
  zero horizontal overflow; nav, tabs, pricing, FAQ and forms usable on mobile
- Footer credit: **Powered by [MNX](https://www.linkedin.com/in/mohamed-nasser-9588a533b)**
- No hotlinked assets: all 15 photos are bundled locally in `public/images/`
  (gradient fallback behind every photo); no external requests at runtime

## Tech stack

- **React 19** (function components + hooks, split into `src/components/`)
- **Vite 6** (dev server + production build, `base: './'` for portable output)
- **Tailwind CSS 3** + PostCSS/Autoprefixer (utilities in JSX; brand effects
  — gradient, glows, phone, keyframes — in `src/index.css`)
- **Framer Motion 12** (hero entrance, phone tilt springs, scroll parallax,
  tab/FAQ/pricing transitions)

## How to run

```bash
npm install
npm run dev      # local dev server with HMR
```

## How to build

```bash
npm run build    # outputs dist/ (static; serve it from any host or sub-path)
npm run preview  # preview the production build locally
```

## Photo credits

All photographs are real stock photos downloaded from Unsplash / Pexels and
bundled locally (resized/compressed for the web). They are used under the
[Unsplash License](https://unsplash.com/license) and the
[Pexels License](https://www.pexels.com/license/), which allow free use
without attribution; sources are credited here anyway.

| File | Subject | Source |
| --- | --- | --- |
| `hero-team.jpg` | Colleagues laughing around laptops | [Unsplash](https://images.unsplash.com/photo-1522202176988-66273c2fd55f) |
| `hero-phone.jpg` | Hand holding a phone with a dashboard app | [Unsplash](https://images.unsplash.com/photo-1551650975-87deedd944c3) |
| `inbox-laptop.jpg` | Person with laptop, phone and coffee (photo by Mike Ngo) | [Pexels](https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg) |
| `calendar-planner.jpg` | Paper calendar planner with coffee | [Unsplash](https://images.unsplash.com/photo-1506784983877-45594efa4cbe) |
| `drafts-writing.jpg` | Writing in a notebook beside a laptop | [Unsplash](https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e) |
| `followups-phone.jpg` | Hand holding a phone with messaging apps | [Pexels](https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg) |
| `meeting-brief.jpg` | Team meeting with sticky notes | [Unsplash](https://images.unsplash.com/photo-1552664730-d307ca884978) |
| `private-team.jpg` | Colleagues with tablets by server racks | [Unsplash](https://images.unsplash.com/photo-1573164713988-8665fc963095) |
| `connect-team.jpg` | Team with laptops/phones around a table (overhead) | [Pexels](https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg) |
| `teach-team.jpg` | Colleagues laughing around a laptop | [Unsplash](https://images.unsplash.com/photo-1543269865-cbf427effbad) |
| `delegate-city.jpg` | Woman relaxing above city lights at dusk | [Unsplash](https://images.unsplash.com/photo-1589156280159-27698a70f29e) |
| `avatar-maya.jpg` | Portrait (testimonial) | [Unsplash](https://images.unsplash.com/photo-1580489944761-15a19d654956) |
| `avatar-daniel.jpg` | Portrait (testimonial) | [Unsplash](https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d) |
| `avatar-sara.jpg` | Portrait (testimonial) | [Unsplash](https://images.unsplash.com/photo-1573496359142-b8d87734a5a2) |
| `waitlist-team.jpg` | Team meeting around a table | [Pexels](https://www.pexels.com/photo/group-of-people-sitting-indoors-3184291/) |

The people in the stock photos are models, not Vela users; testimonial names
and quotes are fictional.

## Inspiration & honesty note

This is a **practice / redesign-study project inspired by the [Autopilot launch page](https://launch.joinautopilot.com/)** — specifically its dark SaaS launch style with a phone-led hero. It is **not affiliated with Autopilot** in any way: the brand ("Vela AI"), all copy, logos/wordmarks, testimonials and pricing are fictional and original, created by **Mohamed Nasser** to practise React component architecture, Tailwind styling, Framer Motion interactions and responsive dark UI design. It does not represent client work.
