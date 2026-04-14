"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import { getAccessToken } from "@/lib/auth";

type ProgressData = {
  profileComplete?: boolean;
  identityVerified?: boolean;
  incomeVerified?: boolean;
  backgroundCheckComplete?: boolean;
  documentsUploaded?: boolean;
  insuranceActive?: boolean;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
const USER_ID = 1;

export default function TenantProgressPage() {
  const [progress, setProgress] = useState<ProgressData>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProgress = async () => {
      try {
        const token = getAccessToken();

        const response = await fetch(
          `${API_BASE_URL}/tenant-progress/${USER_ID}`,
          {
            headers: {
              "Content-Type": "application/json",
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
          }
        );

        const text = await response.text();
        const data = text ? JSON.parse(text) : {};

        setProgress(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProgress();
  }, []);

  const getStatus = (value?: boolean) => {
    return value ? "Complete" : "Pending";
  };

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto w-full max-w-4xl">

          <section className="mb-6 rounded-lg border bg-white p-6 shadow-sm">
            <h1 className="text-3xl font-semibold text-gray-900">
              Onboarding Progress
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Track your progress toward becoming fully verified on RentPro.
            </p>
          </section>

          <section className="rounded-lg border bg-white p-6 shadow-sm">
            {loading ? (
              <p>Loading...</p>
            ) : (
              <div className="space-y-4">

                <div className="flex justify-between border p-4 rounded">
                  <span>Profile Information</span>
                  <span>{getStatus(progress.profileComplete)}</span>
                </div>

                <div className="flex justify-between border p-4 rounded">
                  <span>Identity Verification</span>
                  <span>{getStatus(progress.identityVerified)}</span>
                </div>

                <div className="flex justify-between border p-4 rounded">
                  <span>Income Verification</span>
                  <span>{getStatus(progress.incomeVerified)}</span>
                </div>

                <div className="flex justify-between border p-4 rounded">
                  <span>Documents Upload</span>
                  <span>{getStatus(progress.documentsUploaded)}</span>
                </div>

                <div className="flex justify-between border p-4 rounded">
                  <span>Background Check</span>
                  <span>{getStatus(progress.backgroundCheckComplete)}</span>
                </div>

                <div className="flex justify-between border p-4 rounded">
                  <span>Insurance Verification</span>
                  <span>{getStatus(progress.insuranceActive)}</span>
                </div>

              </div>
            )}
          </section>

        </div>
      </main>
    </ProtectedRoute>
  );
}