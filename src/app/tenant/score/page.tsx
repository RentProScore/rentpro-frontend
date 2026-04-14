"use client";

import ProtectedRoute from "@/components/shared/ProtectedRoute";

export default function TenantScorePage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto w-full max-w-5xl">

          <section className="mb-6 rounded-lg border bg-white p-6 shadow-sm">
            <h1 className="text-3xl font-semibold text-gray-900">
              Tenant Score
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              View your RentPro score and readiness summary.
            </p>
          </section>

          <section className="rounded-lg border bg-white p-6 shadow-sm">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-lg border p-6 text-center">
                <p className="text-sm text-gray-500">RentPro Score</p>
                <p className="mt-3 text-4xl font-bold text-gray-900">72</p>
              </div>

              <div className="rounded-lg border p-6 text-center">
                <p className="text-sm text-gray-500">Profile Status</p>
                <p className="mt-3 text-lg font-semibold text-green-600">
                  In Progress
                </p>
              </div>

              <div className="rounded-lg border p-6 text-center">
                <p className="text-sm text-gray-500">Verification Status</p>
                <p className="mt-3 text-lg font-semibold text-gray-600">
                  Partial
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-lg border p-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Readiness Summary
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Complete your rental history, upload documents, and finish
                pending verifications to improve your RentPro score.
              </p>
            </div>
          </section>

        </div>
      </main>
    </ProtectedRoute>
  );
}