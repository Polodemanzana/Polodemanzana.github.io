---
code: EXP-002
name: NEXUS
category: Proyecto personal
description: "Un sistema operativo personal de conocimiento local-first: notas, un baúl técnico, proyectos, recursos, un grafo de conocimiento y un asistente de IA que responde con citas de tus propios documentos."
status: En desarrollo
overview:
  - "NEXUS es un sistema personal de conocimiento diseñado para ejecutarse en local en el ordenador del usuario. Notas, carpetas, etiquetas, referencias técnicas, proyectos y recursos viven en una única base de datos SQLite y una carpeta de datos local. No hay cuenta, ni servidor, ni telemetría."
  - "La aplicación combina una interfaz en React y TypeScript con un servicio local de Node.js y un shell de escritorio Tauri 2. Su interfaz está escrita en español y utiliza una identidad visual de biblioteca de madera: nogal profundo, pergamino, latón cepillado y verde bosque, con tema oscuro y tema claro."
  - "El repositorio público enumera las áreas implementadas, los documentos de arquitectura y las pruebas. El flujo de trabajo del instalador de escritorio está preparado para compilar el ejecutable de Windows en GitHub Actions; la compilación local en Rust está documentada como no verificada en el entorno de desarrollo."
contribution: "Proyecto personal: diseño, desarrollo y documentación."
highlights:
  - "Notas y carpetas: editor Markdown con modos edición, dividido y vista previa, enlaces wiki con backlinks, etiquetas, favoritos, archivo y acciones masivas."
  - "Búsqueda y estructura: búsqueda global SQLite FTS5, plantillas, un baúl técnico de comandos y configuraciones, proyectos y recursos."
  - "Grafo de conocimiento y Universe: relaciones almacenadas mostradas en un grafo Cytoscape y un mapa estructurado de conocimiento."
  - "Asistente de IA local: recuperación híbrida con citas, soporte para Ollama y proveedores compatibles con OpenAI, y un respaldo léxico sin conexión. Responde solo a partir de los documentos del usuario."
  - "Protección de datos: copias de seguridad con manifiestos SHA-256, validación de restauración y una instantánea previa a la restauración; exportación e importación en Markdown."
  - "Empaquetado: shell de escritorio en Tauri 2, flujo de instalador de Windows en GitHub Actions y un paquete portable para navegador."
tech: [TypeScript, React, Vite, Tailwind CSS, Tauri 2, Node.js, SQLite]
repo: https://github.com/Polodemanzana/Nexus
image: /img/projects/nexus-dashboard.webp
imageAlt: "Interfaz de escritorio de NEXUS con el panel de biblioteca de madera oscura y contadores de notas vacíos"
imageCaption: "Panel de NEXUS — captura del propio proyecto (docs/images del repositorio)"
screenshots:
  - src: /img/projects/nexus-dashboard.webp
    alt: "Panel de NEXUS con el tema oscuro de biblioteca de madera, navegación lateral, contadores y paneles de estado vacío"
    caption: "Panel — tema oscuro. La biblioteca está vacía en esta captura."
  - src: /img/projects/nexus-universe.webp
    alt: "Vista Universe de NEXUS con territorios de conocimiento a la izquierda y un panel de universo vacío en el centro"
    caption: "Knowledge Universe — vista de territorios, biblioteca vacía."
order: 1
draft: false
---

NEXUS figura como proyecto personal en el archivo porque su repositorio documenta el alcance, las áreas implementadas y los límites abiertos. Las capturas de esta página proceden del propio repositorio del proyecto; muestran la biblioteca de demostración vacía.
