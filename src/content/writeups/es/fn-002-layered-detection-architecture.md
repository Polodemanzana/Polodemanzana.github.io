---
title: "Construir una arquitectura de detección por capas"
summary: "Una visión conceptual del diseño de detección por capas de PROJECT SENTINEL: telemetría complementaria de Wazuh, Suricata, Zeek y Cowrie, y el contexto necesario para convertir eventos en señales útiles."
date: 2026-12-25
category: blue-team
tags: [Sentinel, Wazuh, Suricata, Zeek, Cowrie, Detección]
noteId: FN-002
cover: /img/homelab.webp
coverAlt: "Armario de red y servidores iluminado por una lámpara cálida y luces de estado azules — fotografía decorativa del estudio, no es evidencia de monitorización"
draft: true
publicDraft: true
---

> **Borrador — nota de diseño.** Esta nota explora la capa de detección diseñada para PROJECT SENTINEL,
> un proyecto colaborativo de cuatro miembros que sigue en desarrollo. Describe responsabilidades
> previstas y relaciones conceptuales. No presenta reglas de detección, ejemplos de alertas,
> detecciones de ataques ni cobertura validada, y no informa de resultados de monitorización.

## Resumen

Esta nota explora la capa de detección diseñada para PROJECT SENTINEL.

El objetivo es combinar distintos tipos de telemetría de seguridad para ofrecer una visibilidad
más amplia sobre endpoints y actividad de red. La capa de detección es una de las cuatro áreas
técnicas principales del proyecto; FN-001 en esta colección, *Sentinel: diseñar una plataforma
integrada de operaciones de seguridad*, describe cómo encaja en el flujo general.

## Contexto y objetivo

Una única fuente de detección no puede ofrecer visibilidad completa de un entorno de
infraestructura.

La monitorización de endpoints, la detección de intrusiones en red y el análisis de red ofrecen
perspectivas distintas. Un sensor de endpoint puede describir qué hizo un proceso o un usuario
en un anfitrión. Un sensor de red puede describir conversaciones y protocolos en el cable. Un
honeypot puede describir intentos de interactuar con un servicio expuesto deliberadamente para
su observación.

Sentinel explora cómo pueden contribuir estas fuentes a un flujo de detección coordinado en
lugar de permanecer como consolas separadas con alertas inconexas. El objetivo es primero la
claridad conceptual: definir de qué se encarga cada fuente, qué puede mostrar y qué no puede
mostrar por sí sola.

## Herramientas y tecnologías

El área de detección nombra cuatro herramientas en la documentación pública del proyecto. Las
responsabilidades siguientes describen qué se espera que aporte cada herramienta.

### Wazuh

- Monitorización de seguridad en endpoints.
- Recopilación y análisis de registros.
- Visibilidad de eventos de seguridad.
- Generación de alertas.

Wazuh representa el lado de endpoints y registros de la capa de detección. Su valor previsto es
la visibilidad sobre lo que ocurre en los sistemas monitorizados y sobre las fuentes de
registros recogidas del entorno.

### Suricata

- Detección de intrusiones en red.
- Inspección del tráfico de red.
- Detección de actividad sospechosa en red.

Suricata representa la detección de red basada en firmas e inspección. Su valor previsto es la
visibilidad sobre el tráfico que cruza los puntos de red monitorizados.

### Zeek

- Monitorización de seguridad en red.
- Metadatos de conexión y protocolo.
- Análisis de actividad de red.

Zeek representa metadatos de red enriquecidos. Su valor previsto es el contexto: registros de
conexión y metadatos de protocolo que ayudan al analista a comprender qué ocurrió entre dos
anfitriones, más allá de una coincidencia de firma.

### Cowrie

- Funcionalidad de honeypot SSH/Telnet.
- Observación de interacciones con servicios expuestos.
- Recogida de actividad para análisis de seguridad controlado.

Cowrie representa la observación controlada de intentos de interacción con servicios expuestos.
Su valor previsto es la visibilidad sobre actividad que de otro modo sería invisible, de forma
contenida y documentada.

## Arquitectura de detección

El diseño de detección es por capas porque cada fuente responde a una pregunta distinta. El
diagrama siguiente muestra la relación prevista entre fuentes de telemetría y herramientas.

