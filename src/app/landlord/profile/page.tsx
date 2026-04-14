"use client";

import { FormEvent, useEffect, useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:3000";

const USER_ID = 1;
const LANDLORD_PROFILE_URL = `${API_BASE_URL}/landlord-profile/${USER_ID}`;

type LandlordProfileResponse = {
  id?: number;
  userId?: number;
  companyName?: string;
  contactFirstName?: string;
  contactLastName?: string;
  email?: string;
  phone?: string;
  businessType?: string;
  propertiesOwned?: string | number;
  city?: string;
  state?: string;
};

type LandlordProfileForm = {
  companyName: string;
  contactFirstName: string;
  contactLastName: string;
  email: string;
  phone: string;
  businessType: string;
  propertiesOwned: string;
  city: string;
  state: string;
};

const initialForm: LandlordProfileForm = {
  companyName: "",
  contactFirstName: "",
  contactLastName: "",
  email: "",
  phone: "",
  businessType: "",
  propertiesOwned: "",
  city: "",
  state: "",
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

export default function LandlordProfilePage() {
  const [form, setForm] = useState<LandlordProfileForm>(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        setMessage("");
        setError("");

        const token =
          typeof window !== "undefined"
            ? localStorage.getItem("token")
            : null;

        const response = await fetch(LANDLORD_PROFILE_URL, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          cache: "no-store",
        });

        if (response.status === 404) {
          setError("Landlord profile backend endpoint not found yet.");
          setForm(initialForm);
          return;
        }

        if (!response.ok) {
          throw new Error(
            `Failed to load landlord profile (${response.status})`
          );
        }

        const data = await safeJson<LandlordProfileResponse>(response);

        if (!data) {
          setForm(initialForm);
          return;
        }

        setForm({
          companyName: data.companyName ?? "",
          contactFirstName: data.contactFirstName ?? "",
          contactLastName: data.contactLastName ?? "",
          email: data.email ?? "",
          phone: data.phone ?? "",
          businessType: data.businessType ?? "",
          propertiesOwned:
            data.propertiesOwned !== undefined &&
            data.propertiesOwned !== null
              ? String(data.propertiesOwned)
              : "",
          city: data.city ?? "",
          state: data.state ?? "",
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load landlord profile.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (field: keyof LandlordProfileForm, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setSaving(true);
      setMessage("");
      setError("");

      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const response = await fetch(LANDLORD_PROFILE_URL, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(form),
      });

      if (response.status === 404) {
        setError("Landlord profile backend endpoint not found yet.");
        return;
      }

      if (!response.ok) {
        const errorData = await safeJson<{ message?: string }>(response);
        throw new Error(
          errorData?.message ||
            `Failed to save landlord profile (${response.status})`
        );
      }

      await safeJson<LandlordProfileResponse>(response);
      setMessage("Landlord profile saved to backend.");
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : "Failed to save landlord profile."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto w-full max-w-4xl">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
                RentPro Landlord Portal
              </p>
              <h1 className="mt-1 text-3xl font-semibold text-gray-900">
                Landlord Profile
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Enter the landlord account details that will be used for
                verification, tenant access, and future backend connection.
              </p>
            </div>

            {loading ? (
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
                Loading landlord profile...
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="companyName"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Company Name
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      value={form.companyName}
                      onChange={(e) =>
                        handleChange("companyName", e.target.value)
                      }
                      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="businessType"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Business Type
                    </label>
                    <input
                      id="businessType"
                      type="text"
                      value={form.businessType}
                      onChange={(e) =>
                        handleChange("businessType", e.target.value)
                      }
                      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                      placeholder="Independent landlord, LLC, property manager"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contactFirstName"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Contact First Name
                    </label>
                    <input
                      id="contactFirstName"
                      type="text"
                      value={form.contactFirstName}
                      onChange={(e) =>
                        handleChange("contactFirstName", e.target.value)
                      }
                      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contactLastName"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Contact Last Name
                    </label>
                    <input
                      id="contactLastName"
                      type="text"
                      value={form.contactLastName}
                      onChange={(e) =>
                        handleChange("contactLastName", e.target.value)
                      }
                      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="text"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="propertiesOwned"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Number of Properties
                    </label>
                    <input
                      id="propertiesOwned"
                      type="text"
                      value={form.propertiesOwned}
                      onChange={(e) =>
                        handleChange("propertiesOwned", e.target.value)
                      }
                      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="city"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      City
                    </label>
                    <input
                      id="city"
                      type="text"
                      value={form.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                    />
                  </div>
                </div>

                <div className="max-w-sm">
                  <label
                    htmlFor="state"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    State
                  </label>
                  <input
                    id="state"
                    type="text"
                    value={form.state}
                    onChange={(e) => handleChange("state", e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                  />
                </div>

                {message ? (
                  <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    {message}
                  </div>
                ) : null}

                {error ? (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                ) : null}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Save Landlord Profile"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}