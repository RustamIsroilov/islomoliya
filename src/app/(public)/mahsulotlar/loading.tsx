export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="h-8 w-64 bg-slate-200 rounded animate-pulse mb-2" />
      <div className="h-4 w-96 bg-slate-100 rounded animate-pulse mb-8" />
      <div className="flex gap-2 mb-8">
        {[80, 96, 88, 72, 80].map((w, i) => (
          <div key={i} style={{ width: w }} className="h-8 bg-slate-100 rounded-full animate-pulse" />
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-slate-100 p-5 space-y-3 animate-pulse">
            <div className="h-5 w-20 bg-slate-200 rounded" />
            <div className="h-5 w-48 bg-slate-200 rounded" />
            <div className="h-3 w-28 bg-slate-100 rounded" />
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[1,2,3,4].map(j => <div key={j} className="h-10 bg-slate-100 rounded" />)}
            </div>
            <div className="flex gap-2 pt-1">
              <div className="flex-1 h-8 bg-emerald-100 rounded" />
              <div className="w-24 h-8 bg-slate-100 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
