import { Activity, Code2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { config } from '@/config';

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-white/[0.08] font-mono text-[10px] text-muted sm:text-xs">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <span className="flex items-center gap-1.5">
          <Code2 size={12} className="text-secondary" />
          React · TypeScript · Tailwind
        </span>
        <span suppressHydrationWarning>
          &copy; {new Date().getFullYear()} {config.displayName}
        </span>
        <div className="flex items-center gap-4">
          <a
            href={config.statusUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-secondary transition-colors hover:text-foreground"
          >
            <Activity size={12} /> Status
          </a>
          <a
            href="https://github.com/krexizm/krexizm-port"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-secondary transition-colors hover:text-foreground"
          >
            <FaGithub size={12} /> Source
          </a>
        </div>
      </div>
    </footer>
  );
}
