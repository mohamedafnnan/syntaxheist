# SyntaxHeist

A responsive two-page site for **SyntaxHeist — 24-hour Hackathon**, organized by IEEE FISAT Student Branch. The event runs 20 March 2027, 10:00 AM to 21 March 2027, 10:00 AM at FISAT, Angamaly, Kerala.

## Stack

- Plain HTML5 for semantic page structure
- CSS3 for responsive layouts and the shared visual system
- Vanilla JavaScript for navigation, countdown, terminal interaction and registration validation
- Python's built-in `http.server` for dependency-free local serving

## Design and features

The visual direction is a FISAT overnight build sheet: dark pine, restrained leaf green, clear event copy and one real campus photograph shown at its native size. Official full-color IEEE and FISAT IEEE Student Branch marks are kept together on a contrasting plate. The landing page covers the brief, suggested tracks, unconfirmed prize details, venue directions, practical FAQs and organizer contact links.

The event runs from 10:00 AM on 20 March to 10:00 AM on 21 March 2027. Check-in begins at 9:15 AM. On mobile, the SyntaxHeist wordmark and menu stay sticky while the organizer marks scroll away in a separate strip. The countdown label is “Countdown,” and the timer uses Pixelify Sans. Both pages were checked at widths from 320 to 1280 pixels without horizontal overflow.

The `$ ./start_build --now` interaction is functional. The registration page’s primary action reads “Confirm Registration.” Its form provides field-level client-side validation and a local demo confirmation.

The visual refinement used Anthropic's [official frontend-design skill](https://github.com/anthropics/skills/tree/main/skills/frontend-design) (Apache License 2.0) as a critique of hierarchy, copy and generic template cues. The skill informed the design review only; it is not a site dependency or build step.

## Run locally

```bash
./serve.sh
```

Then open `http://localhost:3000`.

The registration form is a demonstration only. “Confirm Registration” checks entries in the browser and displays a local confirmation, but sends or saves no registration data. It is not an official event registration endpoint.
