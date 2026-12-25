---
name: PROJECT SENTINEL
tagline: An integrated SOC, SOAR and Kubernetes Security platform designed around Proxmox to explore how controlled attacks move through detection, investigation, response and evidence.
status: IN DEVELOPMENT
teamSize: 4
teamNote: Collaborative project of four members. The four technical areas are shared team work; coordination, integration, testing and documentation are shared responsibilities.
repo: https://github.com/Polodemanzana/PROJECT-SENTINEL
overview:
  - "PROJECT SENTINEL is a collaborative cybersecurity project of four members that explores how an integrated security operations environment can be designed and validated. The public repository describes an integrated SOC, SOAR and Kubernetes Security platform built around Proxmox to simulate a controlled enterprise environment."
  - "The problem it addresses is integration. Detection tools produce alerts, investigation platforms provide context and automation tools can execute actions, but each component has its own data model, configuration and blind spots. Sentinel studies how those pieces can be connected so that activity moves from detection to investigation, response and evidence with traceability."
  - "The architecture combines four technical areas — infrastructure and networking, SOC and threat detection, incident management and SOAR, and Kubernetes and cloud security — with a cross-cutting dashboard and an integration and validation workstream. The value of the joint architecture is not a single tool: it is the defined path between them, the evaluation of MTTD, MTTR, detection rate and false positives, and the preservation of evidence."
  - "This dossier describes the architecture and the status documented in the public repository. PROJECT SENTINEL is in development; no tool or integration is presented as deployed or validated unless the public documentation and evidence support it."
role:
  title: Technical Project Lead & Cybersecurity Engineer
  summary: Responsible for the technical direction and coordination of PROJECT SENTINEL, with a global view of the four areas and cross-cutting involvement in their integration.
  responsibilities:
    - Coordinate the technical development of the project across the four areas.
    - Keep a global view of how infrastructure, SOC, SOAR and Kubernetes security fit together.
    - Supervise the architecture and the relationships between components.
    - Provide technical support to team members when they investigate, configure or solve problems.
    - Take part in work across the different areas.
    - Coordinate integration and validation between tools and areas.
    - Document technical decisions and track their follow-up.
    - Coordinate testing, validation and shared documentation.
  coordination:
    - Integration between tools and areas.
    - Controlled test scenarios and validation.
    - Evidence registration and metrics review.
    - Technical documentation and decision tracking.
architecture:
  - name: Controlled attack
    tools: Isolated lab · planned scenarios
    text: Activity is generated inside the isolated, authorised laboratory to exercise the workflow under known conditions.
  - name: Detection
    tools: Suricata · Wazuh · Zeek · Cowrie
    text: Endpoint, network and honeypot telemetry is collected and turned into alerts in the SOC and detection layer.
  - name: Investigation
    tools: TheHive · Cortex · MISP
    text: An alert becomes a case. Context is organised, observables are enriched and indicators are checked against threat intelligence.
  - name: Automation
    tools: Shuffle · Python · APIs
    text: Bounded, repeatable steps are orchestrated. Consequential actions are candidates for human validation before execution.
  - name: Containment
    tools: For example, OPNsense
    text: A network control point is the documented example for a controlled, traceable response action.
  - name: Dashboard
    tools: React · Python / FastAPI
    text: The custom dashboard is intended to centralise security status, including alerts, incidents, agents, cluster state and metrics.
  - name: Evidence & metrics
    tools: MTTD · MTTR · Detection rate · False positives
    text: Scenarios, actions and results are recorded so that evaluation can be reviewed, repeated and improved.
