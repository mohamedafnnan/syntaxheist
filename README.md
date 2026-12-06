# SyntaxHeist

A responsive, two-page site for **SyntaxHeist — 24-hour Hackathon**, organized by IEEE FISAT Student Branch. The event runs 20 March 2027, 10:00 AM to 21 March 2027, 10:00 AM at FISAT, Angamaly, Kerala.

## Stack

- Plain HTML5 for semantic page structure
- CSS3 for the responsive visual system
- Vanilla JavaScript for mobile navigation and registration validation/confirmation
- Python's built-in `http.server` for dependency-free local serving

## Notable features

The site is a restrained field terminal: a near-black canvas, signal-lime status marks, hard rules, monospace event data, and an asymmetric editorial hierarchy. Official full-color IEEE and FISAT IEEE Student Branch marks sit together on a light plate; a real FISAT campus photograph appears only in the venue section. The landing page covers the brief, tracks, award categories, schedule, directions, FAQs, and contacts. Registration has its own practical form, field-level validation, and a clearly local confirmation state.

## Run locally

```bash
./serve.sh
```

Then open `http://localhost:3000`.

The form is a demonstration only. It checks entries in the browser and displays a confirmation, but sends or saves no registration data. It is not a production submission endpoint.
