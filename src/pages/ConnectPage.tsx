import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { config } from '@/config';

export default function ConnectPage() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function copyEmail() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(config.email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  }

  return (
    <div className="page-content">
      <div className="mx-auto max-w-2xl space-y-7 px-4 sm:px-6">
        <header>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Contact
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Get in touch
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-secondary sm:text-base">
            For project questions, open-source collaboration or technical discussions,
            email is the most direct way to reach me.
          </p>
        </header>

        <section className="glass p-5 sm:p-6" aria-labelledby="email-heading">
          <div className="flex items-center gap-3">
            <Mail size={19} className="text-secondary" />
            <h2 id="email-heading" className="text-lg font-semibold text-foreground">
              Email
            </h2>
          </div>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <a
              href={'mailto:' + config.email}
              className="flex min-w-0 flex-1 items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 font-mono text-sm text-foreground no-underline transition-colors hover:border-white/25"
            >
              <span className="truncate">{config.email}</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm text-secondary transition-colors hover:border-white/25 hover:text-foreground"
            >
              {copyState === 'copied' ? <Check size={15} /> : <Copy size={15} />}
              {copyState === 'copied' ? 'Copied' : 'Copy address'}
            </button>
          </div>
          <p className="mt-3 min-h-5 text-xs text-muted" aria-live="polite">
            {copyState === 'copied'
              ? 'Email address copied.'
              : copyState === 'failed'
                ? 'Could not access the clipboard. Select the address to copy it.'
                : ' '}
          </p>
        </section>

        <a
          href={config.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="glass glass-hover flex items-center justify-between gap-4 p-5 text-foreground no-underline"
        >
          <span className="flex items-center gap-3">
            <FaGithub size={19} className="text-secondary" />
            <span>
              <span className="block font-semibold">GitHub</span>
              <span className="mt-1 block text-sm text-secondary">@krexizm · source code and projects</span>
            </span>
          </span>
          <ArrowUpRight size={17} className="shrink-0 text-muted" />
        </a>
      </div>
    </div>
  );
}
