export function SectionLabel({ children }: { children: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="font-mono text-xs font-medium tracking-wider text-fg-muted uppercase">
        {children}
      </span>
      <div className="h-px flex-1 bg-border-muted" />
    </div>
  )
}
