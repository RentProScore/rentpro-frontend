"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

type Evidence = {
  name: string;
  source: string;
  status: string;
};

const mockData: Evidence[] = [];

export default function FraudReviewPage() {
  const [uploadedEvidence, setUploadedEvidence] = useState<Evidence[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    setIsLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    setTimeout(() => {
      try {
        setUploadedEvidence(mockData);
        setSuccessMessage("Uploaded evidence loaded successfully.");
      } catch {
        setUploadedEvidence([]);
        setErrorMessage("We could not load uploaded evidence right now.");
      } finally {
        setIsLoading(false);
      }
    }, 800);
  }, []);

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <section className="rounded-lg border bg-white p-6 shadow-sm">
            <h1 className="text-3xl font-semibold text-gray-900">
              Fraud Review
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Review uploaded evidence and flagged files from tenant and case activity.
            </p>
          </section>

          <section className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              Uploaded Evidence
            </h2>

            {!isLoading && successMessage && !errorMessage ? (
              <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4">
                <p className="text-sm font-medium text-green-700">
                  Success
                </p>
                <p className="mt-1 text-xs text-green-600">{successMessage}</p>
              </div>
            ) : null}

            {isLoading ? (
              <div className="mt-4 space-y-3">
                <div className="h-12 animate-pulse rounded-md bg-gray-100" />
                <div className="h-12 animate-pulse rounded-md bg-gray-100" />
                <div className="h-12 animate-pulse rounded-md bg-gray-100" />
              </div>
            ) : errorMessage ? (
              <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4">
                <p className="text-sm font-medium text-red-700">
                  Unable to load uploaded evidence
                </p>
                <p className="mt-1 text-xs text-red-600">{errorMessage}</p>
              </div>
            ) : uploadedEvidence.length === 0 ? (
              <div className="mt-6 flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
                <p className="text-sm font-medium text-gray-700">
                  No uploaded evidence available
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Flagged files and case evidence will appear here for review.
                </p>
              </div>
            ) : (
              <div className="mt-4 overflow-hidden rounded-lg border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        File
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Source
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {uploadedEvidence.map((item) => (
                      <tr key={`${item.name}-${item.status}`}>
                        <td className="px-4 py-3 text-sm text-gray-700">
                          {item.name}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-700">
                          {item.source}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-700">
                          {item.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </ProtectedRoute>
  );
}