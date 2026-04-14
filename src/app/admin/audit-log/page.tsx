"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:3000";

const AUDIT_LOG_URL = `${API_BASE_URL}/admin/audit-log`;

type AuditEntry = {
  id?: number;
  actor?: string;
  action?: string;
  target?: string;
  time?: string;
};

const fallbackAuditEntries: AuditEntry[] = [
  {
    id: 1,
    actor: "Admin User",
    action: "Reviewed tenant verification",
    target: "Tenant #1",
    time: "2026-04-13 15:40",
  },
  {
    id: 2,
    actor: "System",
    action: "Flagged suspicious login attempt",
    target: "Landlord #3",
    time: "2026-04-13 15:12",
  },
  {
    id: 3,
    actor: "Admin User",
    action: "Approved document review",
    target: "Tenant #2",
    time: "2026-04-13 14:26",
  },
  {
    id: 4,
    actor: "System",
    action: "Queued fraud review case",
    target: "Case #104",
    time: "2026-04-13 13:58",
  },
];

async function safeJson<T>(response: Response): Promise<T | null> {
  const text = await response.text();

  if (!text || !text.trim()) {
    return null;
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

export default function AuditLogPage() {
  const [entries, setEntries] = useState<AuditEntry[]>(fallbackAuditEntries);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadAuditLog = async () => {
      try {
        setLoading(true);
        setMessage("");

        const token =
          typeof window !== "undefined"
            ? localStorage.getItem("token")
            : null;

        const response = await fetch(AUDIT_LOG_URL, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          cache: "no-store",
        });

        if (!response.ok) {
          setEntries(fallbackAuditEntries);
          setMessage(
            `Backend audit log unavailable (${response.status}). Showing mock audit results.`
          );
          return;
        }

        const data = await safeJson<AuditEntry[] | { entries?: AuditEntry[] }>(
          response
        );

        if (Array.isArray(data)) {
          setEntries(data);
          setMessage("Showing live audit results from backend.");
          return;
        }

        if (data?.entries && Array.isArray(data.entries)) {
          setEntries(data.entries);
          setMessage("Showing live audit results from backend.");
          return;
        }

        setEntries(fallbackAuditEntries);
        setMessage("Audit log response was empty. Showing mock audit results.");
      } catch (err) {
        console.error(err);
        setEntries(fallbackAuditEntries);
        setMessage("Failed to load backend audit log. Showing mock audit results.");
      } finally {
        setLoading(false);
      }
    };

    loadAuditLog();
  }, []);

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
                Audit Log
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Review recent system actions, access history, and admin activity.
              </p>
            </div>

            {loading ? (
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
                Loading audit log...
              </div>
            ) : (
              <>
                {message ? (
                  <div className="mb-6 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
                    {message}
                  </div>
                ) : null}

                <div className="space-y-3">
                  {entries.map((entry, index) => (
                    <div
                      key={entry.id ?? `${entry.actor}-${entry.action}-${index}`}
                      className="rounded-lg border border-gray-200 px-4 py-4"
                    >
                      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                        <div className="space-y-1">
                          <div className="text-sm font-semibold text-gray-900">
                            {entry.action || "Unknown action"}
                          </div>
                          <div className="text-sm text-gray-700">
                            Actor: {entry.actor || "-"}
                          </div>
                          <div className="text-sm text-gray-700">
                            Target: {entry.target || "-"}
                          </div>
                        </div>

                        <div className="text-xs text-gray-500">
                          {entry.time || "-"}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}