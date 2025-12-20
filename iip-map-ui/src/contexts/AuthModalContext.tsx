"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { UserRole } from "@/types/role.types";

type ModalType = "roleSelection" | "login" | "register" | null;

interface AuthModalContextType {
  activeModal: ModalType;
  selectedRole: UserRole | null;
  isRoleSelectionOpen: boolean;
  isLoginOpen: boolean;
  isRegisterOpen: boolean;
  openRoleSelection: () => void;
  openLogin: () => void;
  openRegister: () => void;
  closeModal: () => void;
  switchToLogin: () => void;
  switchToRegister: () => void;
  selectRole: (role: UserRole) => void;
}

const AuthModalContext = createContext<AuthModalContextType | undefined>(undefined);

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const searchParams = useSearchParams();
  const router = useRouter();

  // Handle URL query params for auth modals
  useEffect(() => {
    const authParam = searchParams.get("auth");
    
    if (authParam === "login" || authParam === "register") {
      // Always open role selection first - proper flow
      setSelectedRole(null);
      setActiveModal("roleSelection");
      
      // Clean up URL
      const newUrl = window.location.pathname;
      router.replace(newUrl, { scroll: false });
    }
  }, [searchParams, router]);

  const openRoleSelection = () => {
    setSelectedRole(null);
    setActiveModal("roleSelection");
  };

  const openLogin = () => setActiveModal("login");
  const openRegister = () => setActiveModal("register");
  const closeModal = () => {
    setActiveModal(null);
    setSelectedRole(null);
  };
  const switchToLogin = () => setActiveModal("login");
  const switchToRegister = () => setActiveModal("register");

  const selectRole = (role: UserRole) => {
    setSelectedRole(role);
    setActiveModal("login"); // Always go to login after selecting role
  };

  return (
    <AuthModalContext.Provider
      value={{
        activeModal,
        selectedRole,
        isRoleSelectionOpen: activeModal === "roleSelection",
        isLoginOpen: activeModal === "login",
        isRegisterOpen: activeModal === "register",
        openRoleSelection,
        openLogin,
        openRegister,
        closeModal,
        switchToLogin,
        switchToRegister,
        selectRole,
      }}
    >
      {children}
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const context = useContext(AuthModalContext);
  if (context === undefined) {
    throw new Error("useAuthModal must be used within AuthModalProvider");
  }
  return context;
}
