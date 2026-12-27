---
code: HL-04
title: Monitorización del sistema operativo en Windows y Ubuntu
summary: Laboratorio práctico de monitorización que compara las herramientas gráficas de Windows con las utilidades de línea de comandos de Linux para inspeccionar rendimiento, fiabilidad, procesos, memoria, disco y E/S.
status: Documentado
category: Laboratorio de sistemas
technologies: [Windows Server, Ubuntu Linux, Performance Monitor, Resource Monitor, Task Manager, CLI]
repo: https://github.com/Polodemanzana/Operating-System-Monitoring
repoLabel: Repositorio del laboratorio
order: 4
overview: "Este laboratorio práctico estudia la monitorización del sistema operativo en entornos Windows y Ubuntu/Linux. El objetivo es comprender el rendimiento y la fiabilidad, detectar problemas e interpretar información de CPU, memoria, disco y red con herramientas gráficas y de línea de comandos."
objective: "Usar herramientas de monitorización en Windows y Linux, analizar procesos y recursos, interpretar métricas de CPU, memoria, disco y red, y generar informes y estadísticas de rendimiento."
environment:
  - label: Entorno Windows
    value: Windows Server o Windows 10
  - label: Entorno Linux
    value: Ubuntu Linux
  - label: Herramientas de Windows
    value: Reliability Monitor, Task Manager, Resource Monitor, Performance Monitor (PerfMon)
  - label: Herramientas de Linux
    value: uptime, top, ps, mpstat, vmstat, free, df, iostat
  - label: Salida
    value: Registros de rendimiento, estadísticas, gráficos e informes
architecture: "El laboratorio plantea las mismas preguntas de salud desde dos plataformas. Windows usa herramientas gráficas de rendimiento y fiabilidad, conjuntos de recopiladores de datos y alertas. Ubuntu usa utilidades de línea de comandos para inspeccionar carga, procesos, memoria, disco y E/S, y para recopilar datos con los que obtener estadísticas y gráficos."
flow:
  - label: Herramientas de Windows
    detail: Reliability Monitor, Task Manager, Resource Monitor y PerfMon; Data Collector Sets y alertas de rendimiento.
  - label: CLI de Ubuntu
    detail: uptime, top, ps, mpstat, vmstat, free, df e iostat para carga, procesos, memoria, disco y E/S.
  - label: Recopilación
    detail: Registros de rendimiento, estadísticas y gráficos.
  - label: Interpretación
    detail: Informes para comprender el uso de recursos e identificar cuellos de botella.
configuration:
  - "Reliability Monitor usado para revisar la estabilidad del sistema y los eventos críticos."
  - "Task Manager, Resource Monitor y Performance Monitor usados para seguir la actividad de procesos y recursos."
  - "Data Collector Sets y alertas de rendimiento creados en Windows."
  - "Comandos de Linux usados para inspeccionar la carga media, procesos, CPU, RAM y swap, uso de disco y E/S."
  - "Datos recopilados para obtener estadísticas y gráficos."
experiments:
  - "Monitorizar el rendimiento del sistema en tiempo real."
  - "Crear y configurar registros de rendimiento."
  - "Generar informes."
  - "Simular actividad del sistema para analizar el comportamiento."
findings:
  - "El repositorio describe el laboratorio como una base de monitorización de sistemas para identificar cuellos de botella y comprender cómo gestionan los sistemas operativos los recursos en tiempo real. Documenta el método y las herramientas; no publica resultados de rendimiento medidos."
lessons:
  - "Herramientas distintas responden preguntas distintas: fiabilidad y eventos en Windows; carga, procesos, memoria, disco y E/S en Linux."
  - "La monitorización es útil cuando las métricas se interpretan juntas y en contexto."
  - "Los gráficos y los informes facilitan ver tendencias y cuellos de botella."
relatedFieldNotes: "Todavía no hay Field Notes publicadas sobre este laboratorio. Las notas se enlazarán aquí cuando se revisen y publiquen."
---

Esta ficha de laboratorio se basa en el README del repositorio público. No se añaden métricas sintéticas; el repositorio documenta las herramientas y los ejercicios, no resultados medidos.
