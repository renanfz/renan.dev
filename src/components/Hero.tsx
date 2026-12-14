import {
  ArrowRight,
  FileUser,
  GithubIcon,
  LocationIcon,
  MortarBoardIcon,
} from './Icons'

export function Hero() {
  return (
    <section
      id="inicio"
      className="border-b border-border-muted bg-canvas-default"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-16 sm:px-6 sm:py-24 md:flex-row md:items-center md:justify-between md:gap-12">
        <div className="flex justify-center md:order-2 md:shrink-0">
          <div className="relative">
            <img
              src="me.jpg"
              alt="Foto de perfil de Renan Freitas"
              className="h-44 w-44 rounded-full border-2 border-border-default bg-canvas-subtle object-cover shadow-xl sm:h-52 sm:w-52 md:h-64 md:w-64"
            />
            <span
              title="Disponível para estágio · 2027"
              className="absolute right-2 bottom-2 flex h-9 w-9 items-center justify-center rounded-full border border-border-default bg-canvas-subtle shadow-md md:right-3 md:bottom-3"
            >
              <span className="h-3 w-3 rounded-full bg-success-fg" />
            </span>
          </div>
        </div>

        <div className="max-w-xl md:order-1">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-success-border bg-success-muted px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-success-fg" />
            <span className="font-mono text-xs font-medium text-success-fg">
              Disponível para estágio · 2027
            </span>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-fg-default sm:text-5xl">
            Renan Freitas
          </h1>

          <p className="mt-1 font-mono text-lg text-fg-muted">renanfz</p>

          <div className="mt-5 space-y-1.5">
            <p className="text-lg font-medium text-fg-default sm:text-xl">
              Estudante de Análise e Desenvolvimento de Sistemas
            </p>
            <p className="text-base text-fg-muted sm:text-lg">
              Foco em frontend com React e TypeScript
            </p>
          </div>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-fg-muted sm:text-base">
            2º semestre. Buscando minha primeira oportunidade em desenvolvimento.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-fg-muted sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MortarBoardIcon size={15} />
              UNA · ADS
            </span>
            <span className="inline-flex items-center gap-1.5">
              <LocationIcon size={15} />
              Pouso Alegre, MG
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-success-emphasis px-4 py-2 text-sm font-medium text-fg-on-emphasis no-underline transition-colors hover:bg-success-emphasis-hover"
            >
              Ver projetos
              <ArrowRight size={14} />
            </a>

            <a
              href="curriculo-renan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-btn-border bg-btn-bg px-4 py-2 text-sm font-medium text-fg-default no-underline transition-colors hover:border-btn-hover-border hover:bg-btn-hover"
            >
              <FileUser size={15} />
              Currículo
            </a>

            <a
              href="https://github.com/renanfz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-btn-border bg-btn-bg px-4 py-2 text-sm font-medium text-fg-default no-underline transition-colors hover:border-btn-hover-border hover:bg-btn-hover"
            >
              <GithubIcon size={15} />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
