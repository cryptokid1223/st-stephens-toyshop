"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ACTIVE_WEEK } from "@/lib/mockData";
import { CategoryCard } from "@/components/CategoryCard";
import { HowItWorks } from "@/components/HowItWorks";
import { useAccess } from "@/hooks/useAccess";

export default function HomePage() {
  const router = useRouter();
  const { hasAccess, hydrated } = useAccess();

  useEffect(() => {
    if (!hydrated) return;
    if (!hasAccess) {
      router.replace("/");
    }
  }, [hasAccess, hydrated, router]);

  return (
    <div className="mx-auto flex max-w-5xl flex-col px-4 py-8">
      <section className="rounded-3xl bg-white/90 p-6 shadow-lg">
        <p className="font-heading text-sm uppercase tracking-[0.2em] text-sky-500">
          This Week: {ACTIVE_WEEK}
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
          New toys every week — made just for you! ✨
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Pick one toy you love, add it to your bag, and we&apos;ll bring it to
          your class at St. Stephen&apos;s.
        </p>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row">
          <CategoryCard
            href="/boys"
            title="Boys' Toys"
            subtitle="Dragons, cars, robots and more!"
            icon="🚀"
            gradient="bg-gradient-to-br from-sky-500 via-emerald-400 to-sky-600"
          />
          <CategoryCard
            href="/girls"
            title="Girls' Toys"
            subtitle="Unicorns, crowns, sparkly treasures!"
            icon="🦄"
            gradient="bg-gradient-to-br from-pink-400 via-fuchsia-400 to-purple-500"
          />
        </div>
      </section>

      <HowItWorks />
    </div>
  );
}

