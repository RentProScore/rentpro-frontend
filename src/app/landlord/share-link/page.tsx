"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

export default function ShareLinkPage() {
  const [link, setLink] = useState("");
  const [message, setMessage] = useState("");

  const handleOpenLink = () => {
    if (!link.trim()) {
      setMessage("Please enter a valid share link.");
      return;
    }

    setMessage("Share link opened (simulated).");
  };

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
                Share Link Access
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Enter a tenant-provided share link to view their verified
                profile data.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="shareLink"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Tenant Share Link
                </label>
                <input
                  id="shareLink"
                  type="text"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  placeholder="Paste tenant share link here..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                />
              </div>

              {message ? (
                <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
                  {message}
                </div>
              ) : null}

              <div className="flex justify-end">
                <button
                  onClick={handleOpenLink}
                  className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
                >
                  Open Share Link
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}