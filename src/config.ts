export const config = {
  displayName: 'Krex',
  subtitle: 'Software & Infrastructure',
  location: 'Austria',
  email: 'me@krexizm.cc',
  githubUrl: 'https://github.com/krexizm',
  statusUrl: 'https://status.krexizm.cc/',

  // Areas of focus, not proficiency ratings.
  skills: [
    {
      category: 'Software development',
      summary: 'Building software, backend services and system tools.',
      tags: ['Go', 'Rust', 'TypeScript'],
    },
    {
      category: 'Linux systems',
      summary: 'Working primarily with Debian-based Linux environments.',
      tags: ['Debian', 'Linux administration'],
    },
    {
      category: 'Networking',
      summary: 'Network fundamentals, routing and private connectivity.',
      tags: ['Networking', 'WireGuard', 'Cisco', 'MikroTik'],
    },
  ],
} as const;
