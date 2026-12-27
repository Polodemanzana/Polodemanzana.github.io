// Confirmed professional experience. Do not add dates, results or responsibilities without evidence.
export interface ExperienceEntry {
  code: string;
  role: string;
  organisation: string;
  environment: string;
  period: string;
  status: string;
  summary: string;
  learning: { label: string; text: string }[];
  tags: string[];
  note: string;
}

export const experienceEntries: ExperienceEntry[] = [
  {
    code: 'REC-001',
    role: 'Internship — Blue Team operations',
    organisation: 'Econocom',
    environment: 'Blue Team cybersecurity environment · client environment',
    period: 'Current',
    status: 'Ongoing',
    summary:
      'I am doing an internship in a Blue Team cybersecurity environment. I am learning how security operations are organised and how monitoring, ticketing and defensive tools work together in day-to-day work.',
    learning: [
      {
        label: 'Security monitoring',
        text: 'Following security monitoring work in a Blue Team environment, with exposure to MDR/XDR concepts.',
      },
      {
        label: 'Endpoint protection',
        text: 'Using Windows Defender and Microsoft Defender as part of supervised work.',
      },
      {
        label: 'SIEM & logging',
        text: 'Exposure to Wazuh / SIEM in a real operations environment.',
      },
      {
        label: 'Ticketing & incidents',
        text: 'Following ticketing and incident management workflows.',
      },
      {
        label: 'Infrastructure basics',
        text: 'Exposure to backup procedures and infrastructure hardening.',
      },
      {
        label: 'Identity & access',
        text: 'Exposure to MFA and SSO concepts.',
      },
    ],
    tags: [
      'Blue Team operations',
      'Security monitoring',
      'Windows Defender',
      'Microsoft Defender',
      'Kaspersky',
      'Microsoft Intune',
      'Microsoft Entra ID',
      'Wazuh',
      'SIEM',
      'Ticketing',
      'Incident management workflows',
      'Backup procedures',
      'Infrastructure hardening',
      'SUSE Manager',
      'MDR/XDR concepts',
      'MFA',
      'SSO',
    ],
    note: 'Internship learning environment. Tasks are described as supervised work and exposure. No internal systems, client data or confidential configurations are published.',
  },
];
