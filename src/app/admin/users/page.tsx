"use client";

import ProtectedRoute from "@/components/shared/ProtectedRoute";

const adminUsers = [
  {
    id: 1,
    name: "Steve Marini",
    role: "Super Admin",
    email: "admin1@rentpro.local",
    status: "Active",
  },
  {
    id: 2,
    name: "Karina Pierce",
    role: "Fraud Reviewer",
    email: "admin2@rentpro.local",
    status: "Active",
  },
  {
    id: 3,
    name: "Anthony Stevens",
    role: "Audit Manager",
    email: "admin3@rentpro.local",
    status: "Pending",
  },
  {
    id: 4,
    name: "System Ops",
    role: "Operations Admin",
    email: "ops@rentpro.local",
    status: "Suspended",
  },
];

export default function AdminUsersPage() {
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
                Admin Users
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Manage admin accounts, system roles, and account status.
              </p>
            </div>

            <div className="space-y-3">
              {adminUsers.map((user) => (
                <div
                  key={user.id}
                  className="rounded-lg border border-gray-200 px-4 py-4"
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-gray-900">
                        {user.name}
                      </div>
                      <div className="text-sm text-gray-700">
                        Role: {user.role}
                      </div>
                      <div className="text-sm text-gray-700">
                        Email: {user.email}
                      </div>
                    </div>

                    <span
                      className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-medium ${
                        user.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : user.status === "Pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {user.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
              Admin user records are currently mock data and will be connected
              to backend records later.
            </div>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}