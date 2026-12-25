---
title: "Sentinel: Designing an Integrated Security Operations Platform"
summary: "How PROJECT SENTINEL frames an integrated security operations environment: conceptual architecture, workflow stages and evaluation objectives for a collaborative project still in development."
date: 2026-12-25
category: cybersecurity
tags: [Sentinel, SOC, SOAR, Cybersecurity, Architecture]
noteId: FN-001
cover: /img/sentinel.webp
coverAlt: "Data centre corridor with blue lights and a red glow — decorative studio photograph, not a Sentinel screenshot"
draft: true
publicDraft: true
---

> **Draft — architecture and design note.** PROJECT SENTINEL is a collaborative project of four
> members and remains in development. This note describes the planned architecture and the
> reasoning behind it. It does not claim that the components, integrations, detection coverage
> or metrics described here are implemented, tested or validated, and it reports no performance
> results.

## Overview

PROJECT SENTINEL is a collaborative cybersecurity project focused on designing an integrated
security operations environment.

The project brings together infrastructure, network security, security monitoring, incident
management, automation and Kubernetes security into a single simulated enterprise environment.
Rather than treating detection, investigation and response as isolated activities, Sentinel
explores how these components can work together through a coordinated security workflow.

The project is developed by a team of four members. Work is organised around technical areas,
while integration, testing and documentation are shared responsibilities. The [project
repository](https://github.com/Polodemanzana/PROJECT-SENTINEL) describes the project as in
development and states that it will be completed as components are deployed, integrated and
validated.

## Context & Objective

Security tools often operate independently.

A detection platform may identify suspicious activity, an investigation platform may provide
context, and response automation may execute actions. However, connecting these stages into a
coherent workflow introduces architectural and operational challenges: each tool has its own
data model, its own configuration and its own idea of what an event is.

The objective of Sentinel is to explore this integration through a controlled infrastructure
environment built around Proxmox. The question is not only whether individual tools work, but
how information can move between them without losing context, traceability or evidence.

This note describes the architecture as a design. It does not present a deployment log or a
record of completed validation.

## Environment

The infrastructure area is designed around the components listed below. They describe the
target architecture of the simulated environment. Individual components may be at different
stages of deployment and validation, so this note does not assert that all of them are already
operational.

| Component | Intended role in the environment |
| --- | --- |
| Proxmox VE | Virtualisation platform that hosts the simulated enterprise environment. |
| OPNsense | Network security, segmentation boundaries and an example control point for containment. |
| Active Directory | Identity and Windows infrastructure. |
| DNS and VLAN segmentation | Name resolution and logical separation between network segments. |
| DMZ and internal network zones | Separation between services that are exposed and internal assets. |
| Windows 11 clients | Endpoint side of the simulated enterprise environment. |
| Linux servers | Supporting services and server infrastructure. |
| HAProxy | Reverse proxy for controlled entry into published services. |

The environment is documented as a design so that infrastructure, detection, investigation and
Kubernetes security can be discussed in the same context. The repository records components as
they are deployed, integrated and validated; this note treats the environment as an
architecture at the time of writing.

## Architecture & Workflow

The central idea of Sentinel is a common workflow that connects discrete security activities.
The sequence below is conceptual: it describes the intended relationship between stages, not a
record of executed tests.

<figure class="diagram">
  <figcaption class="diagram-label"><span>Figure 1 — Conceptual Sentinel workflow</span><span>Design only</span></figcaption>
  <ol class="flow-diagram">
    <li><span class="flow-key">01</span><span class="flow-name">Controlled attack</span></li>
    <li><span class="flow-key">02</span><span class="flow-name">Detection</span></li>
    <li><span class="flow-key">03</span><span class="flow-name">Investigation</span></li>
    <li><span class="flow-key">04</span><span class="flow-name">Automation</span></li>
    <li><span class="flow-key">05</span><span class="flow-name">Containment</span></li>
    <li><span class="flow-key">06</span><span class="flow-name">Dashboard</span></li>
    <li><span class="flow-key">07</span><span class="flow-name">Evidence &amp; metrics</span></li>
  </ol>
  <p class="diagram-note">Conceptual sequence. No attack scenarios, detections or response actions are reported as executed in this note.</p>
</figure>

1. **Controlled attack.** Simulated activity in a controlled part of the environment provides
   the starting point for the workflow. Its purpose is to give the detection and response
   stages something to observe under known conditions.
2. **Detection.** Detection surfaces named in the project areas — Suricata, Wazuh and Zeek —
   are intended to produce visibility of network and endpoint activity. Cowrie belongs to the
   same area as a honeypot designed to observe interactions with exposed services.
3. **Investigation.** TheHive, Cortex and MISP are intended to give analysts a place to open,
   organise and enrich an investigation, turning a single alert into a case with context.
4. **Automation.** Shuffle and Python scripts are intended to connect tools and execute
   repetitive steps in the workflow. Automation is treated as a support for the analyst, not
   as a replacement for analyst judgement.
5. **Containment.** A network control point such as OPNsense is the planned example for
   containment actions. The project treats consequential actions as candidates for human
   validation before execution.
6. **Dashboard.** A custom dashboard, built with React and a Python/FastAPI backend, is
   intended to centralise the security status of the project and make activity visible in one
   place.
7. **Evidence and metrics.** The final stage represents the documentation of what happened and
   the evaluation of the workflow. Evidence and metrics are collection targets, not results
   already obtained.

Taken together, the stages describe an intended control loop. The design value lies in the
connections between them: a detection without context is hard to investigate, an investigation
without evidence is hard to audit, and a response without coordination is hard to trust.

## Technical Areas

Work in Sentinel is organised around four main technical areas. Each area contributes a
different part of the platform.

### Infrastructure & Networking

This area provides the foundation: Proxmox VE as the virtualisation layer, OPNsense for
network security, Active Directory for identity and Windows infrastructure, DNS and VLAN
segmentation, DMZ and internal network zones, Windows 11 clients, Linux servers and HAProxy.
Without a defined network and identity baseline, the other areas have no stable environment
to observe or protect.

### SOC & Threat Detection

The SOC and detection area covers Wazuh, Suricata, Zeek and Cowrie. Its role is to generate
visibility across endpoints, network traffic and exposed services, and to provide the alerts
and telemetry that start an investigation. A separate note in this collection (FN-002, *Building a
Layered Detection Architecture*) describes this area in more detail.

### Incident Management & SOAR

This area covers TheHive, Cortex, MISP, Shuffle and Python. Its role is to organise
investigations, enrich indicators, coordinate tooling and support controlled response
workflows. It represents the transition from an alert to a structured case and, when
appropriate, to an action.

### Kubernetes & Cloud Security

The Kubernetes and cloud security area covers K3s, Argo CD, Falco, Trivy, Kyverno, Prometheus,
Grafana and Loki. Its purpose is to extend security monitoring and policy thinking beyond
traditional endpoints and network infrastructure, into container workloads and cloud-native
tooling.

Two further areas cut across the four main ones: the custom dashboard and the integration and
validation work. They are shared concerns rather than isolated components, which is why
integration, testing and documentation appear as shared responsibilities across the team.
FN-004 in this collection, *Extending Security Monitoring to Kubernetes*, explores the
Kubernetes area in more detail.

## Project Objectives

The project aims to evaluate whether an integrated workflow can improve the way security
operations are organised in the simulated environment. The evaluation objectives are:

| Metric or objective | What it is intended to evaluate | Status |
| --- | --- | --- |
| Mean Time to Detect (MTTD) | Time between the start of controlled activity and its detection. | Evaluation objective only |
| Mean Time to Respond (MTTR) | Time between detection and a coordinated response step. | Evaluation objective only |
| Detection effectiveness | Whether the telemetry and detections provide useful coverage of controlled activity. | Evaluation objective only |
| False-positive rate | How much noise the detection layer produces in the simulated environment. | Evaluation objective only |
| Integration between security tools | Whether context and evidence can move between stages without manual gaps. | Evaluation objective only |

These are evaluation objectives, not achieved results. At the time of writing, no metric values
are reported here. Measurement only becomes meaningful once components are deployed, integrated
and validated, and when attack scenarios and evidence are recorded in the repository.

## Lessons Learned

The architectural work highlights several considerations. They are design lessons from
planning and documentation, not conclusions drawn from completed production tests.

- **Clear component boundaries.** Each tool should have a defined responsibility. When a
  component tries to do detection, investigation and response at the same time, the workflow
  becomes harder to reason about and harder to debug.
- **Integration contracts.** Connections between tools should be explicit: what data is sent,
  in which format, when, and what happens when a request fails. An integration that exists
  only as an undocumented script is fragile.
- **Network segmentation.** Separating zones such as DMZ and internal networks limits
  uncontrolled movement and makes network telemetry easier to interpret.
- **Centralised monitoring.** Visibility spread across unrelated consoles increases the time
  needed to understand an event. A common view, even a simple one, helps connect signals.
- **Evidence preservation.** Investigation and response steps should leave a record. Preserving
  original event information is as important as producing an alert.
- **Coordinated response.** Response actions should be deliberate, traceable and, where
  consequential, reviewed by a person before execution.

Because the project is still in development, these points remain design principles to test
and refine as the platform evolves. They are not presented as validated outcomes.

## References

- [PROJECT SENTINEL — public repository](https://github.com/Polodemanzana/PROJECT-SENTINEL)
- [PROJECT SENTINEL — Architecture](https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/ARCHITECTURE)
- [PROJECT SENTINEL — Documentation](https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/DOCUMENTATION)
- [Proxmox VE documentation](https://pve.proxmox.com/pve-docs/)
- [OPNsense documentation](https://docs.opnsense.org/)
