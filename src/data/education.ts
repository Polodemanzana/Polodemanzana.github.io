// Verified formal education only. Dates appear only where confirmed or
// documented as deduced from academic continuity.
// No grades, invented attendance dates or unsupported completion claims.
export interface EducationRecord {
  code: string;
  institution: string;
  programme: string;
  programmeOriginal?: string;
  level?: string;
  dates?: string;
  status: string;
  focus?: string;
  areas?: string[];
}

export const educationRecords: EducationRecord[] = [
  {
    code: 'REG-001',
    institution: 'IES Esteve Terradas i Illa',
    programme: 'Higher Technician in Networked Computer Systems Administration (ASIR).',
    programmeOriginal: 'Administración de Sistemas Informáticos en Red',
    level: 'Advanced Vocational Training (CFGS)',
    dates: 'September 2025 – June 2026',
    status: 'In Progress',
    focus: 'Systems administration, networks and services.',
    areas: [
      'Systems administration',
      'Networks and services',
      'Infrastructure',
      'Security fundamentals',
    ],
  },
  {
    code: 'REG-002',
    institution: 'Can Margarit, Corbera de Llobregat',
    programme: 'Microcomputer Systems and Networks (SMX).',
    programmeOriginal: 'Sistemas Microinformáticos y Redes',
    level: 'Intermediate Vocational Education and Training (CFGM)',
    dates: 'September 2023 – June 2025',
    status: 'Completed',
    focus: 'Microcomputer systems and networks.',
  },
];
