"use client";

import { useEffect } from "react";
import { useAuthModal } from "@/contexts/AuthModalContext";

export default function AdminLoginPage() {
  const { selectRole, isLoginOpen } = useAuthModal();

  useEffect(() => {
    // Auto-select admin role and open login modal
    selectRole("admin");
  }, [selectRole]);

  // Redirect to home if modal is closed
  useEffect(() => {
    if (!isLoginOpen) {
      // Optional: redirect to home or stay on page
      // window.location.href = "/";
    }
  }, [isLoginOpen]);

  return (
    <div style={{ 
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center",
      background: "#f5f5f5"
    }}>
      {/* Login modal will be rendered by AuthModals component */}
    </div>
  );
}
