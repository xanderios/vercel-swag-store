"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const [openAtPathname, setOpenAtPathname] = useState<string | null>(null);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

  const isOpen = openAtPathname !== null && openAtPathname === pathname;

  function toggle() {
    setOpenAtPathname(isOpen ? null : pathname);
  }

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
      setOpenAtPathname(null);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen, handleClickOutside]);

  return (
    <div className="md:hidden" ref={menuRef}>
      <button
        onClick={toggle}
        className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/70"
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 top-16 border-b border-border bg-background p-4 shadow-lg">
          <nav className="flex flex-col gap-2">
            <Link
              href="/"
              className={cn(
                "rounded-md px-3 py-2 font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                pathname === "/" && "text-foreground"
              )}
            >
              Home
            </Link>
            <Link
              href="/search"
              className={cn(
                "rounded-md px-3 py-2 font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                pathname === "/search" && "text-foreground"
              )}
            >
              Search
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
