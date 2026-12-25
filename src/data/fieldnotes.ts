// Field Notes categories. Slugs are used in write-up frontmatter.
export const FIELD_NOTE_CATEGORIES = [
  {
    slug: 'blue-team',
    code: 'FN-C1',
    label: 'Blue Team',
    description: 'Security monitoring, detection and incident response workflows.',
  },
  {
    slug: 'cybersecurity',
    code: 'FN-C2',
    label: 'Cybersecurity',
    description: 'Defensive security concepts, controls and controlled experiments.',
  },
  {
    slug: 'homelab',
    code: 'FN-C3',
    label: 'Homelab',
    description: 'Infrastructure labs: virtualisation, services and hardening.',
  },
  {
    slug: 'systems-infrastructure',
    code: 'FN-C4',
    label: 'Systems & Infrastructure',
    description: 'Linux, Windows Server, directory services and system administration.',
  },
  {
    slug: 'networking',
    code: 'FN-C5',
    label: 'Networking',
    description: 'Routing, segmentation, DNS, DHCP and network services.',
  },
  {
    slug: 'automation-scripting',
    code: 'FN-C6',
    label: 'Automation & Scripting',
    description: 'Python, Bash, PowerShell and small automation tools.',
  },
] as const;

export type FieldNoteCategory = (typeof FIELD_NOTE_CATEGORIES)[number]['slug'];

export const FIELD_NOTE_CATEGORY_SLUGS = FIELD_NOTE_CATEGORIES.map((c) => c.slug) as [
  FieldNoteCategory,
  ...FieldNoteCategory[],
];

export function getCategory(slug: string) {
  return FIELD_NOTE_CATEGORIES.find((category) => category.slug === slug);
}
