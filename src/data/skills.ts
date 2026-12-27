// Single source of truth for the technical inventory.
// Three states only: in use (work, studies or active projects), project experience
// (personal projects, homelabs, academic project work or practical experimentation) and exploring
// (learning or explicitly planned). No proficiency levels, percentages or years.
// No technology is duplicated across states or categories.

export type SkillDomain =
  | 'Systems & Infrastructure'
  | 'Cybersecurity & Endpoint Management'
  | 'Networking & Network Engineering'
  | 'Virtualization & Containers'
  | 'Automation & Administration'
  | 'Monitoring & Observability'
  | 'Software Development'
  | 'DevOps & Collaboration';

export type SkillState = 'in-use' | 'project-experience' | 'exploring';

export type SkillContext =
  | 'Professional Experience'
  | 'Academic Labs'
  | 'Academic Project'
  | 'Personal Projects'
  | 'DevOps Project'
  | 'Practical Experience'
  | 'Independent Learning';

export interface SkillItem {
  name: string;
  domain: SkillDomain;
  state: SkillState;
  contexts: SkillContext[];
  /** Optional factual clarification, used mainly for planned or architecture-only tools. */
  note?: string;
}

export interface SkillResource {
  name: string;
  label: string;
  contexts: SkillContext[];
  note: string;
}

export const SKILL_DOMAIN_ORDER: SkillDomain[] = [
  'Systems & Infrastructure',
  'Cybersecurity & Endpoint Management',
  'Networking & Network Engineering',
  'Virtualization & Containers',
  'Automation & Administration',
  'Monitoring & Observability',
  'Software Development',
  'DevOps & Collaboration',
];

export const SKILL_STATE_ORDER: SkillState[] = ['in-use', 'project-experience', 'exploring'];

