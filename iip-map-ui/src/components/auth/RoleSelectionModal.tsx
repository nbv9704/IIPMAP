"use client";

import { UserRole, getRolesForSelection } from "@/types/role.types";

interface RoleSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRole: (role: UserRole) => void;
}

const RoleSelectionModal = ({
  isOpen,
  onClose,
  onSelectRole,
}: RoleSelectionModalProps) => {
  if (!isOpen) return null;

  // Only show public roles (investor, business) in selection popup
  const roles = getRolesForSelection();

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="role-selection-modal" onClick={(e) => e.stopPropagation()}>
        <button className="auth-modal-close" onClick={onClose}>
          ×
        </button>

        <h2 className="role-selection-title">Bạn là</h2>

        <div className="role-selection-grid">
          {roles.map((role) => (
            <button
              key={role.id}
              className="role-selection-card"
              onClick={() => onSelectRole(role.id)}
            >
              <div className="role-selection-card-content">
                <h3 className="role-selection-card-title">{role.label}</h3>
                <p className="role-selection-card-description">
                  {role.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoleSelectionModal;
