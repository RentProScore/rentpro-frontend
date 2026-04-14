"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getAccessToken, getUserRole } from "@/lib/auth";

type Props = {
  children: React.ReactNode;
  allowedRoles?: string[];
};

export default function ProtectedRoute({
  children,
  allowedRoles = [],
}: Props) {
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  const rolesKey = useMemo(() => allowedRoles.join("|"), [allowedRoles]);

  useEffect(() => {
    const token = getAccessToken();
    const role = getUserRole();

    if (!token) {
      setIsAuthorized(false);
      setIsCheckingAuth(false);
      router.push("/login");
      return;
    }

    if (allowedRoles.length > 0 && (!role || !allowedRoles.includes(role))) {
      setIsAuthorized(false);
      setIsCheckingAuth(false);
      router.push("/login");
      return;
    }

    setIsAuthorized(true);
    setIsCheckingAuth(false);
  }, [router, rolesKey, allowedRoles]);

  if (isCheckingAuth) {
    return (
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <div className="h-8 w-48 animate-pulse rounded bg-gray-100" />
            <div className="mt-3 h-4 w-72 animate-pulse rounded bg-gray-100" />
          </div>

          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <div className="space-y-3">
              <div className="h-12 animate-pulse rounded bg-gray-100" />
              <div className="h-12 animate-pulse rounded bg-gray-100" />
              <div className="h-12 animate-pulse rounded bg-gray-100" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!isAuthorized) {
    return null;
  }

  return <>{children}</>;
}