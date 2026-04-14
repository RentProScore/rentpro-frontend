"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

const evidenceItems = [
  "Multiple failed login attempts from different IP addresses",
  "Share-link access requested repeatedly within a short time window",
  "Profile review pattern flagged by fraud detection rules",
  "Manual review recommended before restoring full access",
];

export default function FraudCaseDetailPage() {
  const [message, setMessage] = useState("");

  const handleAction = (action: string) => {
    setMessage(`${action} action recorded (simulated).`);
  };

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
                Fraud Case Detail
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Review case notes, flagged behavior, and recommended admin actions.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-lg border border-gray-200 p-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Case Summary
                </h2>

                <div className="mt-4 space-y-3 text-sm text-gray-700">
                  <div>
                    <span className="font-medium text-gray-900">Case ID:</span>{" "}
                    104
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Status:</span>{" "}
                    Open
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Severity:</span>{" "}
                    High
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Subject:</span>{" "}
                    Landlord Account #3
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Assigned To:</span>{" "}
                    Karina Pierce
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-gray-200 p-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Recommended Action
                </h2>

                <div className="mt-4 rounded-lg border border-yellow-200 bg-yellow-50 px-4 py-3 text-sm text-yellow-900">
                  Hold advanced profile access until manual fraud review is completed.
                </div>

                <div className="mt-4 text-sm text-gray-700">
                  This case requires human review before the account can return
                  to full access status.
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleAction("Approve")}
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                  >
                    Approve
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAction("Escalate")}
                    className="rounded-lg bg-yellow-500 px-4 py-2 text-sm font-medium text-white hover:bg-yellow-600"
                  >
                    Escalate
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAction("Reject")}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                  >
                    Reject
                  </button>
                </div>

                {message ? (
                  <div className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    {message}
                  </div>
                ) : null}
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-gray-200 p-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Evidence and Notes
              </h2>

              <ul className="mt-4 space-y-2 text-sm text-gray-700">
                {evidenceItems.map((item) => (
                  <li key={item} className="rounded-lg bg-gray-50 px-3 py-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}