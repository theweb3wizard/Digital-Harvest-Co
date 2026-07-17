export default function MyDownloadsLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-8 w-40 animate-pulse rounded bg-sage/10" />
      <div className="mt-8 space-y-4">
        {[1, 2].map((i) => (
          <div key={i} className="flex items-center justify-between rounded-xl border border-sage/10 bg-cream p-5 shadow-sm">
            <div className="space-y-2">
              <div className="h-5 w-48 animate-pulse rounded bg-sage/10" />
              <div className="h-3 w-24 animate-pulse rounded bg-sage/10" />
            </div>
            <div className="h-8 w-24 animate-pulse rounded-full bg-sage/10" />
          </div>
        ))}
      </div>
    </div>
  )
}
