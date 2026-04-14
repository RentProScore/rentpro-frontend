"use client";

import { FormEvent, useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

type IdVerificationForm = {
  legalFirstName: string;
  legalLastName: string;
  dateOfBirth: string;
  idType: string;
  idNumber: string;
  issuingState: string;
};

const initialForm: IdVerificationForm = {
  legalFirstName: "",
  legalLastName: "",
  dateOfBirth: "",
  idType: "",
  idNumber: "",
  issuingState: "",
};

export default function LandlordIdVerificationPage() {
  const [form, setForm] = useState<IdVerificationForm>(initialForm);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (field: keyof IdVerificationForm, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    await new Promise((resolve) => setTimeout(resolve, 400));

    setMessage("Landlord ID verification saved locally.");
    setSaving(false);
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
                Landlord ID Verification
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Enter the identity details required before a landlord can access
                protected tenant data.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="legalFirstName"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Legal First Name
                  </label>
                  <input
                    id="legalFirstName"
                    type="text"
                    value={form.legalFirstName}
                    onChange={(e) =>
                      handleChange("legalFirstName", e.target.value)
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="legalLastName"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Legal Last Name
                  </label>
                  <input
                    id="legalLastName"
                    type="text"
                    value={form.legalLastName}
                    onChange={(e) =>
                      handleChange("legalLastName", e.target.value)
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dateOfBirth"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Date of Birth
                  </label>
                  <input
                    id="dateOfBirth"
                    type="date"
                    value={form.dateOfBirth}
                    onChange={(e) =>
                      handleChange("dateOfBirth", e.target.value)
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="idType"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    ID Type
                  </label>
                  <select
                    id="idType"
                    value={form.idType}
                    onChange={(e) => handleChange("idType", e.target.value)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                  >
                    <option value="">Select ID type</option>
                    <option value="drivers-license">Driver&apos;s License</option>
                    <option value="state-id">State ID</option>
                    <option value="passport">Passport</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="idNumber"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    ID Number
                  </label>
                  <input
                    id="idNumber"
                    type="text"
                    value={form.idNumber}
                    onChange={(e) => handleChange("idNumber", e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="issuingState"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Issuing State
                  </label>
                  <input
                    id="issuingState"
                    type="text"
                    value={form.issuingState}
                    onChange={(e) =>
                      handleChange("issuingState", e.target.value)
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-gray-500"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
                Landlord identity must be verified before full tenant data can
                be unlocked.
              </div>

              {message ? (
                <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                  {message}
                </div>
              ) : null}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save ID Verification"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}