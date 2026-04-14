"use client";

import Link from "next/link";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

const adminCards = [
  {
    title: "Audit Log",
    description: "Review all system activity, access logs, and compliance tracking.",
    href: "/admin/audit-log",
    buttonText: "Open Audit Log",
  },
  {
    title: "Fraud Review",
    description: "Investigate flagged users, suspicious activity, and fraud alerts.",
    href: "/admin/fraud-review",
    buttonText: "Open Fraud Review",
  },
  {
    title: "Admin Users",
    description: "Manage platform users, roles, and account permissions.",
    href: "/admin/users",
    buttonText: "Manage Users",
  },
  {
    title: "Admin Queue",
    description: "View pending reviews, verification queues, and system actions.",
    href: "/admin/queue",
    buttonText: "Open Queue",
  },
  {
    title: "Fraud Case Detail",
    description: "Inspect detailed fraud case reports and investigation data.",
    href: "/admin/fraud-case",
    buttonText: "View Cases",
  },
];

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
                RentPro Admin Panel
              </p>
              <h1 className="text-3xl font-semibold text-gray-900">
                Admin Dashboard
              </h1>
              <p className="max-w-3xl text-sm text-gray-600">
                Monitor system activity, manage users, review fraud cases, and
                oversee platform operations.
              </p>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {adminCards.map((card) => (
              <div
                key={card.href}
                className="flex min-h-[220px] flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="space-y-3">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {card.title}
                  </h2>
                  <p className="text-sm leading-6 text-gray-600">
                    {card.description}
                  </p>
                </div>

                <Link
                  href={card.href}
                  className="mt-6 inline-flex w-fit items-center justify-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                >
                  {card.buttonText}
                </Link>
              </div>
            ))}
          </section>
        </div>
      </main>
    </ProtectedRoute>
  );
}