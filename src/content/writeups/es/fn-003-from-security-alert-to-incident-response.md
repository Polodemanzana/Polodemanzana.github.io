---
title: "De la alerta de seguridad a la respuesta a incidentes"
summary: "La arquitectura de gestión de incidentes y SOAR prevista para PROJECT SENTINEL: cómo una alerta se convierte en una investigación organizada y en un flujo de respuesta controlado y trazable."
date: 2026-12-25
category: blue-team
tags: [Sentinel, TheHive, Cortex, MISP, Shuffle, SOAR]
noteId: FN-003
cover: /img/desk.webp
coverAlt: "Escritorio de cuarto oscuro con notas impresas, una lupa y un reloj bajo una luz cálida — fotografía decorativa del estudio, no es una captura de Sentinel"
draft: true
publicDraft: true
---

> **Borrador — nota de diseño.** Esta nota documenta la arquitectura de gestión de incidentes y SOAR
> prevista para PROJECT SENTINEL, un proyecto colaborativo de cuatro miembros que sigue en
> desarrollo. No afirma que un flujo SOAR completo esté operativo y no informa de incidentes
> investigados, acciones automatizadas, métricas ni resultados de pruebas.

## Resumen

Esta nota documenta la arquitectura de gestión de incidentes y SOAR prevista para Sentinel.

El foco es la transición de una alerta inicial de seguridad a una investigación organizada y un
flujo de respuesta controlado. La detección produce señales; la gestión de incidentes y la
automatización están pensadas para convertir esas señales en trabajo estructurado que un
analista pueda seguir y auditar.

## Contexto y objetivo

La detección es solo el comienzo de las operaciones de seguridad.

Una alerta necesita contexto, investigación, priorización y, cuando procede, una respuesta. Sin
un flujo compartido, las alertas siguen siendo notificaciones aisladas y las acciones de
respuesta se vuelven improvisadas. Sentinel explora cómo las herramientas de gestión de
incidentes y automatización pueden apoyar este ciclo manteniendo al analista al mando.

El objetivo no es automatizarlo todo. Es diseñar un camino en el que las tareas repetitivas
puedan apoyarse en herramientas, mientras las decisiones que cambian el entorno siguen siendo
explícitas y revisables.

## Herramientas y tecnologías

El área de gestión de incidentes y SOAR nombra las siguientes herramientas en la documentación
pública del proyecto. Sus responsabilidades describen funciones previstas.

### TheHive

- Gestión de incidentes y casos.
- Organización de investigaciones.
- Seguimiento de casos.

TheHive aporta la capa de gestión de casos. Una alerta que necesita seguimiento se convierte en
un caso donde se organizan tareas, observables y notas.

### Cortex

- Integración de analizadores y respondedores.
- Enriquecimiento de investigaciones.
- Flujos de análisis automatizados.

Cortex aporta capacidades de análisis y respuesta conectadas con las investigaciones. Su función
prevista es enriquecer observables mediante analizadores definidos y apoyar pasos de análisis
consistentes.

### MISP

- Gestión de inteligencia de amenazas.
- Indicadores de compromiso.
- Intercambio y enriquecimiento de información de amenazas.

MISP aporta el lado de inteligencia de amenazas: organizar indicadores de compromiso y apoyar el
intercambio y enriquecimiento de la información de amenazas usada durante una investigación.

### Shuffle

- Orquestación de seguridad.
- Automatización de flujos de trabajo.
- Integración entre herramientas de seguridad.

Shuffle es la capa de orquestación: un entorno visual de flujos de trabajo pensado para conectar
herramientas y ejecutar pasos definidos y repetibles.

### Python

- Scripts de apoyo.
- Integraciones por API.
- Tareas de automatización a medida.

Python apoya integraciones y tareas de automatización a medida cuando los conectores existentes
no bastan o cuando un paso concreto necesita lógica controlada.

## Flujo conceptual

El flujo previsto va de una alerta a la evidencia documentada. La secuencia siguiente es
conceptual y no informa de un flujo operativo.

<figure class="diagram">
  <figcaption class="diagram-label"><span>Figura 1 — Flujo conceptual de alerta a respuesta</span><span>Solo diseño</span></figcaption>
  <ol class="flow-diagram">
    <li><span class="flow-key">01</span><span class="flow-name">Alerta de seguridad</span></li>
    <li><span class="flow-key">02</span><span class="flow-name">Creación del incidente</span></li>
    <li><span class="flow-key">03</span><span class="flow-name">Investigación</span></li>
    <li><span class="flow-key">04</span><span class="flow-name">Enriquecimiento con inteligencia de amenazas</span></li>
    <li><span class="flow-key">05</span><span class="flow-name">Flujo automatizado</span></li>
    <li><span class="flow-key">06</span><span class="flow-name">Revisión del analista</span></li>
    <li><span class="flow-key">07</span><span class="flow-name">Respuesta controlada</span></li>
    <li><span class="flow-key">08</span><span class="flow-name">Documentación de evidencias</span></li>
  </ol>
  <p class="diagram-note">Secuencia conceptual. En esta nota no se presentan flujos como desplegados, conectados o validados.</p>
