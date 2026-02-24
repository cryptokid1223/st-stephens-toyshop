"use client";

import { useState } from "react";
import type { Toy } from "@/lib/mockData";

type Props = {
  initial?: Partial<Toy>;
  onSave: (toy: Omit<Toy, "id">) => void;
  onCancel: () => void;
};

export function AdminToyForm({ initial, onSave, onCancel }: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [category, setCategory] = useState<"boys" | "girls">(
    initial?.category ?? "boys",
  );
  const [quantity, setQuantity] = useState(initial?.quantity ?? 1);
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "/toys/custom.png");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      description,
      category,
      quantity,
      imageUrl,
      weekLabel: initial?.weekLabel ?? "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-700">
          Name
        </label>
        <input
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-700">
          Description
        </label>
        <input
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Category
          </label>
          <select
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            value={category}
            onChange={(e) => setCategory(e.target.value as "boys" | "girls")}
          >
            <option value="boys">Boys</option>
            <option value="girls">Girls</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Quantity
          </label>
          <input
            type="number"
            min={0}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value) || 0)}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Image URL
          </label>
          <input
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-white"
        >
          Save Toy
        </button>
      </div>
    </form>
  );
}

