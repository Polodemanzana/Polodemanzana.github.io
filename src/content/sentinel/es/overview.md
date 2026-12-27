---
name: PROJECT SENTINEL
tagline: Una plataforma integrada SOC, SOAR y Kubernetes Security diseñada en torno a Proxmox para explorar cómo los ataques controlados recorren la detección, la investigación, la respuesta y la evidencia.
status: EN DESARROLLO
teamSize: 4
teamNote: Proyecto colaborativo de cuatro miembros. Las cuatro áreas técnicas son trabajo compartido del equipo; la coordinación, la integración, las pruebas y la documentación son responsabilidades compartidas.
repo: https://github.com/Polodemanzana/PROJECT-SENTINEL
overview:
  - "PROJECT SENTINEL es un proyecto colaborativo de ciberseguridad de cuatro miembros que explora cómo se puede diseñar y validar un entorno integrado de operaciones de seguridad. El repositorio público describe una plataforma integrada SOC, SOAR y Kubernetes Security construida en torno a Proxmox para simular un entorno empresarial controlado."
  - "El problema que aborda es la integración. Las herramientas de detección generan alertas, las plataformas de investigación aportan contexto y las herramientas de automatización pueden ejecutar acciones, pero cada componente tiene su propio modelo de datos, configuración y puntos ciegos. Sentinel estudia cómo conectar esas piezas para que la actividad pase de la detección a la investigación, la respuesta y la evidencia con trazabilidad."
  - "La arquitectura combina cuatro áreas técnicas —infraestructura y redes, SOC y detección de amenazas, gestión de incidentes y SOAR, y seguridad de Kubernetes y nube— con un panel transversal y un flujo de trabajo de integración y validación. El valor de la arquitectura conjunta no es una herramienta concreta: es el camino definido entre ellas, la evaluación de MTTD, MTTR, tasa de detección y falsos positivos, y la conservación de la evidencia."
  - "Este dossier describe la arquitectura y el estado documentados en el repositorio público. PROJECT SENTINEL está en desarrollo; ninguna herramienta ni integración se presenta como desplegada o validada salvo que la documentación pública y la evidencia lo respalden."
role:
  title: Líder técnico de proyecto e ingeniero de ciberseguridad
  summary: Responsable de la dirección técnica y la coordinación de PROJECT SENTINEL, con visión global de las cuatro áreas e implicación transversal en su integración.
  responsibilities:
    - Coordinar el desarrollo técnico del proyecto en las cuatro áreas.
    - Mantener una visión global de cómo encajan infraestructura, SOC, SOAR y seguridad de Kubernetes.
    - Supervisar la arquitectura y las relaciones entre componentes.
    - Prestar apoyo técnico a los miembros del equipo cuando investigan, configuran o resuelven problemas.
    - Participar en el trabajo transversal de las distintas áreas.
    - Coordinar la integración y la validación entre herramientas y áreas.
    - Documentar las decisiones técnicas y hacer seguimiento de las mismas.
    - Coordinar las pruebas, la validación y la documentación compartida.
  coordination:
    - Integración entre herramientas y áreas.
    - Escenarios de prueba controlados y validación.
    - Registro de evidencias y revisión de métricas.
    - Documentación técnica y seguimiento de decisiones.
architecture:
  - name: Ataque controlado
    tools: Laboratorio aislado · escenarios planificados
    text: La actividad se genera dentro del laboratorio aislado y autorizado para ejercitar el flujo en condiciones conocidas.
  - name: Detección
    tools: Suricata · Wazuh · Zeek · Cowrie
    text: La telemetría de endpoints, red y honeypot se recopila y se convierte en alertas en la capa de SOC y detección.
  - name: Investigación
    tools: TheHive · Cortex · MISP
    text: Una alerta se convierte en un caso. Se organiza el contexto, se enriquecen los observables y se comprueban los indicadores contra inteligencia de amenazas.
  - name: Automatización
    tools: Shuffle · Python · APIs
    text: Se orquestan pasos acotados y repetibles. Las acciones con consecuencias son candidatas a validación humana antes de ejecutarse.
  - name: Contención
    tools: Por ejemplo, OPNsense
    text: Un punto de control de red es el ejemplo documentado para una acción de respuesta controlada y trazable.
  - name: Panel
    tools: React · Python / FastAPI
    text: El panel propio está pensado para centralizar el estado de seguridad, incluidas alertas, incidentes, agentes, estado del clúster y métricas.
  - name: Evidencia y métricas
    tools: MTTD · MTTR · Tasa de detección · Falsos positivos
    text: Se registran escenarios, acciones y resultados para que la evaluación pueda revisarse, repetirse y mejorarse.
