import { ExternalLink, GithubIcon, RepoIcon } from './Icons'
import { SectionLabel } from './SectionLabel'

export type Project = {
  name: string
  subtitle: string
  description: string
  tech: string[]
  image: string
  imageAlt: string
  liveUrl: string
  githubUrl: string
  featured: boolean
}

function TopicTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-muted px-2.5 py-0.5 font-mono text-xs font-medium text-accent-fg">
      {label}
    </span>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-border-default bg-canvas-subtle transition-colors hover:border-fg-subtle">
      <div className="aspect-[16/10] w-full overflow-hidden border-b border-border-muted bg-canvas-inset">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="h-full w-full object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-fg-muted">
              <RepoIcon size={16} />
              <h3 className="truncate text-base font-semibold text-fg-default">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-fg no-underline hover:underline"
                >
                  {project.name}
                </a>
              </h3>
            </div>
            <p className="mt-1 font-mono text-xs text-fg-muted">
              {project.subtitle}
            </p>
          </div>

          <span className="shrink-0 rounded-full border border-border-default px-2 py-0.5 font-mono text-[11px] font-medium text-fg-muted">
            Public
          </span>
        </div>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-fg-muted">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <TopicTag key={t} label={t} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5 border-t border-border-muted pt-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-success-emphasis px-3.5 py-1.5 text-xs font-medium text-fg-on-emphasis no-underline transition-colors hover:bg-success-emphasis-hover sm:text-sm"
          >
            Ver projeto
            <ExternalLink size={13} />
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-btn-border bg-btn-bg px-3.5 py-1.5 text-xs font-medium text-fg-default no-underline transition-colors hover:border-btn-hover-border hover:bg-btn-hover sm:text-sm"
          >
            <GithubIcon size={14} />
            GitHub
          </a>
        </div>
      </div>
    </article>
  )
}

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projetos" className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionLabel>Projetos</SectionLabel>

        <div className="mb-8 flex flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-tight text-fg-default sm:text-3xl">
            O que tenho construído
          </h2>
          <p className="max-w-lg text-sm text-fg-muted sm:text-base">
            Projetos pessoais de desenvolvimento
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
