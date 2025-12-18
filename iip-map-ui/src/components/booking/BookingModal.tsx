import React, { useState } from "react";
import styles from "./bookingmodal.module.scss";
import { Trash2, X } from "lucide-react";
import { BOOKING_GUEST_OPTIONS, BookingGuestType } from "@/types/booking";
import { useCreateBookingMutation } from "@/redux/slice/bookingApiSlice";
import { toast } from "react-toastify";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslation } from "@/utils/translations";

interface Props {
  onClose: () => void;
}
interface MemberForm {
  name: string;
  type: BookingGuestType;
}

const BookingModal = ({ onClose }: Props) => {
  const [members, setMembers] = useState<MemberForm[]>([
    { name: "", type: BookingGuestType.Staff },
  ]);
  const [createBooking] = useCreateBookingMutation();
  const { currentLang } = useLanguage();

  const [form, setForm] = useState({
    customerName: "",
    companyName: "",
    email: "",
    phone: "",
    title: "",
    content: "",
    startedAt: "",
    endedAt: "",
    note: "",
  });

  const handleAddMember = () => {
    setMembers((prev) => [...prev, { name: "", type: BookingGuestType.Staff }]);
  };
  const handleRemoveMember = (index: number) => {
    setMembers((prev) =>
      prev.length > 1 ? prev.filter((_, i) => i !== index) : prev
    );
  };

  const UserId = "3a1da981-dea0-c215-d495-917ca647f78d";
  const industrialId = "3a1e1849-6bd5-6c49-4287-8b66647d960b";

  const handleAddBooking = async (e: any) => {
    e.preventDefault();
    try {
      const data = await createBooking({
        UserId,
        title: form.title,
        content: form.content,
        industrialId,
        contactType: 1,
        url: window.location.href,
        email: form.email,
        phone: form.phone,
        companyName: form.companyName,
        customerName: form.customerName,
        purposed: 1,
        startedAt: new Date(form.startedAt).toISOString(),
        endedAt: new Date(form.endedAt).toISOString(),
        note: form.note,
        guests: members.map((m) => ({
          guestName: m.name,
          guestType: m.type,
        })),
      });
      console.log(data);
      toast.success(getTranslation(currentLang, "booking.toast.success"));
      onClose();
    } catch (error) {
      console.log(error);
      toast.error(getTranslation(currentLang, "booking.toast.error"));
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className={` ${styles.modal} w-[92%] max-w-[1000px] rounded-xl bg-[#f2f2f2] p-6 shadow-xl `}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center">
          <p className="text-lg text-[#2563eb] font-semibold">
            {getTranslation(currentLang, "booking.title")}
          </p>
          <button
            onClick={onClose}
            className="hover:text-red-500 text-gray-500 p-2 hover:bg-white hover:shadow-md rounded-md"
          >
            <X size={20} />
          </button>
        </div>

        <form className="space-y-6 text-[15px]" onSubmit={handleAddBooking}>
          {/* 1 */}
          <section>
            <p className="mb-3 font-medium">
              {getTranslation(currentLang, "booking.section.title")}
            </p>
            <input
              className={styles.input}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder={getTranslation(currentLang, "booking.field.title")}
            />
          </section>
          <section>
            <p className="mb-3 font-medium">
              {getTranslation(currentLang, "booking.section.customerInfo")}
            </p>
            <div className="grid grid-cols-2 gap-4">
              <input
                className={styles.input}
                value={form.customerName}
                onChange={(e) =>
                  setForm({ ...form, customerName: e.target.value })
                }
                placeholder={getTranslation(
                  currentLang,
                  "booking.field.customerName"
                )}
              />
              <input
                className={styles.input}
                value={form.companyName}
                onChange={(e) =>
                  setForm({ ...form, companyName: e.target.value })
                }
                placeholder={getTranslation(
                  currentLang,
                  "booking.field.companyName"
                )}
              />
              <input
                className={styles.input}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder={getTranslation(currentLang, "booking.field.email")}
              />
              <input
                className={styles.input}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder={getTranslation(currentLang, "booking.field.phone")}
              />
            </div>
          </section>

          <section>
            <p className="mb-3 font-medium">
              {getTranslation(currentLang, "booking.section.members")}
            </p>

            <div className="space-y-3">
              {members.map((member, index) => (
                <div
                  key={index}
                  className="grid grid-cols-2 gap-4 items-center"
                >
                  <input
                    className={styles.input}
                    placeholder={getTranslation(
                      currentLang,
                      "booking.field.memberName"
                    )}
                    value={member.name}
                    onChange={(e) => {
                      const clone = [...members];
                      clone[index].name = e.target.value;
                      setMembers(clone);
                    }}
                  />

                  <div className="flex justify-between items-center gap-2">
                    <select
                      className={styles.input}
                      value={member.type}
                      onChange={(e) => {
                        const clone = [...members];
                        clone[index].type = Number(
                          e.target.value
                        ) as BookingGuestType;
                        setMembers(clone);
                      }}
                    >
                      {BOOKING_GUEST_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {getTranslation(
                            currentLang,
                            `booking.guestType.${opt.key}`
                          )}
                        </option>
                      ))}
                    </select>

                    {members.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveMember(index)}
                        className=" hover:text-red-500 text-gray-400 bg-white hover:shadow-md rounded-md p-[10px]"
                        title={getTranslation(
                          currentLang,
                          "booking.action.removeMember"
                        )}
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                </div>
              ))}

              <button
                type="button"
                className="text-[#2563eb] p-2 float-right bg-white hover:shadow-md rounded-md"
                onClick={handleAddMember}
              >
                {getTranslation(currentLang, "booking.action.addMember")}
              </button>
            </div>
          </section>

          <section>
            <p className="mb-3 font-medium">
              {getTranslation(currentLang, "booking.section.time")}
            </p>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="datetime-local"
                className={styles.input}
                value={form.startedAt}
                onChange={(e) =>
                  setForm({ ...form, startedAt: e.target.value })
                }
              />
              <input
                type="datetime-local"
                className={styles.input}
                value={form.endedAt}
                onChange={(e) => setForm({ ...form, endedAt: e.target.value })}
              />
            </div>
          </section>

          <section>
            <p className="mb-3 font-medium">
              {getTranslation(currentLang, "booking.section.content")}
            </p>
            <textarea
              className={styles.textarea}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder={getTranslation(currentLang, "booking.field.content")}
            />
          </section>

          <section>
            <p className="mb-3 font-medium">
              {getTranslation(currentLang, "booking.section.note")}
            </p>
            <textarea
              className={styles.textarea}
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              placeholder={getTranslation(currentLang, "booking.field.note")}
            />
          </section>

          <div className="flex justify-end">
            <button type="submit" className={styles.submit}>
              {getTranslation(currentLang, "booking.action.submit")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
