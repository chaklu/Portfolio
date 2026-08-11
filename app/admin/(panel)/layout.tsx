"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/admin/context/AuthContext";
import { AdminLayout } from "@/admin/AdminLayout";

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { admin, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !admin) {
      router.replace("/admin/login");
    }
  }, [loading, admin, router]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Verifying session...
      </div>
    );
  }

  if (!admin) {
    return null;
  }

  return <AdminLayout>{children}</AdminLayout>;
}
