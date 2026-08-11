"use client";

import { Suspense } from "react";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { LoadingProvider } from "@/context/LoadingProvider";
import MainContainer from "@/components/MainContainer";

export default function PortfolioApp() {
  return (
    <PortfolioProvider>
      <LoadingProvider>
        <Suspense fallback={null}>
          <MainContainer />
        </Suspense>
      </LoadingProvider>
    </PortfolioProvider>
  );
}
