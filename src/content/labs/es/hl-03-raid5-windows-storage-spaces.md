---
code: HL-03
title: RAID 5 con Storage Spaces y un disco de repuesto en caliente en Windows
summary: "Crear un espacio de almacenamiento con paridad en Windows mediante PowerShell: cuatro discos, un volumen GPT/NTFS y un disco de repuesto en caliente listo para la conmutación automática."
status: Documentado
category: Laboratorio de almacenamiento
technologies: [Windows Server, PowerShell, Storage Spaces, NTFS, GPT]
repo: https://github.com/Polodemanzana/RAID-5-Storage-Spaces-HotSpare
repoLabel: Repositorio del laboratorio
order: 3
overview: "Este laboratorio implementa una configuración RAID 5 (paridad) en Windows con Storage Spaces y PowerShell. Simula un requisito empresarial de almacenamiento en el que importan la redundancia, la resiliencia y la recuperación automática, y documenta cada paso, desde la preparación de los discos hasta el disco de repuesto."
objective: "Crear un espacio de almacenamiento a partir de varios discos, aprovisionar un disco virtual RAID 5 con paridad, inicializar y formatear el volumen como GPT y NTFS, configurar un disco de repuesto en caliente y validar el estado y la resiliencia del almacenamiento."
environment:
  - label: Sistema operativo
    value: Windows Server o Windows 10 y posteriores
  - label: Almacenamiento
    value: Cuatro discos — tres activos y uno de repuesto en caliente
  - label: Tecnología de almacenamiento
    value: Windows Storage Spaces, RAID 5 (paridad)
  - label: Volumen
    value: Estilo de partición GPT, sistema de archivos NTFS
  - label: Automatización
    value: PowerShell
architecture: "Se crea un espacio de almacenamiento a partir de cuatro discos físicos. Storage Spaces aprovisiona un disco virtual RAID 5 con paridad sobre tres discos activos, con el cuarto configurado como repuesto en caliente. El volumen se inicializa con GPT, se formatea en NTFS y se comprueba su estado de salud y resiliencia."
flow:
  - label: Cuatro discos físicos
    detail: Preparados como miembros del espacio de almacenamiento.
  - label: Storage Pool
    detail: Espacio de almacenamiento creado con PowerShell.
  - label: Disco virtual RAID 5
    detail: Distribución con paridad sobre tres discos activos; uno queda reservado como repuesto en caliente.
  - label: Volumen GPT + NTFS
    detail: Inicializado, formateado y comprobado su estado de salud y resiliencia.
configuration:
  - "Espacio de almacenamiento creado a partir de varios discos físicos."
  - "Disco virtual RAID 5 (paridad) aprovisionado con Storage Spaces."
  - "Inicialización GPT y formateo NTFS."
  - "Disco de repuesto en caliente configurado para la conmutación automática."
  - "Estado de salud y resiliencia del almacenamiento comprobado tras la configuración."
experiments:
  - "Crear el espacio de almacenamiento."
  - "Aprovisionar el disco virtual RAID 5 con paridad."
  - "Inicializar y formatear el volumen con GPT y NTFS."
  - "Configurar el disco de repuesto en caliente."
  - "Validar el estado de salud y resiliencia del almacenamiento."
findings:
  - "El repositorio describe el laboratorio como una implementación de RAID 5 con Storage Spaces y un disco de repuesto en caliente para redundancia y conmutación automática. Es una simulación educativa de un entorno de almacenamiento empresarial."
lessons:
  - "La redundancia hay que aprovisionarla y después validarla: el disco de repuesto solo ayuda si el volumen y la configuración de conmutación son correctos."
  - "PowerShell hace que la configuración de almacenamiento sea repetible y documentable."
  - "El laboratorio simula un requisito empresarial y no representa infraestructura de producción."
relatedFieldNotes: "Todavía no hay Field Notes publicadas sobre este laboratorio. Las notas se enlazarán aquí cuando se revisen y publiquen."
---

Esta ficha de laboratorio se basa en el README del repositorio público. El README no publica cifras de rendimiento ni de resiliencia, y aquí no se añade ninguna.
