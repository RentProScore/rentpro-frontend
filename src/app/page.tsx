"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

export default function HomePage() {
  const [status, setStatus] = useState("Checking backend connection...");

  useEffect(() => {
    async function checkBackend() {
      try {
        const data = await apiRequest("/admin");
        setStatus(`Backend connected: ${JSON.stringify(data)}`);
      } catch {
        setStatus("Backend connection failed");
      }
    }

    checkBackend();
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-3xl w-full rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold mb-4">RentPro Frontend</h1>
        <p className="break-words">{status}</p>
      </div>
    </main>
  );
}