import { GithubIcon, LinkedinIcon } from './Icons'

export function Footer() {
  return (
    <footer className="border-t border-border-muted bg-canvas-inset/40 py-8">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3 text-fg-muted">
          <GithubIcon size={18} />
          <div className="flex flex-wrap items-center gap-x-2 text-xs">
            <span className="font-medium text-fg-default">Renan Freitas</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">© 2026</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/renanfz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Renan Freitas"
            className="text-fg-muted no-underline transition-colors hover:text-fg-default"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href="https://linkedin.com/in/renanfz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Renan Freitas"
            className="text-fg-muted no-underline transition-colors hover:text-fg-default"
          >
            <LinkedinIcon size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
