# Personal Portfolio — Pol Gautier

A personal portfolio built with **Astro, TypeScript, and CSS**, showcasing my journey in IT, systems administration, networking, and cybersecurity.

The website brings together my technical projects, hands-on labs, and cybersecurity write-ups in one place.

Designed as a lightweight static website, with no backend, analytics, or external runtime services.

## Features

- TIME / ARCHIVE visual identity: a cinematic photo studio and archive, with custom CSS and self-hosted fonts
- About, experience, academic record and technical inventory
- Project archive: PROJECT SENTINEL featured dossier, documented project files including Obranta and NEXUS, and a separate homelab lab series
- Field Notes: numbered technical write-ups with categories, metadata, article template, contents and article navigation
- Customizable content through Markdown and TypeScript
- Automated deployment workflow for GitHub Pages

## Tech Stack

- [Astro](https://astro.build/)
- TypeScript
- HTML and CSS
- Markdown
- Git and GitHub Actions
- GitHub Pages

## Getting Started

### Prerequisites

- Node.js 24 (recommended)
- npm

### Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/Polodemanzana/Polodemanzana.github.io.git
cd Polodemanzana.github.io
npm install
```

Start the local development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually `http://localhost:4321`.

### Build

Check the project and generate the production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The generated website is available in the `dist/` directory.

## Project Structure

```text
src/
├── components/           Header, Footer, Seo, Hero, SentinelCollection, SentinelFlow, SentinelMap, ContactLinks...
├── content/
│   ├── labs/             homelab lab files (HL-01 ...)
│   ├── projects/         documented project files (Obranta, NEXUS)
│   ├── sentinel/         PROJECT SENTINEL record
│   └── writeups/         Field Notes Markdown files
├── data/                 skills, experience, education, credentials, archive and Field Notes categories
├── layouts/              Base.astro
├── lib/                  writeups.ts helpers (codes, dates, reading time)
├── pages/                index, projects, homelab, writeups, 404
├── styles/               tokens.css, base.css, layout.css
└── config.ts

public/
├── fonts/                self-hosted fonts (Cormorant Garamond, Manrope, IBM Plex Mono)
├── img/                  original photographic scenes in WebP (studio, archive, Sentinel...)
├── favicon.svg
└── og-image.jpg
.github/
└── workflows/
```

## Customization

Most of the portfolio content can be edited without changing the site's core components.

| Content | Location |
|---|---|
| Personal details and links | `src/config.ts` |
| PROJECT SENTINEL | `src/content/sentinel/overview.md` |
| Skills and technologies | `src/data/skills.ts` |
| Experience | `src/data/experience.ts` |
| Education | `src/data/education.ts` |
| Verified credentials and professional development | `src/data/credentials.ts` |
| Project archive and homelab | `src/data/archive.ts` |
| Field Notes categories | `src/data/fieldnotes.ts` |
| Field Notes (write-ups) | `src/content/writeups/` |
| Project files | `src/content/projects/` |
| Homelab lab files | `src/content/labs/` |
| Pending homelab topics | `src/data/archive.ts` |
| Design tokens and global styles | `src/styles/` |

Review placeholder content before publishing and ensure that all project descriptions accurately reflect your own work and contributions.

## Projects and Homelab

- `/projects/` is the project archive. `/projects/sentinel/` is the featured dossier, built from `src/content/sentinel/overview.md`.
- Project files live in `src/content/projects/*.md` and generate `/projects/<slug>/`. Entries with `draft: true` are not listed or routed. Selected projects with reviewable documentation are published. Public repositories are linked where available; private projects are marked and documented with scope only. NEXUS uses real screenshots taken from its own repository (`public/img/projects/`). Obranta is private and uses authentic application screenshots with a clearly labelled fictional demonstration workspace; no public repository is linked.
- Homelab entries live in `src/content/labs/*.md` and generate `/homelab/<slug>/`. Each entry includes overview, objective, environment, architecture, configuration, experiments, findings, lessons and related Field Notes. The index is `/homelab/`.
- Topics without enough documentation are listed in `src/data/archive.ts` as pending documentation only. They do not get a lab page.
- Technical status distinguishes what the repository documents as existing or validated in staging, what is in development and what is planned. No metric values or test results are added without repository evidence.
- Related Field Notes are linked from the project pages. Sentinel Field Notes marked as public drafts are listed in the Field Notes archive with a DRAFT label while they remain work in progress.

## Field Notes

Field Notes are Markdown files in `src/content/writeups/`. Entries with `demo: true` are never published. Entries with `draft: true` are hidden by default unless they also set `publicDraft: true`.

```yaml
---
title: "Note title"
summary: "One or two sentences shown in the index and at the top of the note."
date: 2026-01-15
category: blue-team   # blue-team | cybersecurity | homelab | systems-infrastructure | networking | automation-scripting
tags: [Wazuh, Linux]
readingTime: 6        # optional; estimated from the text if omitted
noteId: FN-001        # optional; assigned automatically by date order if omitted
cover: /img/desk.webp # optional
coverAlt: "Image description"
draft: true           # true keeps the note in DRAFT status
publicDraft: true     # set true only for an intentional public draft
---
```

Recommended sections (all optional): Overview; Context & Objective; Environment; Tools & Technologies; Investigation / Implementation; Findings & Evidence; Lessons Learned; References.

Supported blocks: fenced code blocks, tables, images stored in `public/img/`, blockquotes for notes and warnings, and raw HTML callouts such as `<aside class="note-warning">...</aside>`.

### Draft visibility

- Reviewed notes have `draft: false`.
- Public drafts have `draft: true` and `publicDraft: true`. They appear in `/writeups/` with a DRAFT label, generate their own route, are included in the sitemap, and show a work-in-progress notice.
- Internal drafts have `draft: true` without `publicDraft`. They are excluded from `/writeups/`, article routes and the sitemap.
- Template/demo entries have `demo: true` and are never published.

Do not commit internal templates, internal drafts, confidential data, private IPs, credentials or content from the internship environment.

To change a note's visibility later:

1. Confirm the content is accurate and the date is set (`date`).
2. Keep `noteId` (`FN-001`, `FN-002`...).
3. Set `publicDraft: true` for a public draft, or set `draft: false` for a reviewed note.
4. Run `npm run build` and check that the note appears in `/writeups/` and generates its own route.

## Deployment

This repository is intended to be published through **GitHub Pages**.

1. Open the repository's **Settings → Pages**.
2. Select **GitHub Actions** as the deployment source.
3. Check the workflow in `.github/workflows/deploy.yml`.
4. Push your changes to `main`.
5. Check the **Actions** tab to verify that the build and deployment succeed.

The expected website URL is:

**https://polodemanzana.github.io/**

## Security

- Do not commit API keys, passwords, tokens, or other secrets.
- Keep local environment files out of version control.
- Do not publish confidential information from internships, employers, or client environments.
- Use sanitized examples and lab environments for security write-ups.

## Author

**Polodemanzana**

Interested in cybersecurity, systems administration, networking, and infrastructure.

- GitHub: [@Polodemanzana](https://github.com/Polodemanzana)