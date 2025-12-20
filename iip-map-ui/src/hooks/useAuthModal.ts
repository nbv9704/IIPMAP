import { useState } from "react";

type ModalType = "login" | "register" | null;

export const useAuthModal = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const openLogin = () => setActiveModal("login");
  const openRegister = () => setActiveModal("register");
  const closeModal = () => setActiveModal(null);

  const switchToLogin = () => setActiveModal("login");
  const switchToRegister = () => setActiveModal("register");

  return {
    activeModal,
    isLoginOpen: activeModal === "login",
    isRegisterOpen: activeModal === "register",
    openLogin,
    openRegister,
    closeModal,
    switchToLogin,
    switchToRegister,
  };
};
