"use client";

import Link from "next/link";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

type DashboardCard = {
  title: string;
  description: string;
  href: string;
  buttonLabel: string;
};

const cards: DashboardCard[] = [
  {
    title: "Tenant Profile",
    description:
      "View and manage your personal profile information for your rental application.",
    href: "/tenant/profile",
    buttonLabel: "Open Profile",
  },
  {
    title: "Onboarding Progress",
    description:
      "Track what steps are complete and what still needs attention before you are rental-ready.",
    href: "/tenant/progress",
    buttonLabel: "View Progress",
  },
  {
    title: "Rental History",
    description:
      "Manage previous addresses, landlord details, and rental verification requests.",
    href: "/tenant/rental-history",
    buttonLabel: "Open Rental History",
  },
  {
    title: "Documents",
    description:
      "Upload and manage important files such as identification, proof of income, and supporting documents.",
    href: "/tenant/documents",
    buttonLabel: "Manage Documents",
  },
  {
    title: "Verification Results",
    description:
      "Review identity, income, and background verification results connected to your account.",
    href: "/tenant/verifications",
    buttonLabel: "View Results",
  },
  {
    title: "Insurance",
    description:
      "Check renters insurance status and manage insurance-related details.",
    href: "/tenant/insurance",
    buttonLabel: "Open Insurance",
  },
  {
    title: "Tenant Score",
    description:
      "See your RentPro score summary and profile readiness at a glance.",
    href: "/tenant/score",
    buttonLabel: "View Score",
  },
];

export default function TenantDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["tenant"]}>
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto w-full max-w-7xl">
          <section className="mb-6 rounded-lg border bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-3xl font-semibold text-gray-900">
                  Tenant Dashboard
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-gray-600">
                  Welcome to RentPro. Use this dashboard to manage your profile,
                  documents, verifications, insurance, and rental readiness.
                </p>
              </div>

              <div className="rounded-md border bg-gray-50 px-4 py-3 text-sm text-gray-700">
                Status:{" "}
                <span className="font-medium text-gray-900">
                  Authenticated
                </span>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {cards.map((card) => (
              <div
                key={card.title}
                className="rounded-lg border bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <h2 className="text-xl font-semibold text-gray-900">
                  {card.title}
                </h2>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {card.description}
                </p>

                <div className="mt-6">
                  <Link
                    href={card.href}
                    className="inline-flex rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                  >
                    {card.buttonLabel}
                  </Link>
                </div>
              </div>
            ))}
          </section>
        </div>
      </main>
    </ProtectedRoute>
  );
}