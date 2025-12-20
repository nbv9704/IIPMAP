"use client";

import { useState } from "react";
import Image from "next/image";

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
}

const RegisterModal = ({ isOpen, onClose, onSwitchToLogin }: RegisterModalProps) => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle registration logic here
    console.log("Register:", formData);
  };

  const handleGoogleRegister = () => {
    // Handle Google registration
    console.log("Google register");
  };

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal auth-modal-register" onClick={(e) => e.stopPropagation()}>
        <button className="auth-modal-close" onClick={onClose}>
          ×
        </button>

        <h2 className="auth-modal-title">Đăng ký tài khoản</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-form-group">
            <label className="auth-form-label">Họ và tên</label>
            <input
              type="text"
              name="fullName"
              className="auth-form-input"
              placeholder="Nguyễn Văn A"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-form-group">
            <label className="auth-form-label">Số điện thoại</label>
            <input
              type="tel"
              name="phone"
              className="auth-form-input"
              placeholder="0123456789"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-form-group">
            <label className="auth-form-label">Email</label>
            <input
              type="email"
              name="email"
              className="auth-form-input"
              placeholder="example@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-form-group">
            <label className="auth-form-label">Mật khẩu</label>
            <input
              type="password"
              name="password"
              className="auth-form-input"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-form-group">
            <label className="auth-form-label">Nhập lại mật khẩu</label>
            <input
              type="password"
              name="confirmPassword"
              className="auth-form-input"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="auth-btn auth-btn-primary">
            Đăng ký
          </button>

          <div className="auth-divider">
            <span>Hoặc</span>
          </div>

          <button
            type="button"
            className="auth-btn auth-btn-google"
            onClick={handleGoogleRegister}
          >
            <Image
              src="/assets/images/google-icon.png"
              alt="Google"
              width={20}
              height={20}
            />
            Đăng ký với Google
          </button>

          <div className="auth-footer">
            <span>Bạn đã có tài khoản?</span>
            <button
              type="button"
              className="auth-link"
              onClick={onSwitchToLogin}
            >
              Đăng nhập
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterModal;
