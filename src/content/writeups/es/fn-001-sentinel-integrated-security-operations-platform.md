---
title: "Sentinel: diseñar una plataforma integrada de operaciones de seguridad"
summary: "Cómo PROJECT SENTINEL plantea un entorno integrado de operaciones de seguridad: arquitectura conceptual, etapas del flujo de trabajo y objetivos de evaluación de un proyecto colaborativo todavía en desarrollo."
date: 2026-12-25
category: cybersecurity
tags: [Sentinel, SOC, SOAR, Ciberseguridad, Arquitectura]
noteId: FN-001
cover: /img/sentinel.webp
coverAlt: "Pasillo de un centro de datos con luces azules y un resplandor rojo — fotografía decorativa del estudio, no es una captura de Sentinel"
draft: true
publicDraft: true
---

> **Borrador — nota de arquitectura y diseño.** PROJECT SENTINEL es un proyecto colaborativo de cuatro
> miembros que sigue en desarrollo. Esta nota describe la arquitectura prevista y el
> razonamiento que hay detrás. No afirma que los componentes, integraciones, cobertura de detección
> o métricas aquí descritos estén implementados, probados o validados, y no informa de resultados
> de rendimiento.

## Resumen

PROJECT SENTINEL es un proyecto colaborativo de ciberseguridad centrado en diseñar un entorno
integrado de operaciones de seguridad.

El proyecto reúne infraestructura, seguridad de red, monitorización de seguridad, gestión de
incidentes, automatización y seguridad de Kubernetes en un único entorno empresarial simulado.
En lugar de tratar la detección, la investigación y la respuesta como actividades aisladas,
Sentinel explora cómo pueden trabajar juntos estos componentes mediante un flujo de seguridad
coordinado.

