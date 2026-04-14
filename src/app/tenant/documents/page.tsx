"use client";

import { useEffect, useMemo, useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import FileUpload from "@/components/uploads/FileUpload";
import { apiRequest } from "@/lib/api";

type UploadedDoc = {
  name: string;
};

const QA_MODE =
  process.env.NEXT_PUBLIC_QA_MODE === "true" ||
  process.env.NODE_ENV !== "production";

type QaScenario = "live" | "loading" | "empty" | "error" | "success";

export default function TenantDocumentsPage() {
  const [files, setFiles] = useState<UploadedDoc[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const qaScenario = useMemo<QaScenario>(() => {
    if (typeof window === "undefined") {
      return "live";
    }

    const value = new URLSearchParams(window.location.search).get("qa");

    if (
      value === "loading" ||
      value === "empty" ||
      value === "error" ||
      value === "success" ||
      value === "live"
    ) {
      return value;
    }

    return "live";
  }, []);

  useEffect(() => {
    if (QA_MODE && qaScenario === "loading") {
      setFiles([]);
      setErrorMessage("");
      setSuccessMessage("");
      setIsLoading(true);
      return;
    }

    if (QA_MODE && qaScenario === "empty") {
      setFiles([]);
      setErrorMessage("");
      setSuccessMessage("");
      setIsLoading(false);
      return;
    }

    if (QA_MODE && qaScenario === "error") {
      setFiles([]);
      setErrorMessage("We could not load your documents right now.");
      setSuccessMessage("");
      setIsLoading(false);
      return;
    }

    if (QA_MODE && qaScenario === "success") {
      setFiles([
        { name: "income-verification.pdf" },
        { name: "photo-id-front.jpg" },
        { name: "rental-history.docx" },
      ]);
      setErrorMessage("");
      setSuccessMessage("Documents loaded successfully.");
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    async function loadDocuments() {
      setIsLoading(true);
      setErrorMessage("");
      setSuccessMessage("");

      try {
        const data = await apiRequest("/documents/1");

        if (!isMounted) return;

        if (Array.isArray(data) && data.length > 0) {
          setFiles(data);
          setSuccessMessage("Documents loaded successfully.");
        } else {
          setFiles([]);
          setSuccessMessage("");
        }
      } catch {
        if (!isMounted) return;

        setFiles([]);
        setErrorMessage("We could not load your documents right now.");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadDocuments();

    return () => {
      isMounted = false;
    };
  }, [qaScenario]);

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
          <section className="rounded-lg border bg-white p-6 shadow-sm">
            <h1 className="text-3xl font-semibold text-gray-900">
              Tenant Documents
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Upload and manage your documents.
            </p>

            {QA_MODE ? (
              <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
                <p className="text-sm font-medium text-blue-700">QA Mode</p>
                <p className="mt-1 text-xs text-blue-600">
                  Use <span className="font-semibold">?qa=loading</span>,{" "}
                  <span className="font-semibold">?qa=empty</span>,{" "}
                  <span className="font-semibold">?qa=error</span>,{" "}
                  <span className="font-semibold">?qa=success</span>, or{" "}
                  <span className="font-semibold">?qa=live</span> on this page
                  URL to test document states.
                </p>
              </div>
            ) : null}
          </section>

          <FileUpload
            label="Upload New Document"
            helpText="Upload files for verification and landlord review."
            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
            multiple
          />

          <section className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              Uploaded Documents
            </h2>

            {!isLoading && successMessage && files.length > 0 ? (
              <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4">
                <p className="text-sm font-medium text-green-700">Success</p>
                <p className="mt-1 text-xs text-green-600">{successMessage}</p>
              </div>
            ) : null}

            {isLoading ? (
              <div className="mt-4 space-y-3">
                <div className="h-12 animate-pulse rounded-md border border-gray-200 bg-gray-100" />
                <div className="h-12 animate-pulse rounded-md border border-gray-200 bg-gray-100" />
                <div className="h-12 animate-pulse rounded-md border border-gray-200 bg-gray-100" />
              </div>
            ) : errorMessage ? (
              <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4">
                <p className="text-sm font-medium text-red-700">
                  Unable to load documents
                </p>
                <p className="mt-1 text-xs text-red-600">{errorMessage}</p>
              </div>
            ) : files.length === 0 ? (
              <div className="mt-6 flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
                <p className="text-sm font-medium text-gray-700">
                  No documents uploaded yet
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Upload your first document to begin verification.
                </p>
              </div>
            ) : (
              <ul className="mt-4 space-y-2">
                {files.map((file) => (
                  <li
                    key={file.name}
                    className="rounded-md border border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-700"
                  >
                    {file.name}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
    </ProtectedRoute>
  );
}