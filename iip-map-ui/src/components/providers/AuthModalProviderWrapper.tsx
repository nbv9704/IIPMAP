"use client";

import { Suspense, ReactNode } from "react";
import { AuthModalProvider } from "@/contexts/AuthModalContext";

/**
 * Wrapper for AuthModalProvider with Suspense boundary
 * Required because AuthModalProvider uses useSearchParams()
 */
export default function AuthModalProviderWrapper({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AuthModalProvider>
        {children}
      </AuthModalProvider>
    </Suspense>
  );
}
