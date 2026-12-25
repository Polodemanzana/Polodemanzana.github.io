// Homelab register. Documented labs live in src/content/labs/.
// Pending topics are listed as an index only; no lab page is created until notes and evidence are reviewed.
export interface PendingLab {
  code: string;
  name: string;
  focus: string;
}

export const pendingLabs: PendingLab[] = [
  { code: 'HL-05', name: 'Proxmox', focus: 'Virtualisation host and virtual machines' },
  { code: 'HL-06', name: 'Windows Server & Active Directory', focus: 'Domain services, users, groups and policies' },
  { code: 'HL-07', name: 'DNS & DHCP', focus: 'Core network services' },
  { code: 'HL-08', name: 'WSUS', focus: 'Windows update services' },
  { code: 'HL-09', name: 'APT Mirror', focus: 'Linux package mirror' },
  { code: 'HL-10', name: 'Linux & networking', focus: 'Linux systems, virtualisation and networks' },
];
