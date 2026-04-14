"use client";

import { FormEvent, useState } from "react";
import { apiRequest } from "@/lib/api";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    try {
      await apiRequest("/auth/signup", {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      setMessage("Signup successful.");
    } catch {
      setMessage("Signup failed.");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="mb-6 text-2xl font-semibold text-gray-900">Signup</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create password"
              required
            />
          </div>

          {message && (
            <p className="text-sm text-gray-700">{message}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-md bg-black px-4 py-2 text-white hover:opacity-90"
          >
            Sign Up
          </button>
        </form>
      </div>
    </main>
  );
}