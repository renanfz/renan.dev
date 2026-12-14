import {
  CodeIcon,
  GithubIcon,
  IconFastify,
  IconGit,
  IconJavaScript,
  IconNode,
  IconPostgres,
  IconPrisma,
  IconReact,
  IconSQLite,
  IconTailwind,
  IconTypeScript,
} from './Icons'
import { SectionLabel } from './SectionLabel'

const STACK: Record<string, { name: string; icon: React.ReactNode }[]> = {
  Frontend: [
    { name: 'React', icon: <IconReact /> },
    { name: 'TypeScript', icon: <IconTypeScript /> },
    { name: 'JavaScript', icon: <IconJavaScript /> },
    { name: 'Tailwind CSS', icon: <IconTailwind /> },
  ],
  Backend: [
    { name: 'Node.js', icon: <IconNode /> },
    { name: 'Fastify', icon: <IconFastify /> },
    { name: 'Prisma ORM', icon: <IconPrisma /> },
  ],
  'Banco de dados': [
    { name: 'PostgreSQL', icon: <IconPostgres /> },
    { name: 'SQLite', icon: <IconSQLite /> },
  ],
  Ferramentas: [
    { name: 'Git', icon: <IconGit /> },
    { name: 'GitHub', icon: <GithubIcon size={15} /> },
  ],
}

export function Stack() {
  return (
    <section id="stack" className="border-t border-border-muted py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionLabel>Stack</SectionLabel>

        <div className="mb-8 flex items-center gap-2.5">
          <span className="text-fg-muted">
            <CodeIcon size={22} />
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-fg-default sm:text-3xl">
            Tecnologias
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(STACK).map(([category, techs]) => (
            <div
              key={category}
              className="overflow-hidden rounded-md border border-border-default bg-canvas-subtle"
            >
              <div className="flex items-center justify-between border-b border-border-muted bg-canvas-inset/60 px-4 py-2.5">
                <h3 className="font-mono text-xs font-semibold text-fg-default">
                  {category}
                </h3>
                <span className="rounded-full bg-neutral-muted px-2 py-0.5 font-mono text-[11px] font-medium text-fg-muted">
                  {techs.length}
                </span>
              </div>

              <ul className="m-0 list-none divide-y divide-border-muted p-0">
                {techs.map((tech) => (
                  <li
                    key={tech.name}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-fg-default transition-colors hover:bg-canvas-overlay"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center text-fg-muted">
                      {tech.icon}
                    </span>
                    <span>{tech.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
