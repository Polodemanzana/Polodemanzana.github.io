---
code: HL-01
title: Declarative system administration with NixOS
summary: Defining a complete Linux system in configuration files, testing rebuilds inside a Proxmox virtual machine and reproducing environments with Flakes and Home Manager.
status: Documented
category: Systems lab
technologies: [NixOS, Nix, Flakes, Home Manager, Git, Proxmox]
repo: https://github.com/Polodemanzana/Declarative-System-Administration-with-NixOS
repoLabel: Lab repository
order: 1
overview: "This lab studies declarative system administration with NixOS. Instead of installing and configuring software step by step, the system is described in configuration files and rebuilt from that description. The public repository documents the concepts, the configuration files and the laboratory work, including a virtualised environment on Proxmox."
objective: "Understand how declarative configuration differs from traditional Linux administration, manage a system through configuration.nix, work with Flakes and Home Manager, version the configuration with Git and test reproducibility and rollback inside a virtual machine."
environment:
  - label: Operating system
    value: NixOS
  - label: Configuration
    value: configuration.nix, flake.nix and home.nix
  - label: Virtualisation
    value: Proxmox virtual machine
  - label: Version control
    value: Git and Codeberg
  - label: Documentation
    value: Public repository README and lab document
architecture: "A NixOS system is described by configuration files rather than manual package installation. The repository documents a workflow where a configuration is cloned, hardware and user details are adapted, and the system is rebuilt with sudo nixos-rebuild switch --flake . Each rebuild produces a new system generation that can be rolled back."
flow:
  - label: configuration.nix / flake.nix / home.nix
    detail: Packages, services and user environment described as configuration.
  - label: nixos-rebuild switch
    detail: Builds and activates a new system generation.
  - label: Proxmox virtual machine
    detail: Test environment for rebuilds and rollback.
  - label: Git / Codeberg
    detail: Configuration synchronised and shared as versioned files.
configuration:
  - "Packages, services and system behaviour declared in configuration.nix."
  - "Flake-based configuration defined in flake.nix."
  - "User environment managed with home.nix and Home Manager."
  - "Changes applied with sudo nixos-rebuild switch or with the --flake option."
  - "Configuration files tracked with Git."
experiments:
  - "Installing and configuring NixOS."
  - "Managing packages declaratively."
  - "Creating Flake-based configurations."
  - "Synchronising configurations with Git."
  - "Reproducing environments from other users."
  - "Testing rollback capabilities."
findings:
  - "The laboratory notes present NixOS as a way to make system state reproducible and reversible through system generations."
  - "The documented workflow separates the system description from manual installation and requires adapting hardware and user details when reproducing a configuration."
lessons:
  - "Declarative configuration turns the system definition into a reviewable artefact that can be versioned."
  - "Reproducibility depends on adapting machine-specific details before rebuilding."
  - "Virtualisation provides a safe place to test rebuilds and rollback."
relatedFieldNotes: "No Field Notes on this lab are published yet. Notes will be linked here when they are reviewed and published."
---

This lab file is based on the public repository README. It records the documented workflow and tools; it does not add results that are not in the repository.
