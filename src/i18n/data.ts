import type { Lang } from './config';
import { experienceEntries, type ExperienceEntry } from '../data/experience';
import { educationRecords, type EducationRecord } from '../data/education';
import {
  developmentResources,
  type SkillContext,
  type SkillDomain,
  type SkillItem,
  type SkillResource,
} from '../data/skills';
import {
  professionalDevelopment,
  verifiedCredentials,
  type ProfessionalDevelopmentEntry,
  type VerifiedCredential,
} from '../data/credentials';
import { pendingLabs, type PendingLab } from '../data/archive';
import { FIELD_NOTE_CATEGORIES } from '../data/fieldnotes';

// ---------------------------------------------------------------------------
// Experience
// ---------------------------------------------------------------------------
const experienceEs: ExperienceEntry[] = [
  {
    code: 'REC-001',
    role: 'Prácticas — Operaciones Blue Team',
    organisation: 'Econocom',
    environment: 'Entorno de ciberseguridad Blue Team · entorno de cliente',
    period: 'Actualidad',
    status: 'En curso',
    summary:
      'Realizo prácticas en un entorno de ciberseguridad Blue Team. Estoy aprendiendo cómo se organizan las operaciones de seguridad y cómo trabajan juntos la monitorización, la gestión de tickets y las herramientas defensivas en el día a día.',
    learning: [
      {
        label: 'Monitorización de seguridad',
        text: 'Seguimiento del trabajo de monitorización de seguridad en un entorno Blue Team, con contacto con conceptos MDR/XDR.',
      },
      {
        label: 'Protección de endpoints',
        text: 'Uso de Windows Defender y Microsoft Defender como parte de un trabajo supervisado.',
      },
      {
        label: 'SIEM y registro de eventos',
        text: 'Contacto con Wazuh / SIEM en un entorno real de operaciones.',
      },
      {
        label: 'Tickets e incidentes',
        text: 'Seguimiento de los flujos de gestión de tickets e incidentes.',
      },
      {
        label: 'Fundamentos de infraestructura',
        text: 'Contacto con procedimientos de copia de seguridad y endurecimiento de infraestructuras.',
      },
      {
        label: 'Identidad y acceso',
        text: 'Contacto con conceptos de MFA y SSO.',
      },
    ],
    tags: [
      'Operaciones Blue Team',
      'Monitorización de seguridad',
      'Windows Defender',
      'Microsoft Defender',
      'Kaspersky',
      'Microsoft Intune',
      'Microsoft Entra ID',
      'Wazuh',
      'SIEM',
      'Gestión de tickets',
      'Flujos de gestión de incidentes',
      'Procedimientos de copia de seguridad',
      'Endurecimiento de infraestructuras',
      'SUSE Manager',
      'Conceptos MDR/XDR',
      'MFA',
      'SSO',
    ],
    note: 'Entorno de aprendizaje en prácticas. Las tareas se describen como trabajo supervisado y contacto con herramientas. No se publica información interna, datos de clientes ni configuraciones confidenciales.',
  },
];

export function getExperienceEntries(lang: Lang): ExperienceEntry[] {
  return lang === 'es' ? experienceEs : experienceEntries;
}

// ---------------------------------------------------------------------------
// Education
// ---------------------------------------------------------------------------
const educationEs: EducationRecord[] = [
  {
    code: 'REG-001',
    institution: 'IES Esteve Terradas i Illa',
    programme: 'Técnico Superior en Administración de Sistemas Informáticos en Red (ASIR).',
    programmeOriginal: 'Administración de Sistemas Informáticos en Red',
    level: 'Formación Profesional de Grado Superior (CFGS)',
    dates: 'Septiembre de 2025 – junio de 2026',
    status: 'En curso',
    focus: 'Administración de sistemas, redes y servicios.',
    areas: [
      'Administración de sistemas',
      'Redes y servicios',
      'Infraestructura',
      'Fundamentos de seguridad',
    ],
  },
  {
    code: 'REG-002',
    institution: 'Can Margarit, Corbera de Llobregat',
    programme: 'Técnico en Sistemas Microinformáticos y Redes (SMX).',
    programmeOriginal: 'Sistemas Microinformáticos y Redes',
    level: 'Formación Profesional de Grado Medio (CFGM)',
    dates: 'Septiembre de 2023 – junio de 2025',
    status: 'Completado',
    focus: 'Sistemas microinformáticos y redes.',
  },
];

export function getEducationRecords(lang: Lang): EducationRecord[] {
  return lang === 'es' ? educationEs : educationRecords;
}

// ---------------------------------------------------------------------------
// Skills (technology names stay unchanged; labels, contexts and notes translate)
// ---------------------------------------------------------------------------
const skillDomainEs: Record<SkillDomain, string> = {
  'Systems & Infrastructure': 'Sistemas e infraestructura',
  'Cybersecurity & Endpoint Management': 'Ciberseguridad y gestión de endpoints',
  'Networking & Network Engineering': 'Redes e ingeniería de redes',
  'Virtualization & Containers': 'Virtualización y contenedores',
  'Automation & Administration': 'Automatización y administración',
  'Monitoring & Observability': 'Monitorización y observabilidad',
  'Software Development': 'Desarrollo de software',
  'DevOps & Collaboration': 'DevOps y colaboración',
};

