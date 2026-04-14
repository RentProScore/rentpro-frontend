"use client";

import ProtectedRoute from "@/components/shared/ProtectedRoute";

const accessItems = [
  {
    label: "Basic Profile Info",
    status: "Allowed",
  },
  {
    label: "Identity Verification Status",
    status: "Allowed",
  },
  {
    label: "Income Verification",
    status: "Restricted",
  },
  {
    label: "Background Check",
    status: "Restricted",
  },
  {
    label: "Documents",
    status: "Restricted",
  },
  {
    label: "Insurance Status",
    status: "Allowed",
  },
];

export default function ViewerAccessPage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto w-full max-w-3xl">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
                RentPro Landlord Portal
              </p>
              <h1 className="mt-1 text-3xl font-semibold text-gray-900">
                Viewer Access
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                This screen shows what tenant data you are currently permitted
                to access.
              </p>
            </div>

            <div className="space-y-3">
              {accessItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3"
                >
                  <span className="text-sm text-gray-800">
                    {item.label}
                  </span>
                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full ${
                      item.status === "Allowed"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
              Access levels are determined by tenant permissions and your
              verification status.
            </div>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}