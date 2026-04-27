import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CartIconButton } from "@/components/cart-icon-button";
import { CartStoreInitializer } from "@/components/cart-store-initializer";
import { MobileMenu } from "@/components/mobile-menu";
import { NavLink } from "@/components/nav-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { getCart } from "@/lib/api";
import { getCartToken } from "@/lib/cart";

const navLinkClass =
  "rounded-md px-3 py-2 font-medium text-muted-foreground text-sm transition-colors hover:bg-accent hover:text-foreground data-active:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/70";

async function CartFetcher() {
  let initialCart = null;

  try {
    const token = await getCartToken();
    if (token) {
      const { data } = await getCart(token);
      initialCart = data;
    }
  } catch {
    // fetch failed, use null
  }

  return <CartStoreInitializer initialCart={initialCart} />;
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
					<Image
						src="/vercel.svg"
						alt="Vercel"
						width={24}
						height={24}
						className="invert dark:invert-0"
					/>
          <span className="font-semibold text-foreground">Swag Store</span>
        </Link>

        <div className="ml-8 hidden md:block">
          <nav className="flex items-center gap-1">
            <NavLink href="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink href="/search" className={navLinkClass}>
              Search
            </NavLink>
          </nav>
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Suspense fallback={null}>
            <CartFetcher />
          </Suspense>
          <CartIconButton />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
