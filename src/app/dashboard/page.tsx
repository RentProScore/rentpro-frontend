"use client";

import { useRouter } from "next/navigation";
import { clearTokens } from "@/lib/auth";

export default function DashboardPage() {
  const router = useRouter();

  function handleLogout() {
    clearTokens();
    router.push("/login");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-3xl rounded-lg border bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">
            Dashboard
          </h1>

          <button
            onClick={handleLogout}
            className="rounded-md bg-black px-4 py-2 text-white hover:opacity-90"
          >
            Log Out
          </button>
        </div>

        <p className="text-gray-700">
          Login successful. You are inside the dashboard.
        </p>
      </div>
    </main>
  );
}