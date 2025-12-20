"use client";

import { useAuthModal } from "@/contexts/AuthModalContext";
import RoleSelectionModal from "./RoleSelectionModal";
import LoginModal from "./LoginModal";
import RegisterModal from "./RegisterModal";
import "@/styles/auth.scss";

export default function AuthModals() {
  const {
    isRoleSelectionOpen,
    isLoginOpen,
    isRegisterOpen,
    selectedRole,
    closeModal,
    switchToLogin,
    switchToRegister,
    selectRole,
  } = useAuthModal();

  return (
    <>
      <RoleSelectionModal
        isOpen={isRoleSelectionOpen}
        onClose={closeModal}
        onSelectRole={selectRole}
      />
      <LoginModal
        isOpen={isLoginOpen}
        onClose={closeModal}
        onSwitchToRegister={switchToRegister}
        selectedRole={selectedRole}
      />
      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={closeModal}
        onSwitchToLogin={switchToLogin}
      />
    </>
  );
}
