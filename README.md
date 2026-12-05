# UTC Library Directory Prototype

A static front-end redesign of the [UTC Library Directory](https://www.utc.edu/library/about/directory) and related About pages. Built as a brand-faithful HTML/CSS/JS prototype using University of Tennessee at Chattanooga fonts and colors.

## Goals

- Preserve UTC visual identity (Oswald / Raleway, navy `#112E51`, gold `#FDB736`)
- Improve directory browse/search UX while keeping a Drupal-friendly structure
- Provide linked staff profile and department pages with shared chrome (header, sidebar, footer, Need Help)

## Pages

| Page | File | Description |
|------|------|-------------|
| Library Home | `library.html` | Entry point into Library section |
| About | `about.html` | Overview, quick links, mission, values |
| Directory | `index.html` | Searchable staff directory with department filters |
| Department | `department.html?slug=…` | Department roster |
| Profile | `profile.html?id=…` | Individual staff profile |

## Features

- Shared site chrome injected by `chrome.js` (UTC header, About sidebar, footer, Need Help tab)
- Client-side search and department filtering for staff
- List / grid directory views
- Breadcrumb navigation across Library → About → Directory → person
- Responsive layout with mobile sidebar collapse
- Footer matching the live UTC Library About structure (library contacts, campus links, legal strip)

## Stack

- Static HTML, CSS, and vanilla JavaScript (no build step)
- Staff data in `staff-data.json` (also embedded via `data.js` for local use)
- Google Fonts: Oswald + Raleway

## Local development

Requires [Node.js](https://nodejs.org/) (for a simple static server).

```bash
npx --yes serve -l 8765 .
```

Then open:

- Directory: http://127.0.0.1:8765/
- About: http://127.0.0.1:8765/about.html
- Library: http://127.0.0.1:8765/library.html

Example profile deep link:

```text
http://127.0.0.1:8765/profile.html?id=tim-gritten
```

## Project structure

```text
.
├── about.html          # About the UTC Library
├── library.html        # Library landing
├── index.html          # Staff directory
├── department.html     # Department view
├── profile.html        # Staff profile view
├── styles.css          # Shared styles / brand tokens
├── chrome.js           # Header, sidebar, footer, help tab
├── app.js              # Directory search / filter / render
├── department.js       # Department page logic
├── profile.js          # Profile page logic
├── data.js             # Embedded staff dataset helper
├── staff-data.json     # Source staff JSON
└── staff-data.min.json # Minified staff JSON
```

## Brand tokens

Defined in `styles.css`:

| Token | Value | Use |
|-------|-------|-----|
| `--utc-blue` | `#112e51` | Primary brand / headers / buttons |
| `--utc-gold` | `#fdb736` | Accents, CTAs, underlines |
| `--utc-ltblue` | `#e7eaee` | Light surfaces |
| `--font-display` | Oswald | Headings |
| `--font-body` | Raleway | Body copy |

## Drupal notes

This prototype is intentionally close to patterns that map well to Drupal:

- Directory filters ≈ Views with exposed filters / taxonomy
- Staff cards / profiles ≈ content types + fields
- Shared chrome ≈ theme regions / blocks
- About tiles and footer ≈ block layout / menus

No Drupal theme or module code is included here; this repo is the UX/UI reference.

## License / attribution

Prototype for University of Tennessee at Chattanooga Library UX exploration. Staff data and branding belong to UTC. Not an official UTC production site.
