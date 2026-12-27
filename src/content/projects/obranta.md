---
code: EXP-003
name: Obranta
category: Business Management Desktop Application
description: "Obranta is a desktop business management application designed to centralize the day-to-day operations of construction businesses, bringing financial management, project tracking, inventory, teams and documentation into one integrated environment."
status: "Private Project / Developed Independently"
overview:
  - "Obranta is a desktop business management application designed to centralize the day-to-day operations of construction businesses, bringing financial management, project tracking, inventory, teams and documentation into one integrated environment."
  - "The application is a private project developed independently. It is built as an Electron desktop application with a React and TypeScript renderer, and stores its business data locally with Prisma and SQLite. The screenshots on this page are authentic captures of the running application; they show a fictional demonstration workspace created for testing and presentation."
  - "Its modules are organised around the daily work of a construction business: finances, work and profitability, materials and purchasing, machinery and vehicles, teams, quality, documentation and operational indicators."
contribution: "Private project: independent design, development and documentation. The source code is not public."
highlights:
  - "Budgets, invoices and financial management: Budgets, invoices, clients and financial control in one integrated module."
  - "Work management and profitability: Track work and analyse the profitability of projects and jobs."
  - "Materials, inventory and purchasing: Manage materials, stock and purchasing processes."
  - "Machinery, tools and vehicles: Keep organised records of machinery, tools and company vehicles."
  - "Teams and daily reports: Organise teams, collaborators and daily work reports."
  - "Quality and incidents: Manage quality processes, incidents and corrective work."
  - "Documents and digital signatures: Centralise document management and digital signatures."
  - "PDF generation and previews: Generate PDF documents and preview them inside the application."
  - "Analytics and indicators: Show analytics and operational indicators for day-to-day oversight."
architecture:
  - "Electron desktop application: Electron provides the desktop shell that hosts the application."
  - "React and TypeScript renderer: The user interface is built with React and TypeScript and bundled with Vite."
  - "Domain, application and infrastructure separation: Business rules, application use cases and infrastructure concerns are kept in separate layers so the core logic stays independent from the interface and persistence details."
  - "IPC and secure preload communication: The renderer reaches privileged desktop capabilities through a controlled preload bridge and IPC channels instead of direct access to Node.js."
  - "Prisma and SQLite persistence: Prisma manages the local SQLite database and its schema, providing structured data access and explicit relationships."
  - "React Query, Zod and automated testing: React Query organises data access in the renderer, Zod validates data at application boundaries, and automated tests support safe changes."
decisions:
  - "Desktop architecture: Electron provides the desktop shell, while the React and TypeScript renderer reaches privileged capabilities through a controlled preload bridge and IPC channels instead of direct Node.js access."
  - "Local database: Prisma and SQLite keep business data in a local database with explicit schema relationships and structured data access."
  - "Modular domain structure: Domain, application and infrastructure stay separated so core business rules remain independent from the interface and persistence details."
  - "Validation: Zod schemas validate data at application boundaries before it reaches business logic or persistence."
  - "Testing approach: Automated tests support safe changes to the application, while React Query organises renderer data access and Zod validates application boundaries."
  - "Privacy by design: The project is private and stores its data locally. Published screenshots use fictional demonstration data; no real customer, financial or operational information is exposed."
tech: [Electron, React, TypeScript, Vite, Prisma, SQLite, React Query, Zod, PDFMake]
image: /img/projects/obranta/obranta-dashboard.webp
imageAlt: "Obranta desktop dashboard in a dark theme showing the financial panel, sidebar modules, document alerts and a fictional Reformas Gautier demo workspace"
imageCaption: "Obranta dashboard — authentic application screenshot using fictional demo data."
imageWidth: 1919
imageHeight: 1079
screenshots:
  - src: /img/projects/obranta/obranta-budgets.webp
    code: UI-02
    module: Budgets
    alt: "Obranta budgets screen with summary counters, search and status filters, and a fictional accepted budget row for the demo client Nostradamus (Carlos)"
    caption: "Budget management with status counters, filters and a fictional demonstration budget."
  - src: /img/projects/obranta/obranta-invoices.webp
    code: UI-03
    module: Invoices
    alt: "Obranta invoices screen listing five fictional demo invoices with numbers, client Nostradamus (Carlos), dates, status labels and amounts"
    caption: "Invoice list with issued and cancelled records, due dates and fictional demonstration values."
  - src: /img/projects/obranta/obranta-works.webp
    code: UI-04
    module: Work & profitability
    alt: "Obranta works profitability screen with financial indicators, filters and empty chart panels for work income, costs and estimated profit"
    caption: "Work profitability view with filters, indicators and chart panels for active works."
  - src: /img/projects/obranta/obranta-materials.webp
    code: UI-05
    module: Materials & inventory
    alt: "Obranta materials and inventory summary with stock indicators, filters and tabs for materials, purchases, movements, categories and reports"
    caption: "Materials and inventory summary with stock indicators, filters and purchasing views."
  - src: /img/projects/obranta/obranta-intelligence.webp
    code: UI-06
    module: Business intelligence
    alt: "Obranta business intelligence screen showing management indicators, a period comparison notice, financial chart and management alerts with fictional task dates"
    caption: "Business intelligence with management indicators, comparison notice and operational alerts."
  - src: /img/projects/obranta/obranta-settings.webp
    code: UI-07
    module: Workspace settings
    alt: "Obranta settings screen showing visual theme choices, light and dark modes, accent colour control, density options and a live preview"
    caption: "Workspace appearance settings with themes, density, accent colour and live preview."
order: 0
draft: false
accent: warm
---

Obranta is a private, independently developed desktop business management application. This project file documents its scope and architecture. The application screenshots show a fictional demonstration workspace created for testing and presentation; no public repository, source code or real customer data is published here.
