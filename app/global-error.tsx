"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground">
        <main className="flex flex-col items-center justify-center gap-4 px-6 py-24 text-center">
          <h1 className="text-2xl font-semibold">Something went wrong</h1>
          <p className="text-sm text-muted-foreground max-w-md">
            A critical error occurred. Please try again.
          </p>
          <button
            onClick={reset}
            className="mt-2 inline-flex h-10 items-center justify-center rounded-full bg-black text-white dark:bg-white dark:text-black px-6 text-sm font-semibold transition-colors hover:opacity-90"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
