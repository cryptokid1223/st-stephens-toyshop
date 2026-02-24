"use client";

import { useState } from "react";

type Props = {
  accessCode: string;
  weekLabel: string;
  onUpdateAccessCode: (code: string) => void;
  onUpdateWeekLabel: (label: string) => void;
  onStartNewWeek: () => void;
};

export function AdminSettings({
  accessCode,
  weekLabel,
  onUpdateAccessCode,
  onUpdateWeekLabel,
  onStartNewWeek,
}: Props) {
  const [codeDraft, setCodeDraft] = useState(accessCode);
  const [weekDraft, setWeekDraft] = useState(weekLabel);

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-semibold text-slate-800">
          Current Access Code
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <input
            className="flex-1 min-w-[150px] rounded-lg border border-slate-200 px-3 py-2 text-xs"
            value={codeDraft}
            onChange={(e) => setCodeDraft(e.target.value)}
          />
          <button
            type="button"
            onClick={() => onUpdateAccessCode(codeDraft)}
            className="rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-white"
          >
            Update Code
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-semibold text-slate-800">
          Current Week Label
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <input
            className="flex-1 min-w-[150px] rounded-lg border border-slate-200 px-3 py-2 text-xs"
            value={weekDraft}
            onChange={(e) => setWeekDraft(e.target.value)}
          />
          <button
            type="button"
            onClick={() => onUpdateWeekLabel(weekDraft)}
            className="rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-white"
          >
            Update Week
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
        <h3 className="text-sm font-semibold text-amber-800">Start New Week</h3>
        <p className="mt-1 text-xs text-amber-700">
          This will clear out current toys and start a new week label in local
          state only.
        </p>
        <button
          type="button"
          onClick={onStartNewWeek}
          className="mt-3 rounded-full bg-amber-500 px-4 py-2 text-xs font-semibold text-white"
        >
          Start New Week
        </button>
      </div>
    </div>
  );
}

