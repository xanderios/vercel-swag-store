export default function ProductLoading() {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="aspect-square rounded-xl bg-secondary animate-pulse" />

          <div className="flex flex-col gap-6">
            <div className="h-4 w-24 rounded bg-secondary animate-pulse" />
            <div className="h-10 w-3/4 rounded bg-secondary animate-pulse" />
            <div className="h-8 w-32 rounded bg-secondary animate-pulse" />

            <div className="space-y-2">
              <div className="h-4 rounded bg-secondary animate-pulse" />
              <div className="h-4 w-5/6 rounded bg-secondary animate-pulse" />
              <div className="h-4 w-4/6 rounded bg-secondary animate-pulse" />
            </div>

            <div className="flex flex-col gap-4">
              <div className="h-6 w-28 rounded bg-secondary animate-pulse" />
              <div className="h-11 w-full rounded-lg bg-secondary animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
