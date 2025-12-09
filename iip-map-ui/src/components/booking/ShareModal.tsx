"use client";
import { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslation } from "@/utils/translations";

interface ShareModalProps {
  shareLink: string;
  onClose: () => void;
}

function ShareModal({ shareLink, onClose }: ShareModalProps) {
  const { currentLang } = useLanguage();
  const [searchUser, setSearchUser] = useState("");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareLink);
  };

  return (
    <div className="share-modal-overlay" onClick={onClose}>
      <div className="share-modal" onClick={(e) => e.stopPropagation()}>
        <div className="tw-flex tw-justify-between tw-items-center tw-mb-3">
          <h2 className="tw-font-extrabold tw-text-xl tw-leading-snug tw-text-[#0051cb]">
            {getTranslation(
              currentLang,
              "booking.share.title",
              "Chia sẻ file này"
            )}
          </h2>
          <button
            className="hover:tw-bg-red-500 hover:tw-text-white tw-px-[6px] tw-rounded-sm "
            onClick={onClose}
            aria-label="Đóng cửa sổ chia sẻ"
            title="Đóng cửa sổ chia sẻ"
          >
            <i className="bi bi-x tw-text-[26px]"></i>
          </button>
        </div>

        <div className=" tw-flex tw-flex-nowrap tw-items-center tw-gap-2">
          <input
            type="text"
            className="tw-flex-1 tw-min-w-0 tw-px-3 tw-py-2 tw-bg-[#f0f0f0] tw-rounded-sm tw-border tw-border-[#e0e0e0] tw-text-sm tw-truncate"
            value={shareLink}
            readOnly
          />
          <button
            className="tw-bg-[#f0f0f0] tw-rounded-sm tw-text-sm hover:tw-bg-[#0051cb] hover:tw-text-[#fff] tw-px-[12px] tw-py-[9px]"
            onClick={copyToClipboard}
            aria-label="Sao chép liên kết"
            title="Sao chép liên kết"
          >
            <i className="bi bi-files"></i>
          </button>
          {/* <span className="copy-text">
            {getTranslation(currentLang, 'booking.share.copyLink', 'Copy link')}
          </span> */}
        </div>

        <div className="tw-w-full tw-h-[1px] tw-bg-black tw-mt-5 tw-mb-5"></div>

        <div className="tw-mb-5">
          <h3 className="tw-text-base tw-font-semibold tw-text-black tw-mb-3">
            {getTranslation(
              currentLang,
              "booking.share.peopleAccess",
              "Người có quyền truy cập"
            )}
          </h3>

          <div className="tw-space-y-3">
            <div className="tw-flex tw-items-center tw-gap-3 tw-py-1.5">
              <div className="tw-w-9 tw-h-9 tw-rounded-full tw-bg-[#0051cb] tw-flex tw-items-center tw-justify-center tw-text-white tw-font-semibold tw-text-base tw-flex-shrink-0">
                L
              </div>
              <div className="tw-flex-1">
                <span className="tw-text-sm tw-text-black">nguyenvana.iip</span>
              </div>
              <div className="tw-px-3 tw-py-1.5 tw-bg-gray-100 tw-text-sm tw-font-medium tw-text-black tw-rounded-sm">
                {getTranslation(
                  currentLang,
                  "booking.share.owner",
                  "Chủ sở hữu"
                )}
              </div>
            </div>

            {[
              { email: "nguyenvanb.iip", defaultRole: "viewer" },
              { email: "nguyenvanc.iip", defaultRole: "commenter" },
              { email: "nguyenthia.iip", defaultRole: "editor" },
            ].map((user, idx) => (
              <div
                key={idx}
                className="tw-flex tw-items-center tw-gap-3 tw-py-1.5"
              >
                <div className="tw-w-9 tw-h-9 tw-rounded-full tw-bg-[#0051cb] tw-flex tw-items-center tw-justify-center tw-text-white tw-font-semibold tw-text-base tw-flex-shrink-0">
                  L
                </div>
                <div className="tw-flex-1">
                  <span className="tw-text-sm tw-text-black">{user.email}</span>
                </div>
                <select
                  defaultValue={user.defaultRole}
                  className="
            tw-min-w-[140px] tw-px-2.5 tw-py-1.5 
            tw-text-sm tw-font-medium tw-text-black 
            tw-bg-white tw-border tw-border-gray-300 
            tw-rounded-sm tw-cursor-pointer
            focus:tw-outline-none focus:tw-border-[#0051cb] focus:tw-ring-2 focus:tw-ring-[#0051cb]/20
            tw-transition-all
          "
                >
                  <option value="viewer">
                    {getTranslation(
                      currentLang,
                      "booking.share.viewer",
                      "Người xem"
                    )}
                  </option>
                  <option value="commenter">
                    {getTranslation(
                      currentLang,
                      "booking.share.commenter",
                      "Người nhận xét"
                    )}
                  </option>
                  <option value="editor">
                    {getTranslation(
                      currentLang,
                      "booking.share.editor",
                      "Người chỉnh sửa"
                    )}
                  </option>
                </select>
              </div>
            ))}
          </div>
        </div>

        <div className="general-access-section">
          <h3>
            {getTranslation(
              currentLang,
              "booking.share.generalAccess",
              "Quyền truy cập chung"
            )}
          </h3>

          <div className="add-user-section">
            <div className="search-input">
              <input
                type="text"
                placeholder={getTranslation(
                  currentLang,
                  "booking.share.searchPlaceholder",
                  "Nhập tên để mời thêm vào"
                )}
                value={searchUser}
                onChange={(e) => setSearchUser(e.target.value)}
              />
              <button className="search-btn">
                {getTranslation(currentLang, "booking.share.invite", "Mời")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShareModal;
