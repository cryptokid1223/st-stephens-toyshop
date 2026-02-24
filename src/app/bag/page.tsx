"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ACTIVE_WEEK } from "@/lib/mockData";
import { useAccess } from "@/hooks/useAccess";
import { useCart } from "@/hooks/useCart";
import { BagItem } from "@/components/BagItem";
import { OrderForm } from "@/components/OrderForm";
import { OrderConfirmation } from "@/components/OrderConfirmation";

export default function BagPage() {
  const router = useRouter();
  const { hasAccess, hydrated: accessHydrated } = useAccess();
  const { items, removeItem, clearCart, hydrated: cartHydrated } = useCart();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!accessHydrated) return;
    if (!hasAccess) {
      router.replace("/");
    }
  }, [hasAccess, accessHydrated, router]);

  const isEmpty = items.length === 0;

  if (submitted) {
    return <OrderConfirmation />;
  }

  if (!accessHydrated || !cartHydrated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-slate-500">Loading your bag...</p>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-10 text-center">
        <h1 className="font-heading text-3xl font-bold text-slate-800">
          Your bag is empty! 🛒
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Go pick out some toys for this week.
        </p>
        <Link
          href="/home"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-sky-400 px-6 py-3 text-lg font-semibold text-slate-900 shadow-lg transition hover:scale-105 hover:bg-sky-300 active:scale-95"
        >
          Browse Toys 🔍
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="font-heading text-3xl font-bold text-slate-800">
        Your Bag 🛒
      </h1>
      <p className="mt-1 text-sm text-slate-600">
        This Week: {ACTIVE_WEEK} • You picked {items.length} toy
        {items.length > 1 ? "s" : ""}.
      </p>

      <section className="mt-4 space-y-3">
        {items.map((toy) => (
          <BagItem
            key={toy.id}
            toy={toy}
            onRemove={() => removeItem(toy.id)}
          />
        ))}
      </section>

      <hr className="my-6 border-slate-200" />

      <section>
        <h2 className="font-heading text-2xl font-bold text-sky-700">
          Tell us who you are
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          We&apos;ll use this to bring your toy to the right classroom.
        </p>

        <OrderForm
          toys={items}
          weekLabel={ACTIVE_WEEK}
          onSubmitted={() => {
            clearCart();
            setSubmitted(true);
          }}
        />
      </section>
    </div>
  );
}

