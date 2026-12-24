# Vela AI — SaaS Launch Page

A dark, glowing AI-SaaS launch/waitlist page with a phone-mockup hero, bento feature grid, tabbed how-it-works, pricing toggle, FAQ accordion and validated waitlist form.

![Portfolio mockup](mockup.png)

`mockup.png` is a portfolio-ready presentation image composed from a real screenshot of this site's hero inside a browser frame.

## Features

- Sticky glass header with mobile menu
- Hero with **CSS phone mockup** showing a fictional app UI, floating notification cards, **pointer tilt + scroll parallax**, animated stat counters and email capture with validation
- Invented logo/wordmark strip (fictional company names)
- **Features bento grid** with mini UI vignettes
- **How-it-works tabs** (Connect → Teach → Delegate) plus testimonials
- **Pricing with monthly/yearly toggle** (prices and billing notes update via JS)
- **FAQ accordion** (one item open at a time, ARIA-expanded)
- **Waitlist form** with full JS validation, error messaging and a personalised success state with queue position
- **Animation throughout**: staggered hero entrance and phone settle-in, eased pointer tilt with scroll parallax/zoom/rotate on the phone, counter-parallax floating cards, a living animated gradient (headline, logo, buttons), drifting ambient glows, an app UI that comes alive (progress fill, staggered tasks/chat, popping checks), staggered scroll reveals and logo strip, pointer-tracked card glow, tab/FAQ/pricing transitions and form shake/success motion — all transform/opacity based and fully disabled under `prefers-reduced-motion`; fully responsive
- No external assets: all visuals are original CSS/SVG

## Tech

- HTML5, CSS3 (custom properties, grid, gradients, backdrop blur, 3D transforms)
- Vanilla JavaScript (no frameworks or libraries)

## How to run

Open `index.html` in any modern browser — no build step or server needed. (Optionally serve the folder with `python3 -m http.server` for a local URL.)

## Inspiration & honesty note

This is a **practice / redesign-study project inspired by the [Autopilot launch page](https://launch.joinautopilot.com/)** — specifically its dark SaaS launch style with a phone-led hero. It is **not affiliated with Autopilot** in any way: the brand ("Vela AI"), all copy, logos/wordmarks, testimonials, pricing and visuals are fictional and original, created by **Mohamed Nasser** to practise dark UI design, CSS device mockups, tilt interactions, tabs/accordion/pricing patterns and form validation. It does not represent client work.
