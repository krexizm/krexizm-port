import { m } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { config } from '@/config';

export default function ProfilePage() {
  return (
    <div className="page-content">
      <div className="mx-auto max-w-3xl space-y-12 px-4 sm:px-6">
        <m.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="border-b border-white/10 pb-10 pt-5"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-secondary">
            Software / Infrastructure
          </p>
          <h1 className="mt-5 text-5xl font-semibold tracking-tight text-foreground sm:text-7xl">
            {config.displayName}
          </h1>
          <p className="mt-3 text-xl text-secondary sm:text-2xl">
            {config.subtitle}
          </p>
          <p className="mt-7 max-w-2xl text-base leading-7 text-secondary sm:text-lg">
            I work across software development, Linux systems and networking.
            My current focus is Go, Rust and TypeScript, primarily in Debian-based
            environments.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={config.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-white/10"
            >
              GitHub <ArrowUpRight size={15} />
            </a>
            <a
              href={'mailto:' + config.email}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-secondary transition-colors hover:border-white/25 hover:text-foreground"
            >
              Contact
            </a>
          </div>
          <p className="mt-8 font-mono text-xs text-muted">{config.location}</p>
        </m.section>

        <section aria-labelledby="focus-heading">
          <div className="mb-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Technical focus
            </p>
            <h2 id="focus-heading" className="mt-2 text-2xl font-semibold text-foreground">
              Areas I work with
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {config.skills.map((skill) => (
              <article key={skill.category} className="glass p-5">
                <h3 className="text-base font-semibold text-foreground">
                  {skill.category}
                </h3>
                <p className="mt-2 min-h-16 text-sm leading-6 text-secondary">
                  {skill.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.035] px-2 py-1 font-mono text-[11px] text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-3 text-xs leading-5 text-muted">
            These are areas of focus, not proficiency scores or claims of certification.
          </p>
        </section>

        <section className="border-t border-white/10 pt-8" aria-labelledby="approach-heading">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Approach
          </p>
          <h2 id="approach-heading" className="mt-2 text-2xl font-semibold text-foreground">
            Practical, inspectable work
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-secondary sm:text-base">
            I value software and infrastructure that can be understood, tested and maintained.
            I try to document implementation choices, make system changes deliberately,
            and state platform limitations rather than hide them.
          </p>
        </section>
      </div>
    </div>
  );
}
