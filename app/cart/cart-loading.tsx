export function CartLoading() {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="h-8 w-32 rounded bg-secondary animate-pulse" />
        <div className="mt-2 h-4 w-20 rounded bg-secondary animate-pulse" />

        <div className="mt-8 lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="h-28 w-full rounded-lg border border-border bg-secondary animate-pulse" />
            <div className="h-28 w-full rounded-lg border border-border bg-secondary animate-pulse" />
            <div className="h-28 w-full rounded-lg border border-border bg-secondary animate-pulse" />
          </div>
          <div className="mt-8 lg:col-span-5 lg:mt-0">
            <div className="h-64 w-full rounded-lg border border-border bg-secondary animate-pulse" />
          </div>
        </div>
      </div>
    </main>
  );
}
