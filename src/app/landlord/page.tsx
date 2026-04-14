"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

type DocumentItem = {
  name: string;
  status: string;
};

const mockData: DocumentItem[] = [];

export default function LandlordDashboardPage() {
  const [uploadedDocuments, setUploadedDocuments] = useState<DocumentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    setIsLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    setTimeout(() => {
      try {
        setUploadedDocuments(mockData);
        setSuccessMessage("Tenant documents loaded successfully.");
      } catch {
        setUploadedDocuments([]);
        setErrorMessage("We could not load tenant documents right now.");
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
              Landlord Dashboard
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Review uploaded tenant documents and current review status.
            </p>
          </section>

          <section className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              Tenant Uploaded Documents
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
                  Unable to load tenant documents
                </p>
                <p className="mt-1 text-xs text-red-600">{errorMessage}</p>
              </div>
            ) : uploadedDocuments.length === 0 ? (
              <div className="mt-6 flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
                <p className="text-sm font-medium text-gray-700">
                  No uploaded tenant documents available
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Tenant-submitted documents will appear here when available.
                </p>
              </div>
            ) : (
              <div className="mt-4 overflow-hidden rounded-lg border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Document
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {uploadedDocuments.map((document) => (
                      <tr key={document.name}>
                        <td className="px-4 py-3 text-sm text-gray-700">
                          {document.name}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-700">
                          {document.status}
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