---
title: "From Security Alert to Incident Response"
summary: "The incident management and SOAR architecture planned for PROJECT SENTINEL: how an alert becomes an organised investigation and a controlled, traceable response workflow."
date: 2026-12-25
category: blue-team
tags: [Sentinel, TheHive, Cortex, MISP, Shuffle, SOAR]
noteId: FN-003
cover: /img/desk.webp
coverAlt: "Darkroom desk with printed notes, a magnifier and a clock under warm light — decorative studio photograph, not a Sentinel screenshot"
draft: true
publicDraft: true
---

> **Draft — design note.** This note documents the incident management and SOAR architecture
> planned for PROJECT SENTINEL, a collaborative project of four members that remains in
> development. It does not claim that a complete SOAR workflow is operational, and it reports
> no investigated incidents, automated actions, metrics or test results.

## Overview

This note documents the incident management and SOAR architecture planned for Sentinel.

The focus is the transition from an initial security alert to an organised investigation and a
controlled response workflow. Detection produces signals; incident management and automation
are intended to turn those signals into structured work that an analyst can follow and audit.

## Context & Objective

Detection is only the beginning of security operations.

An alert needs context, investigation, prioritisation and, where appropriate, a response.
Without a shared workflow, alerts remain isolated notifications and response actions become
ad hoc. Sentinel explores how incident management and automation tools can support this
lifecycle while keeping the analyst in control.

The objective is not to automate everything. It is to design a path where repetitive tasks
can be supported by tooling, while decisions that change the environment remain explicit and
reviewable.

## Tools & Technologies

The incident management and SOAR area names the following tools in the public project
documentation. Their responsibilities below describe intended roles.

### TheHive

- Incident and case management.
- Investigation organisation.
- Case tracking.

TheHive provides the case-management layer. An alert that needs follow-up becomes a case where
tasks, observables and notes are organised.

### Cortex

- Analyzer and responder integration.
- Investigation enrichment.
- Automated analysis workflows.

Cortex provides analysis and responder capabilities connected to investigations. Its intended
role is to enrich observables through defined analyzers and to support consistent analysis
steps.

### MISP

- Threat intelligence management.
- Indicators of compromise.
- Sharing and enrichment of threat information.

MISP provides the threat-intelligence side: organising indicators of compromise and
supporting the exchange and enrichment of threat information used during an investigation.

### Shuffle

- Security orchestration.
- Workflow automation.
- Integration between security tools.

Shuffle is the orchestration layer: a visual workflow environment intended to connect tools
and execute defined, repeatable steps.

### Python

- Supporting scripts.
- API integrations.
- Custom automation tasks.

Python supports custom integrations and automation tasks where existing connectors are not
enough or where a specific step needs controlled logic.

## Conceptual Workflow

The intended workflow moves from an alert to documented evidence. The sequence below is
conceptual and does not report an operational pipeline.

<figure class="diagram">
  <figcaption class="diagram-label"><span>Figure 1 — Conceptual alert-to-response workflow</span><span>Design only</span></figcaption>
  <ol class="flow-diagram">
    <li><span class="flow-key">01</span><span class="flow-name">Security alert</span></li>
    <li><span class="flow-key">02</span><span class="flow-name">Incident creation</span></li>
    <li><span class="flow-key">03</span><span class="flow-name">Investigation</span></li>
    <li><span class="flow-key">04</span><span class="flow-name">Threat intelligence enrichment</span></li>
    <li><span class="flow-key">05</span><span class="flow-name">Automated workflow</span></li>
    <li><span class="flow-key">06</span><span class="flow-name">Analyst review</span></li>
    <li><span class="flow-key">07</span><span class="flow-name">Controlled response</span></li>
    <li><span class="flow-key">08</span><span class="flow-name">Evidence documentation</span></li>
  </ol>
  <p class="diagram-note">Conceptual sequence. No workflows are presented as deployed, connected or validated in this note.</p>
</figure>

1. **Security alert.** A detection or monitoring source produces a signal that requires
   attention. The alert is the input to the incident workflow, not the end of it.
2. **Incident creation.** An alert that requires follow-up is turned into a case where the
   investigation can be organised. This creates a record that can be tracked and referenced.
3. **Investigation.** The analyst reviews the case, gathers context and records observations.
   Analysis and enrichment steps support this work.
4. **Threat intelligence enrichment.** Indicators such as addresses, domains or file hashes
   can be checked against threat-intelligence sources to add context. Enrichment supports
   judgement; it does not replace it.
5. **Automated workflow.** Repeatable steps — collecting context, notifying, enriching — can
   be executed through an orchestration workflow. Automation is intended for bounded,
   well-defined tasks.
6. **Analyst review.** Before a consequential action, a person reviews the case and the
   proposed next step. The analyst decides whether the response is appropriate.
7. **Controlled response.** When a response is justified, it is executed in a controlled and
   traceable way. Consequential actions are candidates for explicit human validation.
8. **Evidence documentation.** Actions, findings and decisions are recorded so that the case
   can be reviewed later. Evidence preservation is part of the workflow, not an afterthought.

## Important Design Considerations

- **Human validation before consequential response actions.** Automation can prepare and
  propose, but actions that change the environment should be reviewed when their impact is
  significant.
- **Reliable handling of API integrations.** Integrations between tools depend on APIs. The
  design should account for rate limits, authentication, timeouts and failures.
- **Error handling and logging.** A workflow that fails silently is worse than no workflow.
  Failures should be visible and recorded.
- **Traceability of automated actions.** Every automated step should be attributable: what ran,
  when, on which case and with what result.
- **Avoiding uncontrolled response automation.** Automation should not be able to execute
  unconstrained changes. Scope, limits and review gates belong in the design.
- **Preserving investigation evidence.** Cases and original events should retain the
  information needed to understand what happened and why a decision was made.

## Lessons Learned

The distinction between automating repetitive tasks and delegating security decisions is
central to this area.

Automation is well suited to tasks that are repetitive, bounded and easy to verify:
collecting context, enriching observables, creating tasks, notifying an analyst. Those tasks
consume time without necessarily requiring human judgement.

Security decisions are different. Deciding whether an alert is malicious, whether containment
is proportionate or whether a host should be isolated depends on context, risk and intent.
Delegating that decision to an unchecked workflow introduces a new class of failure.

For Sentinel, the design principle is therefore to automate the work around the decision, not
the decision itself. This note does not claim that a complete SOAR workflow is operational.
The planned workflows, integrations and guardrails still need implementation and validation,
and their results will be documented when evidence exists.

## References

- [PROJECT SENTINEL — public repository](https://github.com/Polodemanzana/PROJECT-SENTINEL)
- [PROJECT SENTINEL — Integration](https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/INTEGRATION)
- [TheHive documentation](https://docs.strangebee.com/thehive/)
- [Cortex documentation](https://docs.strangebee.com/cortex/)
- [MISP documentation](https://www.misp-project.org/documentation/)
- [Shuffle documentation](https://shuffler.io/docs)
