---
code: HL-01
title: Administración declarativa de sistemas con NixOS
summary: Definir un sistema Linux completo en archivos de configuración, probar reconstrucciones dentro de una máquina virtual de Proxmox y reproducir entornos con Flakes y Home Manager.
status: Documentado
category: Laboratorio de sistemas
technologies: [NixOS, Nix, Flakes, Home Manager, Git, Proxmox]
repo: https://github.com/Polodemanzana/Declarative-System-Administration-with-NixOS
repoLabel: Repositorio del laboratorio
order: 1
overview: "Este laboratorio estudia la administración declarativa de sistemas con NixOS. En lugar de instalar y configurar software paso a paso, el sistema se describe en archivos de configuración y se reconstruye a partir de esa descripción. El repositorio público documenta los conceptos, los archivos de configuración y el trabajo de laboratorio, incluido un entorno virtualizado en Proxmox."
objective: "Comprender en qué se diferencia la configuración declarativa de la administración tradicional de Linux, gestionar un sistema mediante configuration.nix, trabajar con Flakes y Home Manager, versionar la configuración con Git y probar la reproducibilidad y la reversión dentro de una máquina virtual."
environment:
  - label: Sistema operativo
    value: NixOS
  - label: Configuración
    value: configuration.nix, flake.nix y home.nix
  - label: Virtualización
    value: Máquina virtual de Proxmox
  - label: Control de versiones
    value: Git y Codeberg
  - label: Documentación
    value: README y documento de laboratorio del repositorio público
architecture: "Un sistema NixOS se describe mediante archivos de configuración en lugar de instalar paquetes a mano. El repositorio documenta un flujo de trabajo en el que se clona una configuración, se adaptan los datos de hardware y usuario y se reconstruye el sistema con sudo nixos-rebuild switch --flake . Cada reconstrucción produce una nueva generación del sistema que se puede revertir."
flow:
  - label: configuration.nix / flake.nix / home.nix
    detail: Paquetes, servicios y entorno de usuario descritos como configuración.
  - label: nixos-rebuild switch
    detail: Compila y activa una nueva generación del sistema.
  - label: Máquina virtual de Proxmox
    detail: Entorno de pruebas para reconstrucciones y reversión.
  - label: Git / Codeberg
    detail: Configuración sincronizada y compartida como archivos versionados.
configuration:
  - "Paquetes, servicios y comportamiento del sistema declarados en configuration.nix."
  - "Configuración basada en Flakes definida en flake.nix."
  - "Entorno de usuario gestionado con home.nix y Home Manager."
  - "Cambios aplicados con sudo nixos-rebuild switch o con la opción --flake."
  - "Archivos de configuración versionados con Git."
experiments:
  - "Instalar y configurar NixOS."
  - "Gestionar paquetes de forma declarativa."
  - "Crear configuraciones basadas en Flakes."
  - "Sincronizar configuraciones con Git."
  - "Reproducir entornos de otros usuarios."
  - "Probar las capacidades de reversión."
findings:
  - "Las notas del laboratorio presentan NixOS como una forma de hacer reproducible y reversible el estado del sistema mediante generaciones."
  - "El flujo documentado separa la descripción del sistema de la instalación manual y exige adaptar los datos de hardware y usuario al reproducir una configuración."
lessons:
  - "La configuración declarativa convierte la definición del sistema en un artefacto revisable y versionable."
  - "La reproducibilidad depende de adaptar los detalles específicos de la máquina antes de reconstruir."
  - "La virtualización ofrece un lugar seguro para probar reconstrucciones y reversiones."
relatedFieldNotes: "Todavía no hay Field Notes publicadas sobre este laboratorio. Las notas se enlazarán aquí cuando se revisen y publiquen."
---

Esta ficha de laboratorio se basa en el README del repositorio público. Registra el flujo y las herramientas documentadas; no añade resultados que no estén en el repositorio.
