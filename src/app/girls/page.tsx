"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ACTIVE_WEEK, toys } from "@/lib/mockData";
import { useAccess } from "@/hooks/useAccess";
import { useCart } from "@/hooks/useCart";
import { ToyCard } from "@/components/ToyCard";

export default function GirlsPage() {
  const router = useRouter();
  const { hasAccess, hydrated } = useAccess();
  const { addItem, isInCart } = useCart();

  useEffect(() => {
    if (!hydrated) return;
    if (!hasAccess) {
      router.replace("/");
    }
  }, [hasAccess, hydrated, router]);

  const girlsToys = toys.filter(
    (toy) => toy.category === "girls" && toy.weekLabel === ACTIVE_WEEK,
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <Link
        href="/home"
        className="mb-4 inline-flex items-center text-sm font-semibold text-pink-500 hover:text-pink-600"
      >
        ← Back to Home
      </Link>

      <header className="mb-6">
        <h1 className="font-heading text-3xl font-bold text-pink-500">
          🌸 Girls&apos; Toys
        </h1>
        <p className="mt-1 text-sm text-slate-600">This Week: {ACTIVE_WEEK}</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {girlsToys.map((toy) => (
          <ToyCard
            key={toy.id}
            toy={toy}
            isInCart={isInCart(toy.id)}
            onAdd={() => addItem(toy)}
          />
        ))}
      </div>
    </div>
  );
}

