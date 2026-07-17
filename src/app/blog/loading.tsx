export default function BlogLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-8 w-24 animate-pulse rounded bg-sage/10" />
      <div className="mt-10 space-y-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="border-b border-sage/10 pb-8">
            <div className="mb-2 h-3 w-16 animate-pulse rounded bg-sage/10" />
            <div className="h-6 w-3/4 animate-pulse rounded bg-sage/10" />
            <div className="mt-2 h-4 w-full animate-pulse rounded bg-sage/10" />
            <div className="mt-1 h-4 w-2/3 animate-pulse rounded bg-sage/10" />
            <div className="mt-3 h-3 w-24 animate-pulse rounded bg-sage/10" />
          </div>
        ))}
      </div>
    </div>
  )
}
