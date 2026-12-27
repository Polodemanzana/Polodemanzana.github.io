---
code: HL-02
title: RAID 5 y copias de seguridad automatizadas en Ubuntu Server
summary: Un array RAID 5 de cuatro discos con mdadm, compartido por NFS y protegido con copias rsync programadas mediante cron en un laboratorio de VirtualBox.
status: Documentado
category: Laboratorio de almacenamiento
technologies: [Ubuntu Server, mdadm, NFS, rsync, cron, VirtualBox]
repo: https://github.com/Polodemanzana/RAID-5-Backup-System-on-Ubuntu
repoLabel: Repositorio del laboratorio
order: 2
overview: "Este laboratorio implementa un sistema de almacenamiento RAID 5 en Ubuntu Server junto con una solución de copias de seguridad automatizada. Simula un entorno educativo en el que las carpetas compartidas y el material didáctico deben permanecer disponibles y protegidos. El repositorio documenta el array, el recurso compartido de red y la rutina de copias."
objective: "Desplegar un array RAID 5 de cuatro discos con mdadm, montarlo de forma persistente, compartir el almacenamiento por NFS, realizar copias incrementales con rsync y programar copias diarias con cron."
environment:
  - label: Servidor
    value: Ubuntu Server (servidor principal con el array RAID)
  - label: Almacenamiento
    value: Cuatro discos combinados con mdadm en RAID 5
  - label: Punto de montaje
    value: /mnt/raid5 con carpetas de módulos
  - label: Destino de las copias
    value: Cliente Linux con NFS y un directorio /BackUp
  - label: Virtualización
    value: VirtualBox
architecture: "El servidor combina cuatro discos en un array RAID 5 gestionado con mdadm y lo monta de forma persistente en /mnt/raid5. Las carpetas de módulos compartidas residen en el array y se exportan por NFS a un cliente de copias. Ese cliente guarda copias con marca de tiempo mediante rsync, programadas a diario con cron."
flow:
  - label: Ubuntu Server — 4 discos
    detail: Array RAID 5 gestionado con mdadm.
  - label: /mnt/raid5
    detail: Punto de montaje persistente para las carpetas de módulos.
  - label: Recurso compartido NFS
    detail: Almacenamiento exportado al cliente de copias.
  - label: rsync + cron
    detail: Copias incrementales nombradas como Moduls_YYYY-MM-DD, ejecutadas a diario.
configuration:
  - "Array RAID 5 creado a partir de cuatro discos con mdadm."
  - "Punto de montaje persistente en /mnt/raid5 para las carpetas de módulos."
  - "Recurso compartido NFS que da acceso desde el cliente de copias."
  - "Copias incrementales y completas realizadas con rsync; las copias con fecha conservan el historial."
  - "Tareas diarias de copia automatizadas con cron."
experiments:
  - "Desplegar el array RAID 5 y un punto de montaje persistente."
  - "Compartir las carpetas de módulos por NFS."
  - "Ejecutar copias incrementales y completas con marca de tiempo."
  - "Programar copias diarias automatizadas con cron."
findings:
  - "El repositorio informa de un array RAID 5 plenamente operativo, almacenamiento persistente y un sistema de copias en red con copias incrementales y completas con marca de tiempo."
lessons:
  - "La redundancia y la copia de seguridad resuelven problemas distintos: RAID aporta disponibilidad y las copias conservan los datos."
  - "Programar la copia con cron hace repetible la rutina de copias."
  - "Los conjuntos de copias con fecha mantienen comprensible el historial."
relatedFieldNotes: "Todavía no hay Field Notes publicadas sobre este laboratorio. Las notas se enlazarán aquí cuando se revisen y publiquen."
---

Esta ficha de laboratorio se basa en el README del repositorio público. Los resultados son los que informa el proyecto; aquí no se añaden mediciones independientes.
