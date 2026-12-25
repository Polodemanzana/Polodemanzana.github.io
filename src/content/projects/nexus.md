---
code: EXP-002
name: NEXUS
category: Personal project
description: "A local-first personal knowledge operating system: notes, a technical vault, projects, resources, a knowledge graph and an AI assistant that answers with citations from your own documents."
status: In development
overview:
  - "NEXUS is a personal knowledge system designed to run locally on a user's computer. Notes, folders, tags, technical references, projects and resources live in a single SQLite database and a local data folder. There is no account, no server and no telemetry."
  - "The application combines a React and TypeScript interface with a local Node.js service and a Tauri 2 desktop shell. Its interface is written in Spanish and uses a wooden-library visual identity: deep walnut, parchment, brushed brass and forest green, with a dark and a light theme."
  - "The public repository lists the implemented areas, the architecture documents and the tests. The desktop installer workflow is prepared to build the Windows executable in GitHub Actions; the local Rust build is documented as not verified in the development environment."
contribution: "Personal project: design, development and documentation."
highlights:
  - "Notes and folders: Markdown editor with edit, split and preview modes, wiki links with backlinks, tags, favourites, archive and bulk actions."
  - "Search and structure: SQLite FTS5 global search, templates, a technical vault for commands and configurations, projects and resources."
  - "Knowledge graph and Universe: stored relations shown in a Cytoscape graph and a structured knowledge map."
  - "Local AI assistant: hybrid retrieval with citations, support for Ollama and OpenAI-compatible providers, and an offline lexical fallback. It answers only from the user's documents."
  - "Data protection: backups with SHA-256 manifests, restore validation and a pre-restore snapshot; Markdown export and import."
  - "Packaging: desktop shell in Tauri 2, a Windows installer workflow in GitHub Actions, and a portable browser package."
tech: [TypeScript, React, Vite, Tailwind CSS, Tauri 2, Node.js, SQLite]
repo: https://github.com/Polodemanzana/Nexus
image: /img/projects/nexus-dashboard.webp
imageAlt: "NEXUS desktop interface showing the dark wooden-library dashboard with empty note counters"
imageCaption: "NEXUS dashboard — own project screenshot (repository docs/images)"
screenshots:
  - src: /img/projects/nexus-dashboard.webp
    alt: "NEXUS dashboard in the dark wooden-library theme, with sidebar navigation, counters and empty-state panels"
    caption: "Dashboard — dark theme. The library is empty in this capture."
  - src: /img/projects/nexus-universe.webp
    alt: "NEXUS Universe view with knowledge territories listed on the left and an empty universe panel in the centre"
    caption: "Knowledge Universe — territories view, empty library."
order: 1
draft: false
---

NEXUS is listed as a personal project in the archive because its repository documents the scope, the implemented areas and the open limits. The screenshots on this page are taken from the project's own repository; they show the empty demo library.