const skillContextEs: Record<SkillContext, string> = {
  'Professional Experience': 'Experiencia profesional',
  'Academic Labs': 'Laboratorios académicos',
  'Academic Project': 'Proyecto académico',
  'Personal Projects': 'Proyectos personales',
  'DevOps Project': 'Proyecto DevOps',
  'Practical Experience': 'Experiencia práctica',
  'Independent Learning': 'Aprendizaje autónomo',
};

const skillNoteEs: Record<string, string> = {
  'Proxmox VE': 'Uso personal, seleccionado según el entorno o la prueba que vaya a montar.',
  VMware: 'Uso personal, seleccionado según el entorno o la prueba que vaya a montar.',
  VirtualBox: 'Uso personal, seleccionado según el entorno o la prueba que vaya a montar.',
  NixOS:
    'Dos instalaciones de NixOS configuradas para experimentar. Configuración declarativa del sistema; explorando perfiles basados en configuración y el cambio entre configuraciones, y comprendiendo la reproducibilidad y la gestión de la configuración del sistema.',
  pfSense: 'Uso práctico en un proyecto DevOps con automatización de HAProxy.',
  OPNsense:
    'Trabajo previsto para el TFG. Presente en el diseño de la arquitectura de Sentinel; el despliegue no está confirmado en el registro público del proyecto.',
  Kubernetes: 'Previsto para un futuro estudio en el TFG. Todavía no hay trabajo práctico con Kubernetes.',
  Vagrant:
    'Trabajo previsto para el TFG; no hay una implementación práctica confirmada en el registro disponible del proyecto.',
  Ansible:
    'Trabajo previsto para el TFG. Asignado a la automatización de la infraestructura de Sentinel; no se presenta ninguna configuración como desplegada.',
  Grafana:
    'Trabajo previsto para el TFG. Presente en el diseño conceptual de observabilidad de Sentinel; el trabajo práctico no está confirmado.',
  Prometheus:
    'Trabajo previsto para el TFG. Presente en el diseño conceptual de observabilidad de Sentinel; el trabajo práctico no está confirmado.',
  Zabbix:
    'Trabajo previsto para el TFG; la configuración práctica no está confirmada en el registro disponible del proyecto.',
  'Stack Overflow':
    'Consultado como referencia de programación. No se presenta como habilidad profesional ni como tecnología.',
};

export interface LocalizedSkillItem extends SkillItem {
  domainLabel: string;
  contextLabels: string[];
  localizedNote?: string;
}

export interface LocalizedSkillResource extends SkillResource {
  localizedLabel: string;
  contextLabels: string[];
  localizedNote: string;
}

export function localizeSkill(item: SkillItem, lang: Lang): LocalizedSkillItem {
  if (lang === 'en') {
    return {
      ...item,
      domainLabel: item.domain,
      contextLabels: item.contexts,
      localizedNote: item.note,
    };
  }
  return {
    ...item,
    domainLabel: skillDomainEs[item.domain],
    contextLabels: item.contexts.map((context) => skillContextEs[context]),
    localizedNote: item.note ? skillNoteEs[item.name] ?? item.note : undefined,
  };
}

export function localizeResource(resource: SkillResource, lang: Lang): LocalizedSkillResource {
  if (lang === 'en') {
    return {
      ...resource,
      localizedLabel: resource.label,
      contextLabels: resource.contexts,
      localizedNote: resource.note,
    };
  }
  return {
    ...resource,
    localizedLabel: 'Recurso de desarrollo',
    contextLabels: resource.contexts.map((context) => skillContextEs[context]),
    localizedNote: skillNoteEs[resource.name] ?? resource.note,
  };
}

export function getSkillDomainLabel(domain: SkillDomain, lang: Lang): string {
  return lang === 'es' ? skillDomainEs[domain] : domain;
}

export { developmentResources };

// ---------------------------------------------------------------------------
// Credentials and professional development
// ---------------------------------------------------------------------------
const credentialTypeEs: Record<string, string> = {
  'Certificate of Attendance': 'Certificado de asistencia',
};

const credentialAreaEs: Record<string, string> = {
  Cybersecurity: 'Ciberseguridad',
  'Programming / Artificial Intelligence': 'Programación / Inteligencia artificial',
};

const monthEs: Record<string, string> = {
  January: 'enero',
  February: 'febrero',
  March: 'marzo',
  April: 'abril',
  May: 'mayo',
  June: 'junio',
  July: 'julio',
  August: 'agosto',
  September: 'septiembre',
  October: 'octubre',
  November: 'noviembre',
  December: 'diciembre',
};