export const skills: SkillItem[] = [
  // ---------------------------------------------------------------------------
  // IN USE — work, studies or active projects
  // ---------------------------------------------------------------------------
  { name: 'Linux', domain: 'Systems & Infrastructure', state: 'in-use', contexts: ['Academic Labs', 'Personal Projects'] },
  { name: 'Debian', domain: 'Systems & Infrastructure', state: 'in-use', contexts: ['Practical Experience'] },
  { name: 'Ubuntu Server', domain: 'Systems & Infrastructure', state: 'in-use', contexts: ['Academic Labs', 'Personal Projects'] },
  { name: 'Rocky Linux', domain: 'Systems & Infrastructure', state: 'in-use', contexts: ['Personal Projects'] },
  { name: 'SUSE Linux', domain: 'Systems & Infrastructure', state: 'in-use', contexts: ['Practical Experience'] },
  { name: 'SUSE Manager', domain: 'Systems & Infrastructure', state: 'in-use', contexts: ['Professional Experience'] },
  { name: 'Windows', domain: 'Systems & Infrastructure', state: 'in-use', contexts: ['Professional Experience', 'Academic Labs'] },
  { name: 'Windows Server', domain: 'Systems & Infrastructure', state: 'in-use', contexts: ['Academic Labs', 'Personal Projects'] },
  { name: 'Active Directory', domain: 'Systems & Infrastructure', state: 'in-use', contexts: ['Academic Labs'] },

  { name: 'Wazuh', domain: 'Cybersecurity & Endpoint Management', state: 'in-use', contexts: ['Professional Experience', 'Personal Projects'] },
  { name: 'Kaspersky', domain: 'Cybersecurity & Endpoint Management', state: 'in-use', contexts: ['Professional Experience'] },
  { name: 'Microsoft Defender', domain: 'Cybersecurity & Endpoint Management', state: 'in-use', contexts: ['Professional Experience'] },
  { name: 'Microsoft Intune', domain: 'Cybersecurity & Endpoint Management', state: 'in-use', contexts: ['Professional Experience'] },
  { name: 'Microsoft Entra ID', domain: 'Cybersecurity & Endpoint Management', state: 'in-use', contexts: ['Professional Experience'] },

  { name: 'Cisco', domain: 'Networking & Network Engineering', state: 'in-use', contexts: ['Academic Labs'] },
  { name: 'Cisco Packet Tracer', domain: 'Networking & Network Engineering', state: 'in-use', contexts: ['Academic Labs'] },
  { name: 'GNS3', domain: 'Networking & Network Engineering', state: 'in-use', contexts: ['Academic Labs'] },
  { name: 'Wireshark', domain: 'Networking & Network Engineering', state: 'in-use', contexts: ['Academic Labs'] },
  { name: 'MPLS', domain: 'Networking & Network Engineering', state: 'in-use', contexts: ['Practical Experience'] },
  { name: 'OSPF', domain: 'Networking & Network Engineering', state: 'in-use', contexts: ['Academic Labs'] },
  { name: 'BGP', domain: 'Networking & Network Engineering', state: 'in-use', contexts: ['Practical Experience'] },
  { name: 'eBGP', domain: 'Networking & Network Engineering', state: 'in-use', contexts: ['Practical Experience'] },
  { name: 'STP', domain: 'Networking & Network Engineering', state: 'in-use', contexts: ['Academic Labs'] },
  { name: 'EtherChannel', domain: 'Networking & Network Engineering', state: 'in-use', contexts: ['Academic Labs'] },
  { name: 'DNS', domain: 'Networking & Network Engineering', state: 'in-use', contexts: ['Practical Experience'] },
  { name: 'DHCP', domain: 'Networking & Network Engineering', state: 'in-use', contexts: ['Practical Experience'] },
  { name: 'VLANs', domain: 'Networking & Network Engineering', state: 'in-use', contexts: ['Academic Labs'] },

  {
    name: 'Proxmox VE',
    domain: 'Virtualization & Containers',
    state: 'in-use',
    contexts: ['Personal Projects'],
    note: 'Personal use, selected according to the environment or test to set up.',
  },
  {
    name: 'VMware',
    domain: 'Virtualization & Containers',
    state: 'in-use',
    contexts: ['Personal Projects'],
    note: 'Personal use, selected according to the environment or test to set up.',
  },
  { name: 'LXC', domain: 'Virtualization & Containers', state: 'in-use', contexts: ['Practical Experience'] },
  { name: 'Docker', domain: 'Virtualization & Containers', state: 'in-use', contexts: ['Academic Labs'] },

  { name: 'Python', domain: 'Automation & Administration', state: 'in-use', contexts: ['Academic Labs', 'Personal Projects'] },
  { name: 'Bash', domain: 'Automation & Administration', state: 'in-use', contexts: ['Academic Labs', 'Personal Projects'] },
  { name: 'PowerShell', domain: 'Automation & Administration', state: 'in-use', contexts: ['Academic Labs', 'Personal Projects'] },
  { name: 'SSH', domain: 'Automation & Administration', state: 'in-use', contexts: ['Academic Labs'] },
  { name: 'RDP', domain: 'Automation & Administration', state: 'in-use', contexts: ['Academic Labs'] },

  { name: 'Git', domain: 'DevOps & Collaboration', state: 'in-use', contexts: ['Academic Labs', 'Personal Projects'] },
  { name: 'GitHub', domain: 'DevOps & Collaboration', state: 'in-use', contexts: ['Personal Projects'] },
  { name: 'Jira', domain: 'DevOps & Collaboration', state: 'in-use', contexts: ['Professional Experience'] },

  // ---------------------------------------------------------------------------
  // PROJECT EXPERIENCE — personal projects, homelabs, academic project work and practical work
  // ---------------------------------------------------------------------------
  {
    name: 'NixOS',
    domain: 'Systems & Infrastructure',
    state: 'project-experience',
    contexts: ['Personal Projects'],
    note: 'Two NixOS installations configured for experimentation. Declarative system configuration; exploring configuration-based system profiles and switching between configurations, and understanding reproducibility and system configuration management.',
  },
  {
    name: 'pfSense',
    domain: 'Networking & Network Engineering',
    state: 'project-experience',
    contexts: ['DevOps Project'],
    note: 'Practical use in a DevOps project involving HAProxy automation.',
  },
  {
    name: 'VirtualBox',
    domain: 'Virtualization & Containers',
    state: 'in-use',
    contexts: ['Personal Projects'],
    note: 'Personal use, selected according to the environment or test to set up.',
  },

  { name: 'Electron', domain: 'Software Development', state: 'project-experience', contexts: ['Personal Projects'] },
  { name: 'React', domain: 'Software Development', state: 'project-experience', contexts: ['Personal Projects'] },
  { name: 'TypeScript', domain: 'Software Development', state: 'project-experience', contexts: ['Personal Projects'] },
  { name: 'JavaScript', domain: 'Software Development', state: 'project-experience', contexts: ['Personal Projects', 'Independent Learning'] },
  { name: 'Vite', domain: 'Software Development', state: 'project-experience', contexts: ['Personal Projects'] },
  { name: 'Prisma', domain: 'Software Development', state: 'project-experience', contexts: ['Personal Projects'] },
  { name: 'SQLite', domain: 'Software Development', state: 'project-experience', contexts: ['Personal Projects'] },
  { name: 'React Query', domain: 'Software Development', state: 'project-experience', contexts: ['Personal Projects'] },
  { name: 'Zod', domain: 'Software Development', state: 'project-experience', contexts: ['Personal Projects'] },
  { name: 'HTML', domain: 'Software Development', state: 'project-experience', contexts: ['Personal Projects', 'Independent Learning'] },
  { name: 'CSS', domain: 'Software Development', state: 'project-experience', contexts: ['Personal Projects', 'Independent Learning'] },

  { name: 'GitHub Actions', domain: 'DevOps & Collaboration', state: 'project-experience', contexts: ['Personal Projects'] },
  { name: 'Netlify', domain: 'DevOps & Collaboration', state: 'project-experience', contexts: ['Personal Projects'] },

  // ---------------------------------------------------------------------------
  // EXPLORING — learning or explicitly planned
  // ---------------------------------------------------------------------------
  { name: 'AWS', domain: 'Systems & Infrastructure', state: 'exploring', contexts: ['Independent Learning'] },
  { name: 'MySQL', domain: 'Systems & Infrastructure', state: 'exploring', contexts: ['Independent Learning'] },

  {
    name: 'OPNsense',
    domain: 'Networking & Network Engineering',
    state: 'exploring',
    contexts: ['Academic Project'],
    note: 'Planned TFG work. Present in the Sentinel architecture design; deployment is not confirmed in the public project record.',
  },
  { name: 'WireGuard', domain: 'Networking & Network Engineering', state: 'exploring', contexts: ['Independent Learning'] },

  {
    name: 'Kubernetes',
    domain: 'Virtualization & Containers',
    state: 'exploring',
    contexts: ['Independent Learning'],
    note: 'Planned for future TFG study. No hands-on Kubernetes work yet.',
  },
  {
    name: 'Vagrant',
    domain: 'Virtualization & Containers',
    state: 'exploring',
    contexts: ['Academic Project'],
    note: 'Planned TFG work; no hands-on implementation is confirmed in the available project record.',
  },

  {
    name: 'Ansible',
    domain: 'Automation & Administration',
    state: 'exploring',
    contexts: ['Academic Project'],
    note: 'Planned TFG work. Assigned to Sentinel infrastructure automation; no configuration is presented as deployed.',
  },

  {
    name: 'Grafana',
    domain: 'Monitoring & Observability',
    state: 'exploring',
    contexts: ['Academic Project'],
    note: 'Planned TFG work. Present in the conceptual Sentinel observability design; hands-on work is not confirmed.',
  },
  {
    name: 'Prometheus',
    domain: 'Monitoring & Observability',
    state: 'exploring',
    contexts: ['Academic Project'],
    note: 'Planned TFG work. Present in the conceptual Sentinel observability design; hands-on work is not confirmed.',
  },
  {
    name: 'Zabbix',
    domain: 'Monitoring & Observability',
    state: 'exploring',
    contexts: ['Academic Project'],
    note: 'Planned TFG work; hands-on configuration is not confirmed in the available project record.',
  },
];

