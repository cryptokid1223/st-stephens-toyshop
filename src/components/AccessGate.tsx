"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ACCESS_CODE } from "@/lib/mockData";
import { useAccess } from "@/hooks/useAccess";

export function AccessGate() {
  const router = useRouter();
  const { hasAccess, hydrated, grantAccess } = useAccess();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    if (!hydrated) return;
    if (hasAccess) {
      router.replace("/home");
    }
  }, [hasAccess, hydrated, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = code.trim().toLowerCase();
    const expected = ACCESS_CODE.toLowerCase();

    if (normalized === expected) {
      grantAccess();
      router.replace("/home");
      return;
    }

    setError("Oops! That's not right. Ask your teacher! 😊");
    setShaking(true);
    setTimeout(() => setShaking(false), 400);
  };

  return (
    <div className="sparkle-bg flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl bg-white/80 p-8 text-center shadow-2xl backdrop-blur">
        <div className="mb-4 text-5xl">🧸✨</div>
        <h1 className="font-heading text-3xl font-bold text-sky-700 sm:text-4xl">
          Welcome to the Toy Shop!
        </h1>
        <p className="mt-2 font-body text-lg text-slate-700">
          Made by <span className="font-semibold">Big Brother</span> &amp;{" "}
          <span className="font-semibold">Little Sister</span>
        </p>
        <p className="mt-2 font-body text-sm text-slate-500">
          Enter the secret classroom code to peek inside the treasure chest!
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input
            type="password"
            inputMode="text"
            autoComplete="off"
            placeholder="Enter the secret code..."
            className={`w-full rounded-2xl border-2 bg-white px-5 py-4 text-lg font-body tracking-[0.12em] text-center uppercase shadow-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-200 ${
              shaking ? "border-rose-400 shake" : "border-sky-100"
            }`}
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setError("");
            }}
          />
          {error && (
            <p className="font-body text-sm text-rose-500" aria-live="polite">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-yellow-300 px-6 py-4 text-lg font-semibold text-slate-900 shadow-lg transition hover:scale-105 hover:shadow-xl active:scale-95"
          >
            Let Me In! <span className="ml-2 text-2xl">🚀</span>
          </button>
        </form>
      </div>
    </div>
  );
}

