"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/hooks/useCart";

export function NavBar() {
  const { itemCount } = useCart();
  const pathname = usePathname();

  const isAdminRoute = pathname.startsWith("/admin");

  if (pathname === "/" || isAdminRoute) {
    // No main nav on access gate or admin (admin will have its own header)
    return null;
  }

  return (
    <header className="sticky top-0 z-20 bg-white/80 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/home" className="flex items-center gap-2">
          <span className="text-2xl">🧸</span>
          <div className="leading-tight">
            <span className="block font-heading text-lg font-semibold text-sky-700">
              St. Stephen&apos;s Toy Shop
            </span>
            <span className="block text-xs text-slate-500">
              3D printed fun every week
            </span>
          </div>
        </Link>

        <Link
          href="/bag"
          className="relative inline-flex items-center rounded-full bg-yellow-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-md transition hover:scale-105 hover:bg-yellow-300"
        >
          <span className="mr-1 text-lg">🛒</span>
          <span>Bag</span>
          {itemCount > 0 && (
            <span className="ml-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-rose-500 px-2 text-xs font-bold text-white">
              {itemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}

