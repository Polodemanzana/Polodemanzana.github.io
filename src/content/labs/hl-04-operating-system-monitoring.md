---
code: HL-04
title: Operating system monitoring on Windows and Ubuntu
summary: A practical monitoring lab comparing Windows graphical tools with Linux command-line utilities to inspect performance, reliability, processes, memory, disk and I/O.
status: Documented
category: Systems lab
technologies: [Windows Server, Ubuntu Linux, Performance Monitor, Resource Monitor, Task Manager, CLI]
repo: https://github.com/Polodemanzana/Operating-System-Monitoring
repoLabel: Lab repository
order: 4
overview: "This practical lab studies operating system monitoring in Windows and Ubuntu/Linux environments. The aim is to understand performance and reliability, detect issues and interpret CPU, memory, disk and network information using both graphical and command-line tools."
objective: "Use monitoring tools in Windows and Linux, analyse processes and resources, interpret CPU, memory, disk and network metrics, and generate performance reports and statistics."
environment:
  - label: Windows environment
    value: Windows Server or Windows 10
  - label: Linux environment
    value: Ubuntu Linux
  - label: Windows tools
    value: Reliability Monitor, Task Manager, Resource Monitor, Performance Monitor (PerfMon)
  - label: Linux tools
    value: uptime, top, ps, mpstat, vmstat, free, df, iostat
  - label: Output
    value: Performance logs, statistics, graphs and reports
architecture: "The lab asks the same health questions from two platforms. Windows uses graphical performance and reliability tools, data collector sets and alerts. Ubuntu uses command-line utilities to inspect load, processes, memory, disk and I/O, and to collect data for statistics and graphs."
flow:
  - label: Windows tools
    detail: Reliability Monitor, Task Manager, Resource Monitor and PerfMon; Data Collector Sets and performance alerts.
  - label: Ubuntu CLI
    detail: uptime, top, ps, mpstat, vmstat, free, df and iostat for load, processes, memory, disk and I/O.
  - label: Collection
    detail: Performance logs, statistics and graphs.
  - label: Interpretation
    detail: Reports used to understand resource use and identify bottlenecks.
configuration:
  - "Reliability Monitor used to review system stability and critical events."
  - "Task Manager, Resource Monitor and Performance Monitor used to follow process and resource activity."
  - "Data Collector Sets and performance alerts created in Windows."
  - "Linux commands used to inspect load average, processes, CPU, RAM and swap, disk usage and I/O."
  - "Data collected for statistics and graphs."
experiments:
  - "Monitoring real-time system performance."
  - "Creating and configuring performance logs."
  - "Generating reports."
  - "Simulating system activity to analyse behaviour."
findings:
  - "The repository describes the lab as a foundation in system monitoring for identifying bottlenecks and understanding how operating systems manage resources in real time. It documents the method and tools; it does not publish measured performance results."
lessons:
  - "Different tools answer different questions: reliability and events on Windows, load, processes, memory, disk and I/O on Linux."
  - "Monitoring is useful when metrics are interpreted together and in context."
  - "Graphs and reports make trends and bottlenecks easier to see."
relatedFieldNotes: "No Field Notes on this lab are published yet. Notes will be linked here when they are reviewed and published."
---

This lab file is based on the public repository README. No synthetic metrics are added; the repository documents the tools and exercises, not measured results.
