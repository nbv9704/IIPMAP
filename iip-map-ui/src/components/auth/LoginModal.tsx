"use client";

import { useState } from "react";
import Image from "next/image";
import { UserRole, canRoleRegister, ROLE_CONFIGS } from "@/types/role.types";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
  selectedRole: UserRole | null;
}

const LoginModal = ({
  isOpen,
  onClose,
  onSwitchToRegister,
  selectedRole,
}: LoginModalProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  if (!isOpen) return null;

  // Check if selected role can register
  const showRegisterOption = selectedRole ? canRoleRegister(selectedRole) : true;
  const roleLabel = selectedRole ? ROLE_CONFIGS[selectedRole].label : "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login:", { email, password, rememberMe });
  };

  const handleGoogleLogin = () => {
    // Handle Google login
    console.log("Google login");
  };

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button className="auth-modal-close" onClick={onClose}>
          ×
        </button>

        <h2 className="auth-modal-title">
          Đăng nhập{roleLabel && ` - ${roleLabel}`}
        </h2>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-form-group">
            <label className="auth-form-label">Email</label>
            <input
              type="email"
              className="auth-form-input"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-form-group">
            <label className="auth-form-label">Mật khẩu</label>
            <input
              type="password"
              className="auth-form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="auth-remember">
            <label className="auth-switch">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span className="auth-switch-slider"></span>
            </label>
            <span className="auth-remember-text">Ghi nhớ đăng nhập</span>
          </div>

          <button type="submit" className="auth-btn auth-btn-primary">
            Đăng nhập
          </button>

          <div className="auth-divider">
            <span>Hoặc</span>
          </div>

          <button
            type="button"
            className="auth-btn auth-btn-google"
            onClick={handleGoogleLogin}
          >
            <Image
              src="/assets/images/google-icon.png"
              alt="Google"
              width={20}
              height={20}
            />
            Đăng nhập với Google
          </button>

          {showRegisterOption && (
            <div className="auth-footer">
              <span>Bạn chưa có tài khoản?</span>
              <button
                type="button"
                className="auth-link"
                onClick={onSwitchToRegister}
              >
                Đăng ký
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
