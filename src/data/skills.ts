// Confirmed technologies only. Never mix "in use" with "in exploration".
// No proficiency levels, percentages or progress bars.
export type SkillDomain =
  | 'Systems & Infrastructure'
  | 'Cybersecurity & Monitoring'
  | 'Networking'
  | 'Automation & Scripting'
  | 'Virtualization & Containers'
  | 'Operations & Workflow';

export const SKILL_DOMAIN_ORDER: SkillDomain[] = [
  'Systems & Infrastructure',
  'Cybersecurity & Monitoring',
  'Networking',
  'Automation & Scripting',
  'Virtualization & Containers',
  'Operations & Workflow',
];

export interface SkillItem {
  name: string;
  domain: SkillDomain;
}

export const skillsInUse: SkillItem[] = [
  { name: 'Linux', domain: 'Systems & Infrastructure' },
  { name: 'Windows Server', domain: 'Systems & Infrastructure' },
  { name: 'Active Directory', domain: 'Systems & Infrastructure' },
  { name: 'NixOS', domain: 'Systems & Infrastructure' },
  { name: 'Wazuh', domain: 'Cybersecurity & Monitoring' },
  { name: 'Microsoft Defender', domain: 'Cybersecurity & Monitoring' },
  { name: 'Cisco', domain: 'Networking' },
  { name: 'Python', domain: 'Automation & Scripting' },
  { name: 'Bash', domain: 'Automation & Scripting' },
  { name: 'PowerShell', domain: 'Automation & Scripting' },
  { name: 'Proxmox', domain: 'Virtualization & Containers' },
  { name: 'Docker', domain: 'Virtualization & Containers' },
  { name: 'Jira', domain: 'Operations & Workflow' },
];

export const skillsExploring: SkillItem[] = [
  { name: 'AWS', domain: 'Systems & Infrastructure' },
  { name: 'MySQL', domain: 'Systems & Infrastructure' },
  { name: 'Prometheus', domain: 'Cybersecurity & Monitoring' },
  { name: 'WireGuard', domain: 'Networking' },
  { name: 'Ansible', domain: 'Automation & Scripting' },
  { name: 'Kubernetes', domain: 'Virtualization & Containers' },
  { name: 'Vagrant', domain: 'Virtualization & Containers' },
];
