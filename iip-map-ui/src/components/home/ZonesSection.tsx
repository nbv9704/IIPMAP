"use client";

import CustomSelect from "@/components/common/CustomSelect";
import { AREA_OPTIONS, PRICE_OPTIONS, PROVINCES } from "@/constants";
import { useLanguage } from "@/hooks/useLanguage";
import { useZones } from "@/hooks/useZones";
import { useGetIndustrialAreaQuery } from "@/redux/slice/industrialAreaApiSlice";
import type { Zone } from "@/types/zone.types";
import { formatDate } from "@/utils/formatters";
import { getTranslation } from "@/utils/translations";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  HiOutlineClock,
  HiOutlineCurrencyDollar,
  HiOutlineMapPin,
  HiOutlineShare,
  HiOutlineVideoCamera,
} from "react-icons/hi2";
import { MdOutlineLandscape } from "react-icons/md";
import { TbRulerMeasure } from "react-icons/tb";

const InteractiveMap = dynamic(() => import("./InteractiveMap"), {
  ssr: false,
  loading: () => <div className="map-loading">Đang tải bản đồ...</div>,
});

function ZonesSection() {
  const { currentLang } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const mapFlyToRef = useRef<
    | ((coordinates: [number, number], name: string, address: string) => void)
    | null
  >(null);
  const zoneCardsRef = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const { data: apiData } = useGetIndustrialAreaQuery(5);

  // Initialize from URL params
  const [activeZoneTab, setActiveZoneTab] = useState<"ALL" | "KCN" | "CCN">(
    (searchParams.get("kind") as "ALL" | "KCN" | "CCN") || "ALL"
  );
  const [selectedProvince, setSelectedProvince] = useState(
    searchParams.get("province") || ""
  );
  const [selectedArea, setSelectedArea] = useState(
    searchParams.get("area") || ""
  );
  const [selectedPrice, setSelectedPrice] = useState(
    searchParams.get("price") || ""
  );
  const [highlightedZone, setHighlightedZone] = useState<string | null>(null);

  // Fetch zones từ API
  const {
    zones: rawZones,
    total,
    isLoading,
    error,
  } = useZones({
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
      if (selectedArea === "50 - 100 ha" && (zoneArea < 50 || zoneArea > 100))
        return false;
      if (selectedArea === "100 - 200 ha" && (zoneArea < 100 || zoneArea > 200))
        return false;
      if (selectedArea === "200 - 500 ha" && (zoneArea < 200 || zoneArea > 500))
        return false;
      if (
        selectedArea === "500 - 1.000 ha" &&
        (zoneArea < 500 || zoneArea > 1000)
      )
        return false;
      if (selectedArea === "> 1.000 ha" && zoneArea <= 1000) return false;
    }

    // Price filter (convert VND to USD)
    if (selectedPrice && selectedPrice !== "Giá thuê") {
      const zonePriceUSD = zone.priceRaw / 26.36; // Convert to USD

      if (selectedPrice === "< $2/m²/năm" && zonePriceUSD >= 2) return false;
      if (
        selectedPrice === "$2 - $3/m²/năm" &&
        (zonePriceUSD < 2 || zonePriceUSD > 3)
      )
        return false;
      if (
        selectedPrice === "$3 - $4/m²/năm" &&
        (zonePriceUSD < 3 || zonePriceUSD > 4)
      )
        return false;
      if (
        selectedPrice === "$4 - $5/m²/năm" &&
        (zonePriceUSD < 4 || zonePriceUSD > 5)
      )
        return false;
      if (
        selectedPrice === "$5 - $7/m²/năm" &&
        (zonePriceUSD < 5 || zonePriceUSD > 7)
      )
        return false;
      if (selectedPrice === "> $7/m²/năm" && zonePriceUSD <= 7) return false;
    }

    return true;
  });

  // Đếm số lượng theo loại (chỉ lấy total, không cần zones data)
  const { total: allTotal } = useZones({ limit: 1 });
  const { total: kcnTotal } = useZones({ kind: "KCN", limit: 1 });
  const { total: ccnTotal } = useZones({ kind: "CCN", limit: 1 });

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();

    if (activeZoneTab !== "ALL") params.set("kind", activeZoneTab);
    if (selectedProvince && selectedProvince !== "Địa điểm")
      params.set("province", selectedProvince);
    if (selectedArea && selectedArea !== "Quy mô")
      params.set("area", selectedArea);
    if (selectedPrice && selectedPrice !== "Giá thuê")
      params.set("price", selectedPrice);

    const queryString = params.toString();
    const newUrl = queryString ? `/?${queryString}#zones` : "/#zones";

    // Update URL without page reload
    window.history.replaceState({}, "", newUrl);
  }, [activeZoneTab, selectedProvince, selectedArea, selectedPrice]);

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

  const handleShowInList = (
    zoneCode: string,
    zoneKind: string,
    zoneProvince: string
  ) => {
    console.log("🎯 Show in list:", zoneCode, zoneKind, zoneProvince);

    // Check if zone is in current list
    const isInCurrentList = zones.some((z) => z.code === zoneCode);

    if (isInCurrentList) {
      // Zone is already visible, just scroll to it
      setTimeout(() => {
        setHighlightedZone(zoneCode);

        const zoneElement = zoneCardsRef.current[zoneCode];
        if (zoneElement) {
          zoneElement.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });

          setTimeout(() => setHighlightedZone(null), 3000);
        }
      }, 100);
    } else {
      // Zone is not visible, need to adjust filters
      console.log("Zone not in current list, adjusting filters...");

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
            behavior: "smooth",
            block: "center",
          });

          setTimeout(() => setHighlightedZone(null), 3000);
        } else {
          console.warn(
            "Zone still not found after filter adjustment:",
            zoneCode
          );
        }
      }, 500);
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
            onChange={(value) =>
              setSelectedProvince(value === "Địa điểm" ? "" : value)
            }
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
          {apiData?.map((data) => (
            <Link
              href={`/zones/${data.slug}`}
              key={data.slug}
              className="zone-card"
            >
              <div className="zone-card-image tw-border-2">
                <img
                  src={`${process.env.NEXT_PUBLIC_IMG_BASE_URL}/${data.images}`}
                  alt={data.name}
                  width={180}
                  height={120}
                />
              </div>
              <div className="zone-card-content">
                <div className="zone-card-title">
                  <h3>{data.name}</h3>
                </div>
                <div className="zone-card-address">
                  <HiOutlineMapPin />
                  <span>{data.addressDetail ? data.addressDetail : "N/A"}</span>
                </div>
                <div className="zone-card-info">
                  <div className="zone-info-item">
                    <TbRulerMeasure />
                    <span>{data.totalArea} ha</span>
                  </div>
                  <div className="zone-info-item">
                    <MdOutlineLandscape />
                    <span>
                      Quỹ đất:{" "}
                      {data?.vacantArea && data.vacantArea > 0 ? "Còn" : "Hết"}{" "}
                    </span>
                  </div>
                  <div className="zone-info-item">
                    <HiOutlineCurrencyDollar />
                    <span>
                      {data.landLeasePrice ? data.landLeasePrice : "N/A"} USD/m²
                    </span>
                  </div>
                  <div className="zone-info-item">
                    <HiOutlineClock />
                    <span>
                      {data.operationStartDate
                        ? formatDate(data.operationStartDate)
                        : "N/A"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="zone-card-actions">
                <button className="zone-action-btn" aria-label="View location">
                  <HiOutlineMapPin />
                </button>
                <button className="zone-action-btn" aria-label="Watch video">
                  <HiOutlineVideoCamera />
                </button>
                <button className="zone-action-btn" aria-label="Share">
                  <HiOutlineShare />
                </button>
              </div>
            </Link>
          ))}
        </div>
        <div className="zones-map">
          <InteractiveMap
            onZoneClick={(zone) => console.log("Zone clicked:", zone)}
            onMapReady={(flyToFn) => {
              mapFlyToRef.current = flyToFn;
            }}
            onShowInList={handleShowInList}
          />
        </div>
      </div>
    </section>
  );
}

export default ZonesSection;
