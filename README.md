# SyntaxHeist

A responsive static event website for a **24-hour open-technology hackathon** hosted by **IEEE FISAT Student Branch**, bringing event details and a client-side team registration demo together with zero build step.

![HTML5](https://img.shields.io/badge/HTML5-semantic-E34F26?logo=html5&logoColor=fff) ![CSS3](https://img.shields.io/badge/CSS3-responsive-1572B6?logo=css3&logoColor=fff) ![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=000) ![Pages](https://img.shields.io/badge/deploy-GitHub%20Pages-222?logo=github)

[Live site](https://mohamedafnnan.github.io/syntaxheist/) · [Registration demo](https://mohamedafnnan.github.io/syntaxheist/register.html) · [Source](https://github.com/mohamedafnnan/syntaxheist)

---

## ✨ Features

- **Two responsive pages:** Event landing page and team registration demo adapted from narrow mobile screens to desktop
- **Sticky mobile navigation:** Wordmark and menu stay pinned while organizer logos scroll away in a separate strip
- **Live countdown & accessible menu:** Shows time until start, time remaining, or ended; press `Esc` to close the menu
- **Dynamic team form validation:** Required fields adapt to the selected team size with inline validation messages
- **Accessibility:** Skip-to-content link, semantic landmarks, and properly labelled inputs
- **Zero-build deployment:** Published directly via GitHub Pages

---

## 📅 Event Details

| Event | Details |
| :--- | :--- |
| **When** | 20 March 2027, 10:00 AM to 21 March 2027, 10:00 AM IST |
| **Check-in** | From 9:15 AM on 20 March |
| **Where** | FISAT, Angamaly, Kerala |
| **Who can join** | Current college students; solo participants and teams of up to four |
| **Format** | In-person, open-technology hackathon |

The event page covers build tracks, schedule, travel guidance, rules, judging criteria, prizes, and FAQs.

> **Registration note:** The form is a front-end demo. It validates entries in the browser but does not send or save submissions. For official registration, contact [IEEE FISAT Student Branch](mailto:fisatieeesb@gmail.com).

---

## 🚀 Quick Start

```bash
./serve.sh
```

Then open <http://localhost:3000>.

---

## 📁 Folder Structure

```text
syntaxheist/
├── public/
│   ├── index.html       # Event landing page
│   └── register.html    # Team registration demo
├── serve.sh             # Local preview server script
└── README.md
```

---

## ✅ Testing & Customization

- Checked in Chromium across **12 viewport widths** (320 px to 1280 px) with zero horizontal overflow; verified sticky header, logo strip, and menu behavior while scrolling.
- Edit event copy, schedule, FAQs, and styles inside `public/`.
- Pushing to the default branch updates the live GitHub Pages site automatically.

Questions or collaboration? [Reach me on GitHub](https://github.com/mohamedafnnan).
