"use client";

import { useState } from "react";
import { GRADES, type Toy } from "@/lib/mockData";

type OrderFormValues = {
  firstName: string;
  lastName: string;
  grade: string;
  teacherName: string;
};

type Props = {
  toys: Toy[];
  weekLabel: string;
  onSubmitted: () => void;
};

export function OrderForm({ toys, weekLabel, onSubmitted }: Props) {
  const [values, setValues] = useState<OrderFormValues>({
    firstName: "",
    lastName: "",
    grade: "",
    teacherName: "",
  });
  const [touchedMissing, setTouchedMissing] = useState<Record<string, boolean>>(
    {},
  );

  const handleChange = (field: keyof OrderFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const missing: Record<string, boolean> = {};
    (Object.keys(values) as (keyof OrderFormValues)[]).forEach((key) => {
      if (!values[key]) {
        missing[key] = true;
      }
    });

    if (Object.keys(missing).length > 0) {
      setTouchedMissing(missing);
      return;
    }

    const order = {
      studentFirstName: values.firstName,
      studentLastName: values.lastName,
      grade: values.grade,
      teacherName: values.teacherName,
      toys,
      weekLabel,
      submittedAt: new Date().toISOString(),
    };

    // TODO: Replace with Supabase call
    // eslint-disable-next-line no-console
    console.log("Toy order submitted", order);

    onSubmitted();
  };

  const fieldBase =
    "w-full rounded-2xl border-2 bg-white px-4 py-3 text-lg font-body shadow-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-200";

  const isMissing = (field: keyof OrderFormValues) => touchedMissing[field];

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className={isMissing("firstName") ? "shake" : ""}>
          <label className="mb-1 block text-sm font-semibold text-slate-700">
            First Name
          </label>
          <input
            type="text"
            placeholder="Your first name"
            className={`${fieldBase} ${
              isMissing("firstName") ? "border-rose-400" : "border-sky-100"
            }`}
            value={values.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
          />
        </div>
        <div className={isMissing("lastName") ? "shake" : ""}>
          <label className="mb-1 block text-sm font-semibold text-slate-700">
            Last Name
          </label>
          <input
            type="text"
            placeholder="Your last name"
            className={`${fieldBase} ${
              isMissing("lastName") ? "border-rose-400" : "border-sky-100"
            }`}
            value={values.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
          />
        </div>
      </div>

      <div className={isMissing("grade") ? "shake" : ""}>
        <label className="mb-1 block text-sm font-semibold text-slate-700">
          Grade
        </label>
        <select
          className={`${fieldBase} ${
            isMissing("grade") ? "border-rose-400" : "border-sky-100"
          }`}
          value={values.grade}
          onChange={(e) => handleChange("grade", e.target.value)}
        >
          <option value="">Select your grade</option>
          {GRADES.map((grade) => (
            <option key={grade} value={grade}>
              {grade}
            </option>
          ))}
        </select>
      </div>

      <div className={isMissing("teacherName") ? "shake" : ""}>
        <label className="mb-1 block text-sm font-semibold text-slate-700">
          Teacher&apos;s Name
        </label>
        <input
          type="text"
          placeholder="Your teacher's name"
          className={`${fieldBase} ${
            isMissing("teacherName") ? "border-rose-400" : "border-sky-100"
          }`}
          value={values.teacherName}
          onChange={(e) => handleChange("teacherName", e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-emerald-400 px-6 py-4 text-lg font-semibold text-slate-900 shadow-lg transition hover:scale-105 hover:bg-emerald-300 active:scale-95"
      >
        Get My Toy! 🎉
      </button>
    </form>
  );
}

