"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:3000";

const USER_ID = 1;

type TenantViewData = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  identityVerified?: boolean;
  incomeVerified?: boolean;
  insuranceVerified?: boolean;
};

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

export default function TenantViewPage() {
  const [data, setData] = useState<TenantViewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTenant = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `${API_BASE_URL}/tenant/${USER_ID}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load tenant");
        }

        const result = await safeJson<TenantViewData>(response);
        setData(result);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadTenant();
  }, []);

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
                Tenant View
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                View tenant profile data based on your access permissions.
              </p>
            </div>

            {loading ? (
              <div className="text-sm text-gray-600">
                Loading tenant data...
              </div>
            ) : data ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-gray-500">
                      First Name
                    </span>
                    <div className="text-sm text-gray-900">
                      {data.firstName || "-"}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs text-gray-500">
                      Last Name
                    </span>
                    <div className="text-sm text-gray-900">
                      {data.lastName || "-"}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs text-gray-500">
                      Email
                    </span>
                    <div className="text-sm text-gray-900">
                      {data.email || "-"}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs text-gray-500">
                      Phone
                    </span>
                    <div className="text-sm text-gray-900">
                      {data.phone || "-"}
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-700">
                      Identity Verified
                    </span>
                    <span className="text-sm font-medium">
                      {data.identityVerified ? "Yes" : "No"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-sm text-gray-700">
                      Income Verified
                    </span>
                    <span className="text-sm font-medium">
                      {data.incomeVerified ? "Yes" : "No"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-sm text-gray-700">
                      Insurance Verified
                    </span>
                    <span className="text-sm font-medium">
                      {data.insuranceVerified ? "Yes" : "No"}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-sm text-gray-600">
                No tenant data available.
              </div>
            )}
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}