<figure class="diagram">
  <figcaption class="diagram-label"><span>Figura 1 — Fuentes de telemetría complementarias</span><span>Diseño conceptual</span></figcaption>
  <div class="source-map">
    <div class="source-row">
      <span class="source-name">Telemetría de endpoint</span>
      <span class="source-arrow">→</span>
      <span class="source-tool"><strong>Wazuh</strong><span>Monitorización de endpoints, recopilación y análisis de registros, generación de alertas</span></span>
    </div>
    <div class="source-row">
      <span class="source-name">Tráfico de red</span>
      <span class="source-arrow">→</span>
      <span class="source-tool"><strong>Suricata</strong><span>Inspección de tráfico, detección de intrusiones en red</span></span>
    </div>
    <div class="source-row">
      <span class="source-name">Metadatos de red</span>
      <span class="source-arrow">→</span>
      <span class="source-tool"><strong>Zeek</strong><span>Metadatos de conexión y protocolo, análisis de actividad de red</span></span>
    </div>
    <div class="source-row">
      <span class="source-name">Actividad en honeypot</span>
      <span class="source-arrow">→</span>
      <span class="source-tool"><strong>Cowrie</strong><span>Observación y recogida de interacciones con servicios expuestos</span></span>
    </div>
  </div>
  <div class="source-target">
    <span>Objetivo común</span>
    <strong>Flujo de monitorización e investigación de seguridad</strong>
    <span>Las cuatro fuentes están pensadas para alimentar el proceso más amplio de monitorización e investigación descrito en la arquitectura del proyecto. Ninguna fuente se considera completa por sí sola.</span>
  </div>
  <p class="diagram-note">Diseño conceptual. El diagrama no implica que todas las fuentes estén desplegadas, conectadas o produciendo alertas validadas en el momento de escribir esta nota.</p>
</figure>

Las capas se complementan de forma práctica. Suricata puede indicar que se observó tráfico
sospechoso en la red, mientras que los metadatos de Zeek ayudan a describir la conexión. Wazuh
puede mostrar qué ocurrió en el endpoint implicado y Cowrie puede registrar la interacción con
un servicio expuesto deliberadamente. La pregunta del flujo es cómo reunir estas piezas para
que una alerta se convierta en una investigación y no en una notificación aislada.

Esta nota no incluye reglas de detección, ejemplos de alertas ni detecciones exitosas. Eso
pertenece al trabajo de implementación y validación que el proyecto sigue por separado.

## Consideraciones para la investigación

Una capa de detección solo es útil si la información que produce puede investigarse. Las
consideraciones siguientes guían el diseño.

- **Contexto de la alerta.** Una alerta es más útil cuando puede vincularse a un anfitrión, un
  usuario, un proceso o una conversación de red. El contexto reduce el tiempo que el analista
  dedica a preguntas básicas.
- **Correlación de eventos.** Las señales de distintas capas pueden describir la misma
  actividad desde ángulos diferentes. Correlacionarlas es un objetivo de diseño, no una
  consecuencia automática de instalar varias herramientas.
- **Visibilidad de red y endpoints.** La telemetría de endpoints y de red debe leerse en
  conjunto. Cada capa tiene puntos ciegos que la otra puede cubrir.
- **Gestión de falsos positivos.** Las detecciones ruidosas consumen tiempo del analista. El
  diseño debe permitir entender por qué apareció una alerta y ajustarla o documentarla sin
  desactivar la visibilidad.
- **Conservación de la información original del evento.** El enriquecimiento y la correlación
  no deben destruir el registro original. Los analistas necesitan acceso a eventos y registros
  sin procesar cuando una investigación requiere detalle.

## Lecciones aprendidas

La monitorización por capas es valiosa porque ofrece múltiples perspectivas del mismo entorno.
Los endpoints, el tráfico de red, los metadatos de protocolo y las interacciones con honeypots
aportan cada uno un tipo distinto de evidencia y, en conjunto, reducen la probabilidad de que
una actividad pase inadvertida solo porque ocurrió fuera del campo de visión de un sensor.

Al mismo tiempo, la calidad de la detección depende del contexto, la visibilidad y la
validación. Añadir otro sensor aumenta el volumen de datos, pero no aumenta automáticamente la
comprensión. El diseño debe definir qué aporta cada fuente, cómo se investigan las alertas y
cómo se revisan las detecciones.

Estos son principios de diseño para PROJECT SENTINEL, no conclusiones de pruebas de detección
completadas. Como el proyecto sigue en desarrollo, la cobertura, la calidad de las reglas y su
ajuste están pendientes de validarse con trabajo real de laboratorio y evidencia documentada.

## Referencias

- [PROJECT SENTINEL — repositorio público](https://github.com/Polodemanzana/PROJECT-SENTINEL)
- [PROJECT SENTINEL — Servicios](https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/SERVICES)
- [Documentación de Wazuh](https://documentation.wazuh.com/)
- [Documentación de Suricata](https://docs.suricata.io/)
- [Documentación de Zeek](https://docs.zeek.org/)
- [Documentación de Cowrie](https://docs.cowrie.org/)
