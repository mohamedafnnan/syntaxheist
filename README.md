# SyntaxHeist

**A responsive event website for a 24-hour open-technology hackathon hosted by IEEE FISAT Student Branch.**
The site brings event information and a registration-form demo together in one place.

[Open the live site](https://mohamedafnnan.github.io/syntaxheist/) · [View the registration demo](https://mohamedafnnan.github.io/syntaxheist/register.html) · [Browse the source](https://github.com/mohamedafnnan/syntaxheist)

## Event details

| Event | Details |
| --- | --- |
| **When** | 20 March 2027, 10:00 AM to 21 March 2027, 10:00 AM IST |
| **Check-in** | From 9:15 AM on 20 March |
| **Where** | FISAT, Angamaly, Kerala |
| **Who can join** | Current college students; solo participants and teams of up to four |
| **Format** | In-person, open-technology hackathon |

The event page covers build tracks, the schedule, travel guidance, rules, judging criteria, prizes and recognition, and FAQs.

**Registration note:** The form is a front-end demo. It validates entries in the browser but does not send or save them, so it does not register a team. For the official registration link, contact [IEEE FISAT Student Branch](mailto:fisatieeesb@gmail.com).

## Project highlights

The site uses semantic HTML, CSS, and vanilla JavaScript, with no front-end framework or build step.

- **Two responsive pages:** An event landing page and a team registration demo adapt from narrow mobile screens to desktop.
- **Mobile navigation:** At mobile widths, the SyntaxHeist wordmark and menu stay sticky while the organizer logos scroll away in a separate strip.
- **Countdown and menu:** The countdown shows time until the event, time remaining during it, or that it has ended. Press Escape to close the menu.
- **Team form validation:** Required team-member details adjust to the selected team size. Each additional member needs a name and email address.
- **Accessible interaction details:** The pages include a skip-to-content link, semantic landmarks, labelled form fields, and inline validation messages.
- **Deployment:** The static site is published with GitHub Pages.

Have a question about the project or want to collaborate? [Reach me on GitHub](https://github.com/mohamedafnnan).

## Responsive testing

Both pages were checked in Chromium at 12 viewport widths. The range was 320 to 1280 pixels. Neither page had horizontal overflow. The mobile sticky header, logo strip, and menu were also checked while scrolling.

## Run locally

The site files are in `public/`. Start the local server with:

```bash
./serve.sh
```

Then open <http://localhost:3000>.

## Usage & customization

- Edit event copy, schedule, FAQs, and styles inside `public/` (`index.html`, `register.html`, and linked CSS/JS assets).
- Pushing changes to the default branch updates the published GitHub Pages site automatically.

