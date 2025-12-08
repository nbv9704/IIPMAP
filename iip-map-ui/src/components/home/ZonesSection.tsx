"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";

const InteractiveMap = dynamic(() => import("./InteractiveMap"), {
  ssr: false,
  loading: () => <div className="map-loading">Đang tải bản đồ...</div>
});
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslation } from "@/utils/translations";
import CustomSelect from "@/components/common/CustomSelect";
import {
  HiOutlineMapPin,
  HiOutlineCurrencyDollar,
  HiOutlineVideoCamera,
  HiOutlineShare,
} from "react-icons/hi2";
import { TbRulerMeasure } from "react-icons/tb";
import { MdOutlineLandscape } from "react-icons/md";
import { BsBuilding } from "react-icons/bs";
import { PROVINCES, AREA_OPTIONS, PRICE_OPTIONS } from "@/constants";
import { useZones } from "@/hooks/useZones";
import type { Zone } from "@/types/zone.types";

function ZonesSection() {
  const { currentLang } = useLanguage();
  const [activeZoneTab, setActiveZoneTab] = useState<"ALL" | "KCN" | "CCN">("ALL");
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedArea, setSelectedArea] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");
  const mapFlyToRef = useRef<((coordinates: [number, number], name: string, address: string) => void) | null>(null);
  
  // Fetch zones từ API
  const { zones: rawZones, total, isLoading, error } = useZones({
    kind: activeZoneTab,
    province: selectedProvince,
    limit: 100, // Hiển thị 100 zones (có thể tăng thêm nếu cần)
  });

  // Client-side filtering cho Area và Price
  const zones = rawZones.filter((zone) => {
    // Area filter
    if (selectedArea && selectedArea !== "Quy mô") {
      const zoneArea = parseFloat(zone.area.replace(" ha", ""));
      
      if (selectedArea === "< 50 ha" && zoneArea >= 50) return false;
      if (selectedArea === "50 - 100 ha" && (zoneArea < 50 || zoneArea > 100)) return false;
      if (selectedArea === "100 - 200 ha" && (zoneArea < 100 || zoneArea > 200)) return false;
      if (selectedArea === "200 - 500 ha" && (zoneArea < 200 || zoneArea > 500)) return false;
      if (selectedArea === "500 - 1.000 ha" && (zoneArea < 500 || zoneArea > 1000)) return false;
      if (selectedArea === "> 1.000 ha" && zoneArea <= 1000) return false;
    }

    // Price filter (convert VND to USD)
    if (selectedPrice && selectedPrice !== "Giá thuê") {
      const zonePriceUSD = zone.priceRaw / 26.36; // Convert to USD
      
      if (selectedPrice === "< $2/m²/năm" && zonePriceUSD >= 2) return false;
      if (selectedPrice === "$2 - $3/m²/năm" && (zonePriceUSD < 2 || zonePriceUSD > 3)) return false;
      if (selectedPrice === "$3 - $4/m²/năm" && (zonePriceUSD < 3 || zonePriceUSD > 4)) return false;
      if (selectedPrice === "$4 - $5/m²/năm" && (zonePriceUSD < 4 || zonePriceUSD > 5)) return false;
      if (selectedPrice === "$5 - $7/m²/năm" && (zonePriceUSD < 5 || zonePriceUSD > 7)) return false;
      if (selectedPrice === "> $7/m²/năm" && zonePriceUSD <= 7) return false;
    }

    return true;
  });

  // Đếm số lượng theo loại (chỉ lấy total, không cần zones data)
  const { total: allTotal } = useZones({ limit: 1 });
  const { total: kcnTotal } = useZones({ kind: "KCN", limit: 1 });
  const { total: ccnTotal } = useZones({ kind: "CCN", limit: 1 });

  const handleCopyLink = (code: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/zones/${code}`;
    navigator.clipboard.writeText(url);
    alert("Đã copy link!");
  };

  const handleFlyToZone = (zone: Zone, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (mapFlyToRef.current) {
      mapFlyToRef.current(zone.coordinates, zone.name, zone.address);
    }
  };

  return (
    <section className="zones-section">
      <div className="zones-header">
        <div className="zones-tabs">
          <button
            className={`zone-tab ${activeZoneTab === "ALL" ? "active" : ""}`}
            onClick={() => setActiveZoneTab("ALL")}
          >
            {getTranslation(currentLang, "home.zones.tabs.all")}{" "}
            <span>({allTotal || 0})</span>
          </button>
          <button
            className={`zone-tab ${activeZoneTab === "KCN" ? "active" : ""}`}
            onClick={() => setActiveZoneTab("KCN")}
          >
            {getTranslation(currentLang, "home.zones.tabs.industrial")}{" "}
            <span>({kcnTotal || 0})</span>
          </button>
          <button
            className={`zone-tab ${activeZoneTab === "CCN" ? "active" : ""}`}
            onClick={() => setActiveZoneTab("CCN")}
          >
            {getTranslation(currentLang, "home.zones.tabs.cluster")}{" "}
            <span>({ccnTotal || 0})</span>
          </button>
        </div>
        <div className="zones-filters">
          <CustomSelect
            placeholder="Địa điểm"
            options={["Địa điểm", ...PROVINCES]}
            onChange={(value) => setSelectedProvince(value === "Địa điểm" ? "" : value)}
          />
          <CustomSelect
            placeholder="Quy mô"
            options={AREA_OPTIONS}
            onChange={(value) => setSelectedArea(value)}
          />
          <CustomSelect
            placeholder="Giá thuê"
            options={PRICE_OPTIONS}
            onChange={(value) => setSelectedPrice(value)}
          />
        </div>
      </div>

      <div className="zones-content">
        <div className="zones-list">
          {isLoading ? (
            <div className="zones-loading">Đang tải dữ liệu...</div>
          ) : error ? (
            <div className="zones-error">Không thể tải dữ liệu khu công nghiệp</div>
          ) : zones.length === 0 ? (
            <div className="zones-empty">Không tìm thấy khu công nghiệp nào</div>
          ) : (
            <>
              <div className="zones-list-header">
                <span className="zones-count">
                  Hiển thị <strong>{zones.length}</strong> / {total} khu công nghiệp
                </span>
              </div>
              {zones.map((zone) => {
                // Tính toán các stats có sẵn
                const availableStats: Array<{ icon: JSX.Element; label: string }> = [];
                
                if (zone.kind) {
                  availableStats.push({ icon: <BsBuilding />, label: zone.kind });
                }
                if (zone.area) {
                  availableStats.push({ icon: <TbRulerMeasure />, label: zone.area });
                }
                if (zone.priceRaw > 0) {
                  availableStats.push({ icon: <HiOutlineCurrencyDollar />, label: zone.price });
                }
                if (zone.landStatus) {
                  availableStats.push({ icon: <MdOutlineLandscape />, label: `Quỹ đất: ${zone.landStatus}` });
                }

                return (
                  <div key={zone.code} className="zone-card">
                    <div className="zone-card-image">
                      <Image
                        src={zone.image}
                        alt={zone.name}
                        width={180}
                        height={120}
                      />
                    </div>
                    <div className="zone-card-content">
                      <Link href={`/zones/${zone.code}`} className="zone-card-title">
                        <h3>{zone.name}</h3>
                      </Link>
                      <div className="zone-card-address">
                        <HiOutlineMapPin />
                        <span>{zone.address}</span>
                      </div>
                      {availableStats.length > 0 && (
                        <div 
                          className="zone-card-info" 
                          style={{
                            gridTemplateColumns: availableStats.length === 1 ? '1fr' : 'repeat(2, 1fr)'
                          }}
                        >
                          {availableStats.map((stat, idx) => (
                            <div key={idx} className="zone-info-item">
                              {stat.icon}
                              <span>{stat.label}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="zone-card-actions">
                      <button
                        className="zone-action-btn" 
                        aria-label="Xem trên bản đồ"
                        title="Xem trên bản đồ"
                        onClick={(e) => handleFlyToZone(zone, e)}
                      >
                        <HiOutlineMapPin />
                      </button>
                      <Link
                        href={`/video?zone=${zone.code}`}
                        className="zone-action-btn"
                        aria-label="Xem video"
                        title="Xem video"
                      >
                        <HiOutlineVideoCamera />
                      </Link>
                      <button
                        className="zone-action-btn"
                        aria-label="Chia sẻ"
                        title="Chia sẻ"
                        onClick={(e) => handleCopyLink(zone.code, e)}
                      >
                        <HiOutlineShare />
                      </button>
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>
        <div className="zones-map">
          <InteractiveMap 
            onZoneClick={(zone) => console.log('Zone clicked:', zone)}
            onMapReady={(flyToFn) => {
              mapFlyToRef.current = flyToFn;
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default ZonesSection;
