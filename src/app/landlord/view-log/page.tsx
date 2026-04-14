"use client";

import ProtectedRoute from "@/components/shared/ProtectedRoute";

const mockLogs = [
  {
    id: 1,
    tenantName: "John Doe",
    action: "Viewed Profile",
    date: "2026-04-13 14:10",
  },
  {
    id: 2,
    tenantName: "Sarah Miller",
    action: "Accessed Share Link",
    date: "2026-04-13 13:42",
  },
  {
    id: 3,
    tenantName: "Michael Brown",
    action: "Viewed Verification Status",
    date: "2026-04-12 18:05",
  },
];

export default function ViewLogPage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto w-full max-w-4xl">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
                RentPro Landlord Portal
              </p>
              <h1 className="mt-1 text-3xl font-semibold text-gray-900">
                View Log
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Track all tenant profile access and actions for compliance and
                auditing purposes.
              </p>
            </div>

            <div className="space-y-3">
              {mockLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-col gap-1 rounded-lg border border-gray-200 px-4 py-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">
                      {log.tenantName}
                    </span>
                    <span className="text-xs text-gray-500">
                      {log.date}
                    </span>
                  </div>
                  <span className="text-sm text-gray-700">
                    {log.action}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
              All landlord activity is logged for security and fraud prevention.
            </div>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}