"use client";
// ============================================
// CONTACT FORM COMPONENT
// ============================================
import { useState, useRef, useEffect } from "react";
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
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
              <div className="contact-form__dropdown" ref={dropdownRef}>
                <button
                  type="button"
                  className={`contact-form__dropdown-btn ${showDropdown ? 'active' : ''}`}
                  onClick={() => setShowDropdown(!showDropdown)}
                >
                  <span className={formData.service ? 'selected' : ''}>
                    {formData.service || "Chọn dịch vụ"}
                  </span>
                  <svg 
                    width="12" 
                    height="8" 
                    viewBox="0 0 12 8" 
                    fill="none"
                    className={`dropdown-icon ${showDropdown ? 'rotate' : ''}`}
                  >
                    <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                {showDropdown && (
                  <div className="contact-form__dropdown-menu">
                    {serviceOptions.map((option, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`contact-form__dropdown-item ${formData.service === option ? 'selected' : ''}`}
                        onClick={() => handleServiceSelect(option)}
                      >
                        {option}
                        {formData.service === option && (
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M13.3333 4L6 11.3333L2.66666 8" stroke="#0051CB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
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
