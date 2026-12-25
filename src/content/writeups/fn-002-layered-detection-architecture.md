---
title: "Building a Layered Detection Architecture"
summary: "A conceptual view of the layered detection design for PROJECT SENTINEL: complementary telemetry from Wazuh, Suricata, Zeek and Cowrie, and the context needed to turn events into useful signals."
date: 2026-12-25
category: blue-team
tags: [Sentinel, Wazuh, Suricata, Zeek, Cowrie, Detection]
noteId: FN-002
cover: /img/homelab.webp
coverAlt: "Network and server cabinet lit by a warm lamp and blue status lights — decorative studio photograph, not monitoring evidence"
draft: true
publicDraft: true
---

> **Draft — design note.** This note explores the detection layer designed for PROJECT SENTINEL,
> a collaborative project of four members that remains in development. It describes intended
> responsibilities and conceptual relationships. It does not present detection rules, alert
> examples, attack detections or validated coverage, and no monitoring results are reported.

## Overview

This note explores the detection layer designed for PROJECT SENTINEL.

The objective is to combine different types of security telemetry to provide broader visibility
across endpoints and network activity. The detection layer is one of the four main technical
areas of the project; FN-001 in this collection, *Sentinel: Designing an Integrated Security
Operations Platform*, describes how it fits into the overall workflow.

## Context & Objective

A single detection source cannot provide complete visibility into an infrastructure
environment.

Endpoint monitoring, network intrusion detection and network analysis offer different
perspectives. An endpoint sensor can describe what a process or user did on a host. A network
sensor can describe conversations and protocols on the wire. A honeypot can describe attempts
to interact with a service that is deliberately exposed for observation.

Sentinel explores how these sources can contribute to a coordinated detection workflow rather
than remaining separate consoles with unrelated alerts. The objective is conceptual clarity
first: define what each source is responsible for, what it can show and what it cannot show on
its own.

## Tools & Technologies

The detection area names four tools in the public project documentation. The responsibilities
below describe what each tool is intended to contribute.

### Wazuh

- Endpoint security monitoring.
- Log collection and analysis.
- Security event visibility.
- Alert generation.

Wazuh represents the endpoint and log side of the detection layer. Its intended value is
visibility into what happens on monitored systems and into the log sources collected from the
environment.

### Suricata

- Network intrusion detection.
- Network traffic inspection.
- Detection of suspicious network activity.

Suricata represents signature and inspection-based network detection. Its intended value is
visibility into traffic crossing monitored network points.

### Zeek

- Network security monitoring.
- Connection and protocol metadata.
- Network activity analysis.

Zeek represents rich network metadata. Its intended value is context: connection records and
protocol metadata that help an analyst understand what happened between two hosts, beyond a
single signature match.

### Cowrie

- SSH/Telnet honeypot functionality.
- Observation of interactions with exposed services.
- Collection of activity for controlled security analysis.

Cowrie represents controlled observation of attempted interaction with exposed services. Its
intended value is visibility into activity that would otherwise be invisible, in a contained
and documented way.

## Detection Architecture

The detection design is layered because each source answers a different question. The diagram
below shows the intended relationship between telemetry sources and tools.

<figure class="diagram">
  <figcaption class="diagram-label"><span>Figure 1 — Complementary telemetry sources</span><span>Conceptual design</span></figcaption>
  <div class="source-map">
    <div class="source-row">
      <span class="source-name">Endpoint telemetry</span>
      <span class="source-arrow">→</span>
      <span class="source-tool"><strong>Wazuh</strong><span>Endpoint monitoring, log collection and analysis, alert generation</span></span>
    </div>
    <div class="source-row">
      <span class="source-name">Network traffic</span>
      <span class="source-arrow">→</span>
      <span class="source-tool"><strong>Suricata</strong><span>Traffic inspection, network intrusion detection</span></span>
    </div>
    <div class="source-row">
      <span class="source-name">Network metadata</span>
      <span class="source-arrow">→</span>
      <span class="source-tool"><strong>Zeek</strong><span>Connection and protocol metadata, network activity analysis</span></span>
    </div>
    <div class="source-row">
      <span class="source-name">Honeypot activity</span>
      <span class="source-arrow">→</span>
      <span class="source-tool"><strong>Cowrie</strong><span>Observation and collection of interactions with exposed services</span></span>
    </div>
  </div>
  <div class="source-target">
    <span>Common target</span>
    <strong>Security monitoring and investigation workflow</strong>
    <span>All four sources are intended to feed the broader monitoring and investigation process described in the project architecture. No single source is treated as complete on its own.</span>
  </div>
  <p class="diagram-note">Conceptual design. The diagram does not imply that all sources are deployed, connected or producing validated alerts at the time of writing.</p>
</figure>

The layers complement each other in a practical way. Suricata can indicate that suspicious
traffic was observed on the network, while Zeek metadata can help describe the connection.
Wazuh can show what happened on the endpoint involved, and Cowrie can record interaction with
a deliberately exposed service. The workflow question is how to bring these pieces together
so that an alert becomes an investigation rather than an isolated notification.

This note does not include detection rules, alert examples or successful detections. Those
belong to implementation and validation work that the project tracks separately.

## Investigation Considerations

A detection layer is only useful if the information it produces can be investigated. The
following considerations guide the design.

- **Alert context.** An alert is more useful when it can be linked to a host, a user, a process
  or a network conversation. Context reduces the time an analyst spends asking basic
  questions.
- **Event correlation.** Signals from different layers can describe the same activity from
  different angles. Correlating them is a design objective, not an automatic consequence of
  installing several tools.
- **Network and endpoint visibility.** Endpoint and network telemetry should be read together.
  Each layer has blind spots that the other may cover.
- **False-positive handling.** Noisy detections consume analyst time. The design should make
  it possible to understand why an alert appeared and to tune or document it without
  disabling visibility.
- **Preserving original event information.** Enrichment and correlation should not destroy
  the original record. Analysts need access to raw events and logs when an investigation
  requires detail.

## Lessons Learned

Layered monitoring is valuable because it provides multiple perspectives on the same
environment. Endpoints, network traffic, protocol metadata and honeypot interactions each
contribute a different kind of evidence, and together they reduce the chance that activity is
invisible simply because it occurred outside one sensor's field of view.

At the same time, detection quality depends on context, visibility and validation. Adding
another sensor increases data volume, but it does not automatically increase understanding.
The design must define what each source contributes, how alerts are investigated and how
detections are reviewed.

These are design principles for PROJECT SENTINEL, not conclusions from completed detection
tests. Because the project is still in development, coverage, rule quality and tuning remain
to be validated with real lab work and documented evidence.

## References

- [PROJECT SENTINEL — public repository](https://github.com/Polodemanzana/PROJECT-SENTINEL)
- [PROJECT SENTINEL — Services](https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/SERVICES)
- [Wazuh documentation](https://documentation.wazuh.com/)
- [Suricata documentation](https://docs.suricata.io/)
- [Zeek documentation](https://docs.zeek.org/)
- [Cowrie documentation](https://docs.cowrie.org/)
