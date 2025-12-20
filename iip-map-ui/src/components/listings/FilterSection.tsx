"use client";
// ============================================
// FILTER SECTION COMPONENT - REDESIGNED
// Uses homepage filter design (4 dropdowns including type)
// ============================================
import CustomSelect from "@/components/common/CustomSelect";
import { PROVINCES, AREA_OPTIONS, PRICE_OPTIONS } from "@/constants";

const TYPE_OPTIONS = ["Loại hình", "Cho thuê", "Sang nhượng"];

interface FilterSectionProps {
  onFilterChange: (filters: {
    type: string;
    location: string;
    area: string;
    price: string;
  }) => void;
  selectedType: string;
  selectedProvince: string;
  selectedArea: string;
  selectedPrice: string;
}

const FilterSection = ({ 
  onFilterChange,
  selectedType,
  selectedProvince,
  selectedArea,
  selectedPrice 
}: FilterSectionProps) => {
  const handleTypeChange = (value: string) => {
    onFilterChange({
      type: value === "Loại hình" ? "" : value,
      location: selectedProvince,
      area: selectedArea,
      price: selectedPrice,
    });
  };

  const handleProvinceChange = (value: string) => {
    onFilterChange({
      type: selectedType,
      location: value === "Địa điểm" ? "" : value,
      area: selectedArea,
      price: selectedPrice,
    });
  };

  const handleAreaChange = (value: string) => {
    onFilterChange({
      type: selectedType,
      location: selectedProvince,
      area: value === "Quy mô" ? "" : value,
      price: selectedPrice,
    });
  };

  const handlePriceChange = (value: string) => {
    onFilterChange({
      type: selectedType,
      location: selectedProvince,
      area: selectedArea,
      price: value === "Giá thuê" ? "" : value,
    });
  };

  return (
    <div className="filter-section">
      <CustomSelect
        placeholder="Loại hình"
        options={TYPE_OPTIONS}
        value={selectedType || "Loại hình"}
        onChange={handleTypeChange}
      />
      <CustomSelect
        placeholder="Địa điểm"
        options={["Địa điểm", ...PROVINCES]}
        value={selectedProvince || "Địa điểm"}
        onChange={handleProvinceChange}
      />
      <CustomSelect
        placeholder="Quy mô"
        options={AREA_OPTIONS}
        value={selectedArea || "Quy mô"}
        onChange={handleAreaChange}
      />
      <CustomSelect
        placeholder="Giá thuê"
        options={PRICE_OPTIONS}
        value={selectedPrice || "Giá thuê"}
        onChange={handlePriceChange}
      />
    </div>
  );
};

export default FilterSection;
