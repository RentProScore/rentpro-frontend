import React from "react";

export default function AppSidebar() {
  return (
    <aside className="w-64 bg-white border-r min-h-screen p-4">
      <nav className="space-y-2">

        <a
          href="/dashboard"
          className="block px-3 py-2 rounded hover:bg-gray-100"
        >
          Dashboard
        </a>

        <a
          href="/tenant"
          className="block px-3 py-2 rounded hover:bg-gray-100"
        >
          Tenant
        </a>

        <a
          href="/landlord"
          className="block px-3 py-2 rounded hover:bg-gray-100"
        >
          Landlord
        </a>

        <a
          href="/admin"
          className="block px-3 py-2 rounded hover:bg-gray-100"
        >
          Admin
        </a>

      </nav>
    </aside>
  );
}