# UTC Library Directory Prototype

A static front-end redesign of the [UTC Library](https://www.utc.edu/library) website — home, Find Resources, Help, Services, About, and related subpages — plus the staff directory. Built as a brand-faithful HTML/CSS/JS prototype using University of Tennessee at Chattanooga fonts and colors.

## Goals

- Preserve UTC visual identity (Oswald / Raleway, navy `#112E51`, gold `#FDB736`)
- Cover the main Library site information architecture in a Drupal-friendly structure
- Shared chrome across pages (header, section sidebars, footer, Need Help)

## Site map

| Section | File(s) |
|---------|---------|
| Library Home | `library.html` |
| Find Resources | `resources.html` |
| Help | `help.html`, `contact.html`, `research-guides.html`, `tutorials.html`, `workshops.html` |
| Services | `services.html` |
| About | `about.html`, `hours.html`, `maps.html`, `history.html`, `jobs.html` |
| Directory | `index.html`, `department.html`, `profile.html` |
| Audiences | `students.html`, `faculty.html`, `visitors.html` |

Top navigation and “I am…” / Quick Links point to these local pages. Some deep service links still open live UTC URLs where a full leaf page is not prototyped yet.

## Features

- Library home with brand hero, catalog search, assistance, hours, renovation spotlight, and section destinations
- Section hubs with card grids matching live UTC content groupings
- Hours tables for exam-week / special schedules
- Searchable staff directory with department filters and profile pages
- Shared chrome from `chrome.js` (nav, section sidebars, footer, Need Help)

## Stack

- Static HTML, CSS, and vanilla JavaScript (no build step)
- Staff data in `staff-data.json` (also via `data.js`)
- Google Fonts: Oswald + Raleway

## Local development

Requires [Node.js](https://nodejs.org/).

```bash
npx --yes serve -l 8765 .
```

Then open:

- Home: http://127.0.0.1:8765/library.html
- Directory: http://127.0.0.1:8765/
- About: http://127.0.0.1:8765/about.html
- Find Resources: http://127.0.0.1:8765/resources.html
- Help: http://127.0.0.1:8765/help.html
- Services: http://127.0.0.1:8765/services.html

## Brand tokens

| Token | Value | Use |
|-------|-------|-----|
| `--utc-blue` | `#112e51` | Primary brand |
| `--utc-gold` | `#fdb736` | Accents / CTAs |
| `--utc-ltblue` | `#e7eaee` | Light surfaces |
| `--font-display` | Oswald | Headings |
| `--font-body` | Raleway | Body |

## Drupal notes

Hub pages map cleanly to Drupal menus + Views/blocks; directory filters ≈ exposed Views filters; shared chrome ≈ theme regions. This repo is the UX/UI reference, not a Drupal theme.

## License / attribution

Prototype for UTC Library UX exploration. Staff data and branding belong to UTC. Not an official production site.
