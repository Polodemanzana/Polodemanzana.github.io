---
title: "Extending Security Monitoring to Kubernetes"
summary: "The Kubernetes and cloud-native security area of PROJECT SENTINEL: a conceptual design for extending monitoring across container images, deployments, workloads, runtime activity and observability."
date: 2026-12-25
category: systems-infrastructure
tags: [Sentinel, Kubernetes, K3s, Falco, Trivy, Kyverno, DevSecOps]
noteId: FN-004
cover: /img/studio.webp
coverAlt: "Warm-lit studio desk with a camera, lamp and rainy window — decorative studio photograph, not a Kubernetes dashboard"
draft: true
publicDraft: true
---

> **Draft — design note.** This note explores the Kubernetes and cloud-native security area of
> PROJECT SENTINEL, a collaborative project of four members that remains in development. It
> describes intended responsibilities and conceptual relationships. It does not claim
> successful scans, enforced policies, runtime detections or completed deployments.

## Overview

This note explores the Kubernetes security and cloud-native infrastructure area of PROJECT
SENTINEL.

The objective is to extend the security monitoring architecture beyond traditional endpoints
and network infrastructure. As workloads move into containers and orchestration platforms, the
questions asked by a security team change: what is inside an image, what is allowed to run,
what happens at runtime and how does it all become observable?

## Context & Objective

Modern infrastructure increasingly relies on containers and orchestration platforms.

These environments introduce additional security considerations, including workload
isolation, container vulnerabilities, configuration management and runtime monitoring. A host
can be correctly configured while a container image still carries vulnerable packages, or a
cluster can run a legitimate workload that behaves unexpectedly at runtime.

Sentinel includes a Kubernetes security area to explore these challenges. The objective is to
understand how image scanning, deployment policy, runtime monitoring and observability fit
together as one lifecycle rather than as separate tools.

## Tools & Technologies

The Kubernetes and cloud security area names the following tools in the public project
documentation. The responsibilities below describe intended roles.

### K3s

- Lightweight Kubernetes distribution.
- Container orchestration environment.

K3s provides the Kubernetes layer where workloads run. It is the environment that the other
tools observe, constrain or visualise.

### Argo CD

- GitOps-oriented application delivery.
- Declarative deployment management.

Argo CD represents a declarative delivery approach: desired application state is described in
a repository and applied to the cluster. From a security perspective, this makes deployment
changes reviewable like code.

### Falco

- Runtime security monitoring.
- Detection of suspicious workload behavior.

Falco represents runtime visibility. Its intended role is to observe workload behaviour while
containers are running and surface activity that deserves attention.

### Trivy

- Vulnerability and configuration scanning.
- Container image security assessment.

Trivy represents the image and configuration side: assessing container images and
configuration for known issues before or during their lifecycle.

### Kyverno

- Kubernetes policy management.
- Configuration validation and enforcement.

Kyverno represents policy in the cluster: defining what configurations are acceptable and
supporting validation or enforcement.

### Prometheus

- Metrics collection and monitoring.

Prometheus represents the metrics layer. It collects time-series data about workloads and
cluster components.

### Grafana

- Metrics visualization and dashboards.

Grafana represents the visualisation layer, turning metrics and logs into views that an
operator or analyst can read.

### Loki

- Log aggregation and exploration.

Loki represents log aggregation, making workload and cluster logs available for exploration
alongside metrics.

## Conceptual Architecture

The Kubernetes security design follows the lifecycle of a workload. The diagram below is
conceptual and shows intended responsibilities rather than a deployed pipeline.

