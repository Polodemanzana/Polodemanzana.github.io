---
code: HL-03
title: RAID 5 with Storage Spaces and a hot spare on Windows
summary: "Creating a parity storage pool in Windows with PowerShell: four disks, a GPT/NTFS volume and a hot spare ready for automatic failover."
status: Documented
category: Storage lab
technologies: [Windows Server, PowerShell, Storage Spaces, NTFS, GPT]
repo: https://github.com/Polodemanzana/RAID-5-Storage-Spaces-HotSpare
repoLabel: Lab repository
order: 3
overview: "This lab implements a RAID 5 (Parity) configuration in Windows using Storage Spaces and PowerShell. It simulates an enterprise storage requirement in which redundancy, resiliency and automatic recovery matter, and it documents each step from disk preparation to the hot spare."
objective: "Create a storage pool from multiple disks, provision a RAID 5 parity virtual disk, initialise and format the volume as GPT and NTFS, configure a hot spare disk and validate storage health and resiliency."
environment:
  - label: Operating system
    value: Windows Server or Windows 10 and later
  - label: Storage
    value: Four disks — three active and one hot spare
  - label: Storage technology
    value: Windows Storage Spaces, RAID 5 (parity)
  - label: Volume
    value: GPT partition style, NTFS file system
  - label: Automation
    value: PowerShell
architecture: "A storage pool is created from four physical disks. Storage Spaces provisions a RAID 5 parity virtual disk across three active disks, with the fourth disk configured as a hot spare. The volume is initialised with GPT, formatted with NTFS and checked for health and resiliency status."
flow:
  - label: Four physical disks
    detail: Prepared as members of the storage pool.
  - label: Storage Pool
    detail: Pool created with PowerShell.
  - label: RAID 5 virtual disk
    detail: Parity layout across three active disks; one disk is reserved as hot spare.
  - label: GPT + NTFS volume
    detail: Initialised, formatted and checked for health and resiliency.
configuration:
  - "Storage pool created from multiple physical disks."
  - "RAID 5 (Parity) virtual disk provisioned through Storage Spaces."
  - "GPT initialisation and NTFS formatting."
  - "Hot spare disk configured for automatic failover."
  - "Storage health and resiliency status checked after configuration."
experiments:
  - "Creating the storage pool."
  - "Provisioning the RAID 5 parity virtual disk."
  - "Initialising and formatting the volume with GPT and NTFS."
  - "Configuring the hot spare disk."
  - "Validating storage health and resiliency status."
findings:
  - "The repository describes the lab as an implementation of RAID 5 with Storage Spaces and a hot spare for redundancy and automatic failover. It is an educational simulation of an enterprise storage environment."
lessons:
  - "Redundancy has to be provisioned and then validated: the hot spare only helps if the volume and failover configuration are correct."
  - "PowerShell makes the storage configuration repeatable and documentable."
  - "The lab simulates an enterprise requirement and does not represent production infrastructure."
relatedFieldNotes: "No Field Notes on this lab are published yet. Notes will be linked here when they are reviewed and published."
---

This lab file is based on the public repository README. No performance or resiliency figures are published in the repository README, and none are added here.
