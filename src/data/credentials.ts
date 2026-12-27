// Verified professional development data.
//
// Only entries explicitly marked `verified: true` are rendered by
// `ProfessionalDevelopment.astro`. Do not add placeholder certificates,
// invented credential IDs, completion dates or badges.
//
// Certificates and attendance records are kept separate from additional
// courses and technical training. None is presented as a professional
// industry certification unless a real credential explicitly confirms it.

export interface VerifiedCredential {
  code: string;
  name: string;
  issuer: string;
  issueDate: string;
  /** Only include when supplied by the credential or issuer. */
  credentialType?: string;
  area?: string;
  credentialUrl: string;
  linkLabel: string;
  verified: boolean;
}

export interface ProfessionalDevelopmentEntry {
  code: string;
  title: string;
  institution: string;
  /** Use the supplied date or date range; omit when unavailable. */
  dates?: string;
  url?: string;
  linkLabel?: string;
  /** Use for factual clarification only. */
  note?: string;
  verified: boolean;
}

export const verifiedCredentials: VerifiedCredential[] = [
  {
    code: 'CERT-01',
    name: 'Hacking Ético: de 0 a Hackear Aplicaciones',
    issuer: 'BIG school',
    issueDate: 'October 2026',
    credentialType: 'Certificate of Attendance',
    area: 'Cybersecurity',
    credentialUrl:
      'https://www.linkedin.com/in/pol-gautier-alabarce-381bb4307/overlay/Certifications/1761213474/treasury/',
    linkLabel: 'LinkedIn credential',
    verified: true,
  },
  {
    code: 'CERT-02',
    name: 'Certificación de iniciación al desarrollo con IA',
    issuer: 'BIG school',
    issueDate: 'June 2026',
    area: 'Programming / Artificial Intelligence',
    credentialUrl:
      'https://www.linkedin.com/in/pol-gautier-alabarce-381bb4307/overlay/Certifications/675096102/treasury/',
    linkLabel: 'LinkedIn credential',
    verified: true,
  },
  {
    code: 'CERT-03',
    name: 'Certificado Curso de Ciberseguridad y Hacking Ético',
    issuer: 'BIG school',
    issueDate: 'April 2026',
    area: 'Cybersecurity',
    credentialUrl:
      'https://www.linkedin.com/in/pol-gautier-alabarce-381bb4307/overlay/Certifications/674834339/treasury/',
    linkLabel: 'LinkedIn credential',
    verified: true,
  },
  {
    code: 'CERT-04',
    name: 'Curso de Introducción a la programación con Pseudocódigo',
    issuer: 'OpenWebinars',
    issueDate: 'December 2024',
    credentialUrl: 'https://openwebinars.net/cert/yHs7',
    linkLabel: 'OpenWebinars credential',
    verified: true,
  },
];

export const professionalDevelopment: ProfessionalDevelopmentEntry[] = [
  {
    code: 'TRN-01',
    title: 'Pseudocódigo',
    institution: 'OpenWebinars',
    dates: 'December 2024',
    verified: true,
  },
  {
    code: 'TRN-02',
    title: 'Bootstrap',
    institution: 'OpenWebinars',
    dates: 'November 2024',
    verified: true,
  },
  {
    code: 'TRN-03',
    title: 'Cybersecurity',
    institution: '42 Paris',
    dates: 'March 2022 – April 2022',
    verified: true,
  },
  {
    code: 'TRN-04',
    title: 'HTML, CSS and JavaScript',
    institution: '42 Paris',
    dates: 'February 2022 – March 2022',
    verified: true,
  },
  {
    code: 'TRN-05',
    title: 'Examen de la Carrera Profesional de Técnico en Redes',
    institution: 'Cisco Networking Academy',
    url: 'https://www.linkedin.com/in/pol-gautier-alabarce-381bb4307/overlay/Education/1195417869/treasury/',
    linkLabel: 'LinkedIn education record',
    note: 'Shared as an education record on LinkedIn. Listed here as additional technical training, not as a professional Cisco certification.',
    verified: true,
  },
];
