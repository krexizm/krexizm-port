# Krex portfolio

Personal portfolio for [krexizm.cc](https://krexizm.cc), built with React, TypeScript and Vite.

## Focus

- Software development: Go, Rust and TypeScript
- Linux systems: primarily Debian-based environments
- Networking: network fundamentals, WireGuard, Cisco and MikroTik

The site presents areas of focus rather than proficiency scores or unsupported credentials.

## Features

- Project-led overview with manually curated repositories
- Project descriptions that disclose platform constraints and experimental status
- Education and direct email contact
- Responsive dark layout with restrained motion
- Code-split pages via React.lazy
- Auto-generated sitemap.xml

## Tech stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Getting started

~~~bash
npm install
npm run dev
~~~

## Build

~~~bash
npm run build
~~~

Output is written to dist/. The sitemap is generated during the build.

## Checks

~~~bash
npm run lint
npm test
~~~

## Project structure

~~~text
src/
├── components/       # Navigation, footer, error boundary and UI components
├── lib/              # Shared utilities
├── pages/            # Overview, education, projects and contact
├── config.ts         # Public profile details and technical focus
├── App.tsx           # Application shell and lazy-loaded pages
├── main.tsx          # Entry point
└── index.css         # Global styles
~~~

## Configuration

Edit src/config.ts to update the display name, subtitle, location, email address, GitHub URL and technical focus areas.

## Contact

The contact page links directly to email and GitHub. No third-party contact form service is used.

## License

[Apache-2.0](LICENSE)
