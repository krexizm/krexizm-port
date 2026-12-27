import { Calendar, GraduationCap, MapPin } from 'lucide-react';

const education = [
  {
    school: 'HTL Spengergasse',
    field: 'IT, networking and software development',
    period: '2024 — Present',
    location: 'Vienna, Austria',
    current: true,
  },
  {
    school: 'HTL Eisenstadt',
    field: 'Mechanical engineering',
    period: '2023 — 2024',
    location: 'Eisenstadt, Austria',
    current: false,
  },
] as const;

export default function EducationPage() {
  return (
    <div className="page-content">
      <div className="mx-auto max-w-2xl space-y-7 px-4 sm:px-6">
        <header>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Background
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Education
          </h1>
          <p className="mt-3 text-sm leading-6 text-secondary">
            Formal education and technical studies.
          </p>
        </header>

        <section className="glass p-5 sm:p-6" aria-label="Education history">
          <div className="mb-5 flex items-center gap-3">
            <GraduationCap size={20} className="text-secondary" />
            <h2 className="font-semibold text-foreground">Education history</h2>
          </div>

          <div className="space-y-6">
            {education.map((entry) => (
              <article key={entry.school} className="border-l border-white/15 pl-5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-foreground">{entry.school}</h3>
                  {entry.current && (
                    <span className="rounded border border-white/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-secondary">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-secondary">{entry.field}</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={12} /> {entry.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={12} /> {entry.location}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
