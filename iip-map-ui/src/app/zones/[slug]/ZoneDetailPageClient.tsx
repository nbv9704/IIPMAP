"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslation } from "@/utils/translations";
import { CONTACT_PHONE } from "@/constants/contactConstants";
import { useZoneDetail, useZones } from "@/hooks/useZones";
import {
  downloadZoneDocument,
  getZoneDocumentFilename,
} from "@/utils/zoneDocumentGenerator";
import { calculateDistance, formatDistance } from "@/utils/distanceCalculator";
import HeaderIIP from "@/layouts/headers/HeaderIIP";
import FooterIIP from "@/layouts/footers/FooterIIP";
import CustomSelect from "@/components/common/CustomSelect";
import Image from "next/image";
import Link from "next/link";
import {
  HiEye,
  HiChevronLeft,
  HiChevronRight,
  HiArrowsRightLeft,
  HiCheckCircle,
  HiXCircle,
} from "react-icons/hi2";
import { HiLocationMarker } from "react-icons/hi";
import VideoCardItem from "@/components/video/VideoCardItem";
import { BiMoney } from "react-icons/bi";
import { MdConstruction } from "react-icons/md";
import { IoAirplane } from "react-icons/io5";
import { BsDownload } from "react-icons/bs";
import { TbRulerMeasure } from "react-icons/tb";
import { Mail, Calendar, MessageCircle, Phone, CalendarClock } from "lucide-react";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import dynamic from "next/dynamic";
import styles from "./page.module.scss";
import "@/styles/video.scss";
import BookingModal from "../../../components/booking/BookingModal";

const InteractiveMap = dynamic(
  () => import("@/components/home/InteractiveMap"),
  {
    ssr: false,
    loading: () => <div className="map-loading">Đang tải bản đồ...</div>,
  }
);

type ZonePageParams = { slug?: string | string[] };

interface ZoneDetailPageClientProps {
  params: ZonePageParams;
}

