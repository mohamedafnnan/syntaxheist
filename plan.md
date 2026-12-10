# SyntaxHeist redesign plan

## Product scope
SyntaxHeist remains a dependency-free, two-page static event site for the IEEE FISAT Student Branch 24-hour hackathon: 20 March 2027, 10:00 AM to 21 March 2027, 10:00 AM at FISAT, Angamaly, Kerala. The landing page tells the event story; `register.html` is a browser-only registration preview with client-side validation and a local confirmation state.

## UI/UX audit and decisions

The previous implementation had a clear semantic structure and good relative-path discipline, but its first screen behaved like a utility sheet: the raw dark terminal language, repeated bordered blocks, and “registration demo” CTA diluted event credibility. The campus image was treated as a small side note, the organizer lockup had limited compositional authority, and the page rhythm was too uniform. The mobile layout was functional but mostly a stack of desktop components.

The redesign changes the experience rather than polishing the old direction. The hero now leads with one memorable value proposition, exact date/venue/mode metadata, a single primary CTA, and the campus image as an editorial field card. The organizer logos remain full-color, uncropped, undistorted and on a calm white plate. The content sequence is now identity → proposition → open brief → 24-hour arc → outcomes → venue → FAQs → conversion.

## Design direction: editorial build brief

- **Brand essence:** curious, practical, confident, student-led.
- **Brand voice:** direct, warm, selective; never overclaiming or pretending preview content is official.
- **Palette:** warm paper `#f4f1e9` and soft paper `#eae6dc` for editorial calm; deep ink `#111b2b` for authority; IEEE-compatible blue `#1477a7` / `#075276` for action and navigation; signal yellow `#f3c84b` for moments of energy and orientation.
- **Typography:** system sans for readable information and UI; Georgia serif italic for a restrained editorial voice on key words. No webfont dependency.
- **Layout paradigm:** asymmetric editorial composition with numbered section markers, strong horizontal rules, a dark hero card, split information bands, and varied section rhythm rather than identical cards.
- **Signature elements:** `SH` wordmark, yellow 24-hour stamp, “FIELD NOTE” hero card, numbered section indices, and the controlled terminal command kept only as a small footer easter egg.
- **Motion philosophy:** short rise-in for first-screen content only, functional countdown, native details accordions, and focus/hover feedback. `prefers-reduced-motion` disables all animation and transforms.

## Reference principles
The g-IGNITE reference helped validate a few transferable patterns: establish date/venue/duration immediately, use a clear event arc, make the track/steps content scannable, keep the main CTA persistent in navigation, and use credibility through real organizer/venue context. SyntaxHeist does not reuse its layout, text, artwork, logos, or visual identity.

## Asset decisions
Existing assets are sufficient. The full-color IEEE master brand and FISAT IEEE Student Branch mark are used together in a white lockup plate. The 300×139 FISAT campus photo is used once in the hero card, where it grounds the event in a real place. No new asset is required.

## Accessibility and implementation
Semantic headings, labelled controls, keyboard focus, relative project paths, accessible menu state, form error announcements, native `<details>` FAQs, alt text, reduced motion, and mobile-first breakpoints are retained. No framework, package, database, authentication, analytics, or build tool is introduced.