</figure>

1. **Alerta de seguridad.** Una fuente de detección o monitorización produce una señal que
   requiere atención. La alerta es la entrada del flujo de incidentes, no su final.
2. **Creación del incidente.** Una alerta que requiere seguimiento se convierte en un caso donde
   puede organizarse la investigación. Así se crea un registro que se puede seguir y referenciar.
3. **Investigación.** El analista revisa el caso, reúne contexto y anota observaciones. Los pasos
   de análisis y enriquecimiento apoyan este trabajo.
4. **Enriquecimiento con inteligencia de amenazas.** Indicadores como direcciones, dominios o
   hashes de archivos pueden contrastarse con fuentes de inteligencia de amenazas para añadir
   contexto. El enriquecimiento apoya el criterio; no lo sustituye.
5. **Flujo automatizado.** Los pasos repetibles —recoger contexto, notificar, enriquecer— pueden
   ejecutarse mediante un flujo de orquestación. La automatización está pensada para tareas
   acotadas y bien definidas.
6. **Revisión del analista.** Antes de una acción con consecuencias, una persona revisa el caso
   y el siguiente paso propuesto. El analista decide si la respuesta es adecuada.
7. **Respuesta controlada.** Cuando una respuesta está justificada, se ejecuta de forma
   controlada y trazable. Las acciones con consecuencias son candidatas a validación humana
   explícita.
8. **Documentación de evidencias.** Acciones, hallazgos y decisiones se registran para que el
   caso pueda revisarse después. Conservar la evidencia es parte del flujo, no un añadido
   posterior.

## Consideraciones de diseño importantes

- **Validación humana antes de acciones de respuesta con consecuencias.** La automatización
  puede preparar y proponer, pero las acciones que cambian el entorno deberían revisarse cuando
  su impacto es significativo.
- **Gestión fiable de integraciones por API.** Las integraciones entre herramientas dependen de
  APIs. El diseño debe tener en cuenta límites de peticiones, autenticación, tiempos de espera y
  fallos.
- **Gestión de errores y registro.** Un flujo que falla en silencio es peor que no tener flujo.
  Los fallos deben ser visibles y quedar registrados.
- **Trazabilidad de acciones automatizadas.** Cada paso automatizado debe poder atribuirse: qué
  se ejecutó, cuándo, sobre qué caso y con qué resultado.
- **Evitar la automatización de respuesta sin control.** La automatización no debe poder
  ejecutar cambios sin restricciones. El alcance, los límites y las puertas de revisión
  pertenecen al diseño.
- **Conservar la evidencia de la investigación.** Los casos y los eventos originales deben
  conservar la información necesaria para entender qué ocurrió y por qué se tomó una decisión.

## Lecciones aprendidas

La distinción entre automatizar tareas repetitivas y delegar decisiones de seguridad es central
en esta área.

La automatización encaja bien con tareas repetitivas, acotadas y fáciles de verificar: recoger
contexto, enriquecer observables, crear tareas, notificar a un analista. Esas tareas consumen
tiempo sin requerir necesariamente criterio humano.

Las decisiones de seguridad son distintas. Decidir si una alerta es maliciosa, si la contención
es proporcionada o si un anfitrión debe aislarse depende del contexto, el riesgo y la intención.
Delegar esa decisión en un flujo sin control introduce una nueva clase de fallo.

Para Sentinel, el principio de diseño es, por tanto, automatizar el trabajo alrededor de la
decisión, no la decisión en sí. Esta nota no afirma que un flujo SOAR completo esté operativo.
Los flujos, integraciones y salvaguardas previstos aún necesitan implementación y validación, y
sus resultados se documentarán cuando exista evidencia.

## Referencias

- [PROJECT SENTINEL — repositorio público](https://github.com/Polodemanzana/PROJECT-SENTINEL)
- [PROJECT SENTINEL — Integración](https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/INTEGRATION)
- [Documentación de TheHive](https://docs.strangebee.com/thehive/)
- [Documentación de Cortex](https://docs.strangebee.com/cortex/)
- [Documentación de MISP](https://www.misp-project.org/documentation/)
- [Documentación de Shuffle](https://shuffler.io/docs)
