"use client";

import Confetti from "react-confetti";
import { useEffect, useState } from "react";
import { useWindowSize } from "@uidotdev/usehooks";
import { useRouter } from "next/navigation";

export function OrderConfirmation() {
  const router = useRouter();
  const { width, height } = useWindowSize();
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 7000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex min-h-[60vh] items-center justify-center py-10">
      {showConfetti && (
        <Confetti
          width={width ?? undefined}
          height={height ?? undefined}
          numberOfPieces={250}
          recycle={false}
        />
      )}
      <div className="relative z-10 w-full max-w-lg rounded-3xl bg-white/90 p-8 text-center shadow-2xl">
        <div className="text-5xl">Yay! 🎉</div>
        <h1 className="mt-3 font-heading text-3xl font-bold text-sky-700">
          Your toy is on the way!
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          We&apos;ll bring it to your class this week at St. Stephen&apos;s.
          Keep an eye out for a special delivery!
        </p>
        <div className="mt-4 text-3xl">🧸🎁🎊</div>
        <button
          type="button"
          onClick={() => router.push("/home")}
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-sky-400 px-6 py-3 text-lg font-semibold text-slate-900 shadow-lg transition hover:scale-105 hover:bg-sky-300 active:scale-95"
        >
          Back to Home 🏠
        </button>
      </div>
    </div>
  );
}

