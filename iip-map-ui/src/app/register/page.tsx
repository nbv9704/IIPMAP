"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LoadingSpinner from "@/components/common/LoadingSpinner";

/**
 * Register page - Redirects to homepage with role selection modal
 * This ensures users go through the proper "Bạn là" role selection flow
 */
export default function RegisterPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to homepage - the AuthModalContext will handle opening role selection
    router.replace("/?auth=register");
  }, [router]);

  return (
    <div className="redirect-loading">
      <LoadingSpinner text="Đang chuyển hướng..." size="medium" />
    </div>
  );
}
