---
code: HL-02
title: RAID 5 and automated backups on Ubuntu Server
summary: A four-disk RAID 5 array with mdadm, shared over NFS and protected by rsync backups scheduled with cron in a VirtualBox lab.
status: Documented
category: Storage lab
technologies: [Ubuntu Server, mdadm, NFS, rsync, cron, VirtualBox]
repo: https://github.com/Polodemanzana/RAID-5-Backup-System-on-Ubuntu
repoLabel: Lab repository
order: 2
overview: "This lab implements a RAID 5 storage system on Ubuntu Server together with an automated backup solution. It simulates an educational environment where shared folders and teaching material must remain available and protected. The repository documents the array, the network share and the backup routine."
objective: "Deploy a four-disk RAID 5 array with mdadm, mount it persistently, share storage over NFS, perform incremental backups with rsync and schedule daily copies with cron."
environment:
  - label: Server
    value: Ubuntu Server (main server with the RAID array)
  - label: Storage
    value: Four disks combined with mdadm in RAID 5
  - label: Mount point
    value: /mnt/raid5 with module folders
  - label: Backup destination
    value: Linux client with NFS and a /BackUp directory
  - label: Virtualisation
    value: VirtualBox
architecture: "The server combines four disks into a RAID 5 array managed with mdadm and mounts it persistently at /mnt/raid5. Shared module folders live on the array and are exported over NFS to a backup client. That client stores timestamped copies with rsync, scheduled daily through cron."
flow:
  - label: Ubuntu Server — 4 disks
    detail: RAID 5 array managed with mdadm.
  - label: /mnt/raid5
    detail: Persistent mount point for module folders.
  - label: NFS share
    detail: Storage exported to the backup client.
  - label: rsync + cron
    detail: Incremental copies named with Moduls_YYYY-MM-DD, run daily.
configuration:
  - "RAID 5 array created from four disks with mdadm."
  - "Persistent mount point at /mnt/raid5 for the module folders."
  - "NFS share providing access from the backup client."
  - "Incremental and full backups performed with rsync; dated copies keep the backup history."
  - "Daily backup jobs automated with cron."
experiments:
  - "Deploying the RAID 5 array and a persistent mount point."
  - "Sharing the module folders over NFS."
  - "Running incremental and full backups with timestamps."
  - "Scheduling automated daily backups with cron."
findings:
  - "The repository reports a fully operational RAID 5 array, persistent storage and a network backup system with timestamped incremental and full copies."
lessons:
  - "Redundancy and backup solve different problems: RAID supports availability, while backups preserve data."
  - "Scheduling the copy with cron makes the backup routine repeatable."
  - "Dated backup sets keep the history understandable."
relatedFieldNotes: "No Field Notes on this lab are published yet. Notes will be linked here when they are reviewed and published."
---

This lab file is based on the public repository README. The results are the ones reported by the project; no independent measurements are added here.