<figure class="diagram">
  <figcaption class="diagram-label"><span>Figure 1 — Container security lifecycle</span><span>Conceptual design</span></figcaption>
  <ol class="flow-diagram">
    <li><span class="flow-key">01</span><span class="flow-name">Container images</span></li>
    <li><span class="flow-key">02</span><span class="flow-name">Security scanning</span></li>
    <li><span class="flow-key">03</span><span class="flow-name">Deployment policies</span></li>
    <li><span class="flow-key">04</span><span class="flow-name">Kubernetes workloads</span></li>
    <li><span class="flow-key">05</span><span class="flow-name">Runtime monitoring</span></li>
    <li><span class="flow-key">06</span><span class="flow-name">Metrics &amp; logs</span></li>
    <li><span class="flow-key">07</span><span class="flow-name">Centralized visibility</span></li>
  </ol>
  <p class="diagram-note">Conceptual lifecycle. It does not imply that scans, policies or runtime monitoring are deployed or validated at the time of writing.</p>
</figure>

- **Container images → Security scanning.** Images are the starting point. Trivy is intended to
  assess images and configuration for vulnerabilities before workloads depend on them.
- **Security scanning → Deployment policies.** What passes scanning and what is allowed into
  the cluster are different questions. Kyverno is intended to express policy for Kubernetes
  configuration, while Argo CD represents declarative, GitOps-oriented delivery.
- **Deployment policies → Kubernetes workloads.** Workloads run on K3s. Policy considers what
  is admitted and how it is configured; delivery considers how the desired state reaches the
  cluster.
- **Kubernetes workloads → Runtime monitoring.** Falco is intended to observe workload
  behaviour while it runs, complementing pre-deployment checks with runtime visibility.
- **Runtime monitoring → Metrics & logs.** Prometheus, Grafana and Loki represent the
  observability layer: collecting metrics, aggregating logs and visualising state.
- **Metrics & logs → Centralized visibility.** The final step is making cluster activity
  readable alongside the rest of the security monitoring workflow, so that Kubernetes does not
  become an isolated console.

The relationships matter more than the individual tools. Scanning without deployment context
can miss what actually runs; runtime detection without metrics and logs is harder to
investigate; observability without policy does not prevent risky configurations.

## Security Considerations

- **Container image vulnerabilities.** Images can contain vulnerable packages or unnecessary
  components. Scanning is intended to surface this information before deployment.
- **Runtime visibility.** A workload can behave unexpectedly even when the image looks clean.
  Runtime monitoring adds a layer that static checks cannot provide.
- **Kubernetes configuration.** Misconfiguration can weaken isolation or expose services.
  Policy is a way to make acceptable configuration explicit.
- **Policy enforcement.** Policy can be used to validate, warn or enforce. The choice of mode
  is a design decision with operational consequences.
- **Observability.** Metrics and logs turn cluster state into something that can be inspected
  and understood. Without them, incidents are difficult to reconstruct.
- **Separation between monitoring and enforcement.** Observing behaviour and blocking it are
  different responsibilities. Keeping monitoring and enforcement conceptually separate helps
  teams decide which tool should take which action, and where human review belongs.

## Lessons Learned

Container security must consider the complete lifecycle: image, deployment, runtime and
monitoring.

Looking only at images leaves runtime behaviour unobserved. Looking only at runtime leaves
vulnerable or misconfigured inputs inside the cluster. Looking only at policy creates rules
without evidence of what is happening. The design becomes more coherent when each stage has a
clear responsibility and when the stages connect to a shared monitoring workflow.

This note does not claim successful scans, enforced policies or runtime detections. For
PROJECT SENTINEL, those outcomes require implementation, configuration and validation work
that is tracked in the project repository and documented when evidence exists.

## References

- [PROJECT SENTINEL — public repository](https://github.com/Polodemanzana/PROJECT-SENTINEL)
- [PROJECT SENTINEL — Kubernetes & Cloud](https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/KUBERNETES-CLOUD)
- [K3s documentation](https://docs.k3s.io/)
- [Argo CD documentation](https://argo-cd.readthedocs.io/)
- [Falco documentation](https://falco.org/docs/)
- [Trivy documentation](https://trivy.dev/latest/docs/)
- [Kyverno documentation](https://kyverno.io/docs/)
- [Prometheus documentation](https://prometheus.io/docs/)
- [Grafana documentation](https://grafana.com/docs/)
- [Loki documentation](https://grafana.com/docs/loki/latest/)
