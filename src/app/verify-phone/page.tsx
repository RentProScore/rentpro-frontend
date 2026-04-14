"use client";

import { FormEvent, useState } from "react";
import { apiRequest } from "@/lib/api";

export default function VerifyPhonePage() {
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  async function requestCode(event: FormEvent) {
    event.preventDefault();
    setMessage("");

    try {
      await apiRequest("/auth/request-phone-code", {
        method: "POST",
        body: JSON.stringify({ phone }),
      });

      setMessage("Verification code sent.");
    } catch {
      setMessage("Failed to send code.");
    }
  }

  async function verifyCode(event: FormEvent) {
    event.preventDefault();
    setMessage("");

    try {
      await apiRequest("/auth/verify-phone", {
        method: "POST",
        body: JSON.stringify({ phone, code }),
      });

      setMessage("Phone verified successfully.");
    } catch {
      setMessage("Verification failed.");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md rounded-lg border bg-white p-6 shadow-sm space-y-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          Phone Verification
        </h1>

        <form onSubmit={requestCode} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 555 555 5555"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-black px-4 py-2 text-white hover:opacity-90"
          >
            Send Code
          </button>
        </form>

        <form onSubmit={verifyCode} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Verification Code
            </label>
            <input
              type="text"
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter code"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-black px-4 py-2 text-white hover:opacity-90"
          >
            Verify Phone
          </button>
        </form>

        {message && (
          <p className="text-sm text-gray-700">{message}</p>
        )}
      </div>
    </main>
  );
}