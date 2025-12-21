"use client";

import { useEffect, useState } from "react";
import "@/styles/components/_copy-toast.scss";

interface CopyToastProps {
  show: boolean;
  onClose: () => void;
  message?: string;
}

export default function CopyToast({ 
  show, 
  onClose, 
  message = "Copied!" 
}: CopyToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      setIsExiting(false);

      const exitTimer = setTimeout(() => {
        setIsExiting(true);
      }, 1700); // Start exit animation 300ms before close

      const closeTimer = setTimeout(() => {
        setIsVisible(false);
        onClose();
      }, 2000);

      return () => {
        clearTimeout(exitTimer);
        clearTimeout(closeTimer);
      };
    }
  }, [show, onClose]);

  if (!isVisible) return null;

  return (
    <div className={`copy-toast ${isExiting ? 'exiting' : ''}`}>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
      <span>{message}</span>
    </div>
  );
}
