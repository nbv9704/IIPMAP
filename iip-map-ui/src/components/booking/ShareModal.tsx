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
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-extrabold text-xl leading-snug text-[#0051cb]">
            {getTranslation(
              currentLang,
              "booking.share.title",
              "Chia sẻ file này"
            )}
          </h2>
          <button
            className="hover:bg-red-500 hover:text-white px-[6px] rounded-sm "
            onClick={onClose}
            aria-label="Đóng cửa sổ chia sẻ"
            title="Đóng cửa sổ chia sẻ"
          >
            <i className="bi bi-x text-[26px]"></i>
          </button>
        </div>

        <div className=" flex flex-nowrap items-center gap-2">
          <input
            type="text"
            className="flex-1 min-w-0 px-3 py-2 bg-[#f0f0f0] rounded-sm border border-[#e0e0e0] text-sm truncate"
            value={shareLink}
            readOnly
          />
          <button
            className="bg-[#f0f0f0] rounded-sm text-sm hover:bg-[#0051cb] hover:text-[#fff] px-[12px] py-[9px]"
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

        <div className="w-full h-[1px] bg-black mt-5 mb-5"></div>

        <div className="mb-5">
          <h3 className="text-base font-semibold text-black mb-3">
            {getTranslation(
              currentLang,
              "booking.share.peopleAccess",
              "Người có quyền truy cập"
            )}
          </h3>

          <div className="space-y-3">
            <div className="flex items-center gap-3 py-1.5">
              <div className="w-9 h-9 rounded-full bg-[#0051cb] flex items-center justify-center text-white font-semibold text-base flex-shrink-0">
                L
              </div>
              <div className="flex-1">
                <span className="text-sm text-black">nguyenvana.iip</span>
              </div>
              <div className="px-3 py-1.5 bg-gray-100 text-sm font-medium text-black rounded-sm">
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
              <div key={idx} className="flex items-center gap-3 py-1.5">
                <div className="w-9 h-9 rounded-full bg-[#0051cb] flex items-center justify-center text-white font-semibold text-base flex-shrink-0">
                  L
                </div>
                <div className="flex-1">
                  <span className="text-sm text-black">{user.email}</span>
                </div>
                <select
                  defaultValue={user.defaultRole}
                  className="
            min-w-[140px] px-2.5 py-1.5 
            text-sm font-medium text-black 
            bg-white border border-gray-300 
            rounded-sm cursor-pointer
            focus:outline-none focus:border-[#0051cb] focus:ring-2 focus:ring-[#0051cb]/20
            transition-all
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
