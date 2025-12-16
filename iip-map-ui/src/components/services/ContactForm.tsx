"use client";
// ============================================
// CONTACT FORM COMPONENT
// ============================================
import { useState } from "react";
import { ContactFormData } from "@/types/service.types";
import { serviceOptions } from "@/data/servicesData";

const ContactForm = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    phone: "",
    message: "",
    service: "",
  });
  const [showDropdown, setShowDropdown] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleServiceSelect = (service: string) => {
    setFormData({ ...formData, service });
    setShowDropdown(false);
  };

  return (
    <div className="contact-form">
      <h2 className="contact-form__title">Liên hệ</h2>
      <div className="contact-form__container">
        <form onSubmit={handleSubmit} className="contact-form__form">
          {/* Left Column */}
          <div className="contact-form__left">
            {/* Full Name */}
            <div className="contact-form__field">
              <label className="contact-form__label">Họ và tên</label>
              <input
                type="text"
                className="contact-form__input"
                placeholder="Nguyễn Văn A"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
              />
            </div>

            {/* Email */}
            <div className="contact-form__field">
              <label className="contact-form__label">Email</label>
              <input
                type="email"
                className="contact-form__input"
                placeholder="abc123@gmail.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            {/* Phone */}
            <div className="contact-form__field">
              <label className="contact-form__label">Số điện thoại</label>
              <input
                type="tel"
                className="contact-form__input"
                placeholder="012345789"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>

            {/* Service Dropdown */}
            <div className="contact-form__field">
              <label className="contact-form__label">Dịch vụ</label>
              <div className="contact-form__dropdown">
                <button
                  type="button"
                  className="contact-form__dropdown-btn"
                  onClick={() => setShowDropdown(!showDropdown)}
                >
                  <span>{formData.service || "Chọn dịch vụ"}</span>
                  <svg width="12" height="6" viewBox="0 0 12 6" fill="none">
                    <path d="M1 1L6 5L11 1" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </button>
                {showDropdown && (
                  <div className="contact-form__dropdown-menu">
                    {serviceOptions.map((option, i) => (
                      <button
                        key={i}
                        type="button"
                        className="contact-form__dropdown-item"
                        onClick={() => handleServiceSelect(option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Message */}
          <div className="contact-form__right">
            <div className="contact-form__field">
              <label className="contact-form__label">Để lại lời nhắn cho chúng tôi</label>
              <textarea
                className="contact-form__textarea"
                placeholder="Nhập lời nhắn..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={10}
              />
            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" className="contact-form__submit">
            Gửi
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
