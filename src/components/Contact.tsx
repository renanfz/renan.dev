import { ExternalLink, GithubIcon, LinkedinIcon, MailIcon } from './Icons'
import { SectionLabel } from './SectionLabel'

function ContactLink({
  href,
  icon,
  label,
  detail,
}: {
  href: string
  icon: React.ReactNode
  label: string
  detail: string
}) {
  const isMailto = href.startsWith('mailto')

  return (
    <a
      href={href}
      target={isMailto ? undefined : '_blank'}
      rel={isMailto ? undefined : 'noopener noreferrer'}
      className="group flex items-center justify-between gap-4 px-4 py-3.5 no-underline transition-colors hover:bg-canvas-overlay"
    >
      <div className="flex min-w-0 items-center gap-3.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border-default bg-canvas-default text-fg-muted transition-colors group-hover:border-accent-border group-hover:text-accent-fg">
          {icon}
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-fg-default transition-colors group-hover:text-accent-fg">
            {label}
          </p>
          <p className="truncate font-mono text-xs text-fg-muted">{detail}</p>
        </div>
      </div>

      <span className="shrink-0 text-fg-subtle transition-colors group-hover:text-fg-muted">
        <ExternalLink size={14} />
      </span>
    </a>
  )
}

export function Contact() {
  return (
    <section
      id="contato"
      className="border-t border-border-muted py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionLabel>Contato</SectionLabel>

        <h2 className="text-2xl font-semibold tracking-tight text-fg-default sm:text-3xl">
          Vamos conversar?
        </h2>
        <p className="mt-2 mb-8 max-w-md text-sm text-fg-muted sm:text-base">
          E-mail é o jeito mais rápido de falar comigo
        </p>

        <div className="max-w-md divide-y divide-border-muted overflow-hidden rounded-md border border-border-default bg-canvas-subtle">
          <ContactLink
            href="mailto:renanfsouza135@gmail.com"
            icon={<MailIcon size={16} />}
            label="E-mail"
            detail="renanfsouza135@gmail.com"
          />
          <ContactLink
            href="https://linkedin.com/in/renanfz"
            icon={<LinkedinIcon size={16} />}
            label="LinkedIn"
            detail="linkedin.com/in/renanfz"
          />
          <ContactLink
            href="https://github.com/renanfz"
            icon={<GithubIcon size={16} />}
            label="GitHub"
            detail="github.com/renanfz"
          />
        </div>
      </div>
    </section>
  )
}