areas:
  - name: Infrastructure & Networking
    description: "Foundation of the simulated enterprise: virtualisation, network security, identity, segmentation and supporting services. Ansible is part of the configuration automation work assigned to this area."
    technologies: [Proxmox VE, OPNsense, Active Directory, DNS, VLANs, DMZ, Windows 11 clients, Linux servers, HAProxy, Ansible]
  - name: SOC & Threat Detection
    description: "Visibility across endpoints, network traffic, protocol metadata and exposed services. Wazuh centralises endpoint and log analysis, Suricata inspects traffic, Zeek provides connection metadata and Cowrie observes interaction with exposed services."
    technologies: [Wazuh, Suricata, Zeek, Cowrie]
  - name: Incident Management & SOAR
    description: "Turns alerts into structured investigations: TheHive organises cases, Cortex enriches observables, MISP supplies threat intelligence, and Shuffle with Python scripts coordinates bounded automation steps."
    technologies: [TheHive, Cortex, MISP, Shuffle, Python]
  - name: Kubernetes & Cloud Security
    description: "Extends monitoring and policy to cloud-native workloads: K3s as the cluster, Argo CD for GitOps delivery, Falco for runtime detection, Trivy for image scanning, Kyverno for policies, and Prometheus, Grafana and Loki for observability."
    technologies: [K3s, Argo CD, Falco, Trivy, Kyverno, Prometheus, Grafana, Loki]
crossCutting:
  - name: Custom dashboard
    description: Central interface intended to show alerts, incidents, blocked addresses, Wazuh agent status, Suricata activity, server and cluster status, Falco events and metrics.
    technologies: [React, Python, FastAPI]
  - name: Integration & validation
    description: Workflows between tools, controlled attack scenarios, evaluation metrics and evidence registration. Shared by all four members.
    technologies: [APIs, Python, Test scenarios, Evidence]
workflow:
  - Controlled attack
  - Detection
  - Investigation
  - Automation
  - Containment
  - Dashboard
  - Evidence & metrics
objectives:
  - Detect attacks and suspicious behaviour across the simulated enterprise.
  - Investigate and manage incidents with structured context.
  - Enrich indicators of compromise using threat intelligence.
  - Automate responses under controlled conditions and human review.
  - Monitor Kubernetes security and runtime behaviour.
  - Evaluate MTTD, MTTR, detection rate and false positives.
implemented:
  - "Wazuh SIEM — existing All-in-One installation on Ubuntu Server (VM 02). Proxmox migration and final addressing are pending."
  - "Kubernetes security — local staging validation documented on 15 December 2026: Kyverno admission policies, Falco runtime detection and Trivy Operator reports, with test reports K8S-01 to K8S-03 and recorded evidence."
inDevelopment:
  - "Kubernetes area — production K3s nodes, K3s/Falco event forwarding to Wazuh and SOAR response integration are pending."
  - "Wazuh SIEM — migration to Proxmox and final network addressing."
  - "Network sensor — VM and packet-mirroring design documented; deployment, capture validation and Suricata/Zeek integration pending."
planned:
  - "SOC and incident management VM — TheHive, Cortex, MISP and Shuffle deployment layout to be finalised."
  - "Network detection services deployment — Suricata, Zeek and Cowrie, with Wazuh event collection."
  - "Enterprise infrastructure and networking — OPNsense, Active Directory, DNS, VLAN segmentation, DMZ and internal zones, Windows 11 clients, Linux servers and HAProxy; design documented, deployment status not individually confirmed."
  - "Custom dashboard — React frontend with a Python/FastAPI backend."
statusReviewed: "25 December 2026"
metricsTarget: [MTTD, MTTR, Detection rate, False positives]
metricsResults: []
documents:
  - label: Repository README
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL
    description: Project overview, work allocation and reference workflow.
  - label: Architecture
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/ARCHITECTURE
    description: Topology, network design, inventory and information flows.
  - label: Infrastructure
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/INFRASTRUCTURE
    description: Virtual machines, Proxmox, network sensor, directory services and clients.
  - label: Services
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/SERVICES
    description: Wazuh, Suricata, Zeek, Cowrie, TheHive, Cortex, MISP, Shuffle and Python.
  - label: Kubernetes & Cloud
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/KUBERNETES-CLOUD
    description: K3s, GitOps delivery, policies, runtime detection, scanning and monitoring.
  - label: Tests
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/TESTS
    description: Planned scenarios and Kubernetes test reports.
  - label: Evidence
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/EVIDENCE
    description: Recorded outputs and evidence for documented tests.
screenshots: []
decisions: []
---
