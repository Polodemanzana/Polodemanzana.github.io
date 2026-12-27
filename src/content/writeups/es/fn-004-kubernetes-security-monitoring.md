---
title: "Ampliar la monitorización de seguridad a Kubernetes"
summary: "El área de seguridad de Kubernetes y cloud-native de PROJECT SENTINEL: un diseño conceptual para ampliar la monitorización a imágenes de contenedor, despliegues, cargas de trabajo, actividad en ejecución y observabilidad."
date: 2026-12-25
category: systems-infrastructure
tags: [Sentinel, Kubernetes, K3s, Falco, Trivy, Kyverno, DevSecOps]
noteId: FN-004
cover: /img/studio.webp
coverAlt: "Escritorio de estudio iluminado con una cámara, una lámpara y una ventana lluviosa — fotografía decorativa del estudio, no es un panel de Kubernetes"
draft: true
publicDraft: true
---

> **Borrador — nota de diseño.** Esta nota explora el área de seguridad de Kubernetes y cloud-native de
> PROJECT SENTINEL, un proyecto colaborativo de cuatro miembros que sigue en desarrollo.
> Describe responsabilidades previstas y relaciones conceptuales. No afirma escaneos exitosos,
> políticas aplicadas, detecciones en ejecución ni despliegues completados.

## Resumen

Esta nota explora el área de seguridad de Kubernetes e infraestructura cloud-native de PROJECT
SENTINEL.

El objetivo es ampliar la arquitectura de monitorización de seguridad más allá de los endpoints
y la infraestructura de red tradicionales. A medida que las cargas de trabajo pasan a
contenedores y plataformas de orquestación, cambian las preguntas que se hace un equipo de
seguridad: qué hay dentro de una imagen, qué se permite ejecutar, qué ocurre en tiempo de
ejecución y cómo se hace todo ello observable.

## Contexto y objetivo

La infraestructura moderna depende cada vez más de contenedores y plataformas de orquestación.

Estos entornos introducen consideraciones de seguridad adicionales, como el aislamiento de
cargas de trabajo, las vulnerabilidades de contenedores, la gestión de configuración y la
monitorización en ejecución. Un anfitrión puede estar bien configurado mientras una imagen de
contenedor aún contiene paquetes vulnerables, o un clúster puede ejecutar una carga de trabajo
legítima que se comporta de forma inesperada en tiempo de ejecución.

Sentinel incluye un área de seguridad de Kubernetes para explorar estos retos. El objetivo es
comprender cómo encajan el escaneo de imágenes, las políticas de despliegue, la monitorización en
ejecución y la observabilidad como un único ciclo de vida, en lugar de como herramientas
separadas.

## Herramientas y tecnologías

El área de seguridad de Kubernetes y nube nombra las siguientes herramientas en la documentación
pública del proyecto. Las responsabilidades describen funciones previstas.

### K3s

- Distribución ligera de Kubernetes.
- Entorno de orquestación de contenedores.

K3s aporta la capa de Kubernetes donde se ejecutan las cargas de trabajo. Es el entorno que las
demás herramientas observan, restringen o visualizan.

### Argo CD

- Entrega de aplicaciones orientada a GitOps.
- Gestión declarativa de despliegues.

Argo CD representa un enfoque de entrega declarativo: el estado deseado de la aplicación se
describe en un repositorio y se aplica al clúster. Desde la perspectiva de seguridad, esto hace
que los cambios de despliegue sean revisables como código.

### Falco

- Monitorización de seguridad en tiempo de ejecución.
- Detección de comportamiento sospechoso de cargas de trabajo.

Falco representa la visibilidad en ejecución. Su función prevista es observar el comportamiento
de las cargas de trabajo mientras los contenedores se ejecutan y destacar la actividad que
merece atención.

### Trivy

- Escaneo de vulnerabilidades y configuración.
- Evaluación de seguridad de imágenes de contenedor.

Trivy representa el lado de imágenes y configuración: evaluar imágenes de contenedor y
configuración en busca de problemas conocidos antes o durante su ciclo de vida.

### Kyverno

- Gestión de políticas de Kubernetes.
- Validación y aplicación de configuración.

Kyverno representa las políticas en el clúster: definir qué configuraciones son aceptables y
apoyar su validación o aplicación.

### Prometheus

- Recogida de métricas y monitorización.

Prometheus representa la capa de métricas. Recoge datos de series temporales sobre cargas de
trabajo y componentes del clúster.

### Grafana

- Visualización de métricas y paneles.

Grafana representa la capa de visualización, convirtiendo métricas y registros en vistas que un
operador o analista puede leer.

### Loki

- Agregación y exploración de registros.

Loki representa la agregación de registros, poniendo a disposición los registros de cargas de
trabajo y del clúster para explorarlos junto a las métricas.

## Arquitectura conceptual

El diseño de seguridad de Kubernetes sigue el ciclo de vida de una carga de trabajo. El
diagrama siguiente es conceptual y muestra responsabilidades previstas, no un flujo
desplegado.

