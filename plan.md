# SyntaxHeist implementation plan

## Product scope

SyntaxHeist is a responsive, publicly accessible two-page event website for IEEE FISAT Student Branch's hypothetical 24-hour open-technology hackathon. The two routes are `/` for the event story and `/register.html` for a local registration demo. The site uses the supplied sample event details: 20 March 2027, 10:00 AM to 21 March 2027, 10:00 AM at Federal Institute of Science and Technology (FISAT), Angamaly, Kerala.

The implementation stays plain HTML, CSS and JavaScript with no framework, runtime dependency, database, authentication or build step. The registration form validates in-browser and confirms locally; it sends and saves no participant data.

## Design direction: the FISAT overnight build sheet

Keep the brief's black-and-green technical edge, but ground it in the real event rather than generic terminal chrome. The landing page is composed like a concise working sheet for one Saturday-to-Sunday build: the campus photo, actual event window and draft timeline carry the identity. The command interaction stays as one deliberate terminal detail instead of making every label and section look like a console.

### Visual system

- Deep pine `#101811` is the page ground; raised panels use `#18241a` and `#223225`.
- Soft leaf `#9fc878` and pale leaf `#c7e2a6` mark actions and active information, without turning every heading into neon.
- Chalk `#f0f0e5` carries reading text; a muted near-white sheet is used once for factual event content.
- Use a sans-serif system stack for display and body; reserve monospaced text for the literal command only.
- Prefer plain sentence case and open layouts. Keep lines and boxes only when they clarify relationships or group information.
- Show the real FISAT campus image once, at its actual 300×139 pixel size, beside the date and countdown. Keep official IEEE and FISAT IEEE Student Branch source marks full-color and uncropped on their contrasting plate.

### Content and hierarchy

- The first screen names the event, organizer, exact date and venue, describes who the event is for in direct language, and exposes the registration preview clearly.
- A functional countdown shows days, hours and minutes. `$ ./start_build --now` stays keyboard operable and reveals exactly `OK // room unlocked. Bring the rough idea.`
- Present track ideas as suggestions, not confirmed restrictions.
- The supplied brief has no prize categories or amounts. Say those details are unconfirmed instead of inventing award labels or sums.
- Mark the illustrative programme as a draft and identify event-day logistics that remain unknown.
- Keep the separate form explicit that it is a local demonstration, not an official registration endpoint.

The visual review used Anthropic's [official frontend-design skill](https://github.com/anthropics/skills/tree/main/skills/frontend-design) under Apache License 2.0. Its critique informed hierarchy, specific language and restraint; the original black/green brief and FISAT-specific content remain the design authority. The skill is not a runtime dependency.

## Project structure

- `public/index.html`: landing page with event context, suggested tracks, award-status note, draft timeline, venue/directions, FAQs and contact links.
- `public/register.html`: dedicated team registration preview with accessible field-level validation and local confirmation.
- `public/styles.css`: shared responsive design system and page layouts.
- `public/assets/favicon.svg`: project-relative SyntaxHeist mark for the browser tab.
- `public/script.js`: mobile navigation, countdown, terminal response and form behavior.
- `public/manus-routes.json`: manifest for exactly the two public routes.
- `serve.sh`: dependency-free local server.
- `plan.md`, `TODO.md`: implementation rationale and acceptance outcomes.

## Interaction and accessibility

Use semantic navigation, headings, lists, form labels, error descriptions, visible focus and reduced-motion support. The mobile menu closes on Escape and after link selection. Form validation checks required details, email and phone formatting, team-member count and agreement; valid entries trigger a focused local confirmation only. No interaction implies data persistence or actual event registration.