function localizeMonthDate(value: string): string {
  const parts = value.split(' – ');
  return parts
    .map((part) => {
      const match = part.match(/^([A-Za-z]+) (\d{4})$/);
      if (!match) return part;
      const month = monthEs[match[1]] ?? match[1];
      return `${month} de ${match[2]}`;
    })
    .join(' – ');
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

const credentialLinkLabels: Record<string, string> = {
  'LinkedIn credential': 'Credencial de LinkedIn',
  'OpenWebinars credential': 'Credencial de OpenWebinars',
  'LinkedIn education record': 'Registro formativo de LinkedIn',
};

const trainingEs: Record<string, Partial<ProfessionalDevelopmentEntry>> = {
  'TRN-01': { dates: 'Diciembre de 2024' },
  'TRN-02': { dates: 'Noviembre de 2024' },
  'TRN-03': { dates: 'Marzo de 2022 – abril de 2022' },
  'TRN-04': { dates: 'Febrero de 2022 – marzo de 2022' },
  'TRN-05': {
    linkLabel: 'Registro formativo de LinkedIn',
    note: 'Compartido como registro formativo en LinkedIn. Se incluye aquí como formación técnica adicional, no como certificación profesional de Cisco.',
  },
};

export function getCredentials(lang: Lang): {
  credentials: VerifiedCredential[];
  training: ProfessionalDevelopmentEntry[];
} {
  const credentials = verifiedCredentials
    .filter((item) => item.verified)
    .map((item) => {
      if (lang === 'en') return item;
      return {
        ...item,
        issueDate: capitalize(localizeMonthDate(item.issueDate)),
        credentialType: item.credentialType
          ? credentialTypeEs[item.credentialType] ?? item.credentialType
          : undefined,
        area: item.area ? credentialAreaEs[item.area] ?? item.area : undefined,
        linkLabel:
          credentialLinkLabels[item.linkLabel] ?? item.linkLabel,
      };
    });

  const training = professionalDevelopment
    .filter((item) => item.verified)
    .map((item) => {
      if (lang === 'en') return item;
      const localized = trainingEs[item.code] ?? {};
      return {
        ...item,
        dates: item.dates ? capitalize(localizeMonthDate(item.dates)) : item.dates,
        linkLabel: localized.linkLabel ?? item.linkLabel,
        note: localized.note ?? item.note,
      };
    });

  return { credentials, training };
}

// ---------------------------------------------------------------------------
// Field Notes categories
// ---------------------------------------------------------------------------
const categoryLabelsEs: Record<string, { label: string; description: string }> = {
  'blue-team': {
    label: 'Blue Team',
    description: 'Monitorización de seguridad, detección y flujos de respuesta a incidentes.',
  },
  cybersecurity: {
    label: 'Ciberseguridad',
    description: 'Conceptos de seguridad defensiva, controles y experimentos controlados.',
  },
  homelab: {
    label: 'Homelab',
    description: 'Laboratorios de infraestructura: virtualización, servicios y endurecimiento.',
  },
  'systems-infrastructure': {
    label: 'Sistemas e infraestructura',
    description: 'Linux, Windows Server, servicios de directorio y administración de sistemas.',
  },
  networking: {
    label: 'Redes',
    description: 'Enrutamiento, segmentación, DNS, DHCP y servicios de red.',
  },
  'automation-scripting': {
    label: 'Automatización y scripting',
    description: 'Python, Bash, PowerShell y pequeñas herramientas de automatización.',
  },
};

export function getLocalizedCategories(lang: Lang) {
  if (lang === 'en') {
    return FIELD_NOTE_CATEGORIES.map((category) => ({ ...category }));
  }
  return FIELD_NOTE_CATEGORIES.map((category) => ({
    ...category,
    label: categoryLabelsEs[category.slug]?.label ?? category.label,
    description: categoryLabelsEs[category.slug]?.description ?? category.description,
  }));
}

export function getLocalizedCategory(slug: string, lang: Lang) {
  return getLocalizedCategories(lang).find((category) => category.slug === slug);
}

// ---------------------------------------------------------------------------
// Homelab pending register
// ---------------------------------------------------------------------------
const pendingLabsEs: PendingLab[] = [
  { code: 'HL-05', name: 'Proxmox', focus: 'Host de virtualización y máquinas virtuales' },
  {
    code: 'HL-06',
    name: 'Windows Server & Active Directory',
    focus: 'Servicios de dominio, usuarios, grupos y directivas',
  },
  { code: 'HL-07', name: 'DNS y DHCP', focus: 'Servicios de red esenciales' },
  { code: 'HL-08', name: 'WSUS', focus: 'Servicios de actualizaciones de Windows' },
  { code: 'HL-09', name: 'APT Mirror', focus: 'Mirror de paquetes de Linux' },
  { code: 'HL-10', name: 'Linux y redes', focus: 'Sistemas Linux, virtualización y redes' },
];

export function getPendingLabs(lang: Lang): PendingLab[] {
  return lang === 'es' ? pendingLabsEs : pendingLabs;
}
