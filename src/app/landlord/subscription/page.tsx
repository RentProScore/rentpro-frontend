"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

export default function SubscriptionPage() {
  const [plan, setPlan] = useState<"none" | "monthly" | "one-time">("none");
  const [message, setMessage] = useState("");

  const handleSelect = (selected: "monthly" | "one-time") => {
    setPlan(selected);
    setMessage(
      selected === "monthly"
        ? "Monthly subscription activated (simulated)."
        : "One-time access purchased (simulated)."
    );
  };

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
                Subscription
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Choose how you want to access tenant data within RentPro.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div
                className={`rounded-xl border p-5 ${
                  plan === "monthly"
                    ? "border-gray-900"
                    : "border-gray-200"
                }`}
              >
                <h2 className="text-lg font-semibold text-gray-900">
                  Monthly Plan
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Full access to the RentPro tenant database with active
                  subscription.
                </p>

                <button
                  onClick={() => handleSelect("monthly")}
                  className="mt-4 inline-flex rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
                >
                  Select Monthly
                </button>
              </div>

              <div
                className={`rounded-xl border p-5 ${
                  plan === "one-time"
                    ? "border-gray-900"
                    : "border-gray-200"
                }`}
              >
                <h2 className="text-lg font-semibold text-gray-900">
                  One-Time Access
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Pay once to view a specific tenant via a share link.
                </p>

                <button
                  onClick={() => handleSelect("one-time")}
                  className="mt-4 inline-flex rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
                >
                  Select One-Time
                </button>
              </div>
            </div>

            {message ? (
              <div className="mt-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                {message}
              </div>
            ) : null}
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}