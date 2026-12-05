# UTC Library Directory Prototype

Built by [akotechonline](https://github.com/akotechonline) as an improved version of the [UTC Library](https://www.utc.edu/library) user interface, user experience, and frontend.

This static HTML/CSS/JS prototype covers the Library home, Find Resources, Help, Services, About, related pages, and the staff directory. It keeps UTC fonts and colors (Oswald, Raleway, navy, gold) while refining layout, navigation, and page clarity.

## Goals

- Deliver a clearer UI/UX and frontend than the current live Library site experience
- Match UTC visual identity (Oswald / Raleway, navy `#112E51`, gold `#FDB736`)
- Cover the main Library site structure in a form that can move into Drupal later
- Share the same header, section sidebars, footer, and Need Help block on every page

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

- Library home: hero, catalog search, help links, hours, renovation note, and section links
- Section hub pages with card grids for live UTC content groups
- Hours tables for exam week and special schedules
- Searchable staff directory with department filters and profile pages
- Shared layout from `chrome.js` (nav, section sidebars, footer, Need Help)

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

Hub pages can map to Drupal menus and Views; directory filters to exposed Views filters; shared layout to theme regions. This repo is a front-end reference, not a Drupal theme.

## License / attribution

Frontend UI/UX redesign prototype by [akotechonline](https://github.com/akotechonline). Staff data and branding belong to UTC. Not an official production site.
