"use client";

import { useEffect } from "react";
import { AuthProvider } from "@/admin/context/AuthContext";
import { initTheme } from "@/utils/theme";

export default function AuthProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    initTheme();
  }, []);

  return <AuthProvider>{children}</AuthProvider>;
}
