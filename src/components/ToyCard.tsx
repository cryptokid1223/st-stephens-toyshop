"use client";

import Image from "next/image";
import { useState } from "react";
import type { Toy } from "@/lib/mockData";

type Props = {
  toy: Toy;
  onAdd: () => void;
  isInCart: boolean;
};

export function ToyCard({ toy, onAdd, isInCart }: Props) {
  const [added, setAdded] = useState(false);
  const isSoldOut = toy.quantity === 0;

  const handleAdd = () => {
    if (isSoldOut || isInCart) return;
    onAdd();
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const buttonLabel = isSoldOut
    ? "All Gone! 😢"
    : isInCart
    ? "Already in Bag ✅"
    : added
    ? "Added! ✅"
    : "Add to Bag 🛒";

  const disabled = isSoldOut || isInCart;

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-3xl bg-white p-3 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl ${
        isSoldOut ? "opacity-60 grayscale" : ""
      }`}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gradient-to-br from-sky-100 via-white to-purple-100">
        <Image
          src={toy.imageUrl}
          alt={toy.name}
          fill
          className="object-contain p-4"
          sizes="(min-width: 1024px) 200px, (min-width: 640px) 180px, 45vw"
        />
        {isSoldOut && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-900">
              All Gone! 😢
            </span>
          </div>
        )}
      </div>
      <div className="mt-3 flex flex-1 flex-col">
        <h3 className="font-heading text-lg font-semibold text-slate-800">
          {toy.name}
        </h3>
        <p className="mt-1 text-sm text-slate-600 line-clamp-2">
          {toy.description}
        </p>
        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
          <span>
            Left this week:{" "}
            <span className="font-semibold text-emerald-600">
              {toy.quantity}
            </span>
          </span>
        </div>
        <button
          onClick={handleAdd}
          disabled={disabled}
          className={`mt-3 inline-flex w-full items-center justify-center rounded-full px-4 py-2 text-sm font-semibold shadow-md transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-200 ${
            disabled
              ? "bg-slate-200 text-slate-500"
              : "bg-emerald-400 text-slate-900 hover:scale-105 hover:bg-emerald-300"
          } ${added ? "scale-105" : ""}`}
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}

