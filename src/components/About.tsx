import { BookIcon, MortarBoardIcon } from './Icons'
import { SectionLabel } from './SectionLabel'

export function About() {
  return (
    <section id="sobre" className="border-t border-border-muted py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionLabel>Sobre</SectionLabel>

        <h2 className="mb-8 text-2xl font-semibold tracking-tight text-fg-default sm:text-3xl">
          Quem sou
        </h2>

        <div className="overflow-hidden rounded-md border border-border-default bg-canvas-default">
          <div className="flex items-center gap-2 border-b border-border-muted bg-canvas-subtle px-4 py-2.5 text-xs text-fg-muted">
            <BookIcon size={14} />
            <span className="font-mono">
              renanfz <span className="text-fg-subtle">/</span> README.md
            </span>
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            <p className="max-w-3xl text-sm leading-7 text-fg-default sm:text-base">
              Estudo Análise e Desenvolvimento de Sistemas na UNA, em Pouso
              Alegre, e estou no 2º semestre. Tenho mais prática com frontend,
              principalmente React e TypeScript. Também já fiz projetos de
              estudo com Node.js e APIs. Procuro estágio em desenvolvimento para
              2027.
            </p>

            <div className="border-t border-border-muted pt-5">
              <div className="mb-2 inline-flex items-center gap-2 text-fg-muted">
                <MortarBoardIcon size={15} />
                <span className="font-mono text-xs font-semibold tracking-wider uppercase">
                  Formação
                </span>
              </div>
              <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
                <strong className="font-semibold text-fg-default">
                  Análise e Desenvolvimento de Sistemas
                </strong>{' '}
                · UNA, Pouso Alegre (MG)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
