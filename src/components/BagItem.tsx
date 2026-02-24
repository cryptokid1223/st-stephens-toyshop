import Image from "next/image";
import type { Toy } from "@/lib/mockData";

type Props = {
  toy: Toy;
  onRemove: () => void;
};

export function BagItem({ toy, onRemove }: Props) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-3 shadow-sm">
      <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-gradient-to-br from-sky-100 via-white to-purple-100">
        <Image
          src={toy.imageUrl}
          alt={toy.name}
          fill
          className="object-contain p-2"
          sizes="64px"
        />
      </div>
      <div className="flex-1">
        <p className="font-heading text-sm font-semibold text-slate-800">
          {toy.name}
        </p>
        <p className="text-xs text-slate-500">{toy.category.toUpperCase()}</p>
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-600 shadow-sm hover:bg-rose-200"
      >
        Remove ❌
      </button>
    </div>
  );
}

