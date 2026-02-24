"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ACCESS_CODE,
  ACTIVE_WEEK,
  ADMIN_PASSWORD,
  mockOrders,
  toys as initialToys,
  type AdminOrder,
  type AdminOrderStatus,
  type Toy,
} from "@/lib/mockData";
import { useAdminAccess } from "@/hooks/useAccess";
import { AdminToyForm } from "@/components/AdminToyForm";
import { AdminOrdersTable } from "@/components/AdminOrdersTable";
import { AdminSettings } from "@/components/AdminSettings";

type Tab = "toys" | "orders" | "settings";

export default function AdminPage() {
  const router = useRouter();
  const { hasAdminAccess, hydrated, grantAdminAccess } = useAdminAccess();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("toys");
  const [toys, setToys] = useState<Toy[]>(initialToys);
  const [orders, setOrders] = useState<AdminOrder[]>(mockOrders);
  const [accessCode, setAccessCode] = useState(ACCESS_CODE);
  const [weekLabel, setWeekLabel] = useState(ACTIVE_WEEK);
  const [editingToy, setEditingToy] = useState<Toy | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!hydrated) return;
    if (!hasAdminAccess) return;
  }, [hasAdminAccess, hydrated]);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      grantAdminAccess();
      setError("");
      return;
    }
    setError("Wrong password. Please try again.");
  };

  const handleSaveToy = (toyInput: Omit<Toy, "id">) => {
    if (editingToy) {
      setToys((prev) =>
        prev.map((t) =>
          t.id === editingToy.id ? { ...editingToy, ...toyInput } : t,
        ),
      );
    } else {
      const newToy: Toy = {
        ...toyInput,
        id: String(Date.now()),
      };
      setToys((prev) => [...prev, newToy]);
    }
    setEditingToy(null);
    setShowForm(false);
  };

  const handleDeleteToy = (id: string) => {
    setToys((prev) => prev.filter((t) => t.id !== id));
  };

  const handleStatusUpdate = (id: string, status: AdminOrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status } : order)),
    );
  };

  const handleStartNewWeek = () => {
    const label = `Week of ${new Date().toLocaleDateString()}`;
    setWeekLabel(label);
  };

  if (!hasAdminAccess) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4 py-10">
        <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="mb-4 text-xs font-semibold text-slate-500 hover:text-slate-700"
          >
            ← Back to site
          </button>
          <h1 className="font-heading text-2xl font-bold text-slate-800">
            Admin Login
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Enter the admin password to manage toys and orders.
          </p>
          <form onSubmit={handlePasswordSubmit} className="mt-4 space-y-3">
            <input
              type="password"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              placeholder="Admin password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
            />
            {error && (
              <p className="text-xs text-rose-500" aria-live="polite">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="w-full rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Enter
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div>
            <h1 className="font-heading text-xl font-bold text-slate-900">
              Toy Shop Admin
            </h1>
            <p className="text-xs text-slate-500">
              Manage this week&apos;s toys, orders, and settings.
            </p>
          </div>
          <button
            type="button"
            onClick={() => router.push("/home")}
            className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700"
          >
            View Kids Site
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-4 flex gap-2">
          {(
            [
              ["toys", "This Week's Toys"],
              ["orders", "Orders"],
              ["settings", "Settings"],
            ] as [Tab, string][]
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setTab(value)}
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                tab === value
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "toys" && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-800">
                This Week&apos;s Toys
              </h2>
              <button
                type="button"
                onClick={() => {
                  setEditingToy(null);
                  setShowForm(true);
                }}
                className="rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-white"
              >
                Add New Toy
              </button>
            </div>
            {showForm && (
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <AdminToyForm
                  initial={editingToy ?? { weekLabel }}
                  onSave={handleSaveToy}
                  onCancel={() => {
                    setShowForm(false);
                    setEditingToy(null);
                  }}
                />
              </div>
            )}
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {toys
                .filter((t) => t.weekLabel === weekLabel)
                .map((toy) => (
                  <div
                    key={toy.id}
                    className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-3 text-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-slate-800">
                          {toy.name}
                        </p>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            toy.category === "boys"
                              ? "bg-sky-100 text-sky-700"
                              : "bg-pink-100 text-pink-600"
                          }`}
                        >
                          {toy.category === "boys" ? "Boys" : "Girls"}
                        </span>
                      </div>
                      <p className="mt-1 text-slate-600">{toy.description}</p>
                      <p className="mt-1 text-slate-500">
                        Qty: <span className="font-semibold">{toy.quantity}</span>
                      </p>
                    </div>
                    <div className="mt-3 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingToy(toy);
                          setShowForm(true);
                        }}
                        className="rounded-full border border-slate-300 px-3 py-1 text-[10px] font-semibold text-slate-700"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteToy(toy.id)}
                        className="rounded-full border border-rose-200 px-3 py-1 text-[10px] font-semibold text-rose-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        )}

        {tab === "orders" && (
          <section>
            <AdminOrdersTable
              orders={orders}
              onUpdateStatus={handleStatusUpdate}
            />
          </section>
        )}

        {tab === "settings" && (
          <section>
            <AdminSettings
              accessCode={accessCode}
              weekLabel={weekLabel}
              onUpdateAccessCode={setAccessCode}
              onUpdateWeekLabel={setWeekLabel}
              onStartNewWeek={handleStartNewWeek}
            />
          </section>
        )}
      </main>
    </div>
  );
}

