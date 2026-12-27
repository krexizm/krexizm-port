import { m } from 'framer-motion';
import { ArrowUpRight, Code2 } from 'lucide-react';

const projects = [
  {
    name: 'WhoReacted for Sunbird',
    description:
      'A Sunbird plugin that adds reactor avatars to Discord Phoenix reaction pills while keeping the native reaction interface. It combines a WebAssembly plugin with a native Windows bridge.',
    note: 'Experimental · Windows x64 · tested against a specific Phoenix build',
    stack: ['Rust', 'WebAssembly', 'Windows'],
    url: 'https://github.com/krexizm/who-reacted',
  },
  {
    name: 'Sunbird plugin collection',
    description:
      'A collection of plugins for the Sunbird runtime. The repository includes a versioned publishing workflow that validates WebAssembly components and distributes artifacts with SHA-256 integrity checks.',
    note: 'Plugin collection · automated release workflow',
    stack: ['Rust', 'WebAssembly', 'CI'],
    url: 'https://github.com/krexizm/plugins',
  },
  {
    name: 'Sunbird removal toolkit',
    description:
      'Audit-first cleanup scripts for the Sunbird launcher and runtime across Windows, Linux and macOS. The default mode reports planned changes; removal requires an explicit apply option.',
    note: 'Cross-platform tooling · audit before apply',
    stack: ['PowerShell', 'Bash', 'Cloudflare Workers'],
    url: 'https://github.com/krexizm/rfbird',
  },
] as const;

export default function WorkPage() {
  return (
    <div className="page-content">
      <div className="mx-auto max-w-3xl space-y-7 px-4 sm:px-6">
        <m.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Source code
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Selected projects
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-secondary sm:text-base">
            A selection of tools and experiments. Each project links to its source;
            platform constraints and experimental status are stated where relevant.
          </p>
        </m.header>

        <div className="space-y-3">
          {projects.map((project, index) => (
            <m.a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.3 }}
              className="glass glass-hover block p-5 no-underline sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Code2 size={16} className="shrink-0 text-secondary" />
                    <h2 className="text-lg font-semibold text-foreground">
                      {project.name}
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-secondary">
                    {project.description}
                  </p>
                  <p className="mt-3 text-xs leading-5 text-muted">{project.note}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/10 bg-white/[0.035] px-2 py-1 font-mono text-[11px] text-secondary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <ArrowUpRight size={17} className="mt-0.5 shrink-0 text-muted" />
              </div>
            </m.a>
          ))}
        </div>

        <p className="border-t border-white/10 pt-5 text-xs leading-5 text-muted">
          Project descriptions are intentionally specific. Experimental software and
          platform-dependent behavior are not presented as production guarantees.
        </p>
      </div>
    </div>
  );
}
