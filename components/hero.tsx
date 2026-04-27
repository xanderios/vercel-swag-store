import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";

export function Hero() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 sm:px-6 lg:flex-row lg:gap-16 lg:px-8">
        <div className="flex flex-1 flex-col items-center gap-6 text-center lg:items-start lg:text-left">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
						Wear the framework
            <br />
            You ship with
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
            Premium swag for developers who build with Vercel. From tees to tech gear, represent the tools you love.
          </p>
          <Link
            href="/search"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-8 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Browse All Products
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="relative flex size-64 items-center justify-center rounded-2xl border border-border bg-secondary sm:size-80">
            <ShoppingBag className="size-24 text-muted-foreground/50 sm:size-32" />
          </div>
        </div>
      </div>
    </section>
  );
}
