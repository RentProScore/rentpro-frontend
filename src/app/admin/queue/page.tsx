"use client";

import ProtectedRoute from "@/components/shared/ProtectedRoute";

const queueItems = [
  {
    id: 201,
    title: "Tenant identity verification review",
    type: "Verification",
    priority: "High",
    assignedTo: "Karina Pierce",
  },
  {
    id: 202,
    title: "Landlord profile compliance check",
    type: "Compliance",
    priority: "Medium",
    assignedTo: "Anthony Stevens",
  },
  {
    id: 203,
    title: "Fraud case escalation review",
    type: "Fraud",
    priority: "High",
    assignedTo: "Steve Marini",
  },
  {
    id: 204,
    title: "Document mismatch manual check",
    type: "Documents",
    priority: "Low",
    assignedTo: "Unassigned",
  },
];

export default function AdminQueuePage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto w-full max-w-5xl">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
                RentPro Admin Panel
              </p>
              <h1 className="mt-1 text-3xl font-semibold text-gray-900">
                Admin Queue
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Review pending admin tasks, investigation work, and verification items.
              </p>
            </div>

            <div className="space-y-3">
              {queueItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-gray-200 px-4 py-4"
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-gray-900">
                        #{item.id} — {item.title}
                      </div>
                      <div className="text-sm text-gray-700">
                        Type: {item.type}
                      </div>
                      <div className="text-sm text-gray-700">
                        Assigned To: {item.assignedTo}
                      </div>
                    </div>

                    <span
                      className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-medium ${
                        item.priority === "High"
                          ? "bg-red-100 text-red-700"
                          : item.priority === "Medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {item.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
              Queue items are currently mock data and will be connected to backend records later.
            </div>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}