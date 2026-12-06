# SyntaxHeist implementation plan

## Product scope

SyntaxHeist is a responsive, publicly accessible two-page event website for IEEE FISAT Student Branch's hypothetical 24-hour open technology and innovation hackathon. The two routes are `/` for the event story and `/register.html` for registration. The site uses the provided sample event details: 20 March 2027, 10:00 AM to 21 March 2027, 10:00 AM at Federal Institute of Science and Technology (FISAT), Angamaly, Kerala.

The implementation intentionally uses plain HTML, CSS, and JavaScript with no framework, dependencies, database, authentication, or build step. `serve.sh` serves the committed `public/` directory on the configured port. Form submissions are validated client-side and confirm locally; no participant data is sent to a third-party service.

## Project structure

- `public/index.html`: landing page with hero, event context, tracks, prizes, timeline, venue, FAQs, and footer links.
- `public/register.html`: dedicated registration page and form.
- `public/styles.css`: shared responsive design system, layout, components, state styles, and mobile breakpoints.
- `public/script.js`: shared navigation behavior and registration validation/confirmation interaction.
- `public/manus-routes.json`: route manifest for the two page routes.
- `serve.sh`: dependency-free local/preview server.
- `plan.md`, `TODO.md`: implementation intent and acceptance outcomes.

## Design direction

### Direction: a student-run field terminal

The site is an event operations page, not a product dashboard. Use an asymmetric, left-anchored hierarchy; hard rules; open lists; and compact terminal labels. Keep the background near-black and reserve signal lime for status and action. Use a single muted warning color only for secondary annotations. Avoid glows, stacked shadows, repeated campus backdrops, and rounded SaaS-style cards.

### Core principles

- Put the organizer, date, 24-hour duration, venue, and registration-demo status in the first view.
- Use typography and simple dividers for structure; grids and boxes appear only where they carry information.
- Keep the real campus image in one framed venue figure. It is evidence of place, not ambient texture.
- Show both full-color source logos together on a light, unfiltered plate with a divider and clear space. Keep that lockup available at mobile sizes.
- State which logistics, prizes, and registration details are unconfirmed rather than inventing certainty.
- Preserve visible keyboard focus, semantic sections, useful field errors, and reduced-motion support.

### Color philosophy

Near-black carries the terminal atmosphere, pale type does the reading, lime marks action and event state, and warm orange is limited to small annotations. Two warm-paper sections provide editorial contrast without turning the whole page into a poster.

### Layout paradigm

The landing page moves from an asymmetric hero and event console into the brief, track list, awards, schedule, venue, and practical notes. Use simple ruled rows for tracks, awards, and schedule instead of a repeated card grid. The separate registration page is quieter and form-first.

### Signature elements

- A compact `SH/27` mark and a clickable `$ ./start_build --now` command.
- A functional countdown with accurate day, hour, and minute units, plus distinct before/during/after states.
- Dates and operating details set as concise console fields; no decorative time readouts masquerading as event data.

### Interaction philosophy and animation

Interactions communicate state only: the terminal command reveals its exact response, the menu exposes its expanded state and closes on Escape, and form validation points to the first error. Avoid decorative loops and glitches; honor reduced-motion preferences.

### Typography system

Use a system sans stack for headings and body copy, paired with a monospace stack for labels, timestamps, and metadata. Keep large headings compact and sentence-specific; body copy remains readable at comfortable line length.

### Brand essence and voice

Use direct, practical language. Avoid inflated claims, startup slogans, generic calls to action, and promises that the demo cannot keep. The form is explicitly browser-only: it validates entries and displays a local confirmation, but sends or stores nothing and does not register a participant.

### Wordmark and signature color

The `SH/27` wordmark is a site mark, not a replacement for official branding. Use **Signal Lime** `#c5ff35` sparingly for active states and actions, and **Warning Orange** `#ff7757` for occasional secondary annotations. Neither color may alter or overlay the official logos.

## Implementation decisions

- Use semantic HTML for navigation, sections, forms, details/summary FAQs, and accessible labels.
- Keep the registration form on its own page so it is easy to share and review.
- Use native required, email, select, and checkbox validation plus a small JavaScript submit handler for the confirmation message.
- Use an external Google Maps search URL for the FISAT venue link and explicit external social links in the footer.
- Keep all browser-facing links relative; the preview and published site will handle origin routing.
