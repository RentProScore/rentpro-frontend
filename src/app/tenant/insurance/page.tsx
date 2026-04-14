"use client";

import ProtectedRoute from "@/components/shared/ProtectedRoute";

export default function InsurancePage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto w-full max-w-5xl">

          {/* Header */}
          <section className="mb-6 rounded-lg border bg-white p-6 shadow-sm">
            <h1 className="text-3xl font-semibold text-gray-900">
              Insurance
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Manage your renters insurance status and details.
            </p>
          </section>

          {/* Empty State */}
          <section className="rounded-lg border bg-white p-6 shadow-sm">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-sm text-gray-600">
                No insurance information added yet.
              </p>

              <button className="mt-4 rounded-md bg-gray-900 px-5 py-2 text-sm font-medium text-white hover:bg-gray-800">
                Add Insurance
              </button>
            </div>
          </section>

        </div>
      </main>
    </ProtectedRoute>
  );
}