El proyecto lo desarrolla un equipo de cuatro miembros. El trabajo se organiza en áreas técnicas,
mientras que la integración, las pruebas y la documentación son responsabilidades compartidas. El
[repositorio del proyecto](https://github.com/Polodemanzana/PROJECT-SENTINEL) describe el proyecto
como en desarrollo y señala que se completará a medida que los componentes se desplieguen,
integren y validen.

## Contexto y objetivo

Las herramientas de seguridad suelen operar de forma independiente.

Una plataforma de detección puede identificar actividad sospechosa, una plataforma de
investigación puede aportar contexto y la automatización de respuesta puede ejecutar acciones.
Sin embargo, conectar estas etapas en un flujo coherente introduce retos arquitectónicos y
operativos: cada herramienta tiene su propio modelo de datos, su propia configuración y su propia
idea de qué es un evento.

El objetivo de Sentinel es explorar esta integración mediante un entorno de infraestructura
controlado construido en torno a Proxmox. La pregunta no es solo si las herramientas individuales
funcionan, sino cómo puede moverse la información entre ellas sin perder contexto, trazabilidad
ni evidencia.

Esta nota describe la arquitectura como un diseño. No presenta un registro de despliegue ni un
historial de validación completada.

## Entorno

El área de infraestructura está diseñada en torno a los componentes que se enumeran a
continuación. Describen la arquitectura objetivo del entorno simulado. Los distintos componentes
pueden estar en fases diferentes de despliegue y validación, por lo que esta nota no afirma que
todos ellos estén ya operativos.

| Componente | Función prevista en el entorno |
| --- | --- |
| Proxmox VE | Plataforma de virtualización que aloja el entorno empresarial simulado. |
| OPNsense | Seguridad de red, límites de segmentación y ejemplo de punto de control para la contención. |
| Active Directory | Infraestructura de identidad y Windows. |
| DNS y segmentación VLAN | Resolución de nombres y separación lógica entre segmentos de red. |
| DMZ y zonas de red internas | Separación entre servicios expuestos y activos internos. |
| Clientes Windows 11 | Lado de endpoint del entorno empresarial simulado. |
| Servidores Linux | Servicios de apoyo e infraestructura de servidores. |
| HAProxy | Proxy inverso para la entrada controlada a los servicios publicados. |

El entorno se documenta como diseño para que infraestructura, detección, investigación y
seguridad de Kubernetes se puedan analizar en el mismo contexto. El repositorio registra los
componentes a medida que se despliegan, integran y validan; esta nota trata el entorno como una
arquitectura en el momento de escribirla.

## Arquitectura y flujo de trabajo

La idea central de Sentinel es un flujo común que conecta actividades de seguridad discretas.
La secuencia siguiente es conceptual: describe la relación prevista entre etapas, no un registro
de pruebas ejecutadas.

<figure class="diagram">
  <figcaption class="diagram-label"><span>Figura 1 — Flujo conceptual de Sentinel</span><span>Solo diseño</span></figcaption>
  <ol class="flow-diagram">
    <li><span class="flow-key">01</span><span class="flow-name">Ataque controlado</span></li>
    <li><span class="flow-key">02</span><span class="flow-name">Detección</span></li>
    <li><span class="flow-key">03</span><span class="flow-name">Investigación</span></li>
    <li><span class="flow-key">04</span><span class="flow-name">Automatización</span></li>
    <li><span class="flow-key">05</span><span class="flow-name">Contención</span></li>
    <li><span class="flow-key">06</span><span class="flow-name">Panel</span></li>
    <li><span class="flow-key">07</span><span class="flow-name">Evidencia y métricas</span></li>
  </ol>
  <p class="diagram-note">Secuencia conceptual. En esta nota no se informa de escenarios de ataque, detecciones ni acciones de respuesta ejecutadas.</p>
</figure>

1. **Ataque controlado.** La actividad simulada en una parte controlada del entorno aporta el
   punto de partida del flujo. Su propósito es dar a las etapas de detección y respuesta algo que
   observar en condiciones conocidas.
2. **Detección.** Las herramientas de detección nombradas en las áreas del proyecto —Suricata,
   Wazuh y Zeek— están pensadas para dar visibilidad sobre la actividad de red y de endpoints.
   Cowrie pertenece a la misma área como honeypot diseñado para observar interacciones con
   servicios expuestos.
3. **Investigación.** TheHive, Cortex y MISP están pensados para dar a los analistas un lugar
   donde abrir, organizar y enriquecer una investigación, convirtiendo una alerta en un caso con
   contexto.
4. **Automatización.** Shuffle y los scripts de Python están pensados para conectar herramientas
   y ejecutar pasos repetitivos del flujo. La automatización se trata como apoyo al analista, no
   como sustituto de su criterio.
5. **Contención.** Un punto de control de red como OPNsense es el ejemplo previsto para las
   acciones de contención. El proyecto trata las acciones con consecuencias como candidatas a
   validación humana antes de ejecutarse.
6. **Panel.** Un panel propio, construido con React y un backend Python/FastAPI, está pensado
   para centralizar el estado de seguridad del proyecto y hacer visible la actividad en un solo
   lugar.
7. **Evidencia y métricas.** La última etapa representa la documentación de lo ocurrido y la
   evaluación del flujo. La evidencia y las métricas son objetivos de recogida, no resultados ya
   obtenidos.

En conjunto, las etapas describen un bucle de control previsto. El valor del diseño reside en
las conexiones entre ellas: una detección sin contexto es difícil de investigar, una
investigación sin evidencia es difícil de auditar y una respuesta sin coordinación es difícil de
confiar.

## Áreas técnicas

El trabajo en Sentinel se organiza en cuatro áreas técnicas principales. Cada área aporta una
parte distinta de la plataforma.

### Infraestructura y redes

Esta área aporta la base: Proxmox VE como capa de virtualización, OPNsense para seguridad de
red, Active Directory para identidad e infraestructura Windows, DNS y segmentación VLAN, DMZ y
zonas de red internas, clientes Windows 11, servidores Linux y HAProxy. Sin una base definida de
red e identidad, las demás áreas no tienen un entorno estable que observar o proteger.

### SOC y detección de amenazas

El área de SOC y detección cubre Wazuh, Suricata, Zeek y Cowrie. Su función es generar
visibilidad sobre endpoints, tráfico de red y servicios expuestos, y aportar las alertas y la
telemetría que inician una investigación. Otra nota de esta colección (FN-002, *Construir una
arquitectura de detección por capas*) describe esta área con más detalle.

### Gestión de incidentes y SOAR

Esta área cubre TheHive, Cortex, MISP, Shuffle y Python. Su función es organizar
investigaciones, enriquecer indicadores, coordinar herramientas y apoyar flujos de respuesta
controlados. Representa la transición de una alerta a un caso estructurado y, cuando procede, a
una acción.

### Seguridad de Kubernetes y nube

El área de seguridad de Kubernetes y nube cubre K3s, Argo CD, Falco, Trivy, Kyverno,
Prometheus, Grafana y Loki. Su propósito es extender la monitorización de seguridad y el
planteamiento de políticas más allá de los endpoints y la infraestructura de red tradicionales,
hacia cargas de trabajo en contenedores y herramientas cloud-native.

Otras dos áreas cruzan las cuatro principales: el panel propio y el trabajo de integración y
validación. Son preocupaciones compartidas, no componentes aislados, y por eso la integración,
las pruebas y la documentación aparecen como responsabilidades compartidas en todo el equipo.
FN-004 en esta colección, *Ampliar la monitorización de seguridad a Kubernetes*, explora el
área de Kubernetes con más detalle.

## Objetivos del proyecto

El proyecto pretende evaluar si un flujo integrado puede mejorar la forma en que se organizan
las operaciones de seguridad en el entorno simulado. Los objetivos de evaluación son:

| Métrica u objetivo | Qué pretende evaluar | Estado |
| --- | --- | --- |
| Tiempo medio de detección (MTTD) | Tiempo entre el inicio de la actividad controlada y su detección. | Solo objetivo de evaluación |
| Tiempo medio de respuesta (MTTR) | Tiempo entre la detección y un paso de respuesta coordinado. | Solo objetivo de evaluación |
| Eficacia de detección | Si la telemetría y las detecciones ofrecen cobertura útil de la actividad controlada. | Solo objetivo de evaluación |
| Tasa de falsos positivos | Cuánto ruido produce la capa de detección en el entorno simulado. | Solo objetivo de evaluación |
| Integración entre herramientas de seguridad | Si el contexto y la evidencia pueden pasar entre etapas sin vacíos manuales. | Solo objetivo de evaluación |

Estos son objetivos de evaluación, no resultados conseguidos. En el momento de escribir esta
nota no se informa de valores de métricas. La medición solo cobra sentido cuando los
componentes están desplegados, integrados y validados, y cuando los escenarios de ataque y la
evidencia quedan registrados en el repositorio.

## Lecciones aprendidas

El trabajo de arquitectura destaca varias consideraciones. Son lecciones de diseño procedentes
de la planificación y la documentación, no conclusiones extraídas de pruebas de producción
completadas.

- **Límites claros entre componentes.** Cada herramienta debe tener una responsabilidad
  definida. Cuando un componente intenta hacer detección, investigación y respuesta al mismo
  tiempo, el flujo se vuelve más difícil de razonar y de depurar.
- **Contratos de integración.** Las conexiones entre herramientas deben ser explícitas: qué
  datos se envían, en qué formato, cuándo y qué ocurre si una petición falla. Una integración
  que solo existe como script sin documentar es frágil.
- **Segmentación de red.** Separar zonas como la DMZ y las redes internas limita el movimiento
  no controlado y facilita interpretar la telemetría de red.
- **Monitorización centralizada.** La visibilidad repartida en consolas inconexas aumenta el
  tiempo necesario para comprender un evento. Una vista común, aunque sea sencilla, ayuda a
  conectar señales.
- **Conservación de la evidencia.** Los pasos de investigación y respuesta deben dejar registro.
  Preservar la información original del evento es tan importante como producir una alerta.
- **Respuesta coordinada.** Las acciones de respuesta deben ser deliberadas, trazables y, cuando
  tienen consecuencias, revisadas por una persona antes de ejecutarse.

Como el proyecto sigue en desarrollo, estos puntos permanecen como principios de diseño que hay
que probar y refinar a medida que evoluciona la plataforma. No se presentan como resultados
validados.

## Referencias

- [PROJECT SENTINEL — repositorio público](https://github.com/Polodemanzana/PROJECT-SENTINEL)
- [PROJECT SENTINEL — Arquitectura](https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/ARCHITECTURE)
- [PROJECT SENTINEL — Documentación](https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/DOCUMENTATION)
- [Documentación de Proxmox VE](https://pve.proxmox.com/pve-docs/)
- [Documentación de OPNsense](https://docs.opnsense.org/)