// Development resources are kept separate from technologies and excluded from counts.
export const developmentResources: SkillResource[] = [
  {
    name: 'Stack Overflow',
    label: 'Development resource',
    contexts: ['Independent Learning'],
    note: 'Consulted as a programming reference. Not presented as a professional skill or technology.',
  },
];

function assertUniqueInventory(items: SkillItem[]) {
  const seen = new Set<string>();
  const duplicates = new Set<string>();
  for (const item of items) {
    if (seen.has(item.name)) duplicates.add(item.name);
    seen.add(item.name);
  }
  if (duplicates.size > 0) {
    throw new Error(`Duplicate technologies in skills.ts: ${[...duplicates].join(', ')}`);
  }
  const resourceCollision = items.find((item) =>
    developmentResources.some((resource) => resource.name === item.name),
  );
  if (resourceCollision) {
    throw new Error(`Development resource also listed as a technology: ${resourceCollision.name}`);
  }
}

assertUniqueInventory(skills);

export const skillsInUse = skills.filter((item) => item.state === 'in-use');
export const skillsProjectExperience = skills.filter(
  (item) => item.state === 'project-experience',
);
export const skillsExploring = skills.filter((item) => item.state === 'exploring');

export const technologyTotal = new Set(skills.map((item) => item.name)).size;

export const skillsByState: Record<SkillState, SkillItem[]> = {
  'in-use': skillsInUse,
  'project-experience': skillsProjectExperience,
  exploring: skillsExploring,
};