const ZoneDetailPageClient = ({ params }: ZoneDetailPageClientProps) => {
  const router = useRouter();
  const { currentLang } = useLanguage();
  const code = useMemo(() => {
    if (!params?.slug) return "";
    return Array.isArray(params.slug) ? params.slug[0] : params.slug;
  }, [params]);

  // Using mock data until backend API provides all 25 required fields
  // Current API (IndustrialAreaCardDto) only has 9/25 fields
  // Missing: code, province, contactEmail, contactPhone, website, investorName,
  //          managementUnit, content, approvalStatus, views, coordinates, etc.
  const { zone, isLoading, error } = useZoneDetail(code);
  const { zones: allZones } = useZones({ limit: 10000 });

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [compareZone1, setCompareZone1] = useState("");
  const [compareZone2, setCompareZone2] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);
  const [showChatSidebar, setShowChatSidebar] = useState(false);
  const [openBooking, setOpenBooking] = useState(false);

  const handleBookingClick = () => {
    setOpenBooking(true);
  };
  // Action button handlers
  const handleEmailClick = () => {
    if (!zone) return;
    // Mở Gmail compose với email từ contact info
    const recipientEmail = zone.contactEmail || "info@iipvietnam.com";
    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      recipientEmail
    )}`;
    window.open(gmailComposeUrl, "_blank");
  };

  const handleChatClick = () => {
    // Mở chat sidebar
    setShowChatSidebar(true);
  };

  const handleCallClick = () => {
    // Hiển thị custom modal với số từ contact info
    setShowCallModal(true);
  };

  const handleConfirmCall = () => {
    // Gọi số điện thoại từ contact info
    const phoneNumber = zone?.contactPhone || CONTACT_PHONE;
    window.location.href = `tel:${phoneNumber.replace(/\s/g, "")}`;
    setShowCallModal(false);
  };

  // Close chat sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const sidebar = document.querySelector(".comment-chat-sidebar-v2");
      if (showChatSidebar && sidebar && !sidebar.contains(e.target as Node)) {
        setShowChatSidebar(false);
      }
    };

    if (showChatSidebar) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showChatSidebar]);

  useEffect(() => {
    if (code) {
      setCompareZone1(code);
    }
  }, [code]);

  useEffect(() => {
    if (zone) {
      document.title = `${zone.name} - ${getTranslation(
        currentLang,
        "pageTitle.siteName"
      )}`;
    }
  }, [zone, currentLang]);

  if (isLoading) {
    return (
      <>
        <HeaderIIP />
        <div className="loading-container">
          <LoadingSpinner />
        </div>
        <FooterIIP />
      </>
    );
  }

  if (error || !zone) {
    return (
      <>
        <HeaderIIP />
        <div className="error-container">
          <h2>{error || "Không tìm thấy khu công nghiệp"}</h2>
        </div>
        <FooterIIP />
      </>
    );
  }

  const images = [zone.image, zone.image, zone.image];

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const getLocationName = (address: string) => {
    // Extract only the main location (province/city) from full address
    // Example: "Phường Tam Sơn, tỉnh Bắc Ninh" → "Bắc Ninh"
    const parts = address.split(/[,、]/).map((p) => p.trim());
    const lastPart = parts[parts.length - 1];
    // Remove prefixes like "tỉnh", "thành phố", "tp.", "tp", "県", "市", "省"
    return lastPart
      .replace(/^(tỉnh|thành phố|tp\.|tp|県|市|省)\s*/i, "")
      .trim();
  };

  const getShortAddress = (address: string) => {
    const parts = address.split(/[,?]/).map((p) => p.trim());
    if (parts.length <= 2) return address;
    return parts.slice(-2).join(", ");
  };

  const handleDownloadDocument = async () => {
    if (!zone || isDownloading) return;

    setIsDownloading(true);
    try {
      const result = await downloadZoneDocument(zone, currentLang);
      if (result.success) {
        console.log("Document downloaded:", result.filename);
      } else {
        console.error("Download failed:", result.error);
        alert(
          getTranslation(currentLang, "zoneDetail.download.error") ||
            "Tải tài liệu thất bại"
        );
      }
    } catch (error) {
      console.error("Download error:", error);
      alert(
        getTranslation(currentLang, "zoneDetail.download.error") ||
          "Tải tài liệu thất bại"
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <>
      <HeaderIIP />
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          <div className={styles.heroImageContainer}>
            <Image
              src={images[currentImageIndex]}
              alt={zone.name}
              width={949}
              height={373}
            />
            <button
              className={`${styles.navArrow} ${styles.left}`}
              onClick={handlePrevImage}
            >
              <HiChevronLeft />
            </button>
            <button
              className={`${styles.navArrow} ${styles.right}`}
              onClick={handleNextImage}
            >
              <HiChevronRight />
            </button>
            <div className={styles.carouselDots}>
              {images.map((_, index) => (
                <button
                  key={index}
                  className={index === currentImageIndex ? styles.active : ""}
                  onClick={() => setCurrentImageIndex(index)}
                />
              ))}
            </div>
          </div>

          {/* Video Cards */}
          <div className={styles.videoCards}>
            <VideoCardItem
              id={1}
              title={zone.name}
              location={getLocationName(zone.address)}
              thumbnail={zone.image}
              badge={getTranslation(currentLang, "home.video.labels.trend")}
              views="29k"
              duration="00:45"
              author="@iip"
              className={styles.videoCardItem}
            />
            <VideoCardItem
              id={2}
              title={zone.name}
              location={getLocationName(zone.address)}
              thumbnail={zone.image}
              badge={getTranslation(currentLang, "home.video.labels.hot")}
              views="25k"
              duration="01:20"
              author="@iip"
              className={styles.videoCardItem}
            />
          </div>
        </section>

        {/* Title */}
        <div className={styles.titleSection}>
          <h1>
            {zone.name}
            {/* Verification Badge */}
            <span
              className={`${styles.verificationBadge} ${
                zone.approvalStatus === 1 ? styles.verified : styles.unverified
              }`}
            >
              {zone.approvalStatus === 1 ? (
                <>
                  <HiCheckCircle />
                  <span>Đã xác thực</span>
                </>
              ) : (
                <>
                  <HiXCircle />
                  <span>Chưa xác thực</span>
                </>
              )}
            </span>
            {/* View Count */}
            {zone.views !== undefined && (
              <span className={styles.viewCount}>
                <HiEye />
                <span>{zone.views.toLocaleString()}</span>
              </span>
            )}
          </h1>
        </div>

        {/* Info Cards */}
        <section className={styles.infoCards}>
          <div className={`${styles.infoCard} ${styles.location}`}>
            <HiLocationMarker className={styles.cardIcon} />
            <div className={styles.cardLabel}>
              {getTranslation(currentLang, "zoneDetail.infoCards.location")}
            </div>
            <div className={styles.cardValue}>
              {getLocationName(zone.address)}
            </div>
          </div>
          <div className={`${styles.infoCard} ${styles.timeline}`}>
            <TbRulerMeasure className={styles.cardIcon} />
            <div className={styles.cardLabel}>
              {getTranslation(currentLang, "zoneDetail.infoCards.area")}
            </div>
            <div className={styles.cardValue}>{zone.area}</div>
          </div>
          <div className={`${styles.infoCard} ${styles.price}`}>
            <BiMoney className={styles.cardIcon} />
            <div className={styles.cardLabel}>
              {getTranslation(currentLang, "zoneDetail.infoCards.price")}
            </div>
            <div className={styles.cardValue}>{zone.price}</div>
          </div>
          <div className={`${styles.infoCard} ${styles.density}`}>
            <MdConstruction className={styles.cardIcon} />
            <div className={styles.cardLabel}>
              {getTranslation(currentLang, "zoneDetail.infoCards.density")}
            </div>
            <div className={styles.cardValue}>{zone.occupancy}%</div>
          </div>
        </section>

        {/* Main Container */}
        <div className={styles.mainContainer}>
          {/* Action Buttons */}
          <section className={styles.actionButtons}>
            <button className={styles.email} onClick={handleEmailClick}>
              <span>
                {getTranslation(currentLang, "zoneDetail.actions.email")}
              </span>
              <Mail size={20} />
            </button>
            <button className={styles.booking} onClick={handleBookingClick}>
              {" "}
              <span>
                {getTranslation(currentLang, "zoneDetail.actions.booking")}
              </span>
              <CalendarClock size={20}/>
            </button>

            <button className={styles.chat} onClick={handleChatClick}>
              <span>
                {getTranslation(currentLang, "zoneDetail.actions.chat")}
              </span>
              <MessageCircle size={20} />
            </button>
            <button className={styles.call} onClick={handleCallClick}>
              <span>
                {getTranslation(currentLang, "zoneDetail.actions.call")}
              </span>
              <Phone size={20} />
            </button>
          </section>
          {openBooking && (
            <BookingModal onClose={() => setOpenBooking(false)} />
          )}
          {/* Content Area */}
          <div className={styles.contentArea}>
            {/* Left Column */}
            <div className={styles.leftColumn}>
              {/* Detail Info */}
              <section className={styles.detailInfo}>
                <h2>
                  {getTranslation(currentLang, "zoneDetail.detail.title")}
                </h2>
                <div className={styles.detailContent}>
                  {/* Content from backend - Bao gồm TẤT CẢ thông tin */}
                  {zone.content ? (
                    <div
                      className={styles.zoneContent}
                      dangerouslySetInnerHTML={{ __html: zone.content }}
                    />
                  ) : (
                    /* Fallback khi chưa có content từ backend */
                    <>
                      <p>
                        <strong>
                          {getTranslation(
                            currentLang,
                            "zoneDetail.detail.address"
                          )}
                          :
                        </strong>{" "}
                        {zone.address}
                      </p>
                      {zone.timeline && (
                        <p>
                          <strong>
                            {getTranslation(
                              currentLang,
                              "zoneDetail.detail.operatingTime"
                            )}
                            :
                          </strong>{" "}
                          {zone.timeline}
                        </p>
                      )}
                      <p>
                        <strong>
                          {getTranslation(
                            currentLang,
                            "zoneDetail.detail.totalArea"
                          )}
                          :
                        </strong>{" "}
                        {zone.area}
                      </p>
                      <p>
                        <strong>
                          {getTranslation(
                            currentLang,
                            "zoneDetail.detail.landPrice"
                          )}
                          :
                        </strong>{" "}
                        {zone.price}{" "}
                        {getTranslation(
                          currentLang,
                          "zoneDetail.detail.vatNote"
                        )}
                      </p>
                      <p>
                        <strong>
                          {getTranslation(
                            currentLang,
                            "zoneDetail.infoCards.density"
                          )}
                          :
                        </strong>{" "}
                        {zone.occupancy}%
                      </p>

                      <h3>
                        {getTranslation(
                          currentLang,
                          "zoneDetail.detail.strategicLocation"
                        )}
                      </h3>
                      <ul>
                        <li>Cach san bay Phu Cat khoang 10km</li>
                        <li>Cach cang Quy Nhon khoang 35km</li>
                        <li>Cach ga Dieu Tri khoang 25km</li>
                      </ul>

                      <h3>
                        {getTranslation(
                          currentLang,
                          "zoneDetail.detail.infrastructure"
                        )}
                      </h3>
                      <h4>
                        {getTranslation(
                          currentLang,
                          "zoneDetail.detail.electricSystem"
                        )}
                      </h4>
                      <p>
                        {getTranslation(
                          currentLang,
                          "zoneDetail.detail.electricDesc"
                        )}
                      </p>

                      <h4>
                        {getTranslation(
                          currentLang,
                          "zoneDetail.detail.waterSystem"
                        )}
                      </h4>
                      <p>
                        {getTranslation(
                          currentLang,
                          "zoneDetail.detail.waterDesc"
                        )}
                      </p>
                    </>
                  )}
                </div>
              </section>
            </div>

            {/* Right Column - Map */}
            <section className={styles.mapSection}>
              <InteractiveMap
                initialCenter={zone.coordinates}
                initialZoom={12}
                highlightedZone={zone.code}
                showSearch={false}
                showRadius={false}
                showListButton={false}
              />
            </section>
          </div>

          {/* Nearby Zones */}
          <section className={styles.nearbyZones}>
            <h2>{getTranslation(currentLang, "zoneDetail.nearby.title")}</h2>
            <div className={styles.zonesScroll}>
              {allZones
                .filter((z) => z.code !== zone.code) // Loại bỏ zone hiện tại
                .map((nearbyZone) => ({
                  ...nearbyZone,
                  distance: calculateDistance(
                    zone.coordinates[1],
                    zone.coordinates[0],
                    nearbyZone.coordinates[1],
                    nearbyZone.coordinates[0]
                  ),
                }))
                .sort((a, b) => a.distance - b.distance) // Sắp xếp theo khoảng cách
                .slice(0, 10) // Lấy 10 zones gần nhất
                .map((nearbyZone) => (
                  <Link
                    href={`/zones/${nearbyZone.code}`}
                    key={nearbyZone.code}
                    className={styles.zoneCard}
                  >
                    <h3>{nearbyZone.name}</h3>
                    <div className={styles.zoneInfo}>
                      <span>
                        <HiLocationMarker />
                        {getShortAddress(nearbyZone.address)}
                      </span>
                      <span>
                        <TbRulerMeasure />
                        {nearbyZone.area}
                      </span>
                      <span>
                        <BiMoney />
                        {nearbyZone.price}
                      </span>
                    </div>
                    <div className={styles.zoneDistance}>
                      <IoAirplane />
                      {formatDistance(nearbyZone.distance)}
                    </div>
                  </Link>
                ))}
            </div>
          </section>
        </div>

        {/* Contact Information Section - Outside mainContainer */}
        {(zone.investorName ||
          zone.managementUnit ||
          zone.contactPhone ||
          zone.contactEmail ||
          zone.website) && (
          <section className={styles.contactInfoSection}>
            <h2>Thông tin liên hệ</h2>
            <div className={styles.contactInfoContainer}>
              <div className={styles.contactContent}>
                {zone.investorName && (
                  <div className={styles.contactItem}>
                    <strong>Nhà đầu tư</strong>
                    <span>{zone.investorName}</span>
                  </div>
                )}
                {zone.managementUnit && (
                  <div className={styles.contactItem}>
                    <strong>Đơn vị quản lý</strong>
                    <span>{zone.managementUnit}</span>
                  </div>
                )}
                {zone.contactPhone && (
                  <div className={styles.contactItem}>
                    <strong>Điện thoại</strong>
                    <span>
                      <Phone size={16} />
                      {zone.contactPhone}
                    </span>
                  </div>
                )}
                {zone.contactEmail && (
                  <div className={styles.contactItem}>
                    <strong>Email</strong>
                    <span>
                      <Mail size={16} />
                      {zone.contactEmail}
                    </span>
                  </div>
                )}
                {zone.website && (
                  <div className={styles.contactItem}>
                    <strong>Website</strong>
                    <a
                      href={zone.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.contactLink}
                    >
                      🌐 {zone.website}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Compare Section */}
        <section className={styles.compareSection}>
          <h2>{getTranslation(currentLang, "zoneDetail.compare.title")}</h2>
          <div className={styles.compareSelects}>
            <CustomSelect
              placeholder={zone.name}
              options={allZones.map((z) => z.name)}
              value={allZones.find((z) => z.code === compareZone1)?.name}
              onChange={(value) => {
                const selectedZone = allZones.find((z) => z.name === value);
                if (selectedZone) setCompareZone1(selectedZone.code);
              }}
            />
            <div className={styles.compareDivider}>
              <HiArrowsRightLeft />
            </div>
            <CustomSelect
              placeholder={getTranslation(
                currentLang,
                "zoneDetail.compare.select"
              )}
              options={allZones.map((z) => z.name)}
              value={
                compareZone2
                  ? allZones.find((z) => z.code === compareZone2)?.name
                  : ""
              }
              onChange={(value) => {
                const selectedZone = allZones.find((z) => z.name === value);
                if (selectedZone) setCompareZone2(selectedZone.code);
              }}
            />
          </div>

          {compareZone2 &&
            (() => {
              const zone1 = allZones.find((z) => z.code === compareZone1);
              const zone2 = allZones.find((z) => z.code === compareZone2);

              return (
                <div className={styles.compareTable}>
                  <div className={styles.tableHeader}>
                    <div>
                      {getTranslation(
                        currentLang,
                        "zoneDetail.compare.criteria.stt"
                      )}
                    </div>
                    <div>
                      {getTranslation(
                        currentLang,
                        "zoneDetail.compare.criteria.criterion"
                      )}
                    </div>
                    <div>{zone1?.name}</div>
                    <div>{zone2?.name}</div>
                  </div>

                  {/* 1. Loại hình */}
                  <div className={styles.tableRow}>
                    <div>1</div>
                    <div>Loại hình</div>
                    <div>
                      {zone1?.kind === "KCN"
                        ? "Khu công nghiệp"
                        : "Cụm công nghiệp"}
                    </div>
                    <div>
                      {zone2?.kind === "KCN"
                        ? "Khu công nghiệp"
                        : "Cụm công nghiệp"}
                    </div>
                  </div>

                  {/* 2. Vị trí */}
                  <div className={`${styles.tableRow} ${styles.alt}`}>
                    <div>2</div>
                    <div>
                      {getTranslation(
                        currentLang,
                        "zoneDetail.compare.criteria.location"
                      )}
                    </div>
                    <div>{zone1?.address}</div>
                    <div>{zone2?.address}</div>
                  </div>

                  {/* 3. Tỉnh/Thành phố */}
                  <div className={styles.tableRow}>
                    <div>3</div>
                    <div>Tỉnh/Thành phố</div>
                    <div>{zone1?.province}</div>
                    <div>{zone2?.province}</div>
                  </div>

                  {/* 4. Quy mô */}
                  <div className={`${styles.tableRow} ${styles.alt}`}>
                    <div>4</div>
                    <div>
                      {getTranslation(
                        currentLang,
                        "zoneDetail.compare.criteria.scale"
                      )}
                    </div>
                    <div>{zone1?.area}</div>
                    <div>{zone2?.area}</div>
                  </div>

                  {/* 5. Giá thuê */}
                  <div className={styles.tableRow}>
                    <div>5</div>
                    <div>
                      {getTranslation(
                        currentLang,
                        "zoneDetail.compare.criteria.price"
                      )}
                    </div>
                    <div>{zone1?.price || "Liên hệ"}</div>
                    <div>{zone2?.price || "Liên hệ"}</div>
                  </div>

                  {/* 6. Mật độ xây dựng */}
                  <div className={`${styles.tableRow} ${styles.alt}`}>
                    <div>6</div>
                    <div>Mật độ xây dựng</div>
                    <div>{zone1?.occupancy}%</div>
                    <div>{zone2?.occupancy}%</div>
                  </div>

                  {/* 7. Thời gian vận hành */}
                  {(zone1?.timeline || zone2?.timeline) && (
                    <div className={styles.tableRow}>
                      <div>7</div>
                      <div>Thời gian vận hành</div>
                      <div>{zone1?.timeline || "Chưa cập nhật"}</div>
                      <div>{zone2?.timeline || "Chưa cập nhật"}</div>
                    </div>
                  )}

                  {/* 8. Trạng thái hoạt động */}
                  {(zone1?.isActive !== undefined ||
                    zone2?.isActive !== undefined) && (
                    <div className={`${styles.tableRow} ${styles.alt}`}>
                      <div>8</div>
                      <div>Trạng thái</div>
                      <div>
                        {zone1?.isActive
                          ? "✅ Đang hoạt động"
                          : "⏸️ Ngừng hoạt động"}
                      </div>
                      <div>
                        {zone2?.isActive
                          ? "✅ Đang hoạt động"
                          : "⏸️ Ngừng hoạt động"}
                      </div>
                    </div>
                  )}

                  {/* 9. Khoảng cách từ zone hiện tại */}
                  <div className={styles.tableRow}>
                    <div>9</div>
                    <div>Khoảng cách từ {zone.name}</div>
                    <div>
                      {zone1 &&
                        formatDistance(
                          calculateDistance(
                            zone.coordinates[1],
                            zone.coordinates[0],
                            zone1.coordinates[1],
                            zone1.coordinates[0]
                          )
                        )}
                    </div>
                    <div>
                      {zone2 &&
                        formatDistance(
                          calculateDistance(
                            zone.coordinates[1],
                            zone.coordinates[0],
                            zone2.coordinates[1],
                            zone2.coordinates[0]
                          )
                        )}
                    </div>
                  </div>
                </div>
              );
            })()}
        </section>

        {/* Download Section */}
        <section className={styles.downloadSection}>
          <h2>{getTranslation(currentLang, "zoneDetail.download.title")}</h2>
          <button
            onClick={handleDownloadDocument}
            disabled={isDownloading}
            className={styles.downloadButton}
          >
            <span>
              {isDownloading
                ? getTranslation(
                    currentLang,
                    "zoneDetail.download.downloading"
                  ) || "Đang tải..."
                : getTranslation(currentLang, "zoneDetail.download.link")}
            </span>
            <BsDownload />
          </button>
          <p className={styles.downloadInfo}>
            {getTranslation(currentLang, "zoneDetail.download.filename")}:{" "}
            {getZoneDocumentFilename(zone, currentLang)}
          </p>
        </section>
      </div>

      {/* Chat Sidebar - Chỉ có Chat, không có Comment */}
      <div
        className={`comment-chat-sidebar-v2 ${showChatSidebar ? "open" : ""}`}
      >
        {/* Header - Chỉ có title và close button */}
        <div className="sidebar-header-v2">
          <h3 className={styles.chatSidebarTitle}>
            {getTranslation(currentLang, "video.chat")}
          </h3>
          <button
            className="close-sidebar-btn-v2"
            onClick={() => setShowChatSidebar(false)}
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="sidebar-content-v2">
          <div className="chat-view-v2">
            <p className="chat-empty-state">
              {getTranslation(currentLang, "video.chatFeatureComingSoon")}
            </p>
          </div>
        </div>

        {/* Input */}
        <div className="sidebar-input-v2">
          <button className="attach-btn-v2" title="Attach file">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
            </svg>
          </button>
          <input
            type="text"
            placeholder={getTranslation(currentLang, "video.typeMessage")}
          />
          <button className="emoji-btn-v2" title="Add emoji">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M8 14s1.5 2 4 2 4-2 4-2" />
              <line x1="9" y1="9" x2="9.01" y2="9" />
              <line x1="15" y1="9" x2="15.01" y2="9" />
            </svg>
          </button>
          <button className="send-btn-v2" title="Send">
            ➤
          </button>
        </div>
      </div>

      {/* Call Modal */}
      {showCallModal && (
        <div
          className={styles.callModalOverlay}
          onClick={() => setShowCallModal(false)}
        >
          <div
            className={styles.callModal}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.modalClose}
              onClick={() => setShowCallModal(false)}
            >
              ✕
            </button>

            <div className={styles.modalIcon}>
              <Phone size={48} />
            </div>

            <h3 className={styles.modalTitle}>Gọi điện thoại</h3>
            <p className={styles.modalPhone}>
              {zone?.contactPhone || CONTACT_PHONE}
            </p>
            <p className={styles.modalDescription}>
              Bạn có muốn gọi đến số điện thoại này không?
            </p>

            <div className={styles.modalActions}>
              <button
                className={styles.cancelBtn}
                onClick={() => setShowCallModal(false)}
              >
                Hủy
              </button>
              <button className={styles.confirmBtn} onClick={handleConfirmCall}>
                <Phone size={18} />
                Gọi ngay
              </button>
            </div>
          </div>
        </div>
      )}

      <FooterIIP />
    </>
  );
};

export default ZoneDetailPageClient;
