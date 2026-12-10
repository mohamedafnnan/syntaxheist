# SyntaxHeist delivery outcomes

## Event pages and visual system

- [x] `/` and `/register.html` form a complete, dependency-free public event site.
- [x] Event facts, open brief, suggested tracks, prize status, sample 24-hour schedule, venue/directions, FAQs, logistics and organizer contacts are covered without inventing unverified claims.
- [x] The previous raw terminal direction is replaced by the distinct editorial build-brief system: warm paper, deep ink, IEEE-compatible blue and signal yellow.
- [x] The hero establishes event value, organizer, exact timing, venue, duration, CTA and a meaningful secondary action within the first screen.
- [x] The official IEEE and FISAT IEEE Student Branch marks remain full-color, complete, uncropped and undistorted with clear space on a white plate.
- [x] The real FISAT campus photograph is integrated once as a purposeful hero field card.
- [x] Mobile-first navigation, touch-sized controls, readable type, visible focus, semantic heading order and reduced-motion support are included.

## Registration and interaction

- [x] The landing-page countdown reports days/hours/minutes and transitions across before, during and after the event.
- [x] The footer command is keyboard operable and reveals the exact response: `OK // room unlocked. Bring the rough idea.`
- [x] The registration preview validates team/contact details, email and phone formatting, required agreement and member count, then confirms locally without sending or storing data.
- [ ] Verify menu, countdown, command reveal, field errors and confirmation in a browser at desktop and narrow mobile widths.

## Technical verification and release

- [x] Plain HTML, CSS and JavaScript remain the only site dependencies; all project-site asset and navigation references are relative.
- [x] `public/manus-routes.json` lists exactly the two supported routes.
- [ ] Run `git diff --check`, script syntax, local HTTP route checks, asset responses and responsive overflow checks.
- [ ] Inspect both pages from 320 to 1440 px and with reduced motion enabled.
- [ ] Commit and push the redesign to `origin/main`.
- [ ] Confirm the Pages workflow for the exact commit succeeds.
- [ ] Verify deployed HTML, CSS, JS and assets under `/syntaxheist/` before reporting the live URL.
