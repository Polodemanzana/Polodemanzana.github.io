---
code: EXP-003
name: Obranta
category: Aplicación de escritorio para gestión empresarial
description: "Obranta es una aplicación de escritorio de gestión empresarial diseñada para centralizar el día a día de las empresas de construcción, reuniendo gestión financiera, seguimiento de obras, inventario, equipos y documentación en un único entorno integrado."
status: "Proyecto privado / Desarrollado de forma independiente"
overview:
  - "Obranta es una aplicación de escritorio de gestión empresarial diseñada para centralizar el día a día de las empresas de construcción, reuniendo gestión financiera, seguimiento de obras, inventario, equipos y documentación en un único entorno integrado."
  - "La aplicación es un proyecto privado desarrollado de forma independiente. Está construida como aplicación de escritorio Electron con un renderizador en React y TypeScript, y almacena sus datos de negocio en local con Prisma y SQLite. Las capturas de esta página son imágenes auténticas de la aplicación en ejecución; muestran un espacio de demostración ficticio creado para pruebas y presentación."
  - "Sus módulos se organizan en torno al trabajo diario de una empresa de construcción: finanzas, obras y rentabilidad, materiales y compras, maquinaria y vehículos, equipos, calidad, documentación e indicadores operativos."
contribution: "Proyecto privado: diseño, desarrollo y documentación de forma independiente. El código fuente no es público."
highlights:
  - "Presupuestos, facturas y gestión financiera: presupuestos, facturas, clientes y control financiero en un único módulo integrado."
  - "Gestión de obras y rentabilidad: seguimiento de obras y análisis de la rentabilidad de proyectos y trabajos."
  - "Materiales, inventario y compras: gestión de materiales, stock y procesos de compra."
  - "Maquinaria, herramientas y vehículos: registros organizados de maquinaria, herramientas y vehículos de empresa."
  - "Equipos y partes diarios: organización de equipos, colaboradores y partes diarios de trabajo."
  - "Calidad e incidencias: gestión de procesos de calidad, incidencias y trabajos correctivos."
  - "Documentos y firma digital: gestión documental y firma digital centralizadas."
  - "Generación de PDF y vistas previas: generación de documentos PDF y vista previa dentro de la aplicación."
  - "Analítica e indicadores: analítica e indicadores operativos para la supervisión diaria."
architecture:
  - "Aplicación de escritorio Electron: Electron aporta el shell de escritorio que aloja la aplicación."
  - "Renderizador en React y TypeScript: la interfaz de usuario está construida con React y TypeScript y empaquetada con Vite."
  - "Separación de dominio, aplicación e infraestructura: las reglas de negocio, los casos de uso de aplicación y los aspectos de infraestructura se mantienen en capas separadas para que la lógica central permanezca independiente de la interfaz y de los detalles de persistencia."
  - "Comunicación IPC y preload segura: el renderizador accede a capacidades privilegiadas de escritorio mediante un puente preload controlado y canales IPC, en lugar de acceder directamente a Node.js."
  - "Persistencia con Prisma y SQLite: Prisma gestiona la base de datos SQLite local y su esquema, con acceso estructurado a datos y relaciones explícitas."
  - "React Query, Zod y pruebas automatizadas: React Query organiza el acceso a datos en el renderizador, Zod valida los datos en los límites de la aplicación y las pruebas automatizadas respaldan los cambios seguros."
