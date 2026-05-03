"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/context/admin-auth-context";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAdminAuth();
  const router = useRouter();
  const id = 't4cHy0n'

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace(`/admin/${id}/login`);
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) return null;

  return <>{children}</>;
}