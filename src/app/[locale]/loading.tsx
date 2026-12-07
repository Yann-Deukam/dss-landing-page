export default function Loading() {
  return (
    <div className="flex min-h-[70svh] flex-col justify-center bg-ink text-paper">
      <div className="shell">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
          </span>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-paper/40">DSS</p>
        </div>
        <div className="mt-6 space-y-4">
          <div className="h-3 w-2/3 animate-pulse bg-paper/12" />
          <div className="h-3 w-1/3 animate-pulse bg-paper/10" />
          <div className="h-3 w-1/2 animate-pulse bg-paper/8" />
        </div>
      </div>
    </div>
  )
}