areas:
  - name: Infraestructura y redes
    description: "Base de la empresa simulada: virtualización, seguridad de red, identidad, segmentación y servicios de apoyo. Ansible forma parte del trabajo de automatización de configuración asignado a esta área."
    technologies: [Proxmox VE, OPNsense, Active Directory, DNS, VLANs, DMZ, Clientes Windows 11, Servidores Linux, HAProxy, Ansible]
  - name: SOC y detección de amenazas
    description: "Visibilidad sobre endpoints, tráfico de red, metadatos de protocolo y servicios expuestos. Wazuh centraliza el análisis de endpoints y registros, Suricata inspecciona el tráfico, Zeek aporta metadatos de conexión y Cowrie observa la interacción con los servicios expuestos."
    technologies: [Wazuh, Suricata, Zeek, Cowrie]
  - name: Gestión de incidentes y SOAR
    description: "Convierte alertas en investigaciones estructuradas: TheHive organiza los casos, Cortex enriquece los observables, MISP aporta inteligencia de amenazas y Shuffle con scripts de Python coordina pasos de automatización acotados."
    technologies: [TheHive, Cortex, MISP, Shuffle, Python]
  - name: Seguridad de Kubernetes y nube
    description: "Amplía la monitorización y las políticas a cargas de trabajo cloud-native: K3s como clúster, Argo CD para entrega GitOps, Falco para detección en tiempo de ejecución, Trivy para escaneo de imágenes, Kyverno para políticas y Prometheus, Grafana y Loki para observabilidad."
    technologies: [K3s, Argo CD, Falco, Trivy, Kyverno, Prometheus, Grafana, Loki]
crossCutting:
  - name: Panel propio
    description: Interfaz central pensada para mostrar alertas, incidentes, direcciones bloqueadas, estado de los agentes Wazuh, actividad de Suricata, estado de servidores y clúster, eventos de Falco y métricas.
    technologies: [React, Python, FastAPI]
  - name: Integración y validación
    description: Flujos de trabajo entre herramientas, escenarios de ataque controlados, métricas de evaluación y registro de evidencias. Compartido por los cuatro miembros.
    technologies: [APIs, Python, Escenarios de prueba, Evidencias]
workflow:
  - Ataque controlado
  - Detección
  - Investigación
  - Automatización
  - Contención
  - Panel
  - Evidencia y métricas
objectives:
  - Detectar ataques y comportamientos sospechosos en la empresa simulada.
  - Investigar y gestionar incidentes con contexto estructurado.
  - Enriquecer indicadores de compromiso mediante inteligencia de amenazas.
  - Automatizar respuestas en condiciones controladas y con revisión humana.
  - Monitorizar la seguridad de Kubernetes y el comportamiento en ejecución.
  - Evaluar MTTD, MTTR, tasa de detección y falsos positivos.
implemented:
  - "Wazuh SIEM — instalación All-in-One existente en Ubuntu Server (VM 02). Quedan pendientes la migración a Proxmox y el direccionamiento final."
  - "Seguridad de Kubernetes — validación local en staging documentada el 15 de diciembre de 2026: políticas de admisión de Kyverno, detección en ejecución de Falco e informes de Trivy Operator, con informes de pruebas K8S-01 a K8S-03 y evidencias registradas."
inDevelopment:
  - "Área de Kubernetes — quedan pendientes los nodos K3s de producción, el reenvío de eventos de K3s/Falco a Wazuh y la integración de respuesta con SOAR."
  - "Wazuh SIEM — migración a Proxmox y direccionamiento de red final."
  - "Sensor de red — diseño de VM y de duplicación de paquetes documentado; pendientes el despliegue, la validación de captura y la integración de Suricata/Zeek."
planned:
  - "VM de SOC y gestión de incidentes — por finalizar el despliegue de TheHive, Cortex, MISP y Shuffle."
  - "Despliegue de servicios de detección de red — Suricata, Zeek y Cowrie, con recolección de eventos en Wazuh."
  - "Infraestructura y redes empresariales — OPNsense, Active Directory, DNS, segmentación VLAN, DMZ y zonas internas, clientes Windows 11, servidores Linux y HAProxy; diseño documentado, estado de despliegue no confirmado individualmente."
  - "Panel propio — frontend en React con backend Python/FastAPI."
statusReviewed: "25 de diciembre de 2026"
metricsTarget: [MTTD, MTTR, Tasa de detección, Falsos positivos]
metricsResults: []
documents:
  - label: README del repositorio
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL
    description: Visión general del proyecto, reparto de trabajo y flujo de referencia.
  - label: Arquitectura
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/ARCHITECTURE
    description: Topología, diseño de red, inventario y flujos de información.
  - label: Infraestructura
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/INFRASTRUCTURE
    description: Máquinas virtuales, Proxmox, sensor de red, servicios de directorio y clientes.
  - label: Servicios
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/SERVICES
    description: Wazuh, Suricata, Zeek, Cowrie, TheHive, Cortex, MISP, Shuffle y Python.
  - label: Kubernetes y nube
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/KUBERNETES-CLOUD
    description: K3s, entrega GitOps, políticas, detección en ejecución, escaneo y monitorización.
  - label: Pruebas
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/TESTS
    description: Escenarios planificados e informes de pruebas de Kubernetes.
  - label: Evidencias
    url: https://github.com/Polodemanzana/PROJECT-SENTINEL/tree/main/EVIDENCE
    description: Salidas registradas y evidencias de las pruebas documentadas.
screenshots: []
decisions: []
---
