"use client";

import { useMemo, useState } from "react";
import type { AdminOrder, AdminOrderStatus } from "@/lib/mockData";

type Props = {
  orders: AdminOrder[];
  onUpdateStatus: (id: string, status: AdminOrderStatus) => void;
};

export function AdminOrdersTable({ orders, onUpdateStatus }: Props) {
  const [gradeFilter, setGradeFilter] = useState<string>("");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return orders.filter((order) => {
      if (gradeFilter && order.grade !== gradeFilter) return false;
      if (search) {
        const target =
          `${order.studentFirstName} ${order.studentLastName}`.toLowerCase();
        if (!target.includes(search.toLowerCase())) return false;
      }
      return true;
    });
  }, [orders, gradeFilter, search]);

  const grades = Array.from(new Set(orders.map((o) => o.grade)));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={gradeFilter}
          onChange={(e) => setGradeFilter(e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs"
        >
          <option value="">All Grades</option>
          {grades.map((grade) => (
            <option key={grade} value={grade}>
              {grade}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Search by student name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-[160px] rounded-lg border border-slate-200 px-3 py-2 text-xs"
        />
        <button
          type="button"
          className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-600"
        >
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="min-w-full text-left text-xs">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-3 py-2 font-semibold text-slate-700">
                Student
              </th>
              <th className="px-3 py-2 font-semibold text-slate-700">Grade</th>
              <th className="px-3 py-2 font-semibold text-slate-700">
                Teacher
              </th>
              <th className="px-3 py-2 font-semibold text-slate-700">Toy</th>
              <th className="px-3 py-2 font-semibold text-slate-700">Date</th>
              <th className="px-3 py-2 font-semibold text-slate-700">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <tr key={order.id} className="border-t border-slate-100">
                <td className="px-3 py-2">
                  {order.studentFirstName} {order.studentLastName}
                </td>
                <td className="px-3 py-2">{order.grade}</td>
                <td className="px-3 py-2">{order.teacherName}</td>
                <td className="px-3 py-2">{order.toyName}</td>
                <td className="px-3 py-2">
                  {new Date(order.submittedAt).toLocaleDateString()}
                </td>
                <td className="px-3 py-2">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      onUpdateStatus(order.id, e.target.value as AdminOrderStatus)
                    }
                    className="rounded-lg border border-slate-200 px-2 py-1 text-xs"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-3 py-4 text-center text-slate-500"
                >
                  No orders match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