<figure class="diagram">
  <figcaption class="diagram-label"><span>Figura 1 — Ciclo de vida de seguridad de contenedores</span><span>Diseño conceptual</span></figcaption>
  <ol class="flow-diagram">
    <li><span class="flow-key">01</span><span class="flow-name">Imágenes de contenedor</span></li>
    <li><span class="flow-key">02</span><span class="flow-name">Escaneo de seguridad</span></li>
    <li><span class="flow-key">03</span><span class="flow-name">Políticas de despliegue</span></li>
    <li><span class="flow-key">04</span><span class="flow-name">Cargas de trabajo de Kubernetes</span></li>
    <li><span class="flow-key">05</span><span class="flow-name">Monitorización en ejecución</span></li>
    <li><span class="flow-key">06</span><span class="flow-name">Métricas y registros</span></li>
    <li><span class="flow-key">07</span><span class="flow-name">Visibilidad centralizada</span></li>
  </ol>
  <p class="diagram-note">Ciclo de vida conceptual. No implica que los escaneos, las políticas o la monitorización en ejecución estén desplegados o validados en el momento de escribir esta nota.</p>
</figure>

- **Imágenes de contenedor → Escaneo de seguridad.** Las imágenes son el punto de partida. Trivy
  está pensado para evaluar imágenes y configuración en busca de vulnerabilidades antes de que
  las cargas de trabajo dependan de ellas.
- **Escaneo de seguridad → Políticas de despliegue.** Qué supera el escaneo y qué se permite
  entrar en el clúster son preguntas distintas. Kyverno está pensado para expresar políticas de
  configuración de Kubernetes, mientras Argo CD representa una entrega declarativa orientada a
  GitOps.
- **Políticas de despliegue → Cargas de trabajo de Kubernetes.** Las cargas de trabajo se
  ejecutan en K3s. Las políticas consideran qué se admite y cómo se configura; la entrega
  considera cómo llega el estado deseado al clúster.
- **Cargas de trabajo de Kubernetes → Monitorización en ejecución.** Falco está pensado para
  observar el comportamiento de las cargas de trabajo mientras se ejecutan, complementando las
  comprobaciones previas al despliegue con visibilidad en tiempo de ejecución.
- **Monitorización en ejecución → Métricas y registros.** Prometheus, Grafana y Loki representan
  la capa de observabilidad: recopilar métricas, agregar registros y visualizar el estado.
- **Métricas y registros → Visibilidad centralizada.** El último paso es hacer legible la
  actividad del clúster junto al resto del flujo de monitorización de seguridad, para que
  Kubernetes no se convierta en una consola aislada.

Las relaciones importan más que las herramientas individuales. Escanear sin contexto de
despliegue puede pasar por alto lo que realmente se ejecuta; la detección en ejecución sin
métricas ni registros es más difícil de investigar; la observabilidad sin políticas no evita
configuraciones arriesgadas.

## Consideraciones de seguridad

- **Vulnerabilidades en imágenes de contenedor.** Las imágenes pueden contener paquetes
  vulnerables o componentes innecesarios. El escaneo está pensado para poner de manifiesto esa
  información antes del despliegue.
- **Visibilidad en ejecución.** Una carga de trabajo puede comportarse de forma inesperada
  aunque la imagen parezca limpia. La monitorización en ejecución añade una capa que las
  comprobaciones estáticas no pueden ofrecer.
- **Configuración de Kubernetes.** Una configuración incorrecta puede debilitar el aislamiento
  o exponer servicios. Las políticas son una forma de hacer explícita la configuración
  aceptable.
- **Aplicación de políticas.** Las políticas pueden usarse para validar, avisar o aplicar. La
  elección del modo es una decisión de diseño con consecuencias operativas.
- **Observabilidad.** Las métricas y los registros convierten el estado del clúster en algo que
  se puede inspeccionar y comprender. Sin ellos, los incidentes son difíciles de reconstruir.
- **Separación entre monitorización y aplicación.** Observar un comportamiento y bloquearlo son
  responsabilidades distintas. Mantener conceptualmente separadas la monitorización y la
  aplicación ayuda a los equipos a decidir qué herramienta debe hacer qué acción y dónde
  corresponde la revisión humana.

## Lecciones aprendidas

La seguridad de contenedores debe considerar el ciclo de vida completo: imagen, despliegue,
ejecución y monitorización.

Mirar solo las imágenes deja sin observar el comportamiento en ejecución. Mirar solo la
ejecución deja dentro del clúster entradas vulnerables o mal configuradas. Mirar solo las
políticas crea reglas sin evidencia de lo que está ocurriendo. El diseño gana coherencia cuando
cada etapa tiene una responsabilidad clara y las etapas se conectan con un flujo de
monitorización compartido.

Esta nota no afirma escaneos exitosos, políticas aplicadas ni detecciones en ejecución. Para
PROJECT SENTINEL, esos resultados requieren trabajo de implementación, configuración y
validación que se sigue en el repositorio del proyecto y se documenta cuando existe evidencia.

## Referencias

- [PROJECT SENTINEL — repositorio público](https://github.com/Polodemanzana/PROJECT-SENTINEL)
- [PROJECT SENTINEL — Kubernetes y nube](https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/KUBERNETES-CLOUD)
- [Documentación de K3s](https://docs.k3s.io/)
- [Documentación de Argo CD](https://argo-cd.readthedocs.io/)
- [Documentación de Falco](https://falco.org/docs/)
- [Documentación de Trivy](https://trivy.dev/latest/docs/)
- [Documentación de Kyverno](https://kyverno.io/docs/)
- [Documentación de Prometheus](https://prometheus.io/docs/)
- [Documentación de Grafana](https://grafana.com/docs/)
- [Documentación de Loki](https://grafana.com/docs/loki/latest/)
