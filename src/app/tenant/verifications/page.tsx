"use client";

import ProtectedRoute from "@/components/shared/ProtectedRoute";

type Verification = {
  label: string;
  status: "verified" | "pending";
};

const verifications: Verification[] = [
  { label: "Identity Verification", status: "verified" },
  { label: "Income Verification", status: "pending" },
  { label: "Background Check", status: "pending" },
];

export default function VerificationsPage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto w-full max-w-5xl">

          {/* Header */}
          <section className="mb-6 rounded-lg border bg-white p-6 shadow-sm">
            <h1 className="text-3xl font-semibold text-gray-900">
              Verification Results
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              View your verification statuses.
            </p>
          </section>

          {/* Results */}
          <section className="rounded-lg border bg-white p-6 shadow-sm">
            <div className="space-y-4">
              {verifications.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-md border p-4"
                >
                  <span className="text-sm font-medium text-gray-800">
                    {item.label}
                  </span>

                  <span
                    className={`text-sm font-medium ${
                      item.status === "verified"
                        ? "text-green-600"
                        : "text-gray-500"
                    }`}
                  >
                    {item.status === "verified" ? "Verified" : "Pending"}
                  </span>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </ProtectedRoute>
  );
}