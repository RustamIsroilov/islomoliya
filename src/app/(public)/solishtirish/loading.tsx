export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="h-8 w-72 bg-slate-200 rounded animate-pulse mb-2" />
      <div className="h-4 w-80 bg-slate-100 rounded animate-pulse mb-8" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-24 rounded-xl border-2 border-slate-100 animate-pulse bg-slate-50" />
        ))}
      </div>
    </div>
  )
}
