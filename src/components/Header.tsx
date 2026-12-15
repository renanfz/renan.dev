import { useEffect } from 'react'
import { CloseIcon, GithubIcon, HamburgerIcon } from './Icons'

export type HeaderLink = {
  label: string
  href: string
}

const GITHUB_PROFILE_URL = 'https://github.com/renanfz'

export function Header({
  menuOpen,
  setMenuOpen,
  links,
}: {
  menuOpen: boolean
  setMenuOpen: (v: boolean) => void
  links: HeaderLink[]
}) {
  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen, setMenuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-border-default bg-canvas-inset/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 rounded-md px-1.5 py-1 text-fg-default no-underline transition-colors hover:text-accent-fg"
        >
          <GithubIcon size={20} />
          <span className="font-mono text-sm font-semibold tracking-tight">
            renan.dev
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 md:flex"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-fg-muted no-underline transition-colors hover:bg-neutral-subtle hover:text-fg-default"
            >
              {link.label}
            </a>
          ))}

          <span
            aria-hidden="true"
            className="mx-2 h-4 w-px bg-border-default"
          />

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-btn-border bg-btn-bg px-3 py-1.5 text-sm font-medium text-fg-default no-underline transition-colors hover:border-btn-hover-border hover:bg-btn-hover"
          >
            <GithubIcon size={14} />
            GitHub
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          className="inline-flex items-center justify-center rounded-md border border-border-default bg-btn-bg p-2 text-fg-default transition-colors hover:border-btn-hover-border hover:bg-btn-hover md:hidden"
        >
          {menuOpen ? <CloseIcon /> : <HamburgerIcon />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegação mobile"
          className="border-t border-border-muted bg-canvas-subtle px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-fg-default no-underline transition-colors hover:bg-neutral-subtle"
              >
                {link.label}
              </a>
            ))}

            <div className="my-1.5 h-px bg-border-muted" />

            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 rounded-md border border-btn-border bg-btn-bg px-3 py-2 text-sm font-medium text-fg-default no-underline transition-colors hover:border-btn-hover-border hover:bg-btn-hover"
            >
              <GithubIcon size={15} />
              GitHub
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
