"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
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
import { useZoneStatistics } from "@/hooks/useZoneStatistics";
import type { Zone } from "@/types/zone.types";
import { filterZones, parseAreaRange } from "@/utils/zoneFilters";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import CopyToast from "@/components/common/CopyToast";

function ZonesSection() {
  const { currentLang } = useLanguage();
  const searchParams = useSearchParams();
  const mapFlyToRef = useRef<((coordinates: [number, number], name: string, address: string) => void) | null>(null);
  const zoneCardsRef = useRef<{ [key: string]: HTMLDivElement | null }>({});
  
  // Initialize from URL params
  const [activeZoneTab, setActiveZoneTab] = useState<"ALL" | "KCN" | "CCN">(
    (searchParams.get("kind") as "ALL" | "KCN" | "CCN") || "ALL"
  );
  const [selectedProvince, setSelectedProvince] = useState(searchParams.get("province") || "");
  const [selectedArea, setSelectedArea] = useState(searchParams.get("area") || "");
  const [selectedPrice, setSelectedPrice] = useState(searchParams.get("price") || "");
  const [highlightedZone, setHighlightedZone] = useState<string | null>(null);
  const [showCopyToast, setShowCopyToast] = useState(false);
  const [mapCenter, setMapCenter] = useState<[number, number] | null>(null);
  const [mapZoom, setMapZoom] = useState<number>(6);
  const [mapUpdateTrigger, setMapUpdateTrigger] = useState<number>(0); // Trigger to force map update
  
  // Parse area filter to get min/max values
  const areaFilter = useMemo(() => {
    if (!selectedArea || selectedArea === "Quy mô") return { min: undefined, max: undefined };
    
    const range = parseAreaRange(selectedArea);
    return range ? { min: range.min, max: range.max || undefined } : { min: undefined, max: undefined };
  }, [selectedArea]);

  // Check if any filter is active
  const hasActiveFilters = useMemo(() => {
    return !!(
      selectedProvince || 
      (selectedArea && selectedArea !== "Quy mô") || 
      (selectedPrice && selectedPrice !== "Giá thuê")
    );
  }, [selectedProvince, selectedArea, selectedPrice]);

  // Fetch zones từ API với filters
  // Backend API is now public (no authentication required)
  // Using /api/app/industrial-area-public/public-featured endpoint
  // Logic: Khi CHƯA filter → giới hạn 100 zones, khi ĐÃ filter → load tất cả zones thỏa mãn
  const { zones: rawZones, total, isLoading, error, refetch } = useZones({
    kind: activeZoneTab,
    province: selectedProvince,
    minArea: areaFilter.min,
    maxArea: areaFilter.max,
    limit: hasActiveFilters ? 1000 : 100, // Khi có filter → load nhiều hơn để hiển thị đúng kết quả
    useBackendApi: true, // ✅ ENABLED - Backend API is now public
  });

  // Enhanced Debug logging
  useEffect(() => {
    console.group("🏭 [ZonesSection] Debug Info");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    
    // 1. Query Parameters
    console.log("📋 Query Parameters:", {
      kind: activeZoneTab,
      province: selectedProvince,
      limit: 100,
      languageCode: currentLang,
      useBackendApi: true,
    });
    
    // 2. Loading State
    console.log("⏳ Loading State:", {
      isLoading,
      hasError: !!error,
      errorMessage: error || "No error",
    });
    
    // 3. API Response
    console.log("📦 API Response:", {
      totalFromBackend: total,
      zonesReceived: rawZones?.length || 0,
      hasData: !!rawZones && rawZones.length > 0,
    });
    
    // 4. Data Details
    if (rawZones && rawZones.length > 0) {
      console.log("✅ SUCCESS - Zones loaded!");
      console.log(`   Found ${rawZones.length} zones (Total in DB: ${total})`);
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log("🔍 First Zone Sample:");
      console.log("   Code:", rawZones[0].code);
      console.log("   Name:", rawZones[0].name);
      console.log("   Province:", rawZones[0].province);
      console.log("   Area:", rawZones[0].area);
      console.log("   Price:", rawZones[0].price);
      console.log("   Kind:", rawZones[0].kind);
      console.log("   Coordinates:", rawZones[0].coordinates);
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log("📋 All Available Fields:", Object.keys(rawZones[0]));
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log("📊 Zone Types Distribution:");
      const kcnCount = rawZones.filter(z => z.kind === "KCN").length;
      const ccnCount = rawZones.filter(z => z.kind === "CCN").length;
      console.log(`   KCN: ${kcnCount} zones`);
      console.log(`   CCN: ${ccnCount} zones`);
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log("🗺️ Sample Zones:");
      rawZones.slice(0, 3).forEach((zone, idx) => {
        console.log(`   ${idx + 1}. ${zone.name} (${zone.code})`);
        console.log(`      📍 ${zone.address}`);
        console.log(`      📏 ${zone.area} | 💰 ${zone.price} | 🏭 ${zone.kind}`);
      });
    } else if (rawZones && rawZones.length === 0) {
      console.warn("⚠️ WARNING - No zones found!");
      console.warn("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.warn("Possible causes:");
      console.warn("  1. ❌ Zones not Active in database (Status != 1)");
      console.warn("  2. ❌ Zones not Approved (ApprovalStatus != 1)");
      console.warn("  3. ❌ No zones match current filters");
      console.warn("  4. ❌ Missing translations for language:", currentLang);
      console.warn("  5. ❌ GeoJSON data not imported to database");
      console.warn("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.warn("🔧 Troubleshooting steps:");
      console.warn("  1. Run: check-zones-database.sql");
      console.warn("  2. Check admin UI: https://localhost:44304");
      console.warn("  3. Verify zones have Status=Active, ApprovalStatus=Approved");
      console.warn("  4. Check if GeoJSON import completed successfully");
    }
    
    // 5. Error Details
    if (error) {
      console.error("❌ ERROR - Failed to fetch zones!");
      console.error("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.error("Error Message:", error);
      console.error("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.error("🔧 Troubleshooting checklist:");
      console.error("  1. ❌ Backend running? Check: https://localhost:44304/swagger");
      console.error("  2. ❌ SSL certificate trusted? Visit: https://localhost:44304");
      console.error("  3. ❌ CORS configured? Check backend allows: http://localhost:3000");
      console.error("  4. ❌ API endpoint exists? Test: /api/app/industrial-areas");
      console.error("  5. ❌ Network/firewall blocking request?");
      console.error("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.error("💡 Quick fixes:");
      console.error("  • Restart backend: cd adminiip && dotnet run");
      console.error("  • Trust SSL: Visit https://localhost:44304 and accept");
      console.error("  • Test API: Open test-zones-api.html in browser");
      console.error("  • Check logs: Look for CORS or 404 errors in Network tab");
    }
    
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.groupEnd();
  }, [rawZones, total, error, isLoading, activeZoneTab, selectedProvince, currentLang]);

  // Client-side filtering CHỈ cho Price (backend chưa có price filter)
  // Area filter đã được xử lý ở backend
  const zones = useMemo(() => {
    if (selectedPrice && selectedPrice !== "Giá thuê") {
      return filterZones(rawZones, undefined, selectedPrice);
    }
    return rawZones;
  }, [rawZones, selectedPrice]);

  // Lấy statistics từ API (bao gồm KCN/CCN breakdown)
  const { statistics } = useZoneStatistics();

  // Calculate display total based on active tab
  const displayTotal = useMemo(() => {
    if (activeZoneTab === "KCN") return statistics.kcnCount;
    if (activeZoneTab === "CCN") return statistics.ccnCount;
    return statistics.totalZones;
  }, [activeZoneTab, statistics]);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (activeZoneTab !== "ALL") params.set("kind", activeZoneTab);
    if (selectedProvince && selectedProvince !== "Địa điểm") params.set("province", selectedProvince);
    if (selectedArea && selectedArea !== "Quy mô") params.set("area", selectedArea);
    if (selectedPrice && selectedPrice !== "Giá thuê") params.set("price", selectedPrice);
    
    const queryString = params.toString();
    
    // Chỉ thêm #zones khi có filter, nếu không có filter thì giữ URL gốc "/"
    const hasFilters = queryString.length > 0;
    const newUrl = hasFilters ? `/?${queryString}#zones` : "/";
    
    // Update URL without page reload
    window.history.replaceState({}, "", newUrl);
  }, [activeZoneTab, selectedProvince, selectedArea, selectedPrice]);

  /**
   * Copy zone detail page link to clipboard
   */
  const handleCopyLink = (code: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/zones/${code}`;
    navigator.clipboard.writeText(url);
    setShowCopyToast(true);
  };

  /**
   * Fly to zone location on map
   */
  const handleFlyToZone = (zone: Zone, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Check if zone has valid coordinates
    if (!zone.coordinates || zone.coordinates[0] === 0 || zone.coordinates[1] === 0) {
      console.warn('⚠️ [ZonesSection] Zone has no valid coordinates:', {
        code: zone.code,
        name: zone.name,
        coordinates: zone.coordinates
      });
      alert('Khu công nghiệp này chưa có tọa độ trên bản đồ');
      return;
    }
    
    console.log('🎯 [ZonesSection] Flying to zone:', {
      code: zone.code,
      name: zone.name,
      coordinates: zone.coordinates
    });
    
    // Update map state to fly to zone and highlight it
    setMapCenter(zone.coordinates);
    setMapZoom(12);
    setHighlightedZone(zone.code);
    setMapUpdateTrigger(prev => prev + 1); // Force map to detect change
    
    // Don't clear highlight - let it stay until user clicks another zone
  };

  /**
   * Show zone in list by adjusting filters and scrolling to it
   * Called from map when user clicks on a zone marker
   */
  const handleShowInList = (zoneCode: string, zoneKind: string, zoneProvince: string) => {
    console.log('🎯 Show in list:', zoneCode, zoneKind, zoneProvince);
    
    // Check if zone is in current list
    const isInCurrentList = zones.some(z => z.code === zoneCode);
    
    if (isInCurrentList) {
      // Zone is already visible, just scroll to it
      setTimeout(() => {
        setHighlightedZone(zoneCode);
        
        const zoneElement = zoneCardsRef.current[zoneCode];
        if (zoneElement) {
          zoneElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
          });
          
          setTimeout(() => setHighlightedZone(null), 3000);
        }
      }, 100);
    } else {
      // Zone is not visible, need to adjust filters
      console.log('Zone not in current list, adjusting filters...');
      
      // 1. Switch to correct tab
      if (zoneKind === "KCN") {
        setActiveZoneTab("KCN");
      } else if (zoneKind === "CCN") {
        setActiveZoneTab("CCN");
      } else {
        setActiveZoneTab("ALL");
      }
      
      // 2. Set province filter to match zone's province
      setSelectedProvince(zoneProvince);
      
      // 3. Reset other filters
      setSelectedArea("");
      setSelectedPrice("");
      
      // 4. Wait for re-render and scroll
      setTimeout(() => {
        setHighlightedZone(zoneCode);
        
        const zoneElement = zoneCardsRef.current[zoneCode];
        if (zoneElement) {
          zoneElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
          });
          
          setTimeout(() => setHighlightedZone(null), 3000);
        } else {
          console.warn('Zone still not found after filter adjustment:', zoneCode);
        }
      }, 500);
    }
  };

  // const { data: apiData} = useGetIndustrialAreaQuery(5);


  return (
    <section className="zones-section">
      <div className="zones-header">
        <div className="zones-tabs">
          <button
            className={`zone-tab ${activeZoneTab === "ALL" ? "active" : ""}`}
            onClick={() => setActiveZoneTab("ALL")}
          >
            {getTranslation(currentLang, "home.zones.tabs.all")}{" "}
            <span>({statistics.totalZones})</span>
          </button>
          <button
            className={`zone-tab ${activeZoneTab === "KCN" ? "active" : ""}`}
            onClick={() => setActiveZoneTab("KCN")}
          >
            {getTranslation(currentLang, "home.zones.tabs.industrial")}{" "}
            <span>({statistics.kcnCount})</span>
          </button>
          <button
            className={`zone-tab ${activeZoneTab === "CCN" ? "active" : ""}`}
            onClick={() => setActiveZoneTab("CCN")}
          >
            {getTranslation(currentLang, "home.zones.tabs.cluster")}{" "}
            <span>({statistics.ccnCount})</span>
          </button>
        </div>
        <div className="zones-filters">
          <CustomSelect
            placeholder="Địa điểm"
            options={["Địa điểm", ...PROVINCES]}
            value={selectedProvince || "Địa điểm"}
            onChange={(value) => setSelectedProvince(value === "Địa điểm" ? "" : value)}
          />
          <CustomSelect
            placeholder="Quy mô"
            options={AREA_OPTIONS}
            value={selectedArea || "Quy mô"}
            onChange={(value) => setSelectedArea(value)}
          />
          <CustomSelect
            placeholder="Giá thuê"
            options={PRICE_OPTIONS}
            value={selectedPrice || "Giá thuê"}
            onChange={(value) => setSelectedPrice(value)}
          />
        </div>
      </div>

      <div className="zones-content">
        <div className="zones-list">
          {isLoading ? (
            <div className="zones-loading">
              <LoadingSpinner text="Đang tải dữ liệu..." size="medium" textColor="white" />
            </div>
          ) : error ? (
            <div className="zones-error">
              <p>❌ Không thể tải dữ liệu khu công nghiệp</p>
              <p style={{ fontSize: '14px', marginTop: '10px', opacity: 0.8 }}>
                Vui lòng kiểm tra kết nối hoặc thử lại sau
              </p>
            </div>
          ) : zones.length === 0 ? (
            <div className="zones-empty">
              <p>🔍 Không tìm thấy khu công nghiệp nào</p>
              <p style={{ fontSize: '14px', marginTop: '10px', opacity: 0.8 }}>
                {hasActiveFilters 
                  ? "Thử điều chỉnh bộ lọc để xem thêm kết quả" 
                  : "Hiện tại chưa có dữ liệu"}
              </p>
            </div>
          ) : (
            <>
              <div className="zones-list-header">
                <span className="zones-count">
                  {/* Nếu có filter thì hiển thị message "thỏa mãn nhu cầu", nếu không thì hiển thị "Hiển thị X / Y" */}
                  {hasActiveFilters ? (
                    <>
                      Có <strong>{zones.length}</strong> {activeZoneTab === "KCN" ? "khu công nghiệp" : activeZoneTab === "CCN" ? "cụm công nghiệp" : "khu/cụm công nghiệp"} thỏa mãn nhu cầu của bạn.
                    </>
                  ) : (
                    <>
                      Hiển thị <strong>{zones.length}</strong> / {displayTotal} {activeZoneTab === "KCN" ? "khu công nghiệp" : activeZoneTab === "CCN" ? "cụm công nghiệp" : "khu/cụm công nghiệp"}
                    </>
                  )}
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

                const isHighlighted = highlightedZone === zone.code;

                return (
                  <div 
                    key={zone.code} 
                    ref={(el) => { zoneCardsRef.current[zone.code] = el; }}
                    className={`zone-card ${isHighlighted ? 'zone-card-highlighted' : ''}`}
                  >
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
                          className={`zone-card-info ${availableStats.length === 1 ? 'zone-card-info-single' : 'zone-card-info-double'}`}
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
            initialCenter={mapCenter || undefined}
            initialZoom={mapZoom}
            highlightedZone={highlightedZone || undefined}
            onZoneClick={(zone) => console.log('Zone clicked:', zone)}
            onShowInList={handleShowInList}
          />
        </div>
      </div>

      {/* Copy Toast */}
      <CopyToast 
        show={showCopyToast} 
        onClose={() => setShowCopyToast(false)}
        message="Copied link!"
      />
    </section>
  );
}

export default ZonesSection;