decisions:
  - "Arquitectura de escritorio: Electron aporta el shell de escritorio, mientras que el renderizador en React y TypeScript accede a las capacidades privilegiadas mediante un puente preload controlado y canales IPC, en lugar de acceder directamente a Node.js."
  - "Base de datos local: Prisma y SQLite mantienen los datos de negocio en una base local con relaciones de esquema explícitas y acceso estructurado a datos."
  - "Estructura modular por dominios: dominio, aplicación e infraestructura permanecen separados para que las reglas de negocio centrales sigan siendo independientes de la interfaz y de los detalles de persistencia."
  - "Validación: los esquemas de Zod validan los datos en los límites de la aplicación antes de que lleguen a la lógica de negocio o a la persistencia."
  - "Enfoque de pruebas: las pruebas automatizadas respaldan los cambios seguros en la aplicación, mientras React Query organiza el acceso a datos del renderizador y Zod valida los límites de la aplicación."
  - "Privacidad desde el diseño: el proyecto es privado y almacena sus datos en local. Las capturas publicadas usan datos de demostración ficticios; no se expone información real de clientes, financiera ni operativa."
tech: [Electron, React, TypeScript, Vite, Prisma, SQLite, React Query, Zod, PDFMake]
image: /img/projects/obranta/obranta-dashboard.webp
imageAlt: "Panel de escritorio de Obranta en tema oscuro con el panel financiero, módulos de la barra lateral, avisos de documentos y un espacio de demostración ficticio de Reformas Gautier"
imageCaption: "Panel de Obranta — captura auténtica de la aplicación con datos de demostración ficticios."
imageWidth: 1919
imageHeight: 1079
screenshots:
  - src: /img/projects/obranta/obranta-budgets.webp
    code: UI-02
    module: Presupuestos
    alt: "Pantalla de presupuestos de Obranta con contadores de resumen, búsqueda y filtros de estado, y una fila ficticia de presupuesto aceptado para el cliente de demostración Nostradamus (Carlos)"
    caption: "Gestión de presupuestos con contadores de estado, filtros y un presupuesto ficticio de demostración."
  - src: /img/projects/obranta/obranta-invoices.webp
    code: UI-03
    module: Facturas
    alt: "Pantalla de facturas de Obranta con cinco facturas ficticias de demostración con números, cliente Nostradamus (Carlos), fechas, etiquetas de estado e importes"
    caption: "Listado de facturas con registros emitidos y anulados, fechas de vencimiento y valores ficticios de demostración."
  - src: /img/projects/obranta/obranta-works.webp
    code: UI-04
    module: Obras y rentabilidad
    alt: "Pantalla de rentabilidad de obras de Obranta con indicadores financieros, filtros y paneles de gráficos vacíos para ingresos, costes y beneficio estimado de las obras"
    caption: "Vista de rentabilidad de obras con filtros, indicadores y paneles de gráficos para las obras activas."
  - src: /img/projects/obranta/obranta-materials.webp
    code: UI-05
    module: Materiales e inventario
    alt: "Resumen de materiales e inventario de Obranta con indicadores de stock, filtros y pestañas de materiales, compras, movimientos, categorías e informes"
    caption: "Resumen de materiales e inventario con indicadores de stock, filtros y vistas de compras."
  - src: /img/projects/obranta/obranta-intelligence.webp
    code: UI-06
    module: Inteligencia de negocio
    alt: "Pantalla de inteligencia de negocio de Obranta con indicadores de gestión, un aviso de comparación de periodos, gráfico financiero y alertas de gestión con fechas ficticias de tareas"
    caption: "Inteligencia de negocio con indicadores de gestión, aviso de comparación y alertas operativas."
  - src: /img/projects/obranta/obranta-settings.webp
    code: UI-07
    module: Ajustes del espacio de trabajo
    alt: "Pantalla de ajustes de Obranta con opciones de tema visual, modos claro y oscuro, control de color de acento, opciones de densidad y vista previa en directo"
    caption: "Ajustes de apariencia del espacio de trabajo con temas, densidad, color de acento y vista previa en directo."
order: 0
draft: false
accent: warm
---

Obranta es una aplicación de escritorio privada de gestión empresarial desarrollada de forma independiente. Esta ficha de proyecto documenta su alcance y su arquitectura. Las capturas de la aplicación muestran un espacio de demostración ficticio creado para pruebas y presentación; aquí no se publica ningún repositorio público, código fuente ni datos reales de clientes.
