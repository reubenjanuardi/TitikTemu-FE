"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";

export function ProtectedRoute({
  children,
  redirectTo = "/login",
}: {
  children: ReactNode;
  redirectTo?: string;
}) {
  const { token, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !token) {
      router.replace(redirectTo);
    }
  }, [loading, token, router, redirectTo]);

  if (loading) return <p className="text-sm text-gray-600">Memuat sesi...</p>;
  if (!token) return null;

  return <>{children}</>;
}
