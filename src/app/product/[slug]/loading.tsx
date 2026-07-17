export default function ProductLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="aspect-square animate-pulse rounded-2xl bg-sage/5" />
        <div className="flex flex-col justify-center space-y-4">
          <div className="h-4 w-20 animate-pulse rounded bg-sage/10" />
          <div className="h-8 w-3/4 animate-pulse rounded bg-sage/10" />
          <div className="h-6 w-24 animate-pulse rounded bg-sage/10" />
          <div className="h-4 w-16 animate-pulse rounded-full bg-sage/10" />
          <div className="mt-4 space-y-2">
            <div className="h-4 w-full animate-pulse rounded bg-sage/10" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-sage/10" />
          </div>
          <div className="mt-4 h-12 w-48 animate-pulse rounded-full bg-sage/10" />
        </div>
      </div>
    </div>
  )
